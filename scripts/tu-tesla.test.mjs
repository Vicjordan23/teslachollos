import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

// Node no añade la extensión a los imports relativos de TypeScript.
registerHooks({ resolve: (ruta, contexto, seguir) => seguir(/^\.\/[\w-]+$/.test(ruta) ? `${ruta}.ts` : ruta, contexto) });

const WEB = new URL("../apps/web/src/", import.meta.url);
const { TEMAS } = await import(new URL("lib/tu-tesla/indice.ts", WEB));
const { CODIGOS } = await import(new URL("lib/tu-tesla/avisos.ts", WEB));
const { versiones } = JSON.parse(readFileSync(new URL("datos/tesla-versiones.json", WEB), "utf8"));

test("cada tema tiene dirección única, título y descripción que caben en Google", () => {
  for (const clave of ["slug", "titulo", "h1", "descripcion"]) assert.equal(new Set(TEMAS.map((t) => t[clave])).size, TEMAS.length, clave);
  for (const t of TEMAS) {
    assert.match(t.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(t.titulo.length <= 60, `${t.slug}: título de ${t.titulo.length}`);
    assert.ok(t.descripcion.length >= 90 && t.descripcion.length <= 158, `${t.slug}: descripción de ${t.descripcion.length}`);
    assert.ok(t.preguntas.length >= 3 && t.fuentes.length >= 1 && t.respuesta.length >= 1, t.slug);
  }
});

test("los enlaces entre temas y a otras páginas existen", () => {
  const slugs = new Set(TEMAS.map((t) => t.slug));
  const guias = ["guias", "guias-mejores", "guias-uso", "guias-comparativas", "guias-navidad"].map((f) => readFileSync(new URL(`lib/${f}.ts`, WEB), "utf8")).join("\n");
  const secciones = readFileSync(new URL("lib/secciones-datos.ts", WEB), "utf8");
  for (const t of TEMAS) {
    for (const r of t.relacionados) assert.ok(slugs.has(r) && r !== t.slug, `${t.slug} -> ${r}`);
    for (const { ruta } of t.enlaces ?? []) {
      const [, tipo, id] = ruta.split("/");
      if (tipo === "guias") assert.ok(guias.includes(`slug: "${id}"`), ruta);
      else if (tipo === "para") assert.ok(secciones.includes(`slug: "${id}"`), ruta);
      else if (!id) assert.ok(existsSync(fileURLToPath(new URL(`app/${tipo}/page.tsx`, WEB))), ruta);
    }
  }
});

test("las tablas escritas a mano no tienen filas cojas", () => {
  for (const t of TEMAS) for (const x of t.tablas ?? []) for (const f of x.filas ?? []) assert.equal(f.length, x.cabeceras.length, `${t.slug}: ${f[0]}`);
});

test("los datos por versión tienen sentido y ningún código se repite", () => {
  for (const v of versiones) {
    assert.ok(v.real < v.wltp && v.frioAutopista < v.autopista && v.util > 40 && v.util < 90 && v.peso > 1500 && v.peso < 2300, v.fuente);
  }
  const codigos = CODIGOS.flatMap((f) => f.lista.map(([c]) => c));
  assert.equal(new Set(codigos).size, codigos.length);
});
