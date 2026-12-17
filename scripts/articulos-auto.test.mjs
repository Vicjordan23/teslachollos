// Comprobaciones de los artículos automáticos (scripts/articulos-auto.mjs). Ejecutar: npm run test:scripts
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { clon, comparativasEscritas, construirGuia, elegirPropuesta, grupoComparable, propuestasPropias, validarGuia } from "./lib/articulos-auto.mjs";

const p = (slug, tipo, extra = {}) => ({ slug, tipo, id: slug.toUpperCase(), titulo: slug, descripcion: "", modelos: "Model Y 2025-2026", categoria: "organizacion", puntos: [], ...extra });

test("solo compara productos del mismo tipo", () => {
  assert.deepEqual(grupoComparable([p("rejilla", "rejillas"), p("funda", "fundas-asiento")]), []);
  assert.deepEqual(grupoComparable([p("a", "consola"), p("b", "consola"), p("c", "otro")]).map((x) => x.slug), ["a", "b"]);
  // mismo tipo pero para coches distintos: no se comparan
  assert.deepEqual(grupoComparable([p("y", "maletero", { modelos: "Model Y Juniper" }), p("tres", "maletero", { modelos: "Model 3 Highland" })]), []);
});

test("salta las propuestas absurdas y las ya descartadas", () => {
  const catalogo = [p("rejilla", "rejillas"), p("funda", "fundas"), p("a", "consola"), p("b", "consola"), p("c", "consola")];
  const cola = [
    { que: "Comparativa", nombre: "x", slugs: ["rejilla", "funda"] },
    { que: "Comparativa", nombre: "y", slugs: ["a", "b"] },
    { que: "Comparativa", nombre: "z", slugs: ["a", "c"] },
  ];
  const r = elegirPropuesta(cola, catalogo, { "a|b": { motivo: "ya" } });
  assert.equal(r.propuesta.nombre, "z");
  assert.equal(r.saltadas.length, 1);
  // con un PR abierto que ya compara a y c, no hay nada que escribir
  assert.equal(elegirPropuesta(cola, catalogo, { "a|b": {} }, 'slugs: ["a", "c"]').propuesta, null);
});

const buena = {
  publicar: true, motivo: "", slug: "organizador-consola-a-o-b-comparativa", titulo: "Organizador de consola Tesla: A o B",
  h1: "Organizadores de consola para Tesla: A o B", descripcion: "Comparamos dos organizadores de consola para el Model Y de 2025-2026: qué ordena cada uno y para quién encaja mejor.",
  resumen: "Dos organizadores, cara a cara.", intro: ["Uno.", "En corto: depende."], slugs: ["a", "b"], nombres: ["A", "B"],
  filas: [["Qué es", "Caja", "Bandeja"], ["Material", "Flocado", "No consta"], ["Para quién", "Orden", "Huecos"]], tituloLista: "",
  comoElegir: ["Mira tu año.", "Mide el hueco.", "Piensa qué guardas."], preguntas: [{ pregunta: "¿Vale para 2025?", respuesta: "Sí, según la ficha." }],
};
const contexto = { productos: [p("a", "consola"), p("b", "consola")], fuente: "Model Y 2025-2026", slugsUsados: new Set(["ya-existe"]) };

test("una guía con datos de ficha pasa", () => {
  assert.deepEqual(validarGuia(buena, contexto), []);
});

test("rechaza precios, números inventados, pruebas y puntuaciones", () => {
  const mala = { ...buena, intro: ["Cuesta 20 €.", "Lo hemos probado 3 semanas.", "Nota: 9/10."] };
  const errores = validarGuia(mala, contexto).join("\n");
  assert.match(errores, /precios/);
  assert.match(errores, /no hemos probado/);
  assert.match(errores, /puntuaciones/);
  assert.match(errores, /el número 20 no sale/);
  assert.ok(validarGuia({ ...buena, intro: ["No hemos probado ninguno.", "No lo hemos probado."] }, contexto).length === 0);
});

test("rechaza slugs repetidos, productos de fuera y tablas mal formadas", () => {
  assert.match(validarGuia({ ...buena, slug: "ya-existe" }, contexto).join(), /ya hay una guía/);
  assert.match(validarGuia({ ...buena, slugs: ["a", "z"] }, contexto).join(), /fuera de la propuesta/);
  assert.match(validarGuia({ ...buena, filas: [["x", "1"], ...buena.filas] }, contexto).join(), /columnas/);
});

test("la guía construida lleva aviso, comparativa y bloque de su categoría", () => {
  const g = construirGuia(buena, { productos: contexto.productos, nombreCategoria: () => "Organización", fecha: "2026-12-16" });
  assert.match(g.aviso, /No hemos probado estos productos.*16 de diciembre de 2026/);
  assert.deepEqual(g.comparativa.slugs, ["a", "b"]);
  assert.deepEqual(g.bloques, [{ titulo: "Más organización para Tesla", categoria: "organizacion" }]);
});

test("las guías automáticas publicadas son válidas y tienen la tabla bien formada", () => {
  const auto = JSON.parse(readFileSync(new URL("../apps/web/src/datos/guias-auto.json", import.meta.url), "utf8"));
  const vistos = new Set();
  for (const g of auto) {
    assert.ok(!vistos.has(g.slug), `slug repetido ${g.slug}`);
    vistos.add(g.slug);
    assert.ok(g.aviso.startsWith("No hemos probado"));
    for (const f of g.comparativa.filas) assert.equal(f.length, g.comparativa.slugs.length + 1);
  }
});

const cat = (slug, tipo, titulo, precioTienda, extra = {}) => p(slug, tipo, { titulo, precioTienda, puntos: ["a", "b", "c", "d"], ...extra });

test("propuestas propias: una comparativa por tipo y modelo que aún no existe, sin repetir productos", () => {
  const catalogo = [
    cat("a", "alfombrillas", "Alfombrillas TPE Acme para Tesla Model Y Juniper impermeables", 5000),
    cat("b", "alfombrillas", "Goma Zeta juego delantero completo Model Y", 6000),
    cat("c", "alfombrillas", "Moqueta premium bordada Gamma Model Y", 30000),
    cat("d", "otros", "Cosa rara Model Y", 1000),
    cat("e", "otros", "Otra cosa Model Y", 1000),
  ];
  const { propuestas } = propuestasPropias(catalogo, "");
  assert.equal(propuestas.length, 1); // «otros» mezcla cosas distintas: no se compara
  assert.deepEqual(propuestas[0].slugs.sort(), ["a", "b", "c"]);
  // ya hay una comparativa con 2 de esos productos: nada que proponer
  assert.equal(propuestasPropias(catalogo, 'slugs: ["a", "c"]').propuestas.length, 0);
  assert.deepEqual(comparativasEscritas('{"slugs": ["x", "y"]} slugs: ["z"]'), [["x", "y"], ["z"]]);
});

test("propuestas propias: sin variantes del mismo producto ni piezas delanteras con traseras", () => {
  assert.ok(clon({ titulo: "Ywooon Alerón para Tesla Model Y 2025 2026 Juniper (Fibra de Carbono Mate)" }, { titulo: "Ywooon Alerón para Tesla Model Y Juniper 2025 2026 (Fibra Carbon Brillante)" }));
  const variantes = [cat("m", "alerones", "Ywooon Alerón Tesla Model Y Juniper carbono mate", 9000), cat("n", "alerones", "Ywooon Alerón Tesla Model Y Juniper carbono brillante", 9000)];
  assert.equal(propuestasPropias(variantes, "").propuestas.length, 0);
  const fundas = [cat("f", "fundas-asiento", "Fundas asientos delanteros Model Y", 9000), cat("t", "fundas-asiento", "Funda asiento trasero Model Y", 9000)];
  assert.equal(propuestasPropias(fundas, "").propuestas.length, 0);
});

test("propuestas propias: análisis solo con ficha completa; las demás se piden", () => {
  const catalogo = [cat("solo", "volantes", "Volante deportivo Model Y", 20000, { id: "B0AAAAAAAA" }), cat("otro", "pedales", "Funda", 100, { id: "B0BBBBBBBB" })];
  const r = propuestasPropias(catalogo, '"otro"', new Set(["B0AAAAAAAA"]));
  assert.deepEqual(r.propuestas.map((x) => x.slugs), [["solo"]]);
  assert.deepEqual(propuestasPropias(catalogo, '"otro"').quiero, ["B0AAAAAAAA"]);
});
