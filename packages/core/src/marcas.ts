/** Lectura de datos públicos de las 3 marcas (Chollesla, Recetas Airfryer y Chollo Voltio) para el panel principal. */

const ZONA = "Europe/Madrid";

/** Día (AAAA-MM-DD) en hora de Madrid. */
export const diaMadridDe = (ms: number) => new Date(ms).toLocaleDateString("sv-SE", { timeZone: ZONA });

/** «2026-12-16 21:00» en hora de Madrid → milisegundos. */
export function madridAMs(texto: string): number | null {
  const m = texto.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  if (!m) return null;
  const comoUtc = Date.UTC(+m[1]!, +m[2]! - 1, +m[3]!, +m[4]!, +m[5]!);
  // Diferencia entre Madrid y UTC en ese momento (1 h en invierno, 2 h en verano).
  const visto = new Date(comoUtc).toLocaleString("sv-SE", { timeZone: ZONA }).replace(" ", "T");
  const desfase = Date.parse(`${visto}Z`) - comoUtc;
  return comoUtc - desfase;
}

/** «2026-12-16 18:02 UTC» → milisegundos. */
export function utcAMs(texto: string | undefined): number | null {
  const m = texto?.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  return m ? Date.UTC(+m[1]!, +m[2]! - 1, +m[3]!, +m[4]!, +m[5]!) : null;
}

/** Perfil público de TikTok: seguidores, vídeos y «me gusta». null si TikTok no da los datos. */
export function leerTikTok(html: string): { seguidores: number; videos: number; meGusta: number | null } | null {
  const n = (k: string) => {
    const m = html.match(new RegExp(`"${k}":(\\d+)`));
    return m ? Number(m[1]) : null;
  };
  const seguidores = n("followerCount");
  const videos = n("videoCount");
  if (seguidores === null || videos === null) return null;
  return { seguidores, videos, meGusta: n("heartCount") };
}

/** Número de direcciones de un sitemap (o de sitemaps en un índice). */
export const contarSitemap = (xml: string) => (xml.match(/<loc>/g) ?? []).length;

export interface EntradaCola {
  id: string;
  desde?: string;
  [red: string]: unknown;
}
export type Publicados = Record<string, Record<string, { estado?: string; fecha?: string }>>;
export type EnviadosTikTok = Record<string, { estado?: string }>;

export interface EstadoRed {
  red: string;
  /** Publicados hoy y en los últimos 7 días (hora de Madrid). */
  hoy: number;
  d7: number;
  /** Último publicado (ISO) o null. */
  ultimo: string | null;
  /** Vídeos que ya deberían haber salido en esta red y no han salido (últimas 48 h). */
  atrasados: number;
}

export interface EstadoReels {
  redes: EstadoRed[];
  /** Vídeos en cola que aún no tocan. */
  porSalir: number;
  /** Total de vídeos registrados en la cola. */
  total: number;
}

/** Margen antes de dar por atrasado un vídeo (el flujo publica cada 30 min). */
export const MARGEN_ATRASO = 90 * 60000;
const VENTANA_ATRASO = 48 * 3600000;

/**
 * Estado de los reels de una marca a partir de los archivos del repo: reels/cola.json, reels/publicados.json y reels/tiktok.json.
 * Un vídeo cuenta para una red si en la cola tiene texto para esa red.
 */
export function estadoReels(cola: EntradaCola[], publicados: Publicados, tiktok: EnviadosTikTok, redes: string[], ahora = Date.now()): EstadoReels {
  const hoy = diaMadridDe(ahora);
  const hace7 = diaMadridDe(ahora - 6 * 864e5);
  const desdeDe = new Map(cola.map((e) => [e.id, e.desde ? madridAMs(e.desde) : null]));
  const fechaId = (id: string) => {
    const m = id.match(/(\d{4}-\d{2}-\d{2})/);
    return m ? madridAMs(`${m[1]} 12:00`) : null;
  };
  const salida = redes.map((red): EstadoRed => {
    let n = 0;
    let n7 = 0;
    let ultimo: number | null = null;
    const hecho = new Set<string>();
    const contar = (id: string, ms: number | null) => {
      hecho.add(id);
      if (ms === null) return;
      const d = diaMadridDe(ms);
      if (d === hoy) n++;
      if (d >= hace7 && d <= hoy) n7++;
      if (ultimo === null || ms > ultimo) ultimo = ms;
    };
    if (red === "tiktok") {
      for (const [id, v] of Object.entries(tiktok)) if (v?.estado === "enviado" || v?.estado === "publicado") contar(id, desdeDe.get(id) ?? fechaId(id));
    } else {
      for (const [id, porRed] of Object.entries(publicados)) {
        const v = porRed?.[red];
        if (v?.estado === "publicado") contar(id, utcAMs(v.fecha) ?? desdeDe.get(id) ?? fechaId(id));
      }
    }
    let atrasados = 0;
    for (const e of cola) {
      const texto = e[red];
      if (typeof texto !== "string" || !texto.trim() || hecho.has(e.id)) continue;
      const ms = desdeDe.get(e.id);
      if (ms != null && ms <= ahora - MARGEN_ATRASO && ms >= ahora - VENTANA_ATRASO) atrasados++;
    }
    return { red, hoy: n, d7: n7, ultimo: ultimo === null ? null : new Date(ultimo).toISOString(), atrasados };
  });
  const porSalir = cola.filter((e) => {
    const ms = desdeDe.get(e.id);
    return ms != null && ms > ahora;
  }).length;
  return { redes: salida, porSalir, total: cola.length };
}

/** Una fila de «ingresos_afiliados» (solo los campos que hacen falta para sumar por mes). */
export interface FilaIngreso {
  fecha: string;
  clics_tienda: number;
  pedidos: number;
  ventas_cents: number;
  comision_cents: number;
  notas: string | null;
}
export interface MesIngresos { mes: string; clics: number; pedidos: number; ventas: number; comision: number; dias: number }

const esFilaResumen = (f: FilaIngreso) => /^\s*resumen/i.test(f.notas ?? "");
const mesAnterior = (mes: string, n: number) => {
  const [a, m] = mes.split("-").map(Number) as [number, number];
  const d = new Date(Date.UTC(a, m - 1 - n, 1));
  return d.toISOString().slice(0, 7);
};

/**
 * Suma lo anotado de Amazon por mes (de más antiguo a más nuevo, `meses` meses hasta `mesActual`, formato AAAA-MM).
 * Si un mes tiene días sueltos se suman esos; si solo tiene un RESUMEN de 30 días, se usa el resumen (no se mezclan para no contar dos veces).
 */
export function ingresosPorMes(filas: FilaIngreso[], mesActual: string, meses = 6): MesIngresos[] {
  const lista = Array.from({ length: meses }, (_, i) => mesAnterior(mesActual, meses - 1 - i));
  return lista.map((mes) => {
    const delMes = filas.filter((f) => f.fecha.startsWith(mes));
    const dias = delMes.filter((f) => !esFilaResumen(f));
    const usar = dias.length ? dias : delMes;
    return {
      mes,
      clics: usar.reduce((s, f) => s + (f.clics_tienda ?? 0), 0),
      pedidos: usar.reduce((s, f) => s + (f.pedidos ?? 0), 0),
      ventas: usar.reduce((s, f) => s + (f.ventas_cents ?? 0), 0),
      comision: usar.reduce((s, f) => s + (f.comision_cents ?? 0), 0),
      dias: dias.length,
    };
  });
}

/** Comisión a fin de mes si sigue el mismo ritmo de los días ya anotados (null si aún no hay días). */
export function proyectarMes(comision: number, diasAnotados: number, diasDelMes: number): number | null {
  if (diasAnotados <= 0) return null;
  return Math.round((comision / Math.min(diasAnotados, diasDelMes)) * diasDelMes);
}

/**
 * Importe escrito a mano → céntimos: «12,34», «12.34», «1.234,56», «-3,20 €». null si no es un importe.
 * Un único punto con tres cifras detrás es separador de miles («1.234» = 1.234 €), como se escribe en España.
 */
export function leerImporte(texto: string): number | null {
  const t = texto.replace(/[\s€]/g, "").replace("−", "-");
  const conPuntos = /^-?\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t);
  if (!conPuntos && !/^-?\d+([.,]\d{1,2})?$/.test(t)) return null;
  return Math.round(Number((conPuntos ? t.replace(/\./g, "") : t).replace(",", ".")) * 100);
}
