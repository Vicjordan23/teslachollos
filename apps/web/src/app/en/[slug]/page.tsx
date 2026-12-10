import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fotoConAncho, jsonLdMigas } from "@chollesla/core";
import { JsonLd } from "@/components/JsonLd";
import { ULTIMA_REVISION } from "@/datos/chollos";
import { GUIDES_EN, ID_POR_SLUG_EN, rutaEn } from "@/lib/guias-en";
import { dolares, productosEn } from "@/lib/productos-en";
import { atributosSalida } from "@/lib/salida";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

export const dynamicParams = false;
export const generateStaticParams = () => Object.values(GUIDES_EN).map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: PageProps<"/en/[slug]">): Promise<Metadata> {
  const id = ID_POR_SLUG_EN.get((await params).slug);
  if (!id) return {};
  const g = GUIDES_EN[id]!;
  return metaPagina({ titulo: g.title, descripcion: g.description, ruta: `/en/${g.slug}`, ingles: `/en/${g.slug}`, espanol: `/comparativas/${id}` });
}

const H2 = "text-2xl font-semibold";

function Lista({ items, ordenada }: { items: string[]; ordenada?: boolean }) {
  const T = ordenada ? "ol" : "ul";
  return (
    <T className={`flex flex-col gap-1 pl-5 ${ordenada ? "list-decimal" : "list-disc"}`}>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </T>
  );
}

export default async function GuiaIngles({ params }: PageProps<"/en/[slug]">) {
  const id = ID_POR_SLUG_EN.get((await params).slug);
  if (!id) notFound();
  const g = GUIDES_EN[id]!;
  const productos = productosEn(id);
  const url = `${SITIO}/en/${g.slug}`;
  return (
    <main className="mx-auto flex w-full max-w-[1100px] flex-1 flex-col gap-5 px-4 py-6">
      <JsonLd datos={jsonLdMigas([{ nombre: "Guides", url: `${SITIO}/en` }, { nombre: g.name, url }])} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          inLanguage: "en-US",
          dateModified: ULTIMA_REVISION,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: "Chollesla", url: SITIO },
          publisher: { "@type": "Organization", name: "Chollesla", url: SITIO },
        }}
      />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: g.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-texto-suave">
        <Link href="/en" className="hover:underline">Guides</Link> › <span aria-current="page">{g.name}</span>
      </nav>
      <h1 className="text-3xl font-semibold">{g.title}</h1>
      <p className="max-w-3xl">{g.what}</p>
      <div className="max-w-3xl"><Lista items={g.uses} /></div>

      <h2 className={H2}>Where to buy (ships to the US)</h2>
      {productos.length === 0 && <p className="text-texto-suave">We do not currently list a product in this category from a store with verified US shipping.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {productos.map((x) => (
          <article key={x.slug} className="flex flex-col gap-2 rounded-2xl border border-tarjeta-borde bg-tarjeta p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fotoConAncho(x.foto, 440)} alt={x.titulo} loading="lazy" className="aspect-square w-full rounded-xl bg-white object-contain p-2" />
            <h3 className="line-clamp-3 font-semibold">{x.titulo}</h3>
            <p className="text-2xl font-semibold">{x.desde ? "from " : ""}{dolares(x.final)}</p>
            {x.codigo && (
              <p className="text-sm">
                <s className="text-texto-suave">{dolares(x.lista)}</s> with code <strong className="select-all">{x.codigo}</strong>
              </p>
            )}
            <a href={x.url} rel="sponsored nofollow noopener" target="_blank" {...atributosSalida(x.slug, x.titulo, x.tienda)} className="mt-auto rounded-full bg-verde-boton px-5 py-2.5 text-center font-bold text-white hover:bg-verde-boton-hover">
              Buy at {x.nombreTienda}
            </a>
          </article>
        ))}
      </div>

      <section className="flex max-w-3xl flex-col gap-3">
        <h2 className={H2}>How to install</h2>
        <p><strong>Difficulty:</strong> {g.difficulty}.</p>
        <Lista items={g.steps} ordenada />
        {g.warning && <p className="rounded-xl border-l-4 border-verde-boton bg-ambar-claro p-3 text-sm">⚠️ {g.warning}</p>}
      </section>
      <section className="flex max-w-3xl flex-col gap-3">
        <h2 className={H2}>Fitment and what to check</h2>
        <p>{g.fit}</p>
        <Lista items={g.check} />
      </section>
      <section className="flex max-w-3xl flex-col gap-2">
        <h2 className={H2}>FAQ</h2>
        {g.faq.map(([q, a]) => (
          <details key={q} className="rounded-xl border border-tarjeta-borde bg-tarjeta p-4">
            <summary className="cursor-pointer font-medium">{q}</summary>
            <p className="mt-2 text-texto-suave">{a}</p>
          </details>
        ))}
      </section>
      {g.sources && (
        <p className="max-w-3xl text-sm text-texto-suave">
          Sources:{" "}
          {g.sources.map((f) => (
            <a key={f.url} href={f.url} target="_blank" rel="noopener" className="underline">{f.text}</a>
          ))}
        </p>
      )}
      <nav aria-label="Related guides" className="flex flex-wrap gap-2 text-sm">
        {g.related.map((r) => (
          <Link key={r} href={rutaEn(r) ?? "/en"} className="rounded-full border border-borde px-3 py-1 hover:border-verde-boton">
            {GUIDES_EN[r]?.name}
          </Link>
        ))}
        <Link href={`/comparativas/${id}`} hrefLang="es" lang="es" className="rounded-full border border-borde px-3 py-1 hover:border-verde-boton">Ver en español</Link>
      </nav>
    </main>
  );
}
