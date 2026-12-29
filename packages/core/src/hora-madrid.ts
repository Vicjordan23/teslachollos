/**
 * Hora de Madrid calculada a mano (29/12/2026). `toLocaleString` con zona horaria cuesta unas 100 veces más, y con miles de
 * filas agotaba la CPU del plan gratis de Cloudflare: /central salía a medias (error 503).
 * Regla de la Unión Europea: UTC+2 desde el último domingo de marzo hasta el último de octubre, siempre a la 01:00 UTC.
 */
const HORA = 3600_000;
const cambios = new Map<number, [number, number]>();
const dias = new Map<number, string>();

/** Último domingo del mes (0 = enero) a la 01:00 UTC. */
const ultimoDomingo = (anio: number, mes: number) => {
  const fin = new Date(Date.UTC(anio, mes + 1, 0, 1));
  return fin.getTime() - fin.getUTCDay() * 24 * HORA;
};

/** Milisegundos que Madrid va por delante de UTC en ese instante. */
export function desfaseMadrid(ms: number): number {
  const anio = new Date(ms).getUTCFullYear();
  let c = cambios.get(anio);
  if (!c) cambios.set(anio, (c = [ultimoDomingo(anio, 2), ultimoDomingo(anio, 9)]));
  return ms >= c[0] && ms < c[1] ? 2 * HORA : HORA;
}

/** Día (AAAA-MM-DD) en hora de Madrid. */
export function diaMadridDe(ms: number): string {
  // Miles de filas caen en unas decenas de días: cada día se escribe una sola vez.
  const n = Math.floor((ms + desfaseMadrid(ms)) / (24 * HORA));
  let texto = dias.get(n);
  if (!texto) {
    if (dias.size > 1000) dias.clear();
    dias.set(n, (texto = new Date(n * 24 * HORA).toISOString().slice(0, 10)));
  }
  return texto;
}

/** Hora del día (0 a 23) en Madrid. */
export const horaMadridDe = (ms: number) => new Date(ms + desfaseMadrid(ms)).getUTCHours();
