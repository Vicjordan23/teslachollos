// Envía las alertas «avísame si baja» de Chollesla, Chollo Voltio y Chollobrico. Lo lanza la acción «Avisos de precio».
// Uso: node scripts/avisos-precio.mjs <carpeta de chollovoltio> <carpeta de chollobrico>
// Secretos: SUPABASE_SERVICE_ROLE_KEY (de ella sale la clave de la ruta /api/avisos-precio/envio), RESEND_API_KEY y
// ALERTAS_REMITENTE. PRUEBA_EMAIL manda un solo correo de ejemplo y no toca ninguna alerta.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { componerCorreo, componerTelegram, salta, WEBS } from "./lib/avisos-precio.mjs";

const { SUPABASE_SERVICE_ROLE_KEY: clave, RESEND_API_KEY: resend, ALERTAS_REMITENTE: remitente } = process.env;
const RUTA = `${process.env.AVISOS_SITIO ?? "https://chollesla.es"}/api/avisos-precio/envio`;
if (!clave || !resend || !remitente) {
  console.error("Faltan SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY o ALERTAS_REMITENTE.");
  process.exit(1);
}

const leer = (ruta) => JSON.parse(readFileSync(ruta, "utf8"));
const productos = (lista) => new Map(lista.filter((c) => c.tienda === "amazon").map((c) => [c.id, { slug: c.slug, titulo: c.titulo, foto: c.foto, precio: c.precioTienda }]));

/** Voltio y Brico calculan sus fichas al compilar: se usa su propio conversor para tener los mismos nombres de página. */
async function deRepo(carpeta) {
  const { convertir } = await import(pathToFileURL(resolve(carpeta, "sitio/scripts/importar.mjs")));
  return productos(convertir(leer(join(carpeta, "catalogo.json"))).oficiales);
}
const catalogos = {
  chollesla: productos(leer(new URL("../apps/web/src/datos/oficiales.json", import.meta.url))),
  voltio: await deRepo(process.argv[2]),
  brico: await deRepo(process.argv[3]),
};
for (const [web, c] of Object.entries(catalogos)) if (!c.size) throw new Error(`Catálogo vacío: ${web}`);

const direccion = remitente.match(/<([^>]+)>/)?.[1] ?? remitente;
async function correo(web, para, lista, prefijo = "") {
  const { asunto, html, baja } = componerCorreo(web, lista);
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: `${WEBS[web].nombre} <${direccion}>`,
      to: [para],
      subject: prefijo + asunto,
      html,
      headers: { "List-Unsubscribe": `<${baja}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
    }),
  });
  if (!r.ok) console.error(`::error::Resend ${r.status}: ${await r.text()}`);
  return r.ok;
}

const prueba = process.env.PRUEBA_EMAIL?.trim();
if (prueba) {
  const p = [...catalogos.chollesla.values()][0];
  const aviso = { id: 0, base: Math.round(p.precio * 1.2), firma: "prueba" };
  process.exit((await correo("chollesla", prueba, [{ aviso, p }], "[PRUEBA] ")) ? 0 : 1);
}

const cabeceras = { Authorization: `Bearer ${createHash("sha256").update(`avisos-precio:${clave}`).digest("hex")}`, "Content-Type": "application/json" };
async function hub(cuerpo) {
  const r = await fetch(RUTA, cuerpo ? { method: "POST", headers: cabeceras, body: JSON.stringify(cuerpo) } : { headers: cabeceras });
  if (!r.ok) throw new Error(`${RUTA}: ${r.status} ${(await r.text()).slice(0, 200)}`);
  return r.json();
}

const { avisos, webhook } = await hub();
const saltan = avisos.map((aviso) => ({ aviso, p: catalogos[aviso.web]?.get(aviso.asin) })).filter(({ aviso, p }) => p && salta(aviso, p.precio));

let correos = 0;
let mensajes = 0;
let fallos = 0;
const porPersona = Map.groupBy(saltan.filter((x) => x.aviso.canal === "email"), (x) => `${x.aviso.web} ${x.aviso.email}`);
for (const lista of porPersona.values()) {
  const { web, email } = lista[0].aviso;
  if (await correo(web, email, lista)) {
    await hub({ enviados: lista.map((x) => x.aviso.id) });
    correos++;
  } else fallos++;
}
for (const { aviso, p } of saltan.filter((x) => x.aviso.canal === "telegram")) {
  const r = await hub({ telegram: componerTelegram(aviso, p) });
  if (r.ok) mensajes++;
  else {
    fallos++;
    console.error(`::warning::Telegram: ${r.error}`);
  }
}
// Solo recuentos: el registro de la acción es público.
console.log(`${avisos.length} alertas activas, ${saltan.length} productos han bajado, ${correos} correos y ${mensajes} mensajes de Telegram enviados, ${fallos} fallos. Bot: ${webhook}.`);
if (fallos) process.exitCode = 1;
