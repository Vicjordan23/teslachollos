import { CHOLLOS } from "@/datos/chollos";
import { GUIAS } from "@/lib/guias";

export interface TocaCrear {
  que: "Guía o review" | "Comparativa";
  nombre: string;
  clics: number;
}

/** Qué contenido toca crear según los clics a Amazon de 7 días: 3 en un producto = guía o review; 2 productos de la misma categoría = comparativa. */
export function colaContenido(clics: { slug: string }[]): TocaCrear[] {
  const porSlug = new Map<string, number>();
  for (const c of clics) porSlug.set(c.slug, (porSlug.get(c.slug) ?? 0) + 1);
  const escrito = JSON.stringify(GUIAS);
  const cola: TocaCrear[] = [];
  const porCategoria = new Map<string, { titulo: string; n: number }[]>();
  for (const [slug, n] of [...porSlug].sort((a, b) => b[1] - a[1])) {
    const chollo = CHOLLOS.find((c) => c.slug === slug);
    if (!chollo) continue;
    if (n >= 3 && !escrito.includes(`"${slug}"`) && !escrito.includes(`/chollo/${slug}`)) cola.push({ que: "Guía o review", nombre: chollo.titulo, clics: n });
    porCategoria.set(chollo.categoria, [...(porCategoria.get(chollo.categoria) ?? []), { titulo: chollo.titulo, n }]);
  }
  for (const [categoria, l] of porCategoria) {
    if (l.length < 2) continue;
    const top = l.slice(0, 4);
    cola.push({ que: "Comparativa", nombre: `${categoria}: ${top.map((p) => p.titulo).join(" · ")}`, clics: l.reduce((a, p) => a + p.n, 0) });
  }
  return cola;
}
