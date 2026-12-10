import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fotoConAncho, formatoEuros, TIENDAS } from "@chollesla/core";
import { Estrellas } from "@/components/Estrellas";
import { JsonLd } from "@/components/JsonLd";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { formatoFecha } from "@/datos/chollos";
import { COMPARATIVAS, comparados, comparativaPorId, type Comparado } from "@/lib/comparativas";
import { atributosSalida } from "@/lib/salida";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

export const dynamicParams = false;
export const generateStaticParams = () => COMPARATIVAS.map((c) => ({ tipo: c.id }));

export async function generateMetadata({ params }: PageProps<"/comparativas/[tipo]">): Promise<Metadata> {
  const c = comparativaPorId((await params).tipo);
  if (!c) return {};
  return metaPagina({
    titulo: `${c.nombre} para Tesla: comparativa y precios`,
    descripcion: `Comparativa de ${c.nombre.toLowerCase()} para Tesla Model 3 y Model Y: precio actualizado en cada tienda, pros, contras y código de descuento.`,
    ruta: `/comparativas/${c.id}`,
  });
}

const BOTON = "rounded-full px-5 py-2.5 text-center font-bold";

function Cambio({ x }: { x: Comparado }) {
  if (!x.cambio) return <span className="text-sm text-texto-suave">Sin cambios recientes</span>;
  const baja = x.cambio.diferencia < 0;
  return (
    <span className={`text-sm font-semibold ${baja ? "text-verde" : "text-ambar"}`}>
      {baja ? "▼ Ha bajado" : "▲ Ha subido"} {formatoEuros(Math.abs(x.cambio.diferencia))} ({x.cambio.porcentaje} %)
    </span>
  );
}

function Producto({ x, n }: { x: Comparado; n: number }) {
  const c = x.chollo;
  const t = TIENDAS[c.tienda];
  const descuento = Math.round((1 - x.final / c.precioTienda) * 100);
  return (
    <article id={`p${n}`} className="grid gap-4 rounded-2xl border border-tarjeta-borde bg-tarjeta p-4 sm:grid-cols-[180px_1fr] xl:grid-cols-[210px_1fr_230px]">
      <div className="flex flex-col gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={fotoConAncho(c.foto, 440)} alt={c.titulo} loading={n > 1 ? "lazy" : "eager"} className="aspect-square w-full rounded-xl bg-white object-contain p-2" />
        <div className="flex flex-wrap gap-1">
          {x.etiquetas.map((e) => (
            <span key={e} className="rounded-full bg-verde px-2.5 py-0.5 text-xs font-bold text-black">{e}</span>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <p className="text-xs font-bold uppercase tracking-wide text-texto-suave">{n}. {t.nombre} · {c.modelos}</p>
        <h2 className="line-clamp-3 text-lg font-semibold normal-case tracking-normal">
          <Link href={`/chollo/${c.slug}`} className="hover:underline">{c.titulo}</Link>
        </h2>
        {x.nota ? <Estrellas media={x.nota.media} opiniones={x.nota.opiniones} /> : <p className="text-sm text-texto-suave">Sin opiniones suficientes para puntuarlo</p>}
        {x.resumen && <p className="text-sm text-texto-suave">{x.resumen}</p>}
        <div className="grid gap-3 sm:grid-cols-2">
          <ul className="flex flex-col gap-1 text-sm">
            {x.pros.map((p) => (
              <li key={p} className="flex gap-2"><span className="font-bold text-verde">✓</span>{p}</li>
            ))}
          </ul>
          <ul className="flex flex-col gap-1 text-sm">
            {x.contras.map((p) => (
              <li key={p} className="flex gap-2"><span className="font-bold text-verde-boton">✕</span>{p}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2 xl:col-span-1">
        <p className="text-3xl font-semibold">{formatoEuros(x.final)}</p>
        {descuento > 0 && (
          <p className="text-sm">
            <s className="text-texto-suave">{formatoEuros(c.precioTienda)}</s> <strong className="text-verde">−{descuento} %</strong>
          </p>
        )}
        <Cambio x={x} />
        {t.codigo && (
          <p className="rounded-lg border border-dashed border-verde-boton px-3 py-2 text-sm">
            Código <strong className="select-all">{t.codigo}</strong>
          </p>
        )}
        {x.comprar && (
          <a href={x.comprar} rel="sponsored nofollow noopener" target="_blank" {...atributosSalida(c.slug, c.titulo, c.tienda)} className={`${BOTON} bg-verde-boton text-white hover:bg-verde-boton-hover`}>
            Comprar en {t.nombre}
          </a>
        )}
        {x.cesta && (
          <a href={x.cesta} rel="sponsored nofollow noopener" target="_blank" {...atributosSalida(c.slug, c.titulo, c.tienda, true)} className={`${BOTON} bg-[#FFA41C] text-black hover:bg-[#FA8900]`}>
            Añadir a la cesta
          </a>
        )}
        <p className="text-xs text-texto-suave">Precio del {formatoFecha(c.fecha)}; puede variar.</p>
      </div>
    </article>
  );
}

export default async function PaginaComparativa({ params }: PageProps<"/comparativas/[tipo]">) {
  const c = comparativaPorId((await params).tipo);
  if (!c) notFound();
  const lista = comparados(c);
  return (
    <main className="mx-auto flex w-full max-w-[1100px] flex-1 flex-col gap-5 px-4 py-6">
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${c.nombre} para Tesla`,
          itemListElement: lista.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.chollo.titulo, url: `${SITIO}/chollo/${x.chollo.slug}` })),
        }}
      />
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold">{c.icono} {c.nombre} para Tesla: comparativa</h1>
        <p className="max-w-3xl text-texto-suave">{c.intro}</p>
      </header>

      {lista.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-tarjeta-borde">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="text-left text-texto-suave">
                <th className="p-3">Producto</th>
                <th className="p-3">Tienda</th>
                <th className="p-3">Opiniones</th>
                <th className="p-3 text-right">Precio final</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((x, i) => (
                <tr key={x.chollo.slug} className="border-t border-tarjeta-borde">
                  <td className="max-w-80 p-3"><a href={`#p${i + 1}`} className="line-clamp-2 hover:underline">{i + 1}. {x.chollo.titulo}</a></td>
                  <td className="p-3">{TIENDAS[x.chollo.tienda].nombre}</td>
                  <td className="whitespace-nowrap p-3">{x.nota ? `★ ${x.nota.media.toLocaleString("es-ES", { maximumFractionDigits: 1 })} (${x.nota.opiniones})` : "—"}</td>
                  <td className="whitespace-nowrap p-3 text-right font-bold">{formatoEuros(x.final)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {lista.map((x, i) => (
        <Producto key={x.chollo.slug} x={x} n={i + 1} />
      ))}

      <section className="flex max-w-3xl flex-col gap-2 text-sm text-texto-suave">
        <h2 className="text-lg font-semibold text-texto">Cómo comparamos</h2>
        <p>
          Elegimos como mucho un producto por tienda. Las estrellas son la media que publica la propia tienda con las opiniones de sus compradores, y solo salen a partir de tres.
          Amazon no permite copiar su nota, así que resumimos lo que cuentan quienes lo han comprado. No hemos probado los productos: los pros y los contras salen de sus fichas y de esas opiniones.
        </p>
        <p>Los enlaces son de afiliado: Chollesla puede ganar una comisión si compras, sin coste extra para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos.</p>
      </section>
      <AvisoTelegram />
    </main>
  );
}
