/** Lo que el bot contesta a quien le escribe por privado: activar, ver y borrar alertas de precio. */
import { formatoEuros } from "@chollesla/core";
import { activarTelegram, borrarDeChat, deChat, MAX_POR_PERSONA, WEBS, type Aviso } from "@/lib/avisos-precio";
import { bot } from "@/lib/telegram-bot";

export interface Mensaje {
  chat: { id: number; type: string };
  text?: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const cuando = (a: Aviso) =>
  a.objetivo ? `cuando cueste ${formatoEuros(a.objetivo)} o menos` : `cuando baje de los ${formatoEuros(a.base)} que cuesta ahora`;

const AYUDA = [
  "Soy el bot de alertas de precio de Chollesla, Chollo Voltio y Chollobrico.",
  "",
  "Para crear una, abre un producto en cualquiera de las tres webs y pulsa «Avísame por Telegram».",
  "",
  "/alertas: ver las que tienes",
  "/borrar: borrarlas todas",
].join("\n");

export async function atenderMensaje(m: Mensaje): Promise<void> {
  if (m.chat.type !== "private") return;
  const texto = (m.text ?? "").trim();
  const responder = (text: string) => bot("sendMessage", { chat_id: m.chat.id, text, link_preview_options: { is_disabled: true } });

  const inicio = texto.match(/^\/start(?:@\w+)?\s+(\S+)$/)?.[1];
  if (inicio && UUID.test(inicio)) {
    const a = await activarTelegram(inicio, m.chat.id);
    if (a === "maximo") await responder(`Ya tienes ${MAX_POR_PERSONA} alertas, el máximo. Borra alguna en /alertas y vuelve a probar.`);
    else if (!a) await responder("Esta alerta ya no es válida. Vuelve al producto y pulsa otra vez «Avísame por Telegram».");
    else await responder(`Hecho. Te escribo aquí ${cuando(a)}. Es un solo mensaje por alerta, y miro los precios varias veces al día.\n\n/alertas: ver las que tienes\n/borrar: borrarlas todas`);
    return;
  }
  const una = texto.match(/^\/borrar_(\d+)/)?.[1];
  if (una) {
    await responder((await borrarDeChat(m.chat.id, Number(una))) ? "Alerta borrada." : "No encuentro esa alerta.");
    return;
  }
  if (/^\/(borrar|stop|baja)\b/i.test(texto)) {
    await borrarDeChat(m.chat.id);
    await responder("Hecho: no te queda ninguna alerta de precio.");
    return;
  }
  if (/^\/alertas\b/i.test(texto)) {
    const lista = await deChat(m.chat.id);
    await responder(
      lista.length
        ? lista.map((a) => `${WEBS[a.web].nombre}, producto ${a.asin}: ${cuando(a)}.\n/borrar_${a.id}`).join("\n\n")
        : "No tienes ninguna alerta de precio activa.",
    );
    return;
  }
  await responder(AYUDA);
}
