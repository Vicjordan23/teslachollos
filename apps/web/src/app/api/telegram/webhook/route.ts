import { borrarCaducadas } from "@/lib/avisos-precio";
import { atenderMensaje, type Mensaje } from "@/lib/avisos-telegram";
import { servicio } from "@/lib/supabase-servidor";
import { avisarAVic, CANALES_CON_AVISO, chatDeVic, claveWebhook, HAY_BOT, suscriptores, tipoCambio } from "@/lib/telegram-bot";

export const dynamic = "force-dynamic";

interface Miembro { status: string; is_member?: boolean; user: { id: number; is_bot: boolean } }
interface Cambio { chat: { id: number; username?: string }; old_chat_member?: Miembro; new_chat_member?: Miembro }

/**
 * Webhook del bot. Mensajes privados: ver y borrar las alertas de precio retiradas (lib/avisos-telegram.ts). Cambios de miembros: guarda altas y bajas de los canales (solo canal, tipo y hora:
 * ningún dato de la persona) y avisa a Vic por privado de cada alta de los canales de CANALES_CON_AVISO. Ignora bots y a Vic.
 */
export async function POST(req: Request) {
  if (!HAY_BOT() || req.headers.get("x-telegram-bot-api-secret-token") !== (await claveWebhook())) {
    return new Response("no", { status: 401 });
  }
  // Ya no hay una tarea periódica de alertas: el borrado por plazo se hace con cada aviso que llega de Telegram.
  await borrarCaducadas().catch((e) => console.error("avisos-precio:", e));
  const u = (await req.json().catch(() => null)) as { chat_member?: Cambio; message?: Mensaje } | null;
  if (u?.message) {
    await atenderMensaje(u.message);
    return new Response("ok");
  }
  const c = u?.chat_member;
  const persona = c?.new_chat_member?.user ?? c?.old_chat_member?.user;
  const tipo = c ? tipoCambio(c.old_chat_member, c.new_chat_member) : null;
  if (!c || !persona || !tipo || persona.is_bot || persona.id === (await chatDeVic())) return new Response("ok");

  const canal = c.chat.username ?? String(c.chat.id);
  await servicio("telegram_altas", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ canal, tipo }) });

  const nombre = canal.toLowerCase();
  const aviso = CANALES_CON_AVISO[nombre];
  if (aviso && tipo === "alta") {
    const total = await suscriptores(nombre, aviso.propios);
    await avisarAVic(`🔔 Nuevo suscriptor en ${aviso.nombre ?? `t.me/${nombre}`}${total !== null ? `\nAhora sois ${total} (${aviso.sinContar}).` : ""}`);
  }
  return new Response("ok");
}
