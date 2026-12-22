/**
 * Alertas «avísame si baja» (22/12/2026). Una sola base (Cloudflare D1, binding «AVISOS») para Chollesla, Chollo Voltio y
 * Chollobrico: las otras dos webs mandan aquí sus altas. Solo para el servidor.
 *
 * Cada alerta es de un producto y se manda UNA vez: cuando el precio baja, se avisa y se cierra. Lo que se guarda es el
 * email o el chat de Telegram, el producto y el precio que vio la persona. El título, la foto y el enlace del aviso salen
 * siempre del catálogo (scripts/avisos-precio.mjs), nunca de lo que mande el navegador.
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";

interface Sentencia {
  bind(...valores: unknown[]): Sentencia;
  run(): Promise<{ meta?: { changes?: number } }>;
  all<T>(): Promise<{ results: T[] }>;
  first<T>(): Promise<T | null>;
}
interface D1 {
  prepare(consulta: string): Sentencia;
  batch(sentencias: Sentencia[]): Promise<unknown>;
}

export type IdWeb = "chollesla" | "voltio" | "brico";
export const WEBS: Record<IdWeb, { nombre: string; sitio: string }> = {
  chollesla: { nombre: "Chollesla", sitio: "https://chollesla.es" },
  voltio: { nombre: "Chollo Voltio", sitio: "https://chollovoltio.es" },
  brico: { nombre: "Chollobrico", sitio: "https://chollobrico.es" },
};

/** Web desde la que llega la petición, según la cabecera Origin que pone el navegador. */
export const webDeOrigen = (origen: string | null) =>
  (Object.keys(WEBS) as IdWeb[]).find((w) => WEBS[w].sitio === origen) ?? null;

export const MAX_POR_PERSONA = 20;
/** Freno a altas masivas de un robot: por encima no se admite ninguna más ese día. */
const MAX_AL_DIA = 500;

const ESQUEMA = [
  `CREATE TABLE IF NOT EXISTS avisos_precio (
    id INTEGER PRIMARY KEY AUTOINCREMENT, token TEXT NOT NULL UNIQUE, creado TEXT NOT NULL,
    web TEXT NOT NULL, asin TEXT NOT NULL, base INTEGER NOT NULL, objetivo INTEGER,
    canal TEXT NOT NULL, email TEXT, chat INTEGER, avisado TEXT)`,
  `CREATE INDEX IF NOT EXISTS avisos_precio_email ON avisos_precio (email)`,
  `CREATE INDEX IF NOT EXISTS avisos_precio_chat ON avisos_precio (chat)`,
];

let preparada: Promise<D1 | null> | null = null;

function base(): Promise<D1 | null> {
  preparada ??= (async () => {
    try {
      const { env } = await getCloudflareContext({ async: true });
      const d1 = (env as unknown as { AVISOS?: D1 }).AVISOS;
      if (!d1) throw new Error("falta el binding AVISOS");
      await d1.batch(ESQUEMA.map((q) => d1.prepare(q)));
      return d1;
    } catch (e) {
      console.error("avisos-precio:", e);
      preparada = null;
      return null;
    }
  })();
  return preparada;
}

export interface Aviso {
  id: number;
  token: string;
  creado: string;
  web: IdWeb;
  asin: string;
  base: number;
  objetivo: number | null;
  canal: "email" | "telegram";
  email: string | null;
  chat: number | null;
  avisado: string | null;
}

const ahora = () => new Date().toISOString();
const haceDias = (n: number) => new Date(Date.now() - n * 864e5).toISOString();

type Alta = Pick<Aviso, "web" | "asin" | "base" | "objetivo"> & { email: string | null };

/**
 * Guarda una alerta. Por email queda activa; por Telegram queda a la espera de que la persona pulse «Iniciar» en el bot.
 * El token solo se devuelve en las filas nuevas (sirve para quitar esa alerta y para activarla en Telegram).
 */
export async function crear(a: Alta): Promise<{ token: string | null } | { error: "servidor" | "maximo" }> {
  const d1 = await base();
  if (!d1) return { error: "servidor" };
  const hoy = await d1.prepare("SELECT COUNT(*) AS n FROM avisos_precio WHERE creado > ?").bind(haceDias(1)).first<{ n: number }>();
  if ((hoy?.n ?? 0) >= MAX_AL_DIA) return { error: "servidor" };
  if (a.email) {
    const r = await d1
      .prepare("UPDATE avisos_precio SET base = ?, objetivo = ?, creado = ? WHERE email = ? AND web = ? AND asin = ? AND avisado IS NULL")
      .bind(a.base, a.objetivo, ahora(), a.email, a.web, a.asin)
      .run();
    if (r.meta?.changes) return { token: null };
    const suyas = await d1.prepare("SELECT COUNT(*) AS n FROM avisos_precio WHERE email = ? AND avisado IS NULL").bind(a.email).first<{ n: number }>();
    if ((suyas?.n ?? 0) >= MAX_POR_PERSONA) return { error: "maximo" };
  }
  const token = crypto.randomUUID();
  await d1
    .prepare("INSERT INTO avisos_precio (token, creado, web, asin, base, objetivo, canal, email) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(token, ahora(), a.web, a.asin, a.base, a.objetivo, a.email ? "email" : "telegram", a.email)
    .run();
  return { token };
}

/** Une una alerta de Telegram con el chat de quien ha pulsado «Iniciar». */
export async function activarTelegram(token: string, chat: number): Promise<Aviso | "maximo" | null> {
  const d1 = await base();
  if (!d1) return null;
  const a = await d1.prepare("SELECT * FROM avisos_precio WHERE token = ? AND canal = 'telegram' AND avisado IS NULL").bind(token).first<Aviso>();
  if (!a || (a.chat && a.chat !== chat)) return null;
  if (a.chat === chat) return a;
  // La misma persona ya vigilaba este producto: se queda solo la alerta nueva.
  await d1.prepare("DELETE FROM avisos_precio WHERE chat = ? AND web = ? AND asin = ? AND avisado IS NULL").bind(chat, a.web, a.asin).run();
  if ((await deChat(chat)).length >= MAX_POR_PERSONA) return "maximo";
  await d1.prepare("UPDATE avisos_precio SET chat = ? WHERE id = ?").bind(chat, a.id).run();
  return { ...a, chat };
}

export async function deChat(chat: number): Promise<Aviso[]> {
  const d1 = await base();
  return (await d1?.prepare("SELECT * FROM avisos_precio WHERE chat = ? AND avisado IS NULL ORDER BY id").bind(chat).all<Aviso>())?.results ?? [];
}

export async function borrarDeChat(chat: number, id?: number): Promise<number> {
  const d1 = await base();
  if (!d1) return 0;
  const r = id
    ? await d1.prepare("DELETE FROM avisos_precio WHERE chat = ? AND id = ?").bind(chat, id).run()
    : await d1.prepare("DELETE FROM avisos_precio WHERE chat = ?").bind(chat).run();
  return r.meta?.changes ?? 0;
}

/** Quita una alerta con su token (el botón que sale al crearla). */
export async function borrarUna(token: string): Promise<boolean> {
  const d1 = await base();
  if (!d1) return false;
  await d1.prepare("DELETE FROM avisos_precio WHERE token = ?").bind(token).run();
  return true;
}

/** Borra todas las alertas del email de esa fila (enlace de baja de los correos, firmado con firmaBaja). */
export async function borrarEmailDe(id: number): Promise<boolean> {
  const d1 = await base();
  if (!d1) return false;
  await d1.prepare("DELETE FROM avisos_precio WHERE email = (SELECT email FROM avisos_precio WHERE id = ?)").bind(id).run();
  return true;
}

/** Alertas activas (las de Telegram, solo si la persona ya pulsó «Iniciar»). De paso borra lo que ya no hace falta guardar. */
export async function pendientes(): Promise<Aviso[] | null> {
  const d1 = await base();
  if (!d1) return null;
  await d1.batch([
    d1.prepare("DELETE FROM avisos_precio WHERE canal = 'telegram' AND chat IS NULL AND creado < ?").bind(haceDias(2)),
    d1.prepare("DELETE FROM avisos_precio WHERE avisado < ?").bind(haceDias(90)),
    d1.prepare("DELETE FROM avisos_precio WHERE creado < ?").bind(haceDias(365)),
  ]);
  return (await d1.prepare("SELECT * FROM avisos_precio WHERE avisado IS NULL AND (email IS NOT NULL OR chat IS NOT NULL) ORDER BY id LIMIT 20000").all<Aviso>()).results;
}

export async function porId(id: number): Promise<Aviso | null> {
  const d1 = await base();
  return (await d1?.prepare("SELECT * FROM avisos_precio WHERE id = ? AND avisado IS NULL").bind(id).first<Aviso>()) ?? null;
}

export async function marcarAvisados(ids: number[]): Promise<boolean> {
  const d1 = await base();
  if (!d1) return false;
  if (ids.length) await d1.batch(ids.map((id) => d1.prepare("UPDATE avisos_precio SET avisado = ? WHERE id = ?").bind(ahora(), id)));
  return true;
}

async function huella(texto: string): Promise<string> {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Clave con la que la acción de GitHub pide las alertas pendientes. Se deriva de la clave de servicio de Supabase, que ya
 * está en los dos sitios: no hace falta otro secreto (scripts/avisos-precio.mjs hace la misma cuenta).
 */
export async function claveEnvio(): Promise<string | null> {
  const clave = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return clave ? huella(`avisos-precio:${clave}`) : null;
}

export async function firmaBaja(id: number): Promise<string | null> {
  const clave = await claveEnvio();
  return clave ? (await huella(`baja:${id}:${clave}`)).slice(0, 32) : null;
}
