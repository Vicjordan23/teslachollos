/**
 * Marca del producto para los datos estructurados (22/12/2026). Solo marcas conocidas y solo si el título de la tienda
 * empieza por ella: así no se confunde con «compatible con Makita». Si no está clara, no se dice ninguna.
 */
const MARCAS = [
  "TOPABYTE", "CYBERBEANS", "Spigen", "Arcoche", "LANTU", "GAFAT", "Ywooon", "3W", "MEWANT", "LANGBEAN", "Wigoo", "SkyArmor", "R-timer", "Enerfero", "S3XY", "VIHIMAI", "KUNIST", "TPARTS", "JSWAN", "BJBT", "Dingfeiyu", "AstroAI", "Jowua", "Hansshow", "Tesery", "EVDANCE", "FREESOO", "Foronetry", "VION", "Bosch", "Anker", "UGREEN", "Baseus", "Syncwire", "Tesla", "LUCKEASY", "Nestour",
];

const POR_NOMBRE = new Map(MARCAS.map((m) => [m.toLowerCase(), m]));

export function marcaDe(titulo: string): string | null {
  const primera = titulo.trim().split(/[\s,;:®™]+/)[0] ?? "";
  return POR_NOMBRE.get(primera.toLowerCase().replace("karcher", "kärcher")) ?? null;
}
