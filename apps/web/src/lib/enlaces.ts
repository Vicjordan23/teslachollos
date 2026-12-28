import { CHOLLOS, chollosDeVersionCategoria } from "@/datos/chollos";
import type { IdCategoria } from "@chollesla/core";
import { comparativaPorId, type Comparativa } from "@/lib/comparativas";
import { HUBS_VERSION } from "@/lib/contenido";
import { paginaTipo } from "@/lib/version-tipo/indice";

/** Enlaces internos entre categoría, comparativa y artículos (22/12/2026): solo rutas que existen hoy. */

/** Comparativas de los tipos de producto que hay en una categoría, de más a menos productos. */
export function comparativasDeCategoria(id: IdCategoria, cuantas = 3): Comparativa[] {
  const cuenta = new Map<string, number>();
  for (const c of CHOLLOS) if (c.categoria === id && c.tipo) cuenta.set(c.tipo, (cuenta.get(c.tipo) ?? 0) + 1);
  return [...cuenta]
    .filter(([, n]) => n >= 3)
    .sort((a, b) => b[1] - a[1])
    .flatMap(([tipo]) => comparativaPorId(tipo) ?? [])
    .slice(0, cuantas);
}

/** ¿Existe la página de esa categoría para esa versión? (mismas condiciones que app/modelo/[modelo]/[categoria]). */
export function hayPaginaDeModelo(version: string, categoria: string): boolean {
  const hub = HUBS_VERSION[version];
  if (paginaTipo(version, categoria)) return true;
  return !!hub && !hub.soloPropias && categoria !== "otros" && chollosDeVersionCategoria(hub.version, categoria as IdCategoria).length >= 8;
}
