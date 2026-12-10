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

type Cuenta = { nombre: string; n: number }[];

const ordenar = (m: Map<string, number>, max = 15): Cuenta => [...m].map(([nombre, n]) => ({ nombre, n })).sort((a, b) => b.n - a.n).slice(0, max);
const sumar = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);

export function resumirTrafico(filas: Fila[], fechaDesde: string, fechaHasta: string, tiendaVisita: string) {
  const dias = new Map<string, { paginas: number; entradas: number; clics: number }>();
  for (let d = fechaDesde, n = 0; d <= fechaHasta && n < 400; d = sumarDias(d, 1), n++) dias.set(d, { paginas: 0, entradas: 0, clics: 0 });
  const [origenes, paginas, entradas, busquedas, productos, tiendas] = Array.from({ length: 6 }, () => new Map<string, number>());
  const horas = Array.from({ length: 24 }, () => 0);
  const total = { paginas: 0, entradas: 0, clics: 0, cestas: 0 };
  for (const f of filas) {
    const dia = dias.get(diaMadrid(Date.parse(f.creado)));
    if (f.tienda === tiendaVisita) {
      if (f.slug.startsWith("/buscar/")) {
        try {
          sumar(busquedas!, decodeURIComponent(f.slug.slice(8)));
        } catch {
          /* texto mal codificado: se ignora */
        }
        continue;
      }
      total.paginas++;
      if (dia) dia.paginas++;
      sumar(paginas!, f.slug);
      horas[Number(new Date(f.creado).toLocaleString("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Europe/Madrid" }))]!++;
      if (f.titulo?.startsWith("entrada")) {
        total.entradas++;
        if (dia) dia.entradas++;
        sumar(entradas!, f.slug);
        const origen = f.titulo.split(":")[1];
        if (origen) sumar(origenes!, nombreOrigen(origen));
      }
    } else {
      total.clics++;
      if (dia) dia.clics++;
      if (esCesta(f)) total.cestas++;
      const titulo = esCesta(f) ? f.titulo!.slice(MARCA_CESTA.length) : f.titulo;
      sumar(productos!, titulo || f.slug);
      sumar(tiendas!, f.tienda ?? "sin tienda");
    }
  }
  return {
    total,
    dias: [...dias].map(([dia, c]) => ({ dia, ...c })),
    horas,
    origenes: ordenar(origenes!),
    paginas: ordenar(paginas!),
    entradas: ordenar(entradas!),
    busquedas: ordenar(busquedas!),
    productos: ordenar(productos!),
    tiendas: ordenar(tiendas!),
  };
}
