import type { MetadataRoute } from "next";
import { CATEGORIAS, MODELOS_WEB } from "@chollesla/core";
import { CHOLLOS, chollosDeCategoria, chollosDeModelo, chollosDeVersion, chollosDeVersionCategoria, ULTIMA_REVISION, type CholloOficial } from "@/datos/chollos";
import { RETIRADOS } from "@/datos/retirados";
import { fichaIndexable } from "@/datos/textos";
import { HUBS_VERSION } from "@/lib/contenido";
import { COMPARATIVAS, comparados } from "@/lib/comparativas";
import { GUIAS } from "@/lib/guias";
import { listaDelBloque } from "@/lib/guias-fotos";
import { GUIDES_EN } from "@/lib/guias-en";
import { SITIO } from "@/lib/sitio";

/** Mismo mínimo que `app/modelo/[modelo]/[categoria]`: solo se listan las páginas que existen. */
const MINIMO_VERSION_CATEGORIA = 8;

/**
 * Fecha real de una lista de productos: la revisión de precio más reciente de los que la página
 * enseña. Antes todo el sitemap llevaba la fecha global del catálogo, así que cada despliegue
 * diario «actualizaba» también las guías que no habían cambiado.
 */
function fechaDe(lista: CholloOficial[]): string | undefined {
  const max = lista.reduce((m, c) => (c.fecha > m ? c.fecha : m), "");
  return max || undefined;
}

function fechaGuia(bloques: (typeof GUIAS)[number]["bloques"]): string | undefined {
  return fechaDe([...new Map(bloques.flatMap((b) => listaDelBloque(b)).map((c) => [c.slug, c])).values()]);
}

function fechaComparativa(id: string): string | undefined {
  const c = COMPARATIVAS.find((x) => x.id === id);
  return c ? fechaDe(comparados(c).map((x) => x.chollo)) : undefined;
}

/**
 * Solo URL indexables y con 200: fuera paginación (noindex), legales, búsqueda, cuenta, admin,
 * auth y filtros. `lastModified` es la fecha real de los productos de cada página, no la del despliegue.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const revision = ULTIMA_REVISION;
  const hubsVersion = Object.values(HUBS_VERSION);
  return [
    { url: `${SITIO}/`, lastModified: revision, changeFrequency: "daily", priority: 1 },
    { url: `${SITIO}/chollos-tesla-esta-semana`, lastModified: revision, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITIO}/bajadas-de-precio`, lastModified: revision, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITIO}/comparativas`, lastModified: revision, changeFrequency: "weekly", priority: 0.9 },
    ...COMPARATIVAS.map((c) => ({ url: `${SITIO}/comparativas/${c.id}`, lastModified: fechaComparativa(c.id), changeFrequency: "weekly" as const, priority: 0.9 })),
    { url: `${SITIO}/en`, lastModified: revision, changeFrequency: "weekly", priority: 0.7 },
    ...Object.entries(GUIDES_EN).map(([id, g]) => ({ url: `${SITIO}/en/${g.slug}`, lastModified: fechaComparativa(id), changeFrequency: "weekly" as const, priority: 0.7 })),
    { url: `${SITIO}/guias`, lastModified: revision, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITIO}/checklist-entrega-tesla`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITIO}/calculadora-coste-carga-tesla`, changeFrequency: "monthly", priority: 0.8 },
    ...GUIAS.map((g) => ({ url: `${SITIO}/guias/${g.slug}`, lastModified: fechaGuia(g.bloques), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...hubsVersion.map((h) => ({ url: `${SITIO}/modelo/${h.version}`, lastModified: fechaDe(chollosDeVersion(h.version)), changeFrequency: "daily" as const, priority: 0.9 })),
    ...hubsVersion.flatMap((h) =>
      CATEGORIAS.filter((c) => c.id !== "otros" && chollosDeVersionCategoria(h.version, c.id).length >= MINIMO_VERSION_CATEGORIA).map((c) => ({
        url: `${SITIO}/modelo/${h.version}/${c.id}`,
        lastModified: fechaDe(chollosDeVersionCategoria(h.version, c.id)),
        changeFrequency: "daily" as const,
        priority: 0.8,
      })),
    ),
    ...MODELOS_WEB.map((m) => ({ url: `${SITIO}/modelo/${m.id}`, lastModified: fechaDe(chollosDeModelo(m.id)), changeFrequency: "daily" as const, priority: 0.8 })),
    ...CATEGORIAS.filter((c) => chollosDeCategoria(c.id).length > 0).map((c) => ({
      url: `${SITIO}/categoria/${c.id}`,
      lastModified: fechaDe(chollosDeCategoria(c.id)),
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
    { url: `${SITIO}/comunidad`, changeFrequency: "daily" as const, priority: 0.4 },
    ...CHOLLOS.filter(fichaIndexable).map((c) => ({ url: `${SITIO}/chollo/${c.slug}`, lastModified: c.fecha, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...RETIRADOS.filter((r) => r.conservar).map((r) => ({ url: `${SITIO}/chollo/${r.slug}`, lastModified: r.visto, changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
}
