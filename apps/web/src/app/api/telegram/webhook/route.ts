import { servicio } from "@/lib/supabase-servidor";
import { avisarAVic, CANAL_PRINCIPAL, chatDeVic, claveWebhook, HAY_BOT, suscriptoresPrincipal, tipoCambio } from "@/lib/telegram-bot";

export const dynamic = "force-dynamic";

interface Miembro { status: string; is_member?: boolean; user: { id: number; is_bot: boolean } }
interface Cambio { chat: { id: number; username?: string }; old_chat_member?: Miembro; new_chat_member?: Miembro }

/**
 * Webhook del bot (allowed_updates: ["chat_member"]). Guarda altas y bajas de los canales (solo canal, tipo y hora:
 * ningún dato de la persona) y avisa a Vic por privado de cada alta del canal principal. No cuenta al bot ni a Vic.
 */
export async function POST(req: Request) {
  if (!HAY_BOT() || req.headers.get("x-telegram-bot-api-secret-token") !== (await claveWebhook())) {
    return new Response("no", { status: 401 });
  }
  const u = (await req.json().catch(() => null)) as { chat_member?: Cambio } | null;
  const c = u?.chat_member;
  const persona = c?.new_chat_member?.user ?? c?.old_chat_member?.user;
  const tipo = c ? tipoCambio(c.old_chat_member, c.new_chat_member) : null;
  if (!c || !persona || !tipo || persona.is_bot || persona.id === (await chatDeVic())) return new Response("ok");

  const canal = c.chat.username ?? String(c.chat.id);
  await servicio("telegram_altas", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ canal, tipo }) });

  if (canal.toLowerCase() === CANAL_PRINCIPAL && tipo === "alta") {
    const total = await suscriptoresPrincipal();
    await avisarAVic(`🔔 Nuevo suscriptor en t.me/${CANAL_PRINCIPAL}${total !== null ? `\nAhora sois ${total} (sin contarte a ti ni al bot).` : ""}`);
  }
  return new Response("ok");
}
