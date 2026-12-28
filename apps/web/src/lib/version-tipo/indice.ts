import type { IdVersion } from "@chollesla/core";

import { MODEL_3_HIGHLAND } from "./model-3-highland";
import { MODEL_3_LEGACY } from "./model-3-legacy";
import { MODEL_Y_JUNIPER } from "./model-y-juniper";
import { MODEL_Y_LEGACY } from "./model-y-legacy";
import { STANDARD } from "./standard";
import type { PaginaTipo } from "./tipos";

export type { PaginaTipo } from "./tipos";

export const PAGINAS_TIPO: PaginaTipo[] = [
  ...MODEL_Y_JUNIPER,
  ...STANDARD,
  ...MODEL_Y_LEGACY,
  ...MODEL_3_HIGHLAND,
  ...MODEL_3_LEGACY,
];

export const rutaTipo = (p: Pick<PaginaTipo, "version" | "slug">) => `/modelo/${p.version}/${p.slug}`;

export const paginaTipo = (version: string, slug: string) =>
  PAGINAS_TIPO.find((p) => p.version === version && p.slug === slug);

export const paginasDeVersion = (version: IdVersion) => PAGINAS_TIPO.filter((p) => p.version === version);

/** Los productos de «Por dónde empezar», en el orden escrito y sin los que ya no se venden. */
export function elegidosDe<T extends { id: string }>(p: PaginaTipo, catalogo: readonly T[]): { producto: T; motivo: string }[] {
  const porId = new Map(catalogo.map((o) => [o.id, o]));
  return p.elegidos.flatMap(([id, motivo]) => {
    const producto = porId.get(id);
    return producto ? [{ producto, motivo }] : [];
  });
}

/**
 * El resto de productos que valen para esa versión y son de ese accesorio.
 * `deVersion` ya tiene que venir filtrado por versión: aquí solo se mira el tipo y el título.
 */
export function restoDe<T extends { id: string; tipo?: string; titulo: string }>(p: PaginaTipo, deVersion: readonly T[]): T[] {
  const quitar = new Set([...(p.fuera ?? []), ...p.elegidos.map(([id]) => id)]);
  const patron = p.buscar ? new RegExp(p.buscar, "i") : null;
  return deVersion.filter(
    (o) =>
      !quitar.has(o.id) &&
      (!p.tipos || (o.tipo !== undefined && p.tipos.includes(o.tipo))) &&
      (!patron || patron.test(o.titulo)),
  );
}
