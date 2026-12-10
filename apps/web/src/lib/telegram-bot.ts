/** Solo servidor: bot @teslaaccesorios_bot (secreto de Cloudflare TELEGRAM_BOT_TOKEN). Nunca importar desde el cliente. */
import { SITIO } from "@/lib/sitio";

export const CANAL_PRINCIPAL = "teslaaccesorios";
export const URL_WEBHOOK = `${SITIO}/api/telegram/webhook`;

const token = () => process.env.TELEGRAM_BOT_TOKEN ?? "";
export const HAY_BOT = () => token().length > 20;

interface Respuesta<T> { ok: boolean; result?: T; description?: string }

export async function bot<T = unknown>(metodo: string, cuerpo: object = {}): Promise<Respuesta<T>> {
  if (!HAY_BOT()) return { ok: false, description: "Falta el secreto TELEGRAM_BOT_TOKEN en Cloudflare." };
  try {
    const r = await fetch(`https://api.telegram.org/bot${token()}/${metodo}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cuerpo),
      signal: AbortSignal.timeout(8000),
    });
    return (await r.json()) as Respuesta<T>;
  } catch {
    return { ok: false, description: "Telegram no respondió." };
  }
}

/** Clave que Telegram manda en cada aviso del webhook. Se deriva del token: así no hace falta otro secreto. */
export async function claveWebhook(): Promise<string> {
  const datos = new TextEncoder().encode(`chollesla-webhook:${token()}`);
  const hash = await crypto.subtle.digest("SHA-256", datos);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

let creador: number | null = null;

/** Chat privado de Vic = creador del canal principal (sin getUpdates). Solo funciona si Vic pulsó «Iniciar» en el bot. */
export async function chatDeVic(): Promise<number | null> {
  if (creador) return creador;
  const r = await bot<{ status: string; user: { id: number } }[]>("getChatAdministrators", { chat_id: `@${CANAL_PRINCIPAL}` });
  creador = r.result?.find((a) => a.status === "creator")?.user.id ?? null;
  return creador;
}

/**
 * Canales cuyas altas avisan a Vic. «propios» = miembros que no son suscriptores y se restan del total.
 * El de recetas tiene a Vic, su bot publicador y @teslaaccesorios_bot (debe ser administrador para recibir las altas).
 */
export const CANALES_CON_AVISO: Record<string, { propios: number; sinContar: string; nombre?: string }> = {
  [CANAL_PRINCIPAL]: { propios: 2, sinContar: "sin contarte a ti ni al bot" },
  recetasdeairfryer_es: { propios: 3, sinContar: "sin contarte a ti ni a los bots" },
  // Canales por tienda (nombres en minúsculas, como los de CANALES_TIENDA): solo tú y @teslaaccesorios_bot (administradores).
  ...Object.fromEntries(["teslaaccessoriesdeals", "cholleslaamzn", "cholleslaaliexpress", "cholleslahansshow", "cholleslajowua", "cholleslatesery", "cholleslatemu"].map((c) => [c, { propios: 2, sinContar: "sin contarte a ti ni al bot" }])),
  // Canal Yeslak: privado desde el 10/12/2026, Telegram lo identifica por número.
  "-1005708952251": { propios: 2, sinContar: "sin contarte a ti ni al bot", nombre: "CholleslaYeslak (privado)" },
};

/** Suscriptores de un canal sin contar los miembros propios. */
export async function suscriptores(canal: string, propios: number): Promise<number | null> {
  const r = await bot<number>("getChatMemberCount", { chat_id: canal.startsWith("-") ? canal : `@${canal}` });
  return typeof r.result === "number" ? Math.max(0, r.result - propios) : null;
}

export async function avisarAVic(texto: string): Promise<Respuesta<unknown>> {
  const chat = await chatDeVic();
  if (!chat) return { ok: false, description: "No encuentro tu chat: pulsa «Iniciar» en @teslaaccesorios_bot." };
  return bot("sendMessage", { chat_id: chat, text: texto, disable_web_page_preview: true });
}

const DENTRO = new Set(["creator", "administrator", "member"]);

/** ¿Es miembro según el estado de Telegram? («restricted» cuenta solo si is_member). */
export function esMiembro(m: { status: string; is_member?: boolean } | undefined): boolean {
  return !!m && (DENTRO.has(m.status) || (m.status === "restricted" && m.is_member === true));
}

/** Alta, baja o nada a partir de un cambio de miembro de Telegram. */
export function tipoCambio(antes: { status: string; is_member?: boolean } | undefined, despues: { status: string; is_member?: boolean } | undefined): "alta" | "baja" | null {
  const a = esMiembro(antes);
  const d = esMiembro(despues);
  return !a && d ? "alta" : a && !d ? "baja" : null;
}
