import { comprobarAdmin } from "@/lib/admin";
import { bot, HAY_BOT } from "@/lib/telegram-bot";
import { CANALES } from "@/lib/telegram-datos";

const respuesta = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Publica un mensaje de texto (sin formato) en uno de los canales de Telegram de Chollesla con @teslaaccesorios_bot.
 * La vista previa y la confirmación las hace la app: aquí solo se valida y se envía. Solo administradores.
 */
export async function POST(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  if (!HAY_BOT()) return respuesta({ error: "Falta el secreto TELEGRAM_BOT_TOKEN en Cloudflare." }, 503);
  const { canal, texto } = (await req.json().catch(() => ({}))) as { canal?: string; texto?: string };
  const destino = CANALES.find((c) => c.id === canal);
  const limpio = (texto ?? "").trim();
  if (!destino) return respuesta({ error: "Canal no válido." }, 400);
  if (!limpio || limpio.length > 4000) return respuesta({ error: "El mensaje debe tener entre 1 y 4.000 caracteres." }, 400);
  const r = await bot<{ message_id: number }>("sendMessage", { chat_id: `@${destino.usuario}`, text: limpio });
  if (!r.ok) return respuesta({ error: r.description ?? "Telegram no aceptó el mensaje." }, 502);
  return respuesta({ ok: true, url: `https://t.me/${destino.usuario}/${r.result?.message_id ?? ""}` });
}
