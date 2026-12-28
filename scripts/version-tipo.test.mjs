import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

// Node no añade la extensión a los imports relativos de TypeScript.
registerHooks({ resolve: (ruta, contexto, seguir) => seguir(/^\.\/[\w-]+$/.test(ruta) ? `${ruta}.ts` : ruta, contexto) });

const WEB = new URL("../apps/web/src/", import.meta.url);
const leer = (ruta) => readFileSync(new URL(ruta, WEB), "utf8");
const { PAGINAS_TIPO, elegidosDe, restoDe, rutaTipo } = await import(new URL("lib/version-tipo/indice.ts", WEB));
const { TEMAS } = await import(new URL("lib/tu-tesla/indice.ts", WEB));

test("cada página tiene dirección única, título y descripción que caben en Google", () => {
  assert.equal(new Set(PAGINAS_TIPO.map(rutaTipo)).size, PAGINAS_TIPO.length);
  for (const clave of ["titulo", "h1", "descripcion"]) assert.equal(new Set(PAGINAS_TIPO.map((p) => p[clave])).size, PAGINAS_TIPO.length, clave);
  for (const p of PAGINAS_TIPO) {
    const ruta = rutaTipo(p);
    assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(p.titulo.length <= 60, `${ruta}: título de ${p.titulo.length}`);
    assert.ok(p.descripcion.length >= 90 && p.descripcion.length <= 158, `${ruta}: descripción de ${p.descripcion.length}`);
    assert.ok(p.preguntas.length >= 3 && p.respuesta.length >= 1 && p.noVale.length >= 1 && p.elegidos.length >= 1 && p.enlaces.length >= 2, ruta);
    for (const f of p.tabla?.filas ?? []) assert.equal(f.length, p.tabla.cabeceras.length, `${ruta}: ${f[0]}`);
    for (const [id] of p.elegidos) assert.match(id, /^B0[A-Z0-9]{8}$/, ruta);
  }
});

test("ninguna respuesta se copia de una página a otra", () => {
  const vistas = new Map();
  for (const p of PAGINAS_TIPO) {
    for (const texto of [...p.respuesta, ...p.preguntas.map((x) => x.respuesta)]) {
      assert.ok(!vistas.has(texto), `${rutaTipo(p)} repite de ${vistas.get(texto)}: ${texto}`);
      vistas.set(texto, rutaTipo(p));
    }
  }
});

test("los enlaces a otras páginas existen", () => {
  const propias = new Set(PAGINAS_TIPO.map(rutaTipo));
  const temas = new Set(TEMAS.map((t) => t.slug));
  const guias = ["guias", "guias-mejores", "guias-uso", "guias-comparativas", "guias-navidad"].map((f) => leer(`lib/${f}.ts`)).join("\n");
  const hubs = leer("lib/contenido.ts");
  for (const p of PAGINAS_TIPO) {
    assert.ok(hubs.includes(`"${p.version}": {`), `${p.version} sin página de versión`);
    for (const { ruta } of p.enlaces) {
      const [, tipo, id, sub] = ruta.split("/");
      if (sub) assert.ok(propias.has(ruta) && ruta !== rutaTipo(p), `${rutaTipo(p)} -> ${ruta}`);
      else if (tipo === "guias") assert.ok(guias.includes(`slug: "${id}"`), `${rutaTipo(p)} -> ${ruta}`);
      else if (tipo === "tu-tesla") assert.ok(temas.has(id), `${rutaTipo(p)} -> ${ruta}`);
      else if (tipo === "modelo") assert.ok(hubs.includes(`"${id}": {`), ruta);
      else assert.ok(existsSync(fileURLToPath(new URL(`app/${tipo}/page.tsx`, WEB))), `${rutaTipo(p)} -> ${ruta}`);
    }
  }
});

test("los productos elegidos salen en orden y no se repiten en «Más opciones»", () => {
  const pagina = { elegidos: [["B", "b"], ["X", "ya no se vende"], ["A", "a"]], tipos: ["t"], buscar: "bueno", fuera: ["D"] };
  const catalogo = ["A", "B", "C", "D", "E"].map((id) => ({ id, tipo: id === "E" ? "otro" : "t", titulo: "Bueno" }));
  assert.deepEqual(elegidosDe(pagina, catalogo).map((e) => e.producto.id), ["B", "A"]);
  assert.deepEqual(restoDe(pagina, catalogo).map((c) => c.id), ["C"]);
});
