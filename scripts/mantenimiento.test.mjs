import { test } from "node:test";
import assert from "node:assert/strict";
import { calendarioIcs, citasDe, mesesRotacion, proximas, sumarMeses } from "../apps/web/src/lib/mantenimiento.ts";

const coche = { matricula: "2024-03-31", kmAnuales: 20000, hepa: false, sal: false };
const HOY = "2026-12-23";

test("sumar meses no se salta de mes", () => {
  assert.equal(sumarMeses("2024-01-31", 1), "2024-02-29");
  assert.equal(sumarMeses("2025-12-15", 1), "2026-01-15");
  assert.equal(mesesRotacion(20000), 6);
  assert.equal(mesesRotacion(5000), 24);
});

test("lo próximo de cada tarea cae en el futuro y en su plazo", () => {
  const p = Object.fromEntries(proximas(citasDe(coche, HOY)).map((c) => [c.tarea.id, c.fecha]));
  assert.deepEqual(p, { neumaticos: "2027-03-31", escobillas: "2027-03-31", filtro: "2028-03-31", frenos: "2028-03-31", itv: "2028-03-31" });
  const hepa = proximas(citasDe({ ...coche, hepa: true, sal: true }, HOY));
  assert.equal(hepa.find((c) => c.tarea.id === "filtro").fecha, "2027-03-31");
  assert.ok(hepa.some((c) => c.tarea.id === "pinzas"));
});

test("la ITV pasa a ser anual a los 10 años", () => {
  const itv = citasDe({ ...coche, matricula: "2019-06-01" }, HOY).filter((c) => c.tarea.id === "itv").map((c) => c.fecha.slice(0, 4));
  assert.deepEqual(itv, ["2027", "2029", "2030", "2031"]);
});

test("el .ics cumple el formato: líneas cortas, CRLF y un evento por cita", () => {
  const citas = citasDe(coche, HOY);
  const ics = calendarioIcs(citas, "https://chollesla.com", new Date("2026-12-23T08:00:00Z"));
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\nVERSION:2.0"));
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, citas.length);
  for (const l of ics.split("\r\n")) assert.ok(Buffer.byteLength(l) <= 75, l);
  assert.match(ics, /DTSTART;VALUE=DATE:20270331\r\nDTEND;VALUE=DATE:20270401/);
});
