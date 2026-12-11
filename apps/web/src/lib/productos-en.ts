import { comparados, comparativaPorId } from "@/lib/comparativas";

/** Los productos de la comparativa en español, que se compran en Amazon.es (envía a buena parte de Europa). */
export function productosEn(id: string) {
  const comparativa = comparativaPorId(id);
  if (!comparativa) return [];
  return comparados(comparativa).flatMap((x) =>
    x.comprar ? [{ slug: x.chollo.slug, titulo: x.chollo.titulo, final: x.final, foto: x.chollo.foto, url: x.comprar }] : [],
  );
}

export const euros = (centimos: number) => `€${(centimos / 100).toLocaleString("en-IE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
