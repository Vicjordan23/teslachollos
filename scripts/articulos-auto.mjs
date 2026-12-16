// Convierte la primera propuesta de «Qué crear ahora» (https://chollesla.es/api/cola) en una comparativa o un análisis.
// Lo lanza el workflow «Artículos automáticos» una vez al día. Escribe apps/web/src/datos/guias-auto.json y, si una
// propuesta no tiene sentido, la apunta en scripts/articulos-descartados.json para no volver a intentarla.
//
// Redacta Gemini (GEMINI_API_KEY, gratis, la misma clave de los vídeos); Claude solo si existe ANTHROPIC_API_KEY. Solo con datos de las fichas:
// el texto pasa por validarGuia (sin precios, sin números que no salgan de la ficha, sin «lo hemos probado»...).
//
// Uso: node scripts/articulos-auto.mjs [--prueba]   (--prueba: no escribe nada, enseña la guía)
// EN_CURSO=archivo: diffs de los PR abiertos; las propuestas que ya se están escribiendo ahí se saltan.
import { existsSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { CATEGORIAS } from "@chollesla/core";
import { construirGuia, elegirPropuesta, fichaTexto, validarGuia } from "./lib/articulos-auto.mjs";

const SITIO = process.env.SITIO || "https://chollesla.es";
const FICHAS = "https://raw.githubusercontent.com/Vicjordan23/tesla-telegram/main/fichas_video.json";
const WEB = new URL("../apps/web/src/", import.meta.url);
const AUTO = new URL("datos/guias-auto.json", WEB);
const DESCARTES = new URL("./articulos-descartados.json", import.meta.url);
const PRUEBA = process.argv.includes("--prueba");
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
- ${tipo === "comparativa" ? "En slugs pon los productos que de verdad se comparan (2 a 4, de la lista)." : "En slugs pon solo el slug del producto."}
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

/** Prueba cada clave de GEMINI_API_KEY (una por línea) y cada modelo hasta que uno responda (cuota agotada = siguiente). */
async function conGemini(texto) {
  const claves = process.env.GEMINI_API_KEY.split(/\s+/).filter(Boolean);
  const cuerpo = JSON.stringify({ contents: [{ parts: [{ text: `${texto}\n\nDevuelve solo JSON con las claves: ${ESQUEMA.required.join(", ")}.` }] }], generationConfig: { responseMimeType: "application/json" } });
  for (const [i, clave] of claves.entries()) {
    for (const modelo of ["gemini-3.8-flash", "gemini-3.5-flash", "gemini-flash-latest"]) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": clave },
          body: cuerpo,
        });
        if (!r.ok) { console.log(`Gemini clave ${i + 1} ${modelo}: HTTP ${r.status}`); continue; }
        console.log(`Gemini: clave ${i + 1}, ${modelo}`);
        return JSON.parse((await r.json()).candidates[0].content.parts[0].text);
      } catch (e) {
        console.log(`Gemini clave ${i + 1} ${modelo}: ${e.name}`);
      }
    }
  }
  throw new Error("Ninguna clave de Gemini ha respondido (¿cuota agotada en todas?)");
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

async function main() {
  const r = await fetch(`${SITIO}/api/cola`, { headers: { "Cache-Control": "no-cache" } });
  if (!r.ok) throw new Error(`/api/cola respondió ${r.status}`);
  const cola = await r.json();
  console.log(`Propuestas en «Qué crear ahora»: ${cola.length}`);
  const auto = leer(AUTO);
  const descartes = leer(DESCARTES);
  const catalogo = leer(new URL("datos/oficiales.json", WEB));
  const enCurso = process.env.EN_CURSO && existsSync(process.env.EN_CURSO) ? readFileSync(process.env.EN_CURSO, "utf8") : "";
  const { propuesta, clave, tipo, productos, saltadas } = elegirPropuesta(cola, catalogo, descartes, enCurso);
  for (const s of saltadas) { descartes[s.clave] = { fecha: hoy, motivo: s.motivo }; console.log(`Descartada ${s.clave}: ${s.motivo}`); }
  const guardarDescartes = () => PRUEBA || writeFileSync(DESCARTES, `${JSON.stringify(descartes, null, 2)}\n`);
  if (!propuesta) { guardarDescartes(); console.log("Nada que escribir hoy."); return; }
  console.log(`Toca ${tipo}: ${propuesta.nombre}`);

  const fichas = await fetch(FICHAS).then((x) => (x.ok ? x.json() : { fichas: {} })).catch(() => ({ fichas: {} }));
  const fuente = productos.map((p) => fichaTexto(p, fichas.fichas?.[p.id])).join("\n\n");
  const ejemplo = auto.at(-1) ?? EJEMPLO;
  const usados = slugsUsados(auto);
  let texto = pedido(tipo, fuente, ejemplo);
  for (let intento = 1; intento <= 2; intento++) {
    const guia = await redactar(texto);
    if (!guia.publicar) {
      descartes[clave] = { fecha: hoy, motivo: guia.motivo || "El redactor no lo ve útil." };
      guardarDescartes();
      console.log(`El redactor no la escribe: ${guia.motivo}`);
      return;
    }
    const errores = validarGuia(guia, { productos, fuente, slugsUsados: usados });
    if (!errores.length) {
      const nueva = construirGuia(guia, { productos, nombreCategoria, fecha: hoy });
      if (PRUEBA) { console.log(JSON.stringify(nueva, null, 2)); return; }
      writeFileSync(AUTO, `${JSON.stringify([...auto, nueva], null, 2)}\n`);
      guardarDescartes();
      writeFileSync(process.env.GITHUB_OUTPUT || "/dev/null", `slug=${nueva.slug}\ntitulo=${nueva.titulo}\n`, { flag: "a" });
      console.log(`::notice::Nueva guía: ${SITIO}/guias/${nueva.slug}`);
      return;
    }
    console.log(`Intento ${intento} no pasa las comprobaciones:\n- ${errores.join("\n- ")}`);
    texto = `${pedido(tipo, fuente, ejemplo)}\n\nTu versión anterior tenía estos fallos; corrígelos todos:\n- ${errores.join("\n- ")}\n\nVersión anterior:\n${JSON.stringify(guia)}`;
  }
  guardarDescartes();
  throw new Error("La guía no pasa las comprobaciones; no se publica nada (se reintenta mañana).");
}

main().catch((e) => { console.error(`::error::${e.message}`); process.exit(1); });
