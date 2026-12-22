// Email semanal de chollos (viernes). Lo ejecuta la acción «Email semanal».
// Secretos: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, ALERTAS_REMITENTE y la variable SITIO.
// Sin RESEND_API_KEY o sin remitente no envía nada (solo cuenta suscriptores y chollos).
// Regla de Amazon: sus enlaces de afiliado no van en emails; el email enlaza a nuestras fichas y páginas.
// Uso: node scripts/enviar-semanal.mjs [--prueba email@ejemplo.com]  (con --prueba solo envía a esa dirección)
import { readFileSync } from "node:fs";

const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
const clave = process.env.SUPABASE_SERVICE_ROLE_KEY;
const resend = process.env.RESEND_API_KEY;
const remitente = process.env.ALERTAS_REMITENTE;
const sitio = (process.env.SITIO ?? "https://chollesla.es").replace(/\/+$/, "");
const i = process.argv.indexOf("--prueba");
const prueba = i > 0 ? process.argv[i + 1] : null;
if (!url || !clave) {
  console.error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}
const cab = { apikey: clave, Authorization: `Bearer ${clave}`, "Content-Type": "application/json" };

const leer = (ruta) => JSON.parse(readFileSync(new URL(`../apps/web/src/datos/${ruta}`, import.meta.url), "utf8"));
const catalogo = leer("oficiales.json").filter((c) => c.tienda === "amazon");
const stock = leer("stock.json");
const haceSiete = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);

// Rebajas que muestra Amazon hoy (precio anterior o recomendado de su API), de más a menos porcentaje. Sin historial propio.
const lista = catalogo
  .filter((c) => stock.f >= c.fecha && c.fecha >= haceSiete && stock.items[c.id]?.ref?.p > c.precioTienda)
  .map((c) => ({ ...c, antes: stock.items[c.id].ref.p, pct: Math.round((1 - c.precioTienda / stock.items[c.id].ref.p) * 100) }))
  .filter((c) => c.pct >= 5)
  .sort((a, b) => b.pct - a.pct)
  .slice(0, 10);

if (lista.length < 3) {
  console.log(`Solo ${lista.length} rebajas esta semana: no se envía.`);
  process.exit(0);
}

const euros = (c) => (c / 100).toLocaleString("es-ES", { style: "currency", currency: "EUR" });
const escapar = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const utm = "utm_source=email&utm_medium=email&utm_campaign=semanal";
const lista8 = lista.slice(0, 8);
const fotoDe = (c) => (c.foto ? String(c.foto).replace(/\._[A-Z0-9,_]+_\./, "._AC_SL300_.") : "");
const filas = lista8
  .map((c) => {
    const url = `${sitio}/chollo/${c.slug}?${utm}`;
    const foto = fotoDe(c);
    return (
      `<tr><td style="padding:14px 0;border-bottom:1px solid #e5e7eb"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>` +
      `<td width="104" valign="top" style="padding-right:14px">${
        foto ? `<a href="${url}"><img src="${escapar(foto)}" width="104" height="104" alt="" style="display:block;width:104px;height:104px;object-fit:contain;background:#ffffff;border-radius:8px;border:1px solid #e5e7eb"></a>` : ""
      }</td>` +
      `<td valign="top"><a href="${url}" style="color:#111827;font-size:15px;line-height:20px;font-weight:600;text-decoration:none">${escapar(c.titulo.length > 80 ? c.titulo.slice(0, 77) + "…" : c.titulo)}</a>` +
      `<div style="margin:6px 0 10px"><span style="color:#15803d;font-size:20px;font-weight:800">${euros(c.precioTienda)}</span> ` +
      `<span style="color:#6b7280;font-size:13px;text-decoration:line-through">${euros(c.antes)}</span> ` +
      `<span style="background:#dc2626;color:#ffffff;font-size:12px;font-weight:700;border-radius:4px;padding:2px 6px">−${c.pct} %</span></div>` +
      `<a href="${url}" style="display:inline-block;background:#ff3d1f;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;border-radius:6px;padding:9px 16px">Ver el chollo</a>` +
      `</td></tr></table></td></tr>`
    );
  })
  .join("");

function html(token) {
  const baja = `${sitio}/api/baja?t=${token}`;
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;padding:0;background:#f3f4f6">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6"><tr><td align="center" style="padding:16px 8px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#111827">
<tr><td style="background:#111827;padding:18px 24px"><a href="${sitio}/?${utm}" style="color:#ffffff;font-size:22px;font-weight:800;letter-spacing:2px;text-decoration:none">CHOLLESLA</a></td></tr>
<tr><td style="padding:24px 24px 8px"><h1 style="margin:0 0 8px;font-size:22px;line-height:28px">Las rebajas de la semana para tu Tesla</h1>
<p style="margin:0;font-size:15px;line-height:22px;color:#374151">${lista8.length} accesorios para Model 3 y Model Y rebajados en Amazon.es sobre el precio anterior o recomendado que muestra la tienda. Los precios cambian rápido: confírmalo en la tienda antes de comprar.</p></td></tr>
<tr><td style="padding:0 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${filas}</table></td></tr>
<tr><td align="center" style="padding:24px"><a href="${sitio}/bajadas-de-precio?${utm}" style="display:inline-block;border:2px solid #111827;color:#111827;font-size:14px;font-weight:700;text-decoration:none;border-radius:6px;padding:10px 18px">Ver todas las bajadas</a>
<div style="margin-top:12px;font-size:14px"><a href="${sitio}/chollos-tesla-esta-semana?${utm}" style="color:#374151">Chollos de esta semana</a> · <a href="${sitio}/calculadora-coste-carga-tesla?${utm}" style="color:#374151">Calculadora de carga</a></div></td></tr>
<tr><td style="background:#f9fafb;padding:16px 24px;font-size:12px;line-height:18px;color:#6b7280">Recibes este email porque te apuntaste en chollesla.es. En calidad de Afiliado de Amazon, Chollesla obtiene ingresos por las compras adscritas que cumplen los requisitos. <a href="${baja}" style="color:#6b7280">Darme de baja</a>.</td></tr>
</table></td></tr></table></body></html>`;
}

const asunto = `Chollos Tesla de la semana: hasta −${lista[0].pct} % en ${lista[0].titulo.slice(0, 40)}`;
let destinos;
if (prueba) {
  destinos = [{ email: prueba, token: "00000000-0000-0000-0000-000000000000" }];
} else {
  const r = await fetch(`${url}/rest/v1/suscriptores_email?select=id,email,token&baja=is.null&limit=10000`, { headers: cab });
  if (!r.ok) {
    console.error(`Supabase ${r.status}: ${await r.text()}`);
    process.exit(1);
  }
  destinos = await r.json();
}
console.log(`${destinos.length} destinatarios, ${lista.length} bajadas. Asunto: ${asunto}`);
if (!resend || !remitente) {
  // Fallar con ruido: un «verde» sin enviar nada engaña (pasó el 13/12/2026 con los secretos sin crear).
  console.error("::error::Faltan los secretos RESEND_API_KEY y/o ALERTAS_REMITENTE en Settings > Secrets and variables > Actions. No se ha enviado nada.");
  process.exit(1);
}

let enviados = 0;
for (const d of destinos) {
  const baja = `${sitio}/api/baja?t=${d.token}`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: remitente,
      to: [d.email],
      subject: asunto,
      html: html(d.token),
      headers: { "List-Unsubscribe": `<${baja}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
    }),
  });
  if (r.ok) {
    enviados++;
    if (d.id) await fetch(`${url}/rest/v1/suscriptores_email?id=eq.${d.id}`, { method: "PATCH", headers: { ...cab, Prefer: "return=minimal" }, body: JSON.stringify({ ultimo_envio: new Date().toISOString() }) });
  } else console.error(`Resend ${r.status}: ${await r.text()}`);
  await new Promise((s) => setTimeout(s, 600)); // Resend limita a unas 2 peticiones por segundo
}
console.log(`${enviados} emails enviados.`);
