/** Cálculos del panel de tráfico a partir de las filas de `clics_ir` (visitas y clics). Funciones puras. */
import { diaMadrid, esCesta, MARCA_CESTA, sumarDias } from "@/lib/panel";

export interface Fila {
  creado: string;
  slug: string;
  tienda: string | null;
  titulo: string | null;
}

const NOMBRES: [RegExp, string][] = [
  [/google/, "Google"],
  [/bing|duckduckgo|ecosia|yahoo/, "Otros buscadores"],
  [/t\.me|telegram/, "Telegram"],
  [/facebook|^fb$/, "Facebook"],
  [/instagram|^ig$/, "Instagram"],
  [/tiktok/, "TikTok"],
  [/youtube|youtu\.be/, "YouTube"],
  [/pinterest|pin\.it/, "Pinterest"],
  [/chatgpt|openai|perplexity|claude|gemini|copilot/, "Asistentes de IA"],
  [/^directo$/, "Directo o sin dato"],
];

export const nombreOrigen = (o: string) => NOMBRES.find(([r]) => r.test(o))?.[1] ?? o;

/** Título de una visita de entrada: `entrada:<origen>[_<campaña>][|<m|o>|<país>]`. */
export function leerEntrada(titulo: string) {
  const [cabeza = "", aparato = "", pais = ""] = titulo.split("|");
  const bruto = cabeza.split(":")[1] ?? "";
  const corte = bruto.indexOf("_");
  return {
    origen: corte < 0 ? bruto : bruto.slice(0, corte),
    campana: corte < 0 ? "" : bruto.slice(corte + 1),
    aparato,
    pais,
  };
}

const SECCIONES: [RegExp, string][] = [
  [/^\/$/, "Portada"],
  [/^\/comparativas/, "Categorías"],
  [/^\/guias/, "Guías"],
  [/^\/chollo\/|^\/c\//, "Fichas de producto"],
  [/^\/buscar/, "Buscador"],
  [/^\/(modelo|categoria|tienda)\//, "Listados"],
];
export const seccionDe = (slug: string) => SECCIONES.find(([r]) => r.test(slug))?.[1] ?? "Otras";

export const DIAS_SEMANA = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const APARATOS: Record<string, string> = { m: "Móvil", o: "Ordenador" };

type Cuenta = { nombre: string; n: number }[];

const ordenar = (m: Map<string, number>, max = 15): Cuenta => [...m].map(([nombre, n]) => ({ nombre, n })).sort((a, b) => b.n - a.n).slice(0, max);
const sumar = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);

const horaMadrid = (iso: string) => Number(new Date(iso).toLocaleString("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Europe/Madrid" }));

/** Totales de un tramo: sirve para comparar con el periodo anterior. */
export function totales(filas: Fila[], tiendaVisita: string) {
  const t = { paginas: 0, entradas: 0, clics: 0, cestas: 0 };
  for (const f of filas) {
    if (f.tienda === tiendaVisita) {
      if (f.slug.startsWith("/buscar/")) continue;
      t.paginas++;
      if (f.titulo?.startsWith("entrada")) t.entradas++;
    } else {
      t.clics++;
      if (esCesta(f)) t.cestas++;
    }
  }
  return t;
}

export function resumirTrafico(filas: Fila[], fechaDesde: string, fechaHasta: string, tiendaVisita: string) {
  const dias = new Map<string, { paginas: number; entradas: number; clics: number }>();
  for (let d = fechaDesde, n = 0; d <= fechaHasta && n < 400; d = sumarDias(d, 1), n++) dias.set(d, { paginas: 0, entradas: 0, clics: 0 });
  const mapa = () => new Map<string, number>();
  const m = {
    origenes: mapa(), campanas: mapa(), paginas: mapa(), entradas: mapa(), busquedas: mapa(), productos: mapa(), tiendas: mapa(),
    categorias: mapa(), guias: mapa(), secciones: mapa(), aparatos: mapa(), paises: mapa(), telegram: mapa(),
  };
  const porOrigen = new Map<string, Map<string, number>>();
  const horas = Array.from({ length: 24 }, () => 0);
  const semana = Array.from({ length: 7 }, () => 0);
  const horasClics = Array.from({ length: 24 }, () => 0);
  for (const f of filas) {
    const diaTexto = diaMadrid(Date.parse(f.creado));
    const dia = dias.get(diaTexto);
    if (f.tienda === tiendaVisita) {
      if (f.slug.startsWith("/buscar/")) {
        try {
          sumar(m.busquedas, decodeURIComponent(f.slug.slice(8)));
        } catch {
          /* texto mal codificado: se ignora */
        }
        continue;
      }
      if (dia) dia.paginas++;
      sumar(m.paginas, f.slug);
      sumar(m.secciones, seccionDe(f.slug));
      if (f.slug.startsWith("/comparativas/")) sumar(m.categorias, f.slug.slice(14));
      if (f.slug.startsWith("/guias/")) sumar(m.guias, f.slug.slice(7));
      horas[horaMadrid(f.creado)]!++;
      semana[(new Date(`${diaTexto}T12:00:00Z`).getUTCDay() + 6) % 7]!++;
      if (f.titulo?.startsWith("entrada")) {
        if (dia) dia.entradas++;
        sumar(m.entradas, f.slug);
        const e = leerEntrada(f.titulo);
        if (e.origen) {
          const nombre = nombreOrigen(e.origen);
          sumar(m.origenes, nombre);
          if (!porOrigen.has(nombre)) porOrigen.set(nombre, mapa());
          sumar(porOrigen.get(nombre)!, f.slug);
          if (e.campana) sumar(m.campanas, `${nombre} · ${e.campana === "pie" ? "enlace al final del mensaje" : e.campana}`);
          if (nombre === "Telegram") sumar(m.telegram, e.campana === "pie" ? "enlace al final del mensaje" : e.campana || "sin canal");
        }
        if (APARATOS[e.aparato]) sumar(m.aparatos, APARATOS[e.aparato]!);
        if (e.pais) sumar(m.paises, e.pais);
      }
    } else {
      if (dia) dia.clics++;
      horasClics[horaMadrid(f.creado)]!++;
      const titulo = esCesta(f) ? f.titulo!.slice(MARCA_CESTA.length) : f.titulo;
      sumar(m.productos, titulo || f.slug);
      sumar(m.tiendas, f.tienda ?? "sin tienda");
    }
  }
  return {
    total: totales(filas, tiendaVisita),
    dias: [...dias].map(([dia, c]) => ({ dia, ...c })),
    horas,
    horasClics,
    semana,
    origenes: ordenar(m.origenes),
    detalleOrigenes: ordenar(m.origenes).map((o) => ({ ...o, pagina: ordenar(porOrigen.get(o.nombre) ?? mapa(), 1)[0]?.nombre ?? "—" })),
    campanas: ordenar(m.campanas, 20),
    telegram: ordenar(m.telegram),
    paginas: ordenar(m.paginas),
    entradas: ordenar(m.entradas),
    busquedas: ordenar(m.busquedas),
    productos: ordenar(m.productos),
    tiendas: ordenar(m.tiendas),
    categorias: ordenar(m.categorias, 19),
    guias: ordenar(m.guias),
    secciones: ordenar(m.secciones),
    aparatos: ordenar(m.aparatos),
    paises: ordenar(m.paises),
  };
}
