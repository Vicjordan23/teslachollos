// Cuándo salta una alerta «avísame si baja» y cómo es el aviso. Sin red, para poder probarlo.
import { formatoEuros } from "../../packages/core/dist/index.js";

export const WEBS = {
  chollesla: { nombre: "Chollesla", sitio: "https://chollesla.es", color: "#ff3d1f" },
  voltio: { nombre: "Chollo Voltio", sitio: "https://chollovoltio.es", color: "#15803d" },
  brico: { nombre: "Chollobrico", sitio: "https://chollobrico.es", color: "#c2410c" },
};

/** Sin precio objetivo, la bajada mínima que merece un aviso: un 3 % y 50 céntimos. */
export const MIN_PCT = 3;
export const MIN_CENTIMOS = 50;

export function salta(aviso, precio) {
  if (!Number.isInteger(precio) || precio <= 0) return false;
  if (aviso.objetivo) return precio <= aviso.objetivo;
  const baja = aviso.base - precio;
  return baja >= MIN_CENTIMOS && (baja * 100) / aviso.base >= MIN_PCT;
}

const escapar = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const corto = (t, n = 80) => (t.length > n ? t.slice(0, n - 1) + "…" : t);

/** Enlace a nuestra ficha (nunca a Amazon: sus enlaces de afiliado no van en correos ni mensajes privados). */
export const enlace = (web, p, medio) => `${WEBS[web].sitio}/chollo/${p.slug}?utm_source=${medio}&utm_medium=alerta&utm_campaign=avisame-si-baja`;

export function componerTelegram(aviso, p) {
  return {
    id: aviso.id,
    foto: p.foto,
    texto: `📉 Ha bajado: ${corto(p.titulo, 200)}\n\nAhora ${formatoEuros(p.precio)}. Costaba ${formatoEuros(aviso.base)} cuando pediste el aviso.\n\nEl precio puede cambiar en cualquier momento. Esta alerta ya está cerrada.`,
    boton: `Ver en ${WEBS[aviso.web].nombre}`,
    url: enlace(aviso.web, p, "telegram"),
  };
}

/** Un correo por persona y web, con todos sus productos que han bajado: [{ aviso, p }]. */
export function componerCorreo(web, lista) {
  const { nombre, sitio, color } = WEBS[web];
  const baja = `https://chollesla.es/api/avisos-precio/baja?id=${lista[0].aviso.id}&f=${lista[0].aviso.firma}`;
  const filas = lista
    .map(({ aviso, p }) => {
      const url = escapar(enlace(web, p, "email"));
      return (
        `<tr><td style="padding:14px 0;border-bottom:1px solid #e5e7eb"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>` +
        `<td width="104" valign="top" style="padding-right:14px">${p.foto ? `<a href="${url}"><img src="${escapar(p.foto)}" width="104" height="104" alt="" style="display:block;width:104px;height:104px;object-fit:contain;background:#ffffff;border-radius:8px;border:1px solid #e5e7eb"></a>` : ""}</td>` +
        `<td valign="top"><a href="${url}" style="color:#111827;font-size:15px;line-height:20px;font-weight:600;text-decoration:none">${escapar(corto(p.titulo))}</a>` +
        `<div style="margin:6px 0 2px"><span style="color:#15803d;font-size:20px;font-weight:800">${escapar(formatoEuros(p.precio))}</span></div>` +
        `<div style="margin:0 0 10px;font-size:13px;color:#6b7280">Costaba ${escapar(formatoEuros(aviso.base))} cuando pediste el aviso</div>` +
        `<a href="${url}" style="display:inline-block;background:${color};color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;border-radius:6px;padding:9px 16px">Ver el producto</a>` +
        `</td></tr></table></td></tr>`
      );
    })
    .join("");
  const uno = lista.length === 1;
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#f3f4f6">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6"><tr><td align="center" style="padding:16px 8px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#111827">
<tr><td style="background:#111827;padding:18px 24px"><a href="${sitio}/" style="color:#ffffff;font-size:22px;font-weight:800;letter-spacing:2px;text-decoration:none">${escapar(nombre.toUpperCase())}</a></td></tr>
<tr><td style="padding:24px 24px 8px"><p style="margin:0;font-size:16px;line-height:24px;color:#374151">${uno ? "Ha bajado el producto que nos pediste vigilar." : `Han bajado ${lista.length} productos que nos pediste vigilar.`}</p></td></tr>
<tr><td style="padding:0 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${filas}</table></td></tr>
<tr><td style="padding:16px 24px;font-size:13px;line-height:20px;color:#374151">El precio es el de nuestra última revisión y puede cambiar en cualquier momento. ${uno ? "Esta alerta ya está cerrada" : "Estas alertas ya están cerradas"}: si quieres seguir vigilando el precio, crea otra desde la ficha.</td></tr>
<tr><td style="background:#f9fafb;padding:16px 24px;font-size:12px;line-height:18px;color:#6b7280">Recibes este email porque pediste un aviso de bajada de precio en ${escapar(nombre)}. <a href="${escapar(baja)}" style="color:#6b7280">Borrar todas mis alertas de precio</a>. En calidad de Afiliado de Amazon, ${escapar(nombre)} obtiene ingresos por las compras adscritas que cumplen los requisitos.</td></tr>
</table></td></tr></table></body></html>`;
  const asunto = uno ? `Ha bajado a ${formatoEuros(lista[0].p.precio)}: ${corto(lista[0].p.titulo, 60)}` : `Han bajado ${lista.length} productos que vigilas`;
  return { asunto, html, baja };
}
