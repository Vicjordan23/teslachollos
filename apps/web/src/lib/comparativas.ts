import { aplicarAfiliado, precioFinal, TIENDAS } from "@chollesla/core";
import { cholloPorSlug } from "@/datos/chollos";
import type { CholloOficial } from "@/datos/chollos";
import bajadas from "@/datos/bajadas.json";
import datos from "@/datos/comparativas.json";
import opinionesAmazon from "@/datos/opiniones.json";
import valoraciones from "@/datos/valoraciones.json";
import variantes from "@/datos/variantes.json";
import { urlCestaAmazon } from "@/lib/amazon";
import { enlaceSalida } from "@/lib/salida";

export interface Comparativa {
  id: string;
  grupo: string;
  icono: string;
  nombre: string;
  intro: string;
  productos: { slug: string; alternativas: string[]; pros: string[]; contras: string[] }[];
}

export const COMPARATIVAS = datos as Comparativa[];

export const GRUPOS = [...new Set(COMPARATIVAS.map((c) => c.grupo))];

const VALORACIONES = valoraciones as Record<string, { nota: number; opiniones: number }>;
const VARIANTES = variantes as Record<string, string>;
const OPINIONES = opinionesAmazon as Record<string, string>;
const CAMBIOS = bajadas as Record<string, { antes: number; fecha: string }>;

/** Con menos opiniones que estas no se enseñan estrellas: no dicen nada. */
export const MINIMO_OPINIONES = 3;

export interface Comparado {
  chollo: CholloOficial;
  pros: string[];
  contras: string[];
  final: number;
  /** Nota media publicada en la propia tienda; null si no la hay o son muy pocas opiniones. */
  nota: { media: number; opiniones: number } | null;
  /** Resumen de lo que cuentan los compradores (Amazon, que no permite copiar su nota). */
  resumen: string | null;
  /** Cambio de precio reciente: céntimos respecto al precio anterior (negativo = ha bajado). */
  cambio: { diferencia: number; porcentaje: number } | null;
  comprar: string | null;
  cesta: string | null;
  etiquetas: string[];
}

/** Enlace que deja el producto en la cesta de la tienda, con el afiliado. Solo si no hay que elegir variante. */
function enlaceCesta(c: CholloOficial): string | null {
  if (c.tienda === "amazon") return urlCestaAmazon([c.id]);
  const variante = VARIANTES[c.slug];
  const enlace = aplicarAfiliado(c.enlace);
  if (!variante || enlace.estado !== "ok") return null;
  const url = new URL(enlace.url);
  url.pathname = `/cart/${variante}:1`;
  url.searchParams.set("storefront", "true");
  // Shopify aplica el código al abrir el enlace: la persona ya lo ve descontado en la cesta.
  const codigo = TIENDAS[c.tienda].codigo;
  if (codigo) url.searchParams.set("discount", codigo);
  return url.toString();
}

function cambioDe(c: CholloOficial): Comparado["cambio"] {
  const b = CAMBIOS[c.id];
  if (!b || b.antes === c.precioTienda) return null;
  const antes = precioFinal(b.antes, c.tienda);
  const diferencia = precioFinal(c.precioTienda, c.tienda) - antes;
  return { diferencia, porcentaje: Math.round((Math.abs(diferencia) / antes) * 100) };
}

function resumenDe(c: CholloOficial): string | null {
  if (c.tienda === "amazon") return OPINIONES[c.id] ?? null;
  const positivas = (c as { positivas?: number }).positivas;
  return positivas ? `${Math.round(positivas)} % de opiniones positivas en AliExpress.` : null;
}

/** Productos de una comparativa que siguen a la venta: si el elegido ya no está, entra su alternativa de la misma tienda. */
export function comparados(c: Comparativa): Comparado[] {
  const lista = c.productos.flatMap((p) => {
    const principal = cholloPorSlug(p.slug);
    const chollo = principal ?? p.alternativas.map(cholloPorSlug).find(Boolean);
    if (!chollo) return [];
    const v = VALORACIONES[chollo.slug];
    return [
      {
        chollo,
        pros: principal ? p.pros : [],
        contras: principal ? p.contras : [],
        final: precioFinal(chollo.precioTienda, chollo.tienda),
        nota: v && v.opiniones >= MINIMO_OPINIONES ? { media: v.nota, opiniones: v.opiniones } : null,
        resumen: resumenDe(chollo),
        cambio: cambioDe(chollo),
        comprar: enlaceSalida(chollo.slug, aplicarAfiliado(chollo.enlace), chollo.enlaceAfiliado),
        cesta: enlaceCesta(chollo),
        etiquetas: [] as string[],
      },
    ];
  });
  if (lista.length > 1) {
    const barato = lista.reduce((a, b) => (b.final < a.final ? b : a));
    barato.etiquetas.push("El más barato");
    // Media ajustada: pocas opiniones pesan menos que muchas.
    const ajustada = (n: NonNullable<Comparado["nota"]>) => (n.media * n.opiniones + 4.5 * 5) / (n.opiniones + 5);
    const mejor = lista.filter((x) => x.nota).sort((a, b) => ajustada(b.nota!) - ajustada(a.nota!))[0];
    mejor?.etiquetas.push("Mejor valorado");
  }
  return lista;
}

export const comparativaPorId = (id: string) => COMPARATIVAS.find((c) => c.id === id);

