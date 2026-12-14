// Envía por email las alertas de chollos nuevos (una vez al día). Lo ejecuta la acción «Enviar alertas».
// Secretos: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, ALERTAS_REMITENTE («Chollesla <alertas@tu-dominio>»)
// y la variable SITIO, que tiene que ser exactamente https://chollesla.es (si falta o es otra, falla sin enviar nada).
// Sin RESEND_API_KEY no envía nada (solo cuenta coincidencias).
// Regla de Amazon: sus enlaces de afiliado no van en emails; los emails enlazan a nuestra ficha.
import { buscar, categoriaDe, modelosDe } from "../packages/core/dist/index.js";
import { componerCorreo, validarSitio } from "./lib/correo-alertas.mjs";

// Primero SITIO: sin fallback, y antes de tocar Supabase o Resend.
let sitio;
try {
  sitio = validarSitio(process.env.SITIO);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}

const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
const clave = process.env.SUPABASE_SERVICE_ROLE_KEY;
const resend = process.env.RESEND_API_KEY;
const remitente = process.env.ALERTAS_REMITENTE;
if (!url || !clave) {
  console.error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}
const cab = { apikey: clave, Authorization: `Bearer ${clave}`, "Content-Type": "application/json" };

async function pedir(ruta, opciones = {}) {
  const r = await fetch(`${url}${ruta}`, { ...opciones, headers: { ...cab, ...opciones.headers } });
  if (!r.ok) throw new Error(`${opciones.method ?? "GET"} ${ruta.split("?")[0]}: ${r.status} ${await r.text()}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null; // return=minimal devuelve 201 sin cuerpo
}

// Modo prueba (PRUEBA_EMAIL): un solo correo con los 12 últimos chollos publicados a esa dirección.
// No lee alertas ni mueve su ventana: la tirada real del día siguiente no cambia.
const prueba = process.env.PRUEBA_EMAIL?.trim();
if (prueba) {
  if (!resend || !remitente) {
    console.error("El modo prueba necesita RESEND_API_KEY y ALERTAS_REMITENTE.");
    process.exit(1);
  }
  const ultimos = await pedir("/rest/v1/chollos_publicos?select=slug,tipo,titulo,foto,precio_final,desde&estado=eq.publicado&order=creado.desc&limit=12");
  const { asunto, html } = componerCorreo(sitio, ultimos);
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: remitente, to: [prueba], subject: `[PRUEBA] ${asunto}`, html }),
  });
  if (!r.ok) {
    console.error(`Resend ${r.status}: ${await r.text()}`);
    process.exit(1);
  }
  console.log(`Correo de prueba enviado con ${ultimos.length} chollos; enlaces a ${sitio}.`);
  process.exit(0);
}

const ahora = new Date().toISOString();
const alertas = await pedir("/rest/v1/alertas?select=id,usuario_id,palabra,modelo,categoria,precio_max,ultimo_aviso&email=eq.true&limit=100000");
if (alertas.length === 0) {
  console.log("No hay alertas.");
  process.exit(0);
}
const desde = alertas.map((a) => a.ultimo_aviso).sort()[0];
const nuevos = await pedir(
  `/rest/v1/chollos_publicos?select=slug,tipo,titulo,descripcion,modelos,foto,precio_final,desde,tienda,creado,categoria&estado=eq.publicado&creado=gt.${encodeURIComponent(desde)}&order=creado.desc&limit=2000`,
);

/** Chollos nuevos que encajan con una alerta. */
function coinciden(a) {
  let lista = nuevos.filter((c) => c.creado > a.ultimo_aviso);
  if (a.palabra) lista = buscar(lista, a.palabra);
  if (a.modelo) lista = lista.filter((c) => modelosDe(c.modelos).includes(a.modelo));
  if (a.categoria) lista = lista.filter((c) => (c.categoria && c.categoria !== "otros" ? c.categoria : categoriaDe(c.titulo, c.descripcion)) === a.categoria);
  if (a.precio_max) lista = lista.filter((c) => c.precio_final <= a.precio_max);
  return lista;
}

const porUsuario = new Map();
for (const a of alertas) {
  for (const c of coinciden(a)) {
    const m = porUsuario.get(a.usuario_id) ?? new Map();
    m.set(c.slug, c);
    porUsuario.set(a.usuario_id, m);
  }
}

let enviados = 0;
for (const [usuario, chollos] of porUsuario) {
  const lista = [...chollos.values()].slice(0, 15);
  if (!resend || !remitente) continue;
  const { email } = await pedir(`/auth/v1/admin/users/${usuario}`);
  if (!email) continue;
  const { asunto, html } = componerCorreo(sitio, lista);
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: remitente, to: [email], subject: asunto, html }),
  });
  if (r.ok) enviados++;
  else console.error(`Resend ${r.status}: ${await r.text()}`);
}

// Avanza la ventana de todas las alertas (aunque no hubiera coincidencias), salvo si no se pudo enviar.
if (resend && remitente) {
  await pedir(`/rest/v1/alertas?email=eq.true&ultimo_aviso=lt.${encodeURIComponent(ahora)}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ ultimo_aviso: ahora }),
  });
}
console.log(`${alertas.length} alertas, ${nuevos.length} chollos nuevos, ${porUsuario.size} usuarios con coincidencias, ${enviados} emails enviados.`);
