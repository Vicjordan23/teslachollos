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

const utm = "utm_source=email&utm_medium=email&utm_campaign=alertas";
/** Foto de Amazon en 300 px (como en el email semanal); vacía si no hay. */
const fotoDe = (c) => (c.foto ? String(c.foto).replace(/\._[A-Z0-9,_]+_\./, "._AC_SL300_.") : "");
const corto = (t) => (t.length > 80 ? t.slice(0, 77) + "…" : t);

/** Asunto y HTML del correo de alertas para una lista de chollos. Mismo diseño que el email semanal. */
export function componerCorreo(sitio, lista) {
  const filas = lista
    .map((c) => {
      const url = `${enlaceChollo(sitio, c)}?${utm}`;
      const foto = fotoDe(c);
      return (
        `<tr><td style="padding:14px 0;border-bottom:1px solid #e5e7eb"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>` +
        `<td width="104" valign="top" style="padding-right:14px">${
          foto ? `<a href="${url}"><img src="${escapar(foto)}" width="104" height="104" alt="" style="display:block;width:104px;height:104px;object-fit:contain;background:#ffffff;border-radius:8px;border:1px solid #e5e7eb"></a>` : ""
        }</td>` +
        `<td valign="top"><a href="${url}" style="color:#111827;font-size:15px;line-height:20px;font-weight:600;text-decoration:none">${escapar(corto(c.titulo))}</a>` +
        `<div style="margin:6px 0 10px"><span style="color:#15803d;font-size:20px;font-weight:800">${c.desde ? "Desde " : ""}${escapar(formatoEuros(c.precio_final))}</span></div>` +
        `<a href="${url}" style="display:inline-block;background:#ff3d1f;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;border-radius:6px;padding:9px 16px">Ver el producto</a>` +
        `</td></tr></table></td></tr>`
      );
    })
    .join("");
  const cuantas = lista.length === 1 ? "una novedad que encaja" : `${lista.length} novedades que encajan`;
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;padding:0;background:#f3f4f6">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6"><tr><td align="center" style="padding:16px 8px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#111827">
<tr><td style="background:#111827;padding:18px 24px"><a href="${sitio}/?${utm}" style="color:#ffffff;font-size:22px;font-weight:800;letter-spacing:2px;text-decoration:none">CHOLLESLA</a></td></tr>
<tr><td style="padding:24px 24px 8px"><p style="margin:0;font-size:16px;line-height:24px;color:#374151">Hola: hay ${cuantas} con tus alertas.</p></td></tr>
<tr><td style="padding:0 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${filas}</table></td></tr>
<tr><td style="background:#f9fafb;padding:16px 24px;font-size:12px;line-height:18px;color:#6b7280">Recibes este email porque creaste alertas en Chollesla. Puedes borrarlas en <a href="${sitio}/alertas" style="color:#6b7280">${sitio.replace(/^https:\/\//, "")}/alertas</a>. En calidad de Afiliado de Amazon, Chollesla obtiene ingresos por las compras adscritas que cumplen los requisitos.</td></tr>
</table></td></tr></table></body></html>`;
  // «Novedades», no «chollos»: la alerta no comprueba que haya descuento real (decidido por Vic el 14/12/2026).
  const asunto = `Chollesla: ${lista.length === 1 ? "1 novedad que encaja" : `${lista.length} novedades que encajan`} con tus alertas`;
  return { asunto, html };
}
