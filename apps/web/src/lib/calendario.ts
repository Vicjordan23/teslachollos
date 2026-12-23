/**
 * Publicación de guías con fecha (22/12/2026, como en Chollo Voltio y Chollobrico): una guía con `publicar: "AAAA-MM-DD"`
 * no existe hasta ese día (ni página, ni índices, ni sitemap). La web se recompila al menos una vez al día con los precios
 * nuevos, así que aparece sola. Para probar un día concreto: HOY=2027-02-01 npm run build.
 */

/** Fecha de hoy en Madrid (AAAA-MM-DD). `HOY` la fija para probar. */
export function hoy(): string {
  const fijada = process.env.HOY;
  if (fijada && /^\d{4}-\d{2}-\d{2}$/.test(fijada)) return fijada;
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

/** La pieza ya se puede publicar: no tiene fecha o su fecha ha llegado. */
export function yaPublicado(x: { publicar?: string }): boolean {
  return !x.publicar || x.publicar <= hoy();
}

/** Lo más reciente primero (las piezas sin fecha, las de siempre, al final en su orden). */
export function masRecientes<T extends { publicar?: string }>(lista: T[]): T[] {
  return [...lista].sort((a, b) => (b.publicar ?? "").localeCompare(a.publicar ?? ""));
}
