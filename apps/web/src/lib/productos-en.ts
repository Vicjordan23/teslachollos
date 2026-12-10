import { precioFinal, TIENDAS, type IdTienda } from "@chollesla/core";
import { CHOLLOS } from "@/datos/chollos";
import datos from "@/datos/catalogo-en.json";
import { COMPARATIVAS } from "@/lib/comparativas";

/** Producto de una tienda con envío y afiliación comprobados para EE. UU. (Tesery, Hansshow, Jowua), en dólares. */
interface DatoEn {
  tienda: IdTienda;
  t: string;
  p: number;
  d: number;
  img: string;
  url: string;
}

const CATALOGO = datos as Record<string, DatoEn>;

/** Los productos elegidos en la comparativa en español que existen en inglés: como mucho uno por tienda. */
export function productosEn(id: string) {
  const comparativa = COMPARATIVAS.find((c) => c.id === id);
  const usadas = new Set<string>();
  return (comparativa?.productos ?? []).flatMap((p) => {
    for (const slug of [p.slug, ...p.alternativas]) {
      const chollo = CHOLLOS.find((c) => c.slug === slug);
      const x = chollo && CATALOGO[chollo.id];
      if (!x || usadas.has(x.tienda)) continue;
      usadas.add(x.tienda);
      const t = TIENDAS[x.tienda];
      return [{ slug, titulo: x.t, tienda: x.tienda, nombreTienda: t.nombre, codigo: t.codigo, desde: x.d === 1, lista: x.p, final: precioFinal(x.p, x.tienda), foto: x.img, url: x.url }];
    }
    return [];
  });
}

export const dolares = (centimos: number) => `$${(centimos / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
