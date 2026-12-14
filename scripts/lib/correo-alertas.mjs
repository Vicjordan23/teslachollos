// Composición del correo de alertas, separada de enviar-alertas.mjs para poder probarla sin red.
import { formatoEuros } from "../../packages/core/dist/index.js";

/** Única dirección válida para los enlaces de los correos. Sin fallback: si no llega, no se envía nada. */
export const SITIO_OFICIAL = "https://chollesla.es";

/** Devuelve SITIO sin barra final o lanza un error claro si falta o no es https://chollesla.es. */
export function validarSitio(valor) {
  const sitio = String(valor ?? "").trim().replace(/\/+$/, "");
  if (!sitio) {
    throw new Error(`Falta la variable SITIO. Créala en GitHub → Settings → Secrets and variables → Actions → Variables con el valor ${SITIO_OFICIAL}. No se envía ningún correo.`);
  }
  if (sitio !== SITIO_OFICIAL) {
    throw new Error(`SITIO vale «${sitio}» y debe ser ${SITIO_OFICIAL}. No se envía ningún correo.`);
  }
  return sitio;
}

const escapar = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Enlace a la ficha de un chollo (nunca a Amazon: sus enlaces de afiliado no van en emails). */
export const enlaceChollo = (sitio, c) => `${sitio}/${c.tipo === "oficial" ? "chollo" : "c"}/${c.slug}`;

/** Asunto y HTML del correo de alertas para una lista de chollos. */
export function componerCorreo(sitio, lista) {
  const filas = lista
    .map((c) => `<li style="margin:0 0 10px"><a href="${enlaceChollo(sitio, c)}">${escapar(c.titulo)}</a><br><strong>${c.desde ? "Desde " : ""}${escapar(formatoEuros(c.precio_final))}</strong></li>`)
    .join("");
  const html = `<p>Hola: hay ${lista.length === 1 ? "una novedad que encaja" : `${lista.length} novedades que encajan`} con tus alertas.</p><ul style="padding-left:18px">${filas}</ul><p style="color:#5b6676;font-size:13px">Recibes este email porque creaste alertas en Chollesla. Puedes borrarlas en <a href="${sitio}/alertas">${sitio}/alertas</a>.</p>`;
  // «Novedades», no «chollos»: la alerta no comprueba que haya descuento real (decidido por Vic el 14/12/2026).
  const asunto = `Chollesla: ${lista.length === 1 ? "1 novedad que encaja" : `${lista.length} novedades que encajan`} con tus alertas`;
  return { asunto, html };
}
