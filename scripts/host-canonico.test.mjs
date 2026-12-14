// Test de regresión del sprint de consolidación (14/12/2026): www -> sin www con 301.
// Ejecutar: npm run test:scripts
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { urlCanonica } from "../apps/web/host-canonico.mjs";

test("www redirige a sin www conservando ruta y query (home, guía, categoría, producto, paginación)", () => {
  assert.equal(urlCanonica("https://www.chollesla.es/"), "https://chollesla.es/");
  assert.equal(
    urlCanonica("https://www.chollesla.es/guias/regalos-para-quien-tiene-un-tesla"),
    "https://chollesla.es/guias/regalos-para-quien-tiene-un-tesla",
  );
  assert.equal(urlCanonica("https://www.chollesla.es/categoria/carga"), "https://chollesla.es/categoria/carga");
  assert.equal(
    urlCanonica("https://www.chollesla.es/chollo/alfombrillas-3w?utm_source=telegram"),
    "https://chollesla.es/chollo/alfombrillas-3w?utm_source=telegram",
  );
  assert.equal(urlCanonica("https://www.chollesla.es/pagina/4"), "https://chollesla.es/pagina/4");
  assert.equal(urlCanonica("http://www.chollesla.es/guias"), "https://chollesla.es/guias");
});

test("sin www y otros hosts no se tocan", () => {
  assert.equal(urlCanonica("https://chollesla.es/guias"), null);
  assert.equal(urlCanonica("https://chollesla.victor-martin-juanas.workers.dev/guias"), null);
  assert.equal(urlCanonica("https://www.amazon.es/dp/B000000000"), null);
});

test("el Worker aplica la redirección 301 antes que OpenNext", () => {
  const worker = readFileSync(new URL("../apps/web/worker.mjs", import.meta.url), "utf8");
  assert.match(worker, /urlCanonica\(original\.url\)/);
  assert.match(worker, /Response\.redirect\(canonica, 301\)/);
  assert.ok(worker.indexOf("urlCanonica") < worker.indexOf("opennext.fetch"));
});

test("la paginación es noindex,follow con canonical propio y no entra en el sitemap", () => {
  for (const ruta of [
    "../apps/web/src/app/pagina/[n]/page.tsx",
    "../apps/web/src/app/categoria/[categoria]/pagina/[n]/page.tsx",
    "../apps/web/src/app/modelo/[modelo]/pagina/[n]/page.tsx",
  ]) {
    const codigo = readFileSync(new URL(ruta, import.meta.url), "utf8");
    assert.match(codigo, /noindex: true/, ruta);
    assert.match(codigo, /ruta: `[^`]*\/pagina\/\$\{/, ruta);
  }
  const sitemap = readFileSync(new URL("../apps/web/src/app/sitemap.ts", import.meta.url), "utf8");
  assert.ok(!sitemap.includes("/pagina/"), "el sitemap no debe listar paginación");
  for (const fuera of ["/aviso-legal", "/privacidad", "/cookies", "/condiciones", "/buscar", "/admin", "/cuenta", "/auth"]) {
    assert.ok(!sitemap.includes(`\${SITIO}${fuera}`), `el sitemap no debe listar ${fuera}`);
  }
});

test("hreflang es/en/x-default recíproco entre comparativas y /en", () => {
  const seo = readFileSync(new URL("../apps/web/src/lib/seo.ts", import.meta.url), "utf8");
  assert.match(seo, /"es-ES": es, en: p\.ingles, "x-default": es/);
  const en = readFileSync(new URL("../apps/web/src/app/en/[slug]/page.tsx", import.meta.url), "utf8");
  assert.match(en, /ingles: `\/en\/\$\{g\.slug\}`, espanol: `\/comparativas\/\$\{id\}`/);
  const es = readFileSync(new URL("../apps/web/src/app/comparativas/[tipo]/page.tsx", import.meta.url), "utf8");
  assert.match(es, /ingles: rutaEn\(c\.id\)/);
});
