// Test de regresión: el correo de alertas solo enlaza a https://chollesla.es (14/12/2026 salió con workers.dev).
// Ejecutar: npm run test:scripts (compila packages/core antes)
import { test } from "node:test";
import assert from "node:assert/strict";
import { SITIO_OFICIAL, componerCorreo, validarSitio } from "./lib/correo-alertas.mjs";

const ejemplo = [
  { slug: "alfombrillas-model-y-juniper", tipo: "oficial", titulo: "Alfombrillas Model Y Juniper", foto: "https://m.media-amazon.com/images/I/abc._AC_SL1500_.jpg", precio_final: 84.99, desde: false },
  { slug: "juego-completo-model-y", tipo: "oficial", titulo: "Juego completo <Model Y> & maletero", precio_final: 334.4, desde: true },
  { slug: "organizador-consola", tipo: "comunidad", titulo: "Organizador de consola", precio_final: 19.9, desde: false },
];

const enlaces = (html) => [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);

test("todos los enlaces del correo van a https://chollesla.es/ y ninguno a workers.dev", () => {
  const { html } = componerCorreo(validarSitio(SITIO_OFICIAL), ejemplo);
  const lista = enlaces(html);
  // Por producto: foto (si hay), título y botón; más la cabecera y /alertas.
  assert.equal(lista.length, 3 * ejemplo.length - 2 + 2);
  for (const e of lista) {
    assert.ok(!e.includes("workers.dev"), `enlace a workers.dev: ${e}`);
    assert.ok(e.startsWith("https://chollesla.es/"), `enlace fuera de chollesla.es: ${e}`);
  }
  assert.ok(!html.includes("workers.dev"));
  assert.ok(lista.includes("https://chollesla.es/alertas"));
  assert.ok(lista.some((e) => e.startsWith("https://chollesla.es/chollo/alfombrillas-model-y-juniper?")));
  assert.ok(lista.some((e) => e.startsWith("https://chollesla.es/c/organizador-consola?")));
});

test("el correo lleva la foto del producto", () => {
  const { html } = componerCorreo(SITIO_OFICIAL, ejemplo);
  assert.ok(html.includes('src="https://m.media-amazon.com/images/I/abc._AC_SL300_.jpg"'));
});

test("el asunto habla de novedades, no de chollos", () => {
  assert.equal(componerCorreo(SITIO_OFICIAL, ejemplo).asunto, "Chollesla: 3 novedades que encajan con tus alertas");
  assert.equal(componerCorreo(SITIO_OFICIAL, ejemplo.slice(0, 1)).asunto, "Chollesla: 1 novedad que encaja con tus alertas");
  assert.ok(!/chollos? nuevos?/.test(componerCorreo(SITIO_OFICIAL, ejemplo).html));
});

test("SITIO con barra final se normaliza", () => {
  assert.equal(validarSitio("https://chollesla.es/"), "https://chollesla.es");
});

test("SITIO vacío o distinto de https://chollesla.es hace fallar antes de enviar", () => {
  for (const malo of [undefined, "", "  ", "https://chollesla.victor-martin-juanas.workers.dev", "http://chollesla.es", "https://www.chollesla.es"]) {
    assert.throws(() => validarSitio(malo), /SITIO/, `debería rechazar ${malo}`);
  }
});
