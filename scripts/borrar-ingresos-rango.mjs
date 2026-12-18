// Borra de ingresos_afiliados todas las filas con fecha entre DESDE y HASTA (ambas incluidas).
// Uso: node scripts/borrar-ingresos-rango.mjs 2026-11-01 2026-11-30 [--prueba]
// Secretos: SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY.
const [desde, hasta] = process.argv.slice(2, 4);
const prueba = process.argv.includes("--prueba");
if (!/^\d{4}-\d{2}-\d{2}$/.test(desde ?? "") || !/^\d{4}-\d{2}-\d{2}$/.test(hasta ?? "") || desde > hasta) {
  console.error("Uso: node scripts/borrar-ingresos-rango.mjs aaaa-mm-dd aaaa-mm-dd [--prueba]");
  process.exit(1);
}
const URL_SB = process.env.SUPABASE_URL?.replace(/\/+$/, "");
const CLAVE = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!URL_SB || !CLAVE) {
  console.error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}
const filtro = `fecha=gte.${desde}&fecha=lte.${hasta}`;
const cab = { apikey: CLAVE, Authorization: `Bearer ${CLAVE}` };
const antes = await fetch(`${URL_SB}/rest/v1/ingresos_afiliados?select=id,fecha,tienda,origen&${filtro}&limit=1000`, { headers: cab });
if (!antes.ok) {
  console.error("Supabase:", antes.status, (await antes.text()).slice(0, 300));
  process.exit(3);
}
const filas = await antes.json();
console.log(`Filas entre ${desde} y ${hasta}: ${filas.length}`);
for (const f of filas) console.log(`  ${f.fecha} ${f.tienda} ${f.origen}`);
if (prueba || !filas.length) process.exit(0);
const r = await fetch(`${URL_SB}/rest/v1/ingresos_afiliados?${filtro}`, { method: "DELETE", headers: { ...cab, Prefer: "return=minimal" } });
if (!r.ok) {
  console.error("Supabase:", r.status, (await r.text()).slice(0, 300));
  process.exit(3);
}
console.log(`Borradas ${filas.length} filas.`);
