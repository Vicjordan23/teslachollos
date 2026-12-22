import { claveEnvio, firmaBaja, marcarAvisados, pendientes, porId } from "@/lib/avisos-precio";
import { asegurarWebhook, bot } from "@/lib/telegram-bot";

const responder = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

async function autorizado(request: Request) {
  const clave = await claveEnvio();
  return !!clave && request.headers.get("authorization") === `Bearer ${clave}`;
}

/** Alertas activas para scripts/avisos-precio.mjs. De las de Telegram no sale el chat: los mensajes los manda esta ruta. */
export async function GET(request: Request) {
  if (!(await autorizado(request))) return responder({ error: "no" }, 401);
  const lista = await pendientes();
  if (!lista) return responder({ error: "Sin base de datos (binding AVISOS)." }, 503);
  const avisos = await Promise.all(
    lista.map(async ({ id, web, asin, base, objetivo, canal, email }) => ({ id, web, asin, base, objetivo, canal, email, firma: email ? await firmaBaja(id) : null })),
  );
  return responder({ avisos, webhook: await asegurarWebhook() });
}

/** «enviados»: correos ya mandados. «telegram»: mensaje que hay que mandar al chat de una alerta. */
export async function POST(request: Request) {
  if (!(await autorizado(request))) return responder({ error: "no" }, 401);
  const d = (await request.json().catch(() => ({}))) as { enviados?: number[]; telegram?: { id: number; texto: string; foto?: string; boton: string; url: string } };
  if (d.enviados) return responder({ ok: await marcarAvisados(d.enviados.filter(Number.isInteger)) });
  const t = d.telegram;
  if (!t) return responder({ error: "Falta qué hacer." }, 400);
  const a = await porId(t.id);
  if (!a?.chat) return responder({ ok: false, error: "La alerta ya no existe." });
  const reply_markup = { inline_keyboard: [[{ text: t.boton, url: t.url }]] };
  let r = t.foto ? await bot("sendPhoto", { chat_id: a.chat, photo: t.foto, caption: t.texto, reply_markup }) : null;
  if (!r?.ok) r = await bot("sendMessage", { chat_id: a.chat, text: t.texto, reply_markup });
  // Si la persona ha bloqueado el bot, la alerta también se cierra: no se le podrá escribir nunca.
  const bloqueado = /blocked|deactivated|chat not found/i.test(r.description ?? "");
  if (r.ok || bloqueado) await marcarAvisados([a.id]);
  return responder({ ok: r.ok, error: r.ok ? undefined : r.description });
}
