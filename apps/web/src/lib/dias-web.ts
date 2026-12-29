/** Solo para el servidor. Visitas, páginas, clics y cestas por día de Chollesla, sin volver a leer los días ya cerrados. */
import { TIENDA_VISITA } from "@/lib/clics";
import { conCopia } from "@/lib/copia";
import { diaMadrid, inicioDiaMadrid, sumarDias } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";
import { totales, type Fila } from "@/lib/trafico";
import { tramos } from "@/lib/tramos";

const PAGINA = 1000; // Supabase devuelve como mucho 1.000 filas por petición.
const MAXIMO = 30;
/** Solo visitas de la web y clics a Amazon; ni robots ni otras tiendas. */
const QUE = `tienda=in.(${TIENDA_VISITA},amazon)`;
const GUARDADO = 40 * 86400;

export interface CifrasDia { visitas: number; paginas: number; clics: number; cestas: number }
export type Dia = CifrasDia & { dia: string };

/** Filas entre dos instantes (ms), de la más nueva a la más antigua. null si la base no responde o hay demasiadas. */
export async function filasEntre(desde: number, hasta: number): Promise<Fila[] | null> {
  const filas: Fila[] = [];
  for (let i = 0; i < MAXIMO; i++) {
    const r = await servicio(`clics_ir?select=creado,slug,tienda,titulo&${QUE}&creado=gte.${new Date(desde).toISOString()}&creado=lt.${new Date(hasta).toISOString()}&order=creado.desc&limit=${PAGINA}&offset=${i * PAGINA}`);
    if (!r?.ok) return null;
    const lote = (await r.json()) as Fila[];
    filas.push(...lote);
    if (lote.length < PAGINA) return filas;
  }
  return null;
}

export function cifrasDe(filas: Fila[]): CifrasDia {
  const t = totales(filas, TIENDA_VISITA);
  return { visitas: t.entradas, paginas: t.paginas, clics: t.clics, cestas: t.cestas };
}

export function porDias(filas: Fila[], desde: string, hasta: string): Dia[] {
  const dias = new Map<string, Fila[]>();
  for (let d = desde; d <= hasta; d = sumarDias(d, 1)) dias.set(d, []);
  for (const f of filas) dias.get(diaMadrid(Date.parse(f.creado)))?.push(f);
  return [...dias].map(([dia, fs]) => ({ dia, ...cifrasDe(fs) }));
}

/**
 * Días cerrados de `desde` a `hasta` (incluidos). Cada tramo se guarda nada más calcularlo: si Cloudflare corta la
 * petición a medias, la siguiente sigue donde se quedó.
 */
async function cerrados(desde: string, hasta: string): Promise<Dia[] | null> {
  const dias: Dia[] = [];
  for (const t of tramos(desde, hasta)) {
    const lote = await conCopia<Dia[]>(`dias:1:${t.desde}:${t.hasta}`, GUARDADO, async () => {
      const filas = await filasEntre(inicioDiaMadrid(t.desde), inicioDiaMadrid(sumarDias(t.hasta, 1)));
      return filas && porDias(filas, t.desde, t.hasta);
    });
    if (!lote) return null;
    dias.push(...lote);
  }
  return dias.filter((d) => d.dia >= desde);
}

/** Los últimos `n` días hasta hoy, y las filas de ayer y hoy (las únicas que se leen siempre). */
export async function ultimosDias(n: number, ahora = Date.now()): Promise<{ dias: Dia[]; recientes: Fila[] } | null> {
  const hoy = diaMadrid(ahora);
  const ayer = sumarDias(hoy, -1);
  const [viejos, recientes] = await Promise.all([cerrados(sumarDias(hoy, 1 - n), sumarDias(hoy, -2)), filasEntre(inicioDiaMadrid(ayer), inicioDiaMadrid(sumarDias(hoy, 1)))]);
  if (!viejos || !recientes) return null;
  return { dias: [...viejos, ...porDias(recientes, ayer, hoy)], recientes };
}
