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

// ---------------------------------------------------------------------------------------------------------------
// 17/12/2026 (Vic): «los que sean necesarios, máximo 5 al día». La cola de «Qué crear ahora» sale de los clics y suele
// estar vacía, así que cuando se acaba se proponen temas propios con el catálogo: primero una comparativa por tipo de
// accesorio y modelo que aún no tenga ninguna, después análisis de productos con ficha completa que no salen en
// ninguna guía. Nunca se mezclan tipos ni modelos y nada se repite (se mira el texto de todas las guías).

/** Tipos del catálogo demasiado genéricos para comparar (mezclan cosas distintas). */
const TIPOS_MEZCLA = new Set(["otros", "exterior", "interior"]);

/** Listas `slugs` de las comparativas ya escritas, sacadas del texto de las guías (los .ts y guias-auto.json). */
export function comparativasEscritas(texto) {
  return [...texto.matchAll(/"?slugs"?\s*:\s*\[([^\]]*)\]/g)].map((m) => [...m[1].matchAll(/"([a-z0-9-]+)"/g)].map((x) => x[1]));
}

const nombraModelo = (p, m) => new RegExp(`Model\\s*${m}\\b`, "i").test(`${p.modelos ?? ""} ${p.titulo ?? ""}`);

/** Los `n` productos de precio más parecido (no se compara uno de 15 € con uno de 150 €). */
export function precioParecido(lista, n = 3) {
  const orden = [...lista].sort((a, b) => (a.precioTienda ?? 0) - (b.precioTienda ?? 0));
  if (orden.length <= n) return orden;
  let mejor = 0;
  const salto = (i) => (orden[i + n - 1].precioTienda || 1) / (orden[i].precioTienda || 1);
  for (let i = 1; i + n <= orden.length; i++) if (salto(i) < salto(mejor)) mejor = i;
  return orden.slice(mejor, mejor + n);
}

/** Mismo producto en otro color o tamaño (títulos casi iguales): no se compara consigo mismo. */
export function clon(a, b) {
  const palabras = (p) => new Set(p.titulo.toLowerCase().normalize("NFKD").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 2));
  const x = palabras(a), y = palabras(b);
  const comunes = [...x].filter((w) => y.has(w)).length;
  return comunes / (x.size + y.size - comunes || 1) >= 0.6;
}
/** Piezas que parecen del mismo tipo pero no hacen lo mismo (delanteras con traseras...). */
const OPUESTOS = [[/delanter/i, /traser/i], [/\bsuelo\b|interior/i, /maletero|frunk/i]];
const opuestos = (lista) => OPUESTOS.some(([a, b]) => lista.some((p) => a.test(p.titulo)) && lista.some((p) => b.test(p.titulo)));

/**
 * Propuestas propias para cuando la cola de clics se queda corta. `texto`: todo el texto de las guías (a mano y automáticas).
 * Comparativas: una por tipo + modelo (Y o 3), sin variantes del mismo producto ni piezas opuestas, y solo si ninguna
 * comparativa escrita tiene ya 2 de sus productos. Análisis: productos que no salen en ninguna guía y de los que hay ficha
 * completa (`fichasCompletas`: ids con 5 o más características oficiales); los que aún no la tienen se devuelven en
 * `quiero` para pedirla (tesla-telegram la baja con la API de Amazon y al día siguiente ya está).
 */
export function propuestasPropias(catalogo, texto, fichasCompletas = new Set()) {
  const escritas = comparativasEscritas(texto);
  const usados = [];
  const conFicha = catalogo.filter((p) => p.tipo && (p.puntos?.length ?? 0) >= 3);
  const comparativas = [];
  const porTipo = new Map();
  for (const p of conFicha) if (!TIPOS_MEZCLA.has(p.tipo)) porTipo.set(p.tipo, [...(porTipo.get(p.tipo) ?? []), p]);
  const grupos = [];
  for (const [tipo, lista] of porTipo) for (const m of ["Y", "3"]) grupos.push({ tipo, m, lista: lista.filter((p) => nombraModelo(p, m)) });
  grupos.sort((a, b) => b.lista.length - a.lista.length);
  for (const { tipo, m, lista } of grupos) {
    const distintos = lista.filter((p, i) => !lista.slice(0, i).some((q) => clon(p, q)));
    if (distintos.length < 2) continue;
    const slugsGrupo = new Set(distintos.map((p) => p.slug));
    if ([...escritas, ...usados].some((s) => s.filter((x) => slugsGrupo.has(x)).length >= 2)) continue;
    let elegidos = precioParecido(distintos, 3);
    if (opuestos(elegidos)) elegidos = elegidos.slice(0, 2);
    if (opuestos(elegidos)) continue;
    usados.push(elegidos.map((p) => p.slug));
    comparativas.push({ que: "Comparativa", nombre: `${tipo} Model ${m}: ${elegidos.map((p) => p.titulo).join(" · ")}`, slugs: elegidos.map((p) => p.slug), propia: true });
  }
  const sinGuia = conFicha
    .filter((p) => !texto.includes(`"${p.slug}"`) && !texto.includes(`/chollo/${p.slug}`))
    .sort((a, b) => (b.precioTienda ?? 0) - (a.precioTienda ?? 0));
  const analisis = sinGuia.filter((p) => fichasCompletas.has(p.id)).map((p) => ({ que: "Guía o review", nombre: p.titulo, slugs: [p.slug], propia: true }));
  const quiero = sinGuia.filter((p) => !fichasCompletas.has(p.id) && /^B0[A-Z0-9]{8}$/.test(p.id)).slice(0, 15).map((p) => p.id);
  return { propuestas: [...comparativas, ...analisis], quiero };
}
