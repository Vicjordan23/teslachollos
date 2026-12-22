/** Lo que el bot contesta a quien le escribe por privado: las alertas de precio están retiradas y solo se pueden ver y borrar. */
import { formatoEuros } from "@chollesla/core";
import { borrarDeChat, deChat, WEBS, type Aviso } from "@/lib/avisos-precio";
import { bot } from "@/lib/telegram-bot";

export interface Mensaje {
  chat: { id: number; type: string };
  text?: string;
}

const cuando = (a: Aviso) =>
  a.objetivo ? `cuando costara ${formatoEuros(a.objetivo)} o menos` : `cuando bajara de ${formatoEuros(a.base)}`;

const AYUDA = [
  "Soy el bot de Chollesla, Chollo Voltio y Chollobrico. Las alertas de precio ya no están disponibles y no enviamos avisos.",
  "",
  "Si pediste alguna:",
  "/alertas: ver lo que tenemos guardado",
  "/borrar: borrarlo todo",
].join("\n");

export async function atenderMensaje(m: Mensaje): Promise<void> {
  if (m.chat.type !== "private") return;
  const texto = (m.text ?? "").trim();
  const responder = (text: string) => bot("sendMessage", { chat_id: m.chat.id, text, link_preview_options: { is_disabled: true } });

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
        ? "Ya no enviamos avisos. Esto es lo que tenemos guardado:\n\n" + lista.map((a) => `${WEBS[a.web].nombre}, producto ${a.asin}: ${cuando(a)}.\n/borrar_${a.id}`).join("\n\n")
        : "No tenemos guardada ninguna alerta tuya.",
    );
    return;
  }
  await responder(AYUDA);
}
