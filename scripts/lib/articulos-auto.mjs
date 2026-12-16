// Artículos automáticos a partir de «Qué crear ahora» (/api/cola). Funciones puras: se prueban en articulos-auto.test.mjs.
// 16/12/2026 (Vic): las propuestas se convierten solas en comparativas o análisis, sin tareas en el PC.

/** Clave estable de una propuesta (para no volver a intentar las descartadas). */
export const clavePropuesta = (slugs) => [...slugs].sort().join("|");

/** Modelos de Tesla que nombra la ficha (sin ninguno = universal, vale para todos). */
export function modelos(p) {
  const m = new Set([...`${p.modelos ?? ""} ${p.titulo ?? ""}`.matchAll(/Model\s*([3YSX])\b/gi)].map((x) => x[1].toUpperCase()));
  return m.size ? m : new Set(["3", "Y", "S", "X"]);
}

/**
 * Productos de la propuesta que se pueden comparar de verdad: los del mismo `tipo` del catálogo (organizadores-consola,
 * alfombrillas-suelo...). Si ninguno comparte tipo, no hay comparativa (así no se comparan rejillas con fundas de asiento).
 */
export function grupoComparable(productos) {
  const porTipo = new Map();
  for (const p of productos) {
    if (!p?.tipo) continue;
    porTipo.set(p.tipo, [...(porTipo.get(p.tipo) ?? []), p]);
  }
  // Además, que valgan para el mismo coche: no se compara una alfombrilla de Model Y con una de Model 3.
  const grupos = [...porTipo.values()].flatMap((g) => ["3", "Y", "S", "X"].map((m) => g.filter((p) => modelos(p).has(m))));
  return grupos.filter((g) => g.length >= 2).sort((a, b) => b.length - a.length)[0]?.slice(0, 4) ?? [];
}

/** Primera propuesta que se puede escribir hoy, con sus productos del catálogo. null si no hay ninguna. `enCurso`: diffs de los PR abiertos. */
export function elegirPropuesta(cola, catalogo, descartadas, enCurso = "") {
  const porSlug = new Map(catalogo.map((c) => [c.slug, c]));
  const saltadas = [];
  for (const p of cola) {
    const clave = clavePropuesta(p.slugs);
    if (descartadas[clave]) continue;
    // ya hay un PR abierto que escribe sobre estos productos (por ejemplo, una comparativa a mano pendiente de visto bueno)
    if (p.slugs.filter((s) => enCurso.includes(`"${s}"`)).length >= Math.min(2, p.slugs.length)) continue;
    const productos = p.slugs.map((s) => porSlug.get(s)).filter(Boolean);
    if (p.que === "Comparativa") {
      const grupo = grupoComparable(productos);
      if (grupo.length < 2) {
        saltadas.push({ clave, motivo: "Productos de tipos distintos: no tiene sentido compararlos." });
        continue;
      }
      return { propuesta: p, clave, tipo: "comparativa", productos: grupo, saltadas };
    }
    if (productos.length === 1) return { propuesta: p, clave, tipo: "analisis", productos, saltadas };
    saltadas.push({ clave, motivo: "El producto ya no está en el catálogo." });
  }
  return { propuesta: null, saltadas };
}

/** Texto de un producto con todo lo que se sabe de su ficha (lo único que el redactor puede usar). */
export function fichaTexto(p, ficha) {
  const puntos = ficha?.puntos?.length ? ficha.puntos : p.puntos ?? [];
  return [
    `slug: ${p.slug}`,
    `título en la tienda: ${ficha?.titulo || p.titulo}`,
    `título corto: ${p.titulo}`,
    `descripción: ${p.descripcion}`,
    `modelos compatibles: ${p.modelos}`,
    "características que declara el vendedor:",
    ...puntos.map((x) => `- ${x}`),
  ].join("\n");
}

const NUMERO = /\d+(?:[.,]\d+)?/g;
const PROHIBIDO = [
  [/€|\beuros?\b/i, "no pongas precios (los pinta la página con el catálogo)"],
  [/(?<!no (?:l[oa]s? )?)\b(hemos probado|hemos usado|probamos|nuestra prueba|en nuestras pruebas)\b/i, "no hemos probado nada"],
  [/\/\s*10\b|\bestrellas\b|\bpuntuaci[oó]n\b|\bnota de\b/i, "sin puntuaciones"],
  [/\b(el mejor del mercado|imprescindible absoluto|garantizad[oa])\b/i, "sin superlativos que no salen de la ficha"],
  [/https?:\/\//i, "sin enlaces en el texto"],
];

function textos(guia) {
  return [guia.titulo, guia.h1, guia.descripcion, guia.resumen, ...guia.intro, ...guia.nombres, ...guia.filas.flat(), ...guia.comoElegir,
    guia.tituloLista ?? "", ...guia.preguntas.flatMap((q) => [q.pregunta, q.respuesta])];
}

/** Lista de problemas (vacía si la guía se puede publicar). */
export function validarGuia(guia, { productos, fuente, slugsUsados }) {
  const errores = [];
  const slugs = productos.map((p) => p.slug);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(guia.slug) || guia.slug.length > 90) errores.push(`slug no válido: ${guia.slug}`);
  if (slugsUsados.has(guia.slug)) errores.push(`ya hay una guía con el slug ${guia.slug}`);
  if (guia.slugs.some((s) => !slugs.includes(s))) errores.push("slugs fuera de la propuesta");
  if (new Set(guia.slugs).size !== guia.slugs.length) errores.push("slugs repetidos");
  if (guia.slugs.length < Math.min(2, slugs.length)) errores.push("una comparativa necesita al menos 2 productos");
  if (guia.nombres.length !== guia.slugs.length) errores.push("hace falta un nombre por producto");
  if (guia.filas.length < 3 || guia.filas.length > 8) errores.push("la tabla debe tener de 3 a 8 filas");
  for (const f of guia.filas) if (f.length !== guia.slugs.length + 1) errores.push(`fila con columnas de más o de menos: ${f[0]}`);
  if (guia.titulo.length > 75) errores.push("título de más de 75 caracteres");
  if (guia.descripcion.length < 80 || guia.descripcion.length > 170) errores.push("descripción fuera de 80-170 caracteres");
  if (guia.intro.length < 1 || guia.intro.length > 3) errores.push("intro de 1 a 3 párrafos");
  if (guia.comoElegir.length < 3) errores.push("al menos 3 consejos en comoElegir");
  if (guia.preguntas.length < 1 || guia.preguntas.length > 4) errores.push("de 1 a 4 preguntas");
  const conocidos = new Set(fuente.match(NUMERO) ?? []);
  for (const t of textos(guia)) {
    for (const [re, motivo] of PROHIBIDO) if (re.test(t)) errores.push(`${motivo}: «${t.slice(0, 80)}»`);
    for (const n of t.match(NUMERO) ?? []) if (!conocidos.has(n)) errores.push(`el número ${n} no sale de las fichas: «${t.slice(0, 80)}»`);
  }
  return [...new Set(errores)];
}

/** Guía lista para `guias-auto.json` (mismo formato que `Guia` de apps/web/src/lib/guias.ts). */
export function construirGuia(guia, { productos, nombreCategoria, fecha }) {
  const categoria = productos[0].categoria;
  const dia = new Date(`${fecha}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return {
    slug: guia.slug,
    titulo: guia.titulo,
    h1: guia.h1,
    descripcion: guia.descripcion,
    resumen: guia.resumen,
    intro: guia.intro,
    aviso: `No hemos probado ${guia.slugs.length > 1 ? "estos productos" : "este producto"}: las características son las que declara cada vendedor en su ficha (consultada el ${dia}). El precio es el último revisado en nuestro catálogo.`,
    comparativa: { slugs: guia.slugs, nombres: guia.nombres, filas: guia.filas },
    ...(guia.tituloLista ? { tituloLista: guia.tituloLista } : {}),
    comoElegir: guia.comoElegir,
    bloques: [{ titulo: `Más ${nombreCategoria(categoria).toLowerCase()} para Tesla`, categoria }],
    preguntas: guia.preguntas,
    creada: fecha,
  };
}
