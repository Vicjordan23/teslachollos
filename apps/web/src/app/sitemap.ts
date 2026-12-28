import type { MetadataRoute } from "next";
import { CATEGORIAS, MODELOS_WEB, TIENDAS } from "@chollesla/core";
import { CHOLLOS, chollosDeCategoria, ULTIMA_REVISION } from "@/datos/chollos";
import { RETIRADOS } from "@/datos/retirados";
import { fichaIndexable } from "@/datos/textos";
import { HUBS_VERSION } from "@/lib/contenido";
import { hayPaginaDeModelo } from "@/lib/enlaces";
import { COMPARATIVAS } from "@/lib/comparativas";
import { GUIAS } from "@/lib/guias";
import { GUIDES_EN } from "@/lib/guias-en";
import { KITS } from "@/lib/kits";
import { SECCIONES } from "@/lib/secciones";
import { SITIO } from "@/lib/sitio";
import { FECHA_ISO } from "@/lib/tu-tesla/fuentes";
import { rutaTema, TEMAS } from "@/lib/tu-tesla/indice";
import { PAGINAS_TIPO, rutaTipo } from "@/lib/version-tipo/indice";

/** Solo URL indexables y con 200: lo que está en `noindex` o da 404 no entra. `lastModified` = fecha real de los datos. */
export default function sitemap(): MetadataRoute.Sitemap {
  const revision = ULTIMA_REVISION;
  const hubsVersion = Object.values(HUBS_VERSION);
  return [
    { url: `${SITIO}/`, lastModified: revision, changeFrequency: "daily", priority: 1 },
    { url: `${SITIO}/chollos-tesla-esta-semana`, lastModified: revision, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITIO}/bajadas-de-precio`, lastModified: revision, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITIO}/comparativas`, lastModified: revision, changeFrequency: "daily", priority: 0.9 },
    ...COMPARATIVAS.map((c) => ({ url: `${SITIO}/comparativas/${c.id}`, lastModified: revision, changeFrequency: "daily" as const, priority: 0.9 })),
    ...SECCIONES.map((s) => ({ url: `${SITIO}/para/${s.slug}`, lastModified: revision, changeFrequency: "daily" as const, priority: 0.8 })),
    { url: `${SITIO}/kits`, lastModified: revision, changeFrequency: "daily", priority: 0.8 },
    ...KITS.map(({ kit }) => ({ url: `${SITIO}/kits/${kit.slug}`, lastModified: revision, changeFrequency: "daily" as const, priority: 0.8 })),
    { url: `${SITIO}/en`, lastModified: revision, changeFrequency: "weekly", priority: 0.7 },
    ...Object.values(GUIDES_EN).map((g) => ({ url: `${SITIO}/en/${g.slug}`, lastModified: revision, changeFrequency: "weekly" as const, priority: 0.7 })),
    { url: `${SITIO}/guias`, lastModified: revision, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITIO}/tu-tesla`, lastModified: FECHA_ISO, changeFrequency: "monthly", priority: 0.9 },
    ...TEMAS.map((t) => ({ url: `${SITIO}${rutaTema(t.slug)}`, lastModified: t.fecha?.[1] ?? FECHA_ISO, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITIO}/checklist-entrega-tesla`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITIO}/que-tesla-tengo`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITIO}/calendario-mantenimiento-tesla`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITIO}/calculadora-coste-carga-tesla`, changeFrequency: "monthly", priority: 0.8 },
    ...GUIAS.map((g) => ({ url: `${SITIO}/guias/${g.slug}`, lastModified: revision, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...hubsVersion.map((h) => ({ url: `${SITIO}/modelo/${h.version}`, lastModified: revision, changeFrequency: "daily" as const, priority: 0.9 })),
    ...hubsVersion.flatMap((h) =>
      CATEGORIAS.filter((c) => hayPaginaDeModelo(h.version, c.id) && !PAGINAS_TIPO.some((p) => p.version === h.version && p.slug === c.id)).map((c) => ({
        url: `${SITIO}/modelo/${h.version}/${c.id}`,
        lastModified: revision,
        changeFrequency: "daily" as const,
        priority: 0.8,
      })),
    ),
    ...PAGINAS_TIPO.map((p) => ({ url: `${SITIO}${rutaTipo(p)}`, lastModified: revision, changeFrequency: "daily" as const, priority: 0.8 })),
    ...MODELOS_WEB.map((m) => ({ url: `${SITIO}/modelo/${m.id}`, lastModified: revision, changeFrequency: "daily" as const, priority: 0.8 })),
    ...CATEGORIAS.filter((c) => chollosDeCategoria(c.id).length > 0).map((c) => ({ url: `${SITIO}/categoria/${c.id}`, lastModified: revision, changeFrequency: "daily" as const, priority: 0.7 })),
    { url: `${SITIO}/comunidad`, changeFrequency: "daily" as const, priority: 0.4 },
    ...CHOLLOS.filter(fichaIndexable).map((c) => ({ url: `${SITIO}/chollo/${c.slug}`, lastModified: c.fecha, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...RETIRADOS.filter((r) => r.conservar).map((r) => ({ url: `${SITIO}/chollo/${r.slug}`, lastModified: r.visto, changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
}
