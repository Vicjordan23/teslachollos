/**
 * Alertas «avísame si baja» de Chollesla, Chollo Voltio y Chollobrico, RETIRADAS el 22/12/2026: las normas de Amazon
 * Afiliados no permiten alertas de precio. No hay altas ni envíos. Aquí solo queda lo necesario para que quien pidió una
 * pueda verla y borrarla, y para borrar los datos cuando vence su plazo (Cloudflare D1, binding «AVISOS»).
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

const haceDias = (n: number) => new Date(Date.now() - n * 864e5).toISOString();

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

/** Borra lo que ya no hay que guardar: 90 días después del aviso o un año desde que se pidió. */
export async function borrarCaducadas(): Promise<void> {
  const d1 = await base();
  await d1?.batch([
    d1.prepare("DELETE FROM avisos_precio WHERE canal = 'telegram' AND chat IS NULL AND creado < ?").bind(haceDias(2)),
    d1.prepare("DELETE FROM avisos_precio WHERE avisado < ?").bind(haceDias(90)),
    d1.prepare("DELETE FROM avisos_precio WHERE creado < ?").bind(haceDias(365)),
  ]);
}

async function huella(texto: string): Promise<string> {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Firma de los enlaces de baja de los correos ya enviados: no cambiar el cálculo o dejarían de funcionar. */
export async function firmaBaja(id: number): Promise<string | null> {
  const secreto = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return secreto ? (await huella(`baja:${id}:${await huella(`avisos-precio:${secreto}`)}`)).slice(0, 32) : null;
}
