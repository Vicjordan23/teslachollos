// Convierte las propuestas de «Qué crear ahora» (https://chollesla.es/api/cola) en comparativas o análisis.
// Lo lanza el workflow «Artículos automáticos» una vez al día: hasta MAXIMO al día: 1 desde el 23/12/2026 (Vic; las reseñas apenas salen en Google). Antes, 5 (17/12, Vic: «los que
// sean necesarios, máximo 5»). Cuando la cola de clics se acaba sigue con propuestas propias del catálogo
// (propuestasPropias: comparativas por tipo y modelo que aún no existen y análisis de productos sin guía). Escribe apps/web/src/datos/guias-auto.json y, si una
// propuesta no tiene sentido, la apunta en scripts/articulos-descartados.json para no volver a intentarla.
//
// 22/12/2026: el máximo es por día, no por ejecución (hay dos al día y se escribían 10). Los días buenos se guardan
// artículos en scripts/articulos-reserva.json y sale uno el día que no hay ninguno (lib/reserva.mjs).
//
// Redacta Gemini (GEMINI_API_KEY, gratis, las claves de los vídeos; reparto y reintentos en lib/gemini.mjs); Claude solo si existe ANTHROPIC_API_KEY. Solo con datos de las fichas:
// el texto pasa por validarGuia (sin precios, sin números que no salgan de la ficha, sin «lo hemos probado»...).
//
// Uso: node scripts/articulos-auto.mjs [--prueba]   (--prueba: no escribe nada, enseña la guía)
// EN_CURSO=archivo: diffs de los PR abiertos; las propuestas que ya se están escribiendo ahí se saltan.
import { existsSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { CATEGORIAS } from "@chollesla/core";
import { construirGuia, elegirPropuesta, fichaTexto, propuestasPropias, validarGuia } from "./lib/articulos-auto.mjs";
import { crearGemini, separarClaves } from "./lib/gemini.mjs";
import { RESERVA, sacarDeReserva, vaALaReserva } from "./lib/reserva.mjs";

const SITIO = process.env.SITIO || "https://chollesla.es";
const FICHAS = "https://raw.githubusercontent.com/Vicjordan23/tesla-telegram/main/fichas_video.json";
const WEB = new URL("../apps/web/src/", import.meta.url);
const AUTO = new URL("datos/guias-auto.json", WEB);
const DESCARTES = new URL("./articulos-descartados.json", import.meta.url);
const RESERVADAS = new URL("./articulos-reserva.json", import.meta.url);
const PRUEBA = process.argv.includes("--prueba");
const MAXIMO = PRUEBA ? 1 : Number(process.env.MAXIMO || 1);
/** Productos de los que se quiere la ficha completa para analizarlos (la lee fichas_video.py de tesla-telegram). */
const QUIERO = new URL("./fichas-quiero.txt", import.meta.url);
const hoy = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid" }).format(new Date());

/** Guía escrita a mano que sirve de ejemplo de estilo hasta que haya automáticas. */
const EJEMPLO = {
  slug: "organizador-consola-tesla-spigen-o-wigoo-comparativa",
  titulo: "Organizador de consola Tesla: Spigen o Wigoo (comparativa)",
  h1: "Organizadores de consola para Tesla Highland y Juniper: Spigen o Wigoo",
  descripcion: "Cajón oculto Spigen bajo la pantalla o juego de 4 piezas Wigoo: qué ordena cada uno, para qué versión vale y cuánto cuesta.",
  resumen: "Dos organizadores muy distintos: cuál resuelve tu desorden y en qué versión encaja.",
  intro: ["No compiten por lo mismo: uno crea un cajón donde no había nada y el otro reorganiza el interior de la consola.", "Antes de mirar el precio, decide qué es lo que te molesta: cables sueltos, cosas a la vista o falta de huecos."],
  nombres: ["Cajón oculto Spigen", "Wigoo 4 piezas"],
  filas: [["Qué es", "Cajón bajo la pantalla", "Cuatro piezas para la consola"], ["Contra ruidos", "Base de silicona antideslizante", "Forro de silicona líquida"], ["Compatibilidad", "Highland y Juniper, también Standard", "Highland y Juniper"]],
  comoElegir: ["Comprueba que la ficha nombre tu versión y año: Highland desde 2024 o Juniper desde 2025.", "Si quieres que no se vea nada, el cajón oculto; si buscas separar cosas pequeñas, las piezas de consola."],
  preguntas: [{ pregunta: "¿Valen para un Model 3 anterior a 2024?", respuesta: "No: los dos son para las versiones Highland y Juniper." }],
};

const leer = (url) => JSON.parse(readFileSync(url, "utf8"));
const nombreCategoria = (id) => CATEGORIAS.find((c) => c.id === id)?.nombre ?? "Accesorios";

/** Todo el texto de las guías (a mano y automáticas): lo que ya sale en una guía no se vuelve a proponer. */
function textoGuias(auto) {
  let texto = JSON.stringify(auto, null, 1);
  for (const f of readdirSync(new URL("lib/", WEB))) if (/^guias.*\.ts$/.test(f)) texto += readFileSync(new URL(`lib/${f}`, WEB), "utf8");
  return texto;
}

/** Slugs de todas las guías que ya existen (las escritas a mano y las automáticas). */
function slugsUsados(auto) {
  const usados = new Set(auto.map((g) => g.slug));
  for (const f of readdirSync(new URL("lib/", WEB))) {
    if (!/^guias.*\.ts$/.test(f)) continue;
    for (const m of readFileSync(new URL(`lib/${f}`, WEB), "utf8").matchAll(/slug: "([a-z0-9-]+)"/g)) usados.add(m[1]);
  }
  return usados;
}

const ESQUEMA = {
  type: "object",
  additionalProperties: false,
  required: ["publicar", "motivo", "slug", "titulo", "h1", "descripcion", "resumen", "intro", "slugs", "nombres", "filas", "tituloLista", "comoElegir", "preguntas"],
  properties: {
    publicar: { type: "boolean" },
    motivo: { type: "string" },
    slug: { type: "string" },
    titulo: { type: "string" },
    h1: { type: "string" },
    descripcion: { type: "string" },
    resumen: { type: "string" },
    intro: { type: "array", items: { type: "string" } },
    slugs: { type: "array", items: { type: "string" } },
    nombres: { type: "array", items: { type: "string" } },
    filas: { type: "array", items: { type: "array", items: { type: "string" } } },
    tituloLista: { type: "string" },
    comoElegir: { type: "array", items: { type: "string" } },
    preguntas: {
      type: "array",
      items: { type: "object", additionalProperties: false, required: ["pregunta", "respuesta"], properties: { pregunta: { type: "string" }, respuesta: { type: "string" } } },
    },
  },
};

function pedido(tipo, fuente, ejemplo) {
  return `Eres el editor de chollesla.es, una web española de accesorios para Tesla con enlaces de afiliado de Amazon.
Escribe ${tipo === "comparativa" ? "una COMPARATIVA entre estos productos" : "un ANÁLISIS de este producto"} en español de España, tono cercano y útil, frases cortas.

Reglas que no se pueden saltar:
- Usa SOLO lo que dicen las fichas de abajo. Si un dato no consta en una ficha, escribe «No consta». No inventes medidas, materiales ni compatibilidades.
- No digas que lo has probado ni des puntuaciones o un ganador absoluto: di para quién encaja cada uno.
- Sin precios, sin «€» y sin enlaces: el precio y el botón de compra los pone la página.
- No escribas ningún número que no aparezca tal cual en las fichas (ni años, ni litros, ni piezas).
- Si los productos no resuelven la misma necesidad y compararlos no ayuda al lector, devuelve publicar=false con el motivo y deja el resto vacío.
- ${tipo === "comparativa" ? "En slugs pon los productos que de verdad se comparan (2 a 4, de la lista): deja fuera el que no sea el mismo tipo de pieza que los demás o no valga para el mismo coche." : "En slugs pon solo el slug del producto."}
- slug: en minúsculas con guiones, describe el contenido y termina en ${tipo === "comparativa" ? "«-comparativa»" : "empieza por «review-»"}.
- titulo (máx. 70 caracteres, con «Tesla» si cabe), h1, descripcion (100-160 caracteres, para Google), resumen (una frase para la tarjeta).
- intro: 2 párrafos; el segundo da la respuesta corta («En corto: ...»).
- nombres: nombre corto de cada producto (2-4 palabras), en el mismo orden que slugs.
- filas: de 4 a 6 filas [etiqueta, valor del producto 1, valor del producto 2...]; la última «Para quién».
- comoElegir: 3 a 5 consejos concretos.${tipo === "analisis" ? " Empieza cada uno por «A favor:» o «A tener en cuenta:», y pon tituloLista «A favor y a tener en cuenta»." : " tituloLista vacío."}
- preguntas: 1 a 3 preguntas frecuentes reales con respuesta basada en la ficha (no preguntes si los enlaces son de afiliado: ya está).

Ejemplo del estilo de la web (otra guía ya publicada):
${JSON.stringify(ejemplo, null, 1)}

FICHAS:
${fuente}`;
}

async function conClaude(texto) {
  const { default: Anthropic } = await import("@anthropic-ai/sdk");
  const r = await new Anthropic().messages.create({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    output_config: { effort: "medium", format: { type: "json_schema", schema: ESQUEMA } },
    messages: [{ role: "user", content: texto }],
  });
  if (r.stop_reason === "refusal") throw new Error("Claude no ha querido redactarlo");
  return JSON.parse(r.content.find((b) => b.type === "text").text);
}

let gemini;
async function conGemini(texto) {
  gemini ??= crearGemini({ claves: separarClaves(process.env.GEMINI_API_KEY) });
  return gemini(`${texto}\n\nDevuelve solo JSON con las claves: ${ESQUEMA.required.join(", ")}.`);
}

/** Gemini (gratis, la clave de los vídeos) por defecto; Claude solo si existe ANTHROPIC_API_KEY. */
async function redactar(texto) {
  let g;
  if (process.env.ANTHROPIC_API_KEY) g = await conClaude(texto);
  else if (process.env.GEMINI_API_KEY) g = await conGemini(texto);
  else throw new Error("Falta el secreto GEMINI_API_KEY en el repositorio.");
  // Gemini no garantiza el esquema: lo que falte, vacío (y validarGuia lo rechaza si hace falta)
  const vacio = { boolean: false, string: "", array: [] };
  const limpio = Object.fromEntries(ESQUEMA.required.map((k) => [k, g?.[k] ?? vacio[ESQUEMA.properties[k].type]]));
  limpio.preguntas = limpio.preguntas.filter((q) => q?.pregunta && q?.respuesta);
  limpio.filas = limpio.filas.filter(Array.isArray).map((f) => f.map(String));
  return limpio;
}

/** Redacta y comprueba una propuesta. Devuelve la guía lista, o { descartar: motivo } o { fallo: errores }. */
async function escribir(tipo, productos, fichas, auto) {
  const fuente = productos.map((p) => fichaTexto(p, fichas[p.id])).join("\n\n");
  const ejemplo = auto.at(-1) ?? EJEMPLO;
  const usados = slugsUsados(auto);
  let texto = pedido(tipo, fuente, ejemplo);
  let errores = [];
  for (let intento = 1; intento <= 2; intento++) {
    const guia = await redactar(texto);
    if (!guia.publicar) return { descartar: guia.motivo || "El redactor no lo ve útil." };
    errores = validarGuia(guia, { productos, fuente, slugsUsados: usados });
    if (!errores.length) return { nueva: construirGuia(guia, { productos, nombreCategoria, fecha: hoy }) };
    console.log(`Intento ${intento} no pasa las comprobaciones:\n- ${errores.join("\n- ")}`);
    texto = `${pedido(tipo, fuente, ejemplo)}\n\nTu versión anterior tenía estos fallos; corrígelos todos:\n- ${errores.join("\n- ")}\n\nVersión anterior:\n${JSON.stringify(guia)}`;
  }
  return { fallo: errores };
}

async function main() {
  const r = await fetch(`${SITIO}/api/cola`, { headers: { "Cache-Control": "no-cache" } });
  if (!r.ok) throw new Error(`/api/cola respondió ${r.status}`);
  const cola = await r.json();
  console.log(`Propuestas en «Qué crear ahora»: ${cola.length}`);
  const auto = leer(AUTO);
  const descartes = leer(DESCARTES);
  const reserva = leer(RESERVADAS);
  const yaHoy = auto.filter((g) => g.creada === hoy).length;
  const cupo = PRUEBA ? 1 : Math.max(0, MAXIMO - yaHoy);
  console.log(`Automáticos ya publicados hoy: ${yaHoy}; se escriben hasta ${cupo}.`);
  const catalogo = leer(new URL("datos/oficiales.json", WEB));
  const enCurso = process.env.EN_CURSO && existsSync(process.env.EN_CURSO) ? readFileSync(process.env.EN_CURSO, "utf8") : "";
  const fichas = (await fetch(FICHAS).then((x) => (x.ok ? x.json() : { fichas: {} })).catch(() => ({ fichas: {} }))).fichas ?? {};
  const completas = new Set(Object.entries(fichas).filter(([, f]) => (f.puntos?.length ?? 0) >= 5).map(([id]) => id));
  const nuevas = [];
  const intentadas = new Set();
  let quiero = [];
  while (nuevas.length < cupo || reserva.length < RESERVA) {
    const propias = propuestasPropias(catalogo, textoGuias([...auto, ...reserva]), completas);
    quiero = propias.quiero;
    const lista = [...cola, ...propias.propuestas].filter((p) => !intentadas.has([...p.slugs].sort().join("|")));
    const { propuesta, clave, tipo, productos, saltadas } = elegirPropuesta(lista, catalogo, descartes, enCurso);
    for (const s of saltadas) { descartes[s.clave] = { fecha: hoy, motivo: s.motivo }; console.log(`Descartada ${s.clave}: ${s.motivo}`); }
    if (!propuesta) break;
    intentadas.add(clave);
    console.log(`\nToca ${tipo}${propuesta.propia ? " (propuesta propia)" : ""}: ${propuesta.nombre}`);
    let r;
    try {
      r = await escribir(tipo, productos, fichas, [...reserva, ...auto]);
    } catch (e) {
      if (e.sinCuota) { console.log(`::warning::${e.message} Se para aquí con ${nuevas.length} escritas.`); break; }
      throw e;
    }
    if (r.descartar) { descartes[clave] = { fecha: hoy, motivo: r.descartar }; console.log(`El redactor no la escribe: ${r.descartar}`); continue; }
    if (r.fallo) {
      // las de la cola se reintentan otro día; las propias no se vuelven a intentar
      if (propuesta.propia) descartes[clave] = { fecha: hoy, motivo: "No pasó las comprobaciones de datos." };
      continue;
    }
    if (PRUEBA) { console.log(JSON.stringify(r.nueva, null, 2)); return; }
    if (vaALaReserva(yaHoy + nuevas.length, reserva.length)) {
      const { creada, ...sinFecha } = r.nueva;
      reserva.push(sinFecha);
      console.log(`A la reserva (${reserva.length}): ${r.nueva.titulo}`);
      continue;
    }
    auto.push(r.nueva);
    nuevas.push(r.nueva);
    console.log(`::notice::Nueva guía: ${SITIO}/guias/${r.nueva.slug}`);
  }
  if (PRUEBA) { console.log("Nada que escribir hoy."); return; }
  if (!yaHoy && !nuevas.length) {
    const g = sacarDeReserva(reserva, { enCatalogo: new Set(catalogo.map((p) => p.slug)), slugsUsados: slugsUsados(auto) });
    if (g) {
      const guia = { ...g, creada: hoy };
      auto.push(guia);
      nuevas.push(guia);
      console.log(`::notice::Sale un artículo de la reserva: ${g.titulo} (quedan ${reserva.length})`);
    }
  }
  writeFileSync(RESERVADAS, `${JSON.stringify(reserva, null, 2)}\n`);
  writeFileSync(DESCARTES, `${JSON.stringify(descartes, null, 2)}\n`);
  writeFileSync(QUIERO, `${quiero.join("\n")}\n`);
  if (!nuevas.length) { console.log("Nada que escribir hoy."); return; }
  writeFileSync(AUTO, `${JSON.stringify(auto, null, 2)}\n`);
  const dia = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date());
  writeFileSync(new URL("../HANDOFF.md", import.meta.url), nuevas.map((g) => `- ${dia}: artículo automático «${g.titulo}» (/guias/${g.slug}). Workflow «Artículos automáticos».\n`).join(""), { flag: "a" });
  const titulo = nuevas.length === 1 ? nuevas[0].titulo : `${nuevas.length} artículos nuevos`;
  writeFileSync(process.env.GITHUB_OUTPUT || "/dev/null", `slug=${nuevas[0].slug}\ntitulo=${titulo}\nn=${nuevas.length}\n`, { flag: "a" });
  console.log(`Escritas ahora: ${nuevas.length}; hoy en total ${yaHoy + nuevas.length} de ${MAXIMO} como máximo.`);
}

main().catch((e) => { console.error(`::error::${e.message}`); process.exit(1); });
