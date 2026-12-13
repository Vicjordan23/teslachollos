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
const bajadas = leer("bajadas.json");
const hoy = new Date();
const haceSiete = new Date(hoy.getTime() - 7 * 864e5).toISOString().slice(0, 10);

// Bajadas de los últimos 7 días con precio revisado reciente, de más a menos porcentaje.
const lista = catalogo
  .filter((c) => bajadas[c.id] && bajadas[c.id].fecha >= haceSiete && c.fecha >= haceSiete && bajadas[c.id].antes > c.precioTienda)
  .map((c) => ({ ...c, antes: bajadas[c.id].antes, pct: Math.round((1 - c.precioTienda / bajadas[c.id].antes) * 100) }))
  .filter((c) => c.pct >= 5)
  .sort((a, b) => b.pct - a.pct)
  .slice(0, 10);

if (lista.length < 3) {
  console.log(`Solo ${lista.length} bajadas esta semana: no se envía.`);
  process.exit(0);
}

const euros = (c) => (c / 100).toLocaleString("es-ES", { style: "currency", currency: "EUR" });
const escapar = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const utm = "utm_source=email&utm_medium=email&utm_campaign=semanal";
const filas = lista
  .map(
    (c) =>
      `<tr><td style="padding:8px 0;border-bottom:1px solid #e5e7eb"><a href="${sitio}/chollo/${c.slug}?${utm}" style="color:#111827;font-weight:600;text-decoration:none">${escapar(c.titulo)}</a><br>` +
      `<span style="color:#16a34a;font-weight:700">${euros(c.precioTienda)}</span> <span style="color:#6b7280;text-decoration:line-through">${euros(c.antes)}</span> <span style="color:#dc2626">−${c.pct} %</span></td></tr>`,
  )
  .join("");

function html(token) {
  const baja = `${sitio}/api/baja?t=${token}`;
  return `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;color:#111827">
<h1 style="font-size:20px">Las bajadas de precio de la semana para tu Tesla</h1>
<p>Estos accesorios para Model 3 y Model Y cuestan hoy menos que la semana pasada en Amazon.es. Los precios cambian rápido: confírmalo en la tienda antes de comprar.</p>
<table style="width:100%;border-collapse:collapse">${filas}</table>
<p><a href="${sitio}/bajadas-de-precio?${utm}">Ver todas las bajadas</a> · <a href="${sitio}/chollos-tesla-esta-semana?${utm}">Chollos de esta semana</a></p>
<p style="color:#6b7280;font-size:12px">Recibes este email porque te apuntaste en chollesla.es. En calidad de Afiliado de Amazon, Chollesla obtiene ingresos por las compras adscritas que cumplen los requisitos. <a href="${baja}">Darme de baja</a>.</p>
</div>`;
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
