// Importa el catálogo del agente de Telegram/Facebook como chollos oficiales de Chollesla.
// Uso: node scripts/importar-catalogo.mjs "G:/Mi unidad/Claude/agente Tesla Accesorios/proyecto"
// Requiere `npm run build -w packages/core` antes (usa las reglas de @chollesla/core).
// Reglas de Vic: sin precio no se publica; pausado no se publica; foto real obligatoria en cada tarjeta.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { aplicarAfiliado, categoriaDe, urlFoto } from "../packages/core/dist/index.js";
import { registrar, repartidorDeSlugs } from "./registro.mjs";

const origen = process.argv[2];
if (!origen) {
  console.error("Falta la carpeta del catálogo (la carpeta «proyecto» del agente).");
  process.exit(1);
}
const leer = (f) => JSON.parse(readFileSync(join(origen, f), "utf8"));

const precios = { ...leer("precios.json"), ...leer("precios_tesery.json"), ...leer("precios_temu.json"), ...leer("precios_yeslak.json") };
const imagenes = { ...leer("imagenes_ig.json"), ...leer("imagenes_tesery.json"), ...leer("imagenes_temu.json"), ...leer("imagenes_yeslak.json") };
const archivos = [
  ["productos.json", "amazon"],
  ["productos_jowua.json", "jowua"],
  ["productos_hansshow.json", "hansshow"],
  ["productos_tesery.json", "tesery"],
  ["productos_temu.json", "temu"],
  ["productos_yeslak.json", "yeslak"],
];

function slugify(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "");
}

const darSlug = repartidorDeSlugs();
const chollos = [];
const descartes = { pausado: 0, sinPrecio: 0, sinFoto: 0, enlace: 0 };

// Amazon: un precio que la API no ha renovado en 2 días no se enseña. Se cuenta desde la última lectura buena (no desde hoy),
// así un fallo general de la API no vacía el catálogo. El producto pasa a «no disponible» con alternativas y vuelve solo.
const fechasAmazon = leer("productos.json").map((p) => precios[p.asin]?.f).filter(Boolean).sort();
const limiteAmazon = fechasAmazon.length
  ? new Date(Date.parse(fechasAmazon.at(-1)) - 2 * 86_400_000).toISOString().slice(0, 10)
  : "";

for (const [archivo, tiendaPorDefecto] of archivos) {
  for (const p of leer(archivo)) {
    if (p.pausado) { descartes.pausado++; continue; }
    const precio = precios[p.asin];
    if (!precio || (tiendaPorDefecto === "amazon" && !p.tienda && precio.f < limiteAmazon)) { descartes.sinPrecio++; continue; }
    const foto = urlFoto(imagenes[p.asin]);
    if (!foto) { descartes.sinFoto++; continue; }

    const tienda = p.tienda ?? tiendaPorDefecto;
    const enlace = tienda === "amazon" ? `https://www.amazon.es/dp/${p.asin}` : (p.url_larga ?? p.url);
    const comprobado = aplicarAfiliado(enlace);
    if (comprobado.estado !== "ok" || comprobado.tienda !== tienda) { descartes.enlace++; continue; }

    const slug = darSlug(tienda, p.asin, slugify(p.titulo) || slugify(p.asin));

    chollos.push({
      id: p.asin,
      slug,
      tienda,
      categoria: categoriaDe(p.titulo, p.descripcion ?? ""),
      titulo: p.titulo,
      descripcion: p.descripcion ?? "",
      modelos: p.modelos ?? "",
      enlace,
      foto,
      precioTienda: precio.p,
      desde: precio.d === 1,
      fecha: precio.f,
    });
  }
}

const aqui = dirname(fileURLToPath(import.meta.url));
const destino = join(aqui, "..", "apps", "web", "src", "datos", "oficiales.json");
mkdirSync(dirname(destino), { recursive: true });
writeFileSync(destino, JSON.stringify(chollos, null, 1) + "\n");
registrar(chollos);

// Cambios de precio recientes, a la baja o al alza (10/12/2026): del historial del agente a datos/bajadas.json.
// Solo si el precio actual del catálogo coincide con el del historial y la bajada es de los últimos 30 días.
try {
  const historial = leer("historial_precios.json");
  const limite = new Date(Date.now() - 30 * 86_400_000).toISOString().slice(0, 10);
  const bajadas = {};
  for (const c of chollos) {
    const h = historial[c.id];
    if (h && h.p === c.precioTienda && (h.fc ?? "") >= limite && Math.abs(h.ant - h.p) >= 50) bajadas[c.id] = { antes: h.ant, fecha: h.fc };
  }
  writeFileSync(join(dirname(destino), "bajadas.json"), JSON.stringify(bajadas, null, 1) + "\n");
  console.log("Bajadas de precio:", Object.keys(bajadas).length);
} catch (e) {
  console.warn("Sin historial de precios:", e.message);
}

// Disponibilidad y ofertas flash de Amazon (08/12/2026), tal como las da la API de Amazon. Solo los productos del catálogo.
try {
  const { f, items } = leer("stock_amazon.json");
  const ids = new Set(chollos.filter((c) => c.tienda === "amazon").map((c) => c.id));
  const stock = Object.fromEntries(Object.entries(items).filter(([id]) => ids.has(id)));
  writeFileSync(join(dirname(destino), "stock.json"), JSON.stringify({ f, items: stock }, null, 1) + "\n");
  console.log("Stock de Amazon:", Object.keys(stock).length);
} catch (e) {
  console.warn("Sin stock de Amazon:", e.message);
}

// Guías en inglés (10/12/2026): título, precio en dólares y enlace de afiliado de las tiendas con envío a EE. UU.
try {
  const en = leer("catalogo_en.json");
  const hosts = { tesery: "https://www.tesery.com", hansshow: "https://www.hansshow.com", jowua: "https://www.jowua-life.com" };
  const ids = new Set(chollos.map((c) => c.id));
  const salida = {};
  for (const [id, d] of Object.entries(en)) {
    const enlace = ids.has(id) && hosts[d.tienda] ? aplicarAfiliado(`${hosts[d.tienda]}/products/${d.h}`) : null;
    const foto = urlFoto(d.img);
    if (enlace?.estado === "ok" && enlace.tienda === d.tienda && foto) salida[id] = { tienda: d.tienda, t: d.t, p: d.p, d: d.d, img: foto, url: enlace.url };
  }
  writeFileSync(join(dirname(destino), "catalogo-en.json"), JSON.stringify(salida, null, 1) + "\n");
  console.log("Catálogo en inglés:", Object.keys(salida).length);
} catch (e) {
  console.warn("Sin catálogo en inglés:", e.message);
}

const porTienda = chollos.reduce((a, c) => ((a[c.tienda] = (a[c.tienda] ?? 0) + 1), a), {});
console.log(`Importados ${chollos.length} chollos →`, destino);
console.log("Por tienda:", porTienda);
console.log("Descartados:", descartes);
const porCategoria = chollos.reduce((a, c) => ((a[c.categoria] = (a[c.categoria] ?? 0) + 1), a), {});
console.log("Por categoría:", porCategoria);
