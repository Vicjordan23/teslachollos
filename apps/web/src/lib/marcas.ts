/** Solo para el servidor. Datos de las 3 marcas para el panel principal («Todas las webs»). */
import { contarSitemap, estadoReels, leerTikTok, type EntradaCola, type EnviadosTikTok, type EstadoReels, type Publicados } from "@chollesla/core";
import { TIENDA_VISITA } from "@/lib/clics";
import { periodo } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";
import { datosCanal, type DatosCanal } from "@/lib/telegram-datos";
import { resumirTrafico, type Fila } from "@/lib/trafico";

export type IdMarca = "recetas" | "chollesla" | "voltio" | "brico";

interface Marca {
  id: IdMarca;
  nombre: string;
  url: string;
  /** Repo público con reels/cola.json, reels/publicados.json y reels/tiktok.json. */
  repo: string;
  redes: string[];
  telegram: string;
  tiktok: string;
  /** Principio del id de los reels que salen en TikTok (SOLO en publicar_tiktok.py del repo); sin él, todos. */
  soloTikTok?: string;
  sitemap?: string;
  /** Lista pública de «Qué crear ahora». */
  cola?: string;
  /** API REST de WordPress (solo Recetas). */
  wp?: string;
}

export const MARCAS: Marca[] = [
  { id: "recetas", nombre: "Recetas Airfryer", url: "https://recetasdeairfryer.com/", repo: "recetas-telegram", redes: ["telegram", "facebook", "instagram", "tiktok"], telegram: "recetasdeairfryer_es", tiktok: "recetasdeairfryer", soloTikTok: "video-", cola: "https://recetasdeairfryer.com/wp-json/raf2/v1/cola", wp: "https://recetasdeairfryer.com/wp-json/wp/v2/posts" },
  { id: "chollesla", nombre: "Chollesla", url: "https://chollesla.es/", repo: "tesla-telegram", redes: ["telegram", "facebook", "instagram", "tiktok"], telegram: "chollesla", tiktok: "chollesla", sitemap: "https://chollesla.es/sitemap.xml", cola: "https://chollesla.es/api/cola" },
  { id: "voltio", nombre: "Chollo Voltio", url: "https://chollovoltio.es/", repo: "chollovoltio", redes: ["facebook", "instagram", "tiktok"], telegram: "CholloVoltio", tiktok: "chollovoltio", sitemap: "https://chollovoltio.es/sitemap.xml" },
  { id: "brico", nombre: "Chollobrico", url: "https://chollobrico.es/", repo: "chollobrico", redes: ["telegram", "facebook", "instagram", "tiktok"], telegram: "chollobrico_es", tiktok: "chollobrico", sitemap: "https://chollobrico.es/sitemap.xml" },
];

type Cuenta = { nombre: string; n: number }[];
export interface Detalle {
  productos: Cuenta;
  paginas: Cuenta;
  origenes: Cuenta;
}

/** reels/metricas.json que escribe cada repo con su FB_PAGE_TOKEN (metricas_meta.py). */
export interface MetricasMeta {
  generado: string;
  dias: number;
  facebook: { pagina: string | null; seguidores: number | null; me_gusta: number | null; reels: number; reels_leidos: number; vistas: number } | null;
  instagram: { usuario: string | null; seguidores: number | null; publicaciones: number | null; reels: number; reels_leidos: number; vistas: number } | null;
  error: string | null;
  /** Primer fallo de Meta al leer las vistas, por red. */
  avisos?: Record<string, string> | null;
}

/** Una red de reels/metricas_redes.json (metricas_redes.py, dos veces al día). Con `error`, las cifras son las últimas buenas. */
export interface MetricaRed {
  usuario?: string;
  seguidores?: number | null;
  /** Vídeos o pines publicados en total. */
  publicaciones?: number | null;
  vistas_total?: number | null;
  /** Publicados en los últimos `dias` días, con sus vistas y «me gusta». */
  recientes?: number;
  vistas?: number;
  me_gusta?: number;
  ultimo?: string | null;
  /** Pinterest: últimos pines leídos y veces que los han guardado. */
  leidos?: number;
  guardados?: number;
  leido?: string;
  error: string | null;
}
/** null = esa marca no tiene esa red. */
export interface MetricasRedes { generado: string; dias: number; youtube: MetricaRed | null; x: MetricaRed | null; pinterest: MetricaRed | null }

export interface DatosMarca {
  id: IdMarca;
  meta: MetricasMeta | null;
  redes: MetricasRedes | null;
  telegram: DatosCanal | null;
  tiktok: { usuario: string; seguidores: number; videos: number; meGusta: number | null } | null;
  reels: EstadoReels | null;
  contenido: { urls: number | null; articulos: number | null; articulos7: number | null; ultimos: { titulo: string; url: string; fecha: string }[]; propuestas: number | null };
  /** Lo más visto y clicado en 7 días (null = esta web no lo da sin una clave). */
  detalle: Detalle | null;
  email: number | null;
  /** Datos que faltan y qué hace falta para tenerlos. */
  faltan: string[];
}

const ESPERA = 8000;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

async function traer(url: string, init: RequestInit = {}): Promise<Response | null> {
  try {
    const r = await fetch(url, { cache: "no-store", ...init, signal: AbortSignal.timeout(ESPERA) });
    return r.ok ? r : null;
  } catch {
    return null;
  }
}
const json = async <T>(url: string, init?: RequestInit): Promise<T | null> => ((await traer(url, init))?.json().catch(() => null) as Promise<T | null>) ?? null;
const texto = async (url: string, init?: RequestInit) => (await traer(url, init))?.text().catch(() => null) ?? null;

const metricasMeta = (m: Marca) => json<MetricasMeta>(`https://raw.githubusercontent.com/Vicjordan23/${m.repo}/main/reels/metricas.json`);
const metricasRedes = (m: Marca) => json<MetricasRedes>(`https://raw.githubusercontent.com/Vicjordan23/${m.repo}/main/reels/metricas_redes.json`);

async function reels(m: Marca): Promise<EstadoReels | null> {
  const base = `https://raw.githubusercontent.com/Vicjordan23/${m.repo}/main/reels`;
  const [cola, publicados, tiktok] = await Promise.all([json<EntradaCola[]>(`${base}/cola.json`), json<Publicados>(`${base}/publicados.json`), json<EnviadosTikTok>(`${base}/tiktok.json`)]);
  if (!Array.isArray(cola) || !publicados) return null;
  return estadoReels(cola, publicados, tiktok ?? {}, m.redes, Date.now(), m.soloTikTok);
}

async function tiktok(usuario: string) {
  const html = await texto(`https://www.tiktok.com/@${usuario}`, { headers: { "User-Agent": UA, "Accept-Language": "es-ES,es;q=0.9" } });
  const d = html ? leerTikTok(html) : null;
  return d ? { usuario, ...d } : null;
}

/** Total de entradas de WordPress (cabecera X-WP-Total). */
async function totalWp(url: string): Promise<number | null> {
  const r = await traer(url);
  const n = Number(r?.headers.get("x-wp-total"));
  return r && Number.isFinite(n) ? n : null;
}

async function contenido(m: Marca): Promise<DatosMarca["contenido"]> {
  const hace7 = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 19);
  const [xml, propuestas, articulos, articulos7, ultimos] = await Promise.all([
    m.sitemap ? texto(m.sitemap) : null,
    m.cola ? json<unknown[]>(m.cola) : null,
    m.wp ? totalWp(`${m.wp}?per_page=1&_fields=id`) : null,
    m.wp ? totalWp(`${m.wp}?per_page=1&_fields=id&after=${hace7}`) : null,
    m.wp ? json<{ date: string; link: string; title: { rendered: string } }[]>(`${m.wp}?per_page=3&_fields=date,link,title`) : null,
  ]);
  const limpiar = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/&amp;/g, "&").replace(/&quot;/g, '"');
  return {
    urls: xml ? contarSitemap(xml) : null,
    articulos,
    articulos7,
    ultimos: (Array.isArray(ultimos) ? ultimos : []).map((p) => ({ titulo: limpiar(p.title?.rendered ?? ""), url: p.link, fecha: p.date })),
    propuestas: Array.isArray(propuestas) ? propuestas.length : null,
  };
}

const PAGINA = 1000;
const recortar = (d: { productos: Cuenta; paginas: Cuenta; origenes: Cuenta }): Detalle => ({ productos: d.productos.slice(0, 5), paginas: d.paginas.slice(0, 5), origenes: d.origenes.slice(0, 5) });

/** Lo más visto y clicado de Chollesla en 7 días (de la base propia). */
async function detalleChollesla(): Promise<Detalle | null> {
  const per = periodo("7");
  const filas: Fila[] = [];
  for (let i = 0; i < 20; i++) {
    const r = await servicio(`clics_ir?select=creado,slug,tienda,titulo&creado=gte.${per.desde}&creado=lt.${per.hasta}&order=creado.desc&limit=${PAGINA}&offset=${i * PAGINA}`);
    if (!r?.ok) return null;
    const lote = (await r.json()) as Fila[];
    filas.push(...lote);
    if (lote.length < PAGINA) break;
  }
  return recortar(resumirTrafico(filas, per.fechaDesde, per.fechaHasta, TIENDA_VISITA));
}

/** Lo mismo de Chollo Voltio, si Vic ha puesto su clave del panel como secreto VOLTIO_ADMIN_CLAVE. */
async function detalleVoltio(): Promise<Detalle | null> {
  const clave = process.env.VOLTIO_ADMIN_CLAVE;
  if (!clave) return null;
  const d = await json<Detalle>("https://chollovoltio.es/api/admin/trafico?periodo=7", { headers: { Authorization: `Bearer ${clave}` } });
  return d?.productos ? recortar(d) : null;
}

/** Suscriptores activos del correo semanal de Chollesla. */
async function suscriptoresEmail(): Promise<number | null> {
  const r = await servicio("suscriptores_email?select=id&baja=is.null", { method: "HEAD", headers: { Prefer: "count=exact" } });
  const n = Number(r?.headers.get("content-range")?.split("/")[1]);
  return r?.ok && Number.isFinite(n) ? n : null;
}

/** Lo que no se puede leer sin un acceso nuevo de Vic. */
function faltan(id: IdMarca, detalle: Detalle | null, meta: MetricasMeta | null, redes: MetricasRedes | null): string[] {
  const nuevas = redes?.generado
    ? (["youtube", "x", "pinterest"] as const).flatMap((r) => (redes[r]?.error ? [`${{ youtube: "YouTube", x: "X", pinterest: "Pinterest" }[r]}: la última lectura ha fallado (${redes[r].error}).`] : []))
    : ["YouTube, X y Pinterest: aún no hay reels/metricas_redes.json en el repo (lo crea el mismo flujo de métricas, dos veces al día)."];
  const deMeta = !meta
    ? ["Facebook e Instagram: aún no hay reels/metricas.json en el repo (lo crea el flujo «Métricas de Facebook e Instagram» dos veces al día)."]
    : meta.error
      ? [`Facebook e Instagram: el token de Meta del repo falla (${meta.error}). Hay que renovarlo marcando las 3 páginas a la vez.`]
      : meta.avisos && Object.keys(meta.avisos).length
        ? ["Vistas de reels de Facebook e Instagram: al generar el token de Meta faltan los permisos read_insights e instagram_manage_insights."]
        : [];
  const comunes = [...deMeta, ...nuevas];
  if (id === "recetas") return ["Productos y páginas más clicados: el plugin RAF Chollo necesita un endpoint con clave.", "Suscriptores de la newsletter (Jetpack): hace falta acceso a WordPress.com.", ...comunes];
  if (id === "voltio") return [...(detalle ? [] : ["Productos y páginas más clicados: pon la clave del panel de Chollo Voltio como secreto VOLTIO_ADMIN_CLAVE en el Worker de Chollesla."]), ...comunes];
  return comunes;
}

export async function datosMarca(id: IdMarca): Promise<DatosMarca | null> {
  const m = MARCAS.find((x) => x.id === id);
  if (!m) return null;
  const [telegram, tt, rl, cont, detalle, email, meta, redes] = await Promise.all([
    datosCanal(m.telegram, true).catch(() => null),
    tiktok(m.tiktok),
    reels(m),
    contenido(m),
    id === "chollesla" ? detalleChollesla() : id === "voltio" ? detalleVoltio() : null,
    id === "chollesla" ? suscriptoresEmail() : null,
    metricasMeta(m),
    metricasRedes(m),
  ]);
  return { id, meta, redes, telegram, tiktok: tt, reels: rl, contenido: cont, detalle, email, faltan: faltan(id, detalle, meta, redes) };
}
