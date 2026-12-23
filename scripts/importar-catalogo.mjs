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

const precios = leer("precios.json");
const imagenes = leer("imagenes_ig.json");
const archivos = [["productos.json", "amazon"]];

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

// Hora de Madrid a la que se guardaron los precios (la web la enseña junto a cada uno). Solo vale para los precios de ese mismo día.
function selloDe(iso) {
  const d = new Date(iso ?? "");
  if (Number.isNaN(d.getTime())) return { dia: "", hora: undefined };
  const zona = { timeZone: "Europe/Madrid" };
  return { dia: d.toLocaleDateString("sv-SE", zona), hora: d.toLocaleTimeString("es-ES", { ...zona, hour: "numeric", minute: "2-digit" }) };
}
const sello = selloDe(process.env.PRECIOS_GUARDADOS);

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
      hora: precio.f === sello.dia ? sello.hora : undefined,
      tipo: p.tipo,
      puntos: p.puntos?.length ? p.puntos : undefined,
    });
  }
}

const aqui = dirname(fileURLToPath(import.meta.url));
const destino = join(aqui, "..", "apps", "web", "src", "datos", "oficiales.json");
mkdirSync(dirname(destino), { recursive: true });
writeFileSync(destino, JSON.stringify(chollos, null, 1) + "\n");
registrar(chollos);

// Disponibilidad y ofertas flash de Amazon (08/12/2026), tal como las da la API de Amazon. Solo los productos del catálogo.
// `ref` es el precio anterior o recomendado que da Amazon: de ahí sale /bajadas-de-precio (chollos.ts).
let refAmazon = {};
try {
  const { f, items } = leer("stock_amazon.json");
  const ids = new Set(chollos.filter((c) => c.tienda === "amazon").map((c) => c.id));
  const stock = Object.fromEntries(Object.entries(items).filter(([id]) => ids.has(id)));
  writeFileSync(join(dirname(destino), "stock.json"), JSON.stringify({ f, items: stock }, null, 1) + "\n");
  refAmazon = stock;
  console.log("Stock de Amazon:", Object.keys(stock).length);
} catch (e) {
  console.warn("Sin stock de Amazon:", e.message);
}

// Chollos del día (11/12/2026): mayor descuento real de hoy, calculado por el agente tras revisar los precios.
// Solo los que comparan con el precio de referencia de Amazon: los del historial propio del agente no entran (22/12/2026).
try {
  const { f, items } = leer("ofertas_dia.json");
  const porId = new Map(chollos.map((c) => [c.id, c]));
  const vigentes = items.filter((o) => porId.get(o.asin)?.precioTienda === o.ahora && refAmazon[o.asin]?.ref?.p === o.antes);
  writeFileSync(join(dirname(destino), "ofertas.json"), JSON.stringify({ f, items: vigentes }, null, 1) + "\n");
  console.log("Chollos del día:", vigentes.length);
} catch (e) {
  console.warn("Sin chollos del día:", e.message);
}

const porTienda = chollos.reduce((a, c) => ((a[c.tienda] = (a[c.tienda] ?? 0) + 1), a), {});
console.log(`Importados ${chollos.length} chollos →`, destino);
console.log("Por tienda:", porTienda);
console.log("Descartados:", descartes);
const porCategoria = chollos.reduce((a, c) => ((a[c.categoria] = (a[c.categoria] ?? 0) + 1), a), {});
console.log("Por categoría:", porCategoria);
