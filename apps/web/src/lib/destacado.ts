import { deTemporada } from "./temporadas";

/** «Lo más buscado ahora»: la página de guía o categoría con más visitas recientes. */
export interface Destacado {
  ruta: string;
  titulo: string;
}

/** Mientras no haya visitas suficientes para elegir se destaca la guía de la temporada (temporadas.ts) o, fuera de campaña, esta. */
export const DESTACADO_POR_DEFECTO: Destacado = deTemporada() ?? { ruta: "/bajadas-de-precio", titulo: "Bajadas de precio" };

/** Visitas mínimas en 7 días para desplazar al destacado por defecto: con menos, el orden es casualidad. */
export const MINIMO_VISITAS = 20;

export function elegirDestacado(rutas: string[], titulos: Map<string, string>): Destacado {
  const cuenta = new Map<string, number>();
  for (const r of rutas) if (titulos.has(r)) cuenta.set(r, (cuenta.get(r) ?? 0) + 1);
  const [primera] = [...cuenta].sort((a, b) => b[1] - a[1]);
  return primera && primera[1] >= MINIMO_VISITAS ? { ruta: primera[0], titulo: titulos.get(primera[0])! } : DESTACADO_POR_DEFECTO;
}
