import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { notFound } from "next/navigation";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { ListaCodigos } from "@/components/ListaCodigos";
import { Migas } from "@/components/Migas";
import { SuscripcionEmail } from "@/components/SuscripcionEmail";
import { TablaDatos } from "@/components/TablaDatos";
import { TarjetasTema } from "@/components/TarjetasTema";
import { TiraChollos } from "@/components/TiraChollos";
import { MIN_BLOQUE, seleccion } from "@/lib/guias-fotos";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";
import { FECHA_FUENTES, FECHA_ISO } from "@/lib/tu-tesla/fuentes";
import { rutaTema, TEMA_POR_SLUG, TEMAS } from "@/lib/tu-tesla/indice";
import { resolverTabla } from "@/lib/tu-tesla/tablas";

export const dynamicParams = false;

export function generateStaticParams() {
  return TEMAS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tu-tesla/[slug]">): Promise<Metadata> {
  const t = TEMA_POR_SLUG.get((await params).slug);
  return t ? metaPagina({ titulo: t.titulo, descripcion: t.descripcion, ruta: rutaTema(t.slug) }) : {};
}

const ENLACE = "font-medium text-verde-boton hover:underline";

export default async function PaginaTema({ params }: PageProps<"/tu-tesla/[slug]">) {
  const t = TEMA_POR_SLUG.get((await params).slug);
  if (!t) notFound();
  const productos = t.bloque ? seleccion(t.bloque) : [];
  const relacionados = t.relacionados.flatMap((s) => TEMA_POR_SLUG.get(s) ?? []);
  const [fecha, fechaIso] = t.fecha ?? [FECHA_FUENTES, FECHA_ISO];
  const url = `${SITIO}${rutaTema(t.slug)}`;
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Dudas de tu Tesla", ruta: "/tu-tesla" }, { nombre: t.nombre, ruta: rutaTema(t.slug) }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: t.h1,
          description: t.descripcion,
          inLanguage: "es-ES",
          image: `${SITIO}/og-chollesla.png`,
          datePublished: fechaIso,
          dateModified: fechaIso,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: "Chollesla", url: SITIO },
          publisher: { "@type": "Organization", name: "Chollesla", url: SITIO },
        }}
      />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">{t.h1}</h1>
        <div className="flex flex-col gap-2 rounded-xl border-l-4 border-verde-boton bg-superficie p-4 text-lg">
          {t.respuesta.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {t.aviso && <p className="ancho-texto rounded-lg border border-current/20 p-3 font-medium">⚠️ {t.aviso}</p>}
      {t.slug === "codigos-de-error-tesla" && <ListaCodigos />}

      {t.tablas?.map((tabla) => <TablaDatos key={tabla.titulo} titulo={tabla.titulo} nota={tabla.nota} {...resolverTabla(tabla)} />)}

      {t.pasos && (
        <section className="flex ancho-texto flex-col gap-2">
          <h2 className="text-2xl font-semibold">{t.pasos.titulo}</h2>
          <ol className="list-decimal space-y-2 pl-6">
            {t.pasos.lista.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </section>
      )}

      {t.secciones?.map((s) => (
        <section key={s.titulo} className="flex ancho-texto flex-col gap-2">
          <h2 className="text-2xl font-semibold">{s.titulo}</h2>
          {s.parrafos?.map((p) => <p key={p}>{p}</p>)}
          {s.lista && (
            <ul className="list-disc space-y-1 pl-5">
              {s.lista.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {t.bloque && productos.length >= MIN_BLOQUE && <TiraChollos titulo={t.bloque.titulo} etiqueta={t.bloque.titulo} lista={productos} />}

      <Faq preguntas={t.preguntas} />

      {t.enlaces && (
        <section className="flex ancho-texto flex-col gap-2">
          <h2 className="text-2xl font-semibold">Te puede servir</h2>
          <ul className="list-disc space-y-1 pl-5">
            {t.enlaces.map((e) => (
              <li key={e.ruta}>
                <Link href={e.ruta} className={ENLACE}>{e.texto}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Más dudas resueltas</h2>
        <TarjetasTema temas={relacionados} />
        <Link href="/tu-tesla" className={`w-fit ${ENLACE}`}>Ver todas las dudas →</Link>
      </section>

      <AvisoTelegram pos="tu-tesla-tema" />
      <SuscripcionEmail origen={`tema-${t.slug}`.slice(0, 60)} />

      <p className="ancho-texto text-sm text-texto-suave">
        Fuentes, consultadas el {fecha}:{" "}
        {t.fuentes.map((f, i) => (
          <span key={f.url}>
            {i > 0 && " · "}
            <a href={f.url} target="_blank" rel="noopener" className="text-verde-boton hover:underline">{f.texto}</a>
          </span>
        ))}
        . Chollesla no es una web oficial de Tesla: si algo no coincide con tu coche, manda su manual.
      </p>
    </main>
  );
}
