import Link from "@/components/Enlace";
import { aplicarAfiliado, fotoConAncho, formatoEuros, jsonLdColeccion } from "@chollesla/core";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { BotonCesta } from "@/components/BotonCesta";
import { EnlacesTipo } from "@/components/EnlacesTipo";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { SelloPrecio } from "@/components/SelloPrecio";
import { TablaDatos } from "@/components/TablaDatos";
import { TarjetaCompra } from "@/components/TarjetaCompra";
import { CHOLLOS, chollosDeVersion, finalDe, type CholloOficial } from "@/datos/chollos";
import { HUBS_VERSION } from "@/lib/contenido";
import { atributosSalida, enlaceSalida } from "@/lib/salida";
import { SITIO } from "@/lib/sitio";
import { elegidosDe, paginasDeVersion, PAGINAS_TIPO, restoDe, rutaTipo, type PaginaTipo } from "@/lib/version-tipo/indice";

/** Productos de «Más opciones» que se enseñan como mucho. */
const MAXIMO = 18;

const ENLACE = "font-medium text-verde-boton hover:underline";
const H2 = "text-2xl font-semibold";

/** Producto recomendado: el motivo pesa más que el título de la tienda, que suele ser larguísimo. */
function Elegido({ chollo, motivo, prioridad }: { chollo: CholloOficial; motivo: string; prioridad: boolean }) {
  const comprar = enlaceSalida(chollo.slug, aplicarAfiliado(chollo.enlace), chollo.enlaceAfiliado);
  return (
    <li className="flex gap-3 rounded-2xl border border-tarjeta-borde bg-tarjeta p-3">
      <Link href={`/chollo/${chollo.slug}`} className="w-28 shrink-0 sm:w-36">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={fotoConAncho(chollo.foto, 300)} alt={chollo.titulo} loading={prioridad ? "eager" : "lazy"} className="aspect-square w-full rounded-xl bg-white object-contain p-2" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="font-semibold">{motivo}</p>
        <Link href={`/chollo/${chollo.slug}`} className="line-clamp-2 text-sm text-texto-suave hover:underline">{chollo.titulo}</Link>
        <div className="mt-auto flex flex-wrap items-center gap-2">
          <strong className="w-full text-xl">{chollo.desde && "Desde "}{formatoEuros(finalDe(chollo))}</strong>
          {comprar && (
            <a href={comprar} rel="sponsored nofollow noopener" target="_blank" {...atributosSalida(chollo.slug, chollo.titulo, chollo.tienda)} className="rounded-full bg-oferta px-4 py-2 text-center text-sm font-bold text-white hover:bg-oferta-hover">
              Ver en Amazon
            </a>
          )}
          <BotonCesta compra={comprar} slug={chollo.slug} titulo={chollo.titulo} className="px-3 py-2 text-sm" />
        </div>
      </div>
    </li>
  );
}

/** Página de un accesorio para una versión: /modelo/<version>/<slug>. El texto está en lib/version-tipo. */
export function PaginaAccesorio({ p }: { p: PaginaTipo }) {
  const hub = HUBS_VERSION[p.version]!;
  const ruta = rutaTipo(p);
  const elegidos = elegidosDe(p, CHOLLOS);
  const resto = restoDe(p, chollosDeVersion(p.version)).sort((a, b) => finalDe(a) - finalDe(b)).slice(0, MAXIMO);
  const todos = [...elegidos.map((e) => e.producto), ...resto];
  const otros = paginasDeVersion(p.version).filter((x) => x.slug !== p.slug);
  const mismo = PAGINAS_TIPO.filter((x) => x.slug === p.slug && x.version !== p.version);
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: hub.nombre, ruta: `/modelo/${hub.version}` }, { nombre: p.nombre, ruta }]} />
      {todos.length > 0 && (
        <JsonLd
          datos={jsonLdColeccion({
            url: `${SITIO}${ruta}`,
            nombre: p.h1,
            descripcion: p.descripcion,
            elementos: todos.map((c) => ({ nombre: c.titulo, url: `${SITIO}/chollo/${c.slug}` })),
          })}
        />
      )}
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">{p.h1}</h1>
        <div className="flex flex-col gap-2 rounded-xl border-l-4 border-verde-boton bg-superficie p-4 text-lg">
          {p.respuesta.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </section>

      {elegidos.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className={H2}>Por dónde empezar</h2>
          <ul className="grid gap-3 lg:grid-cols-2">
            {elegidos.map((e, i) => (
              <Elegido key={e.producto.id} chollo={e.producto} motivo={e.motivo} prioridad={i === 0} />
            ))}
          </ul>
          <SelloPrecio />
          <p className="ancho-texto text-sm text-texto-suave">
            No los hemos probado: lo que decimos de cada uno sale de su ficha en Amazon. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos.
          </p>
        </section>
      )}

      {p.tabla && <TablaDatos titulo={p.tabla.titulo} nota={p.tabla.nota} cabeceras={p.tabla.cabeceras} filas={p.tabla.filas} />}

      <section className="flex ancho-texto flex-col gap-2">
        <h2 className={H2}>Lo que no debes comprar</h2>
        <ul className="list-disc space-y-1 pl-5">
          {p.noVale.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      {p.consejos && (
        <section className="flex ancho-texto flex-col gap-2">
          <h2 className={H2}>{p.consejos.titulo}</h2>
          <ul className="list-disc space-y-1 pl-5">
            {p.consejos.lista.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      )}

      {resto.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className={H2}>Más opciones, de menor a mayor precio</h2>
          <ul className="rejilla-compra">
            {resto.map((c) => (
              <TarjetaCompra key={c.id} chollo={c} />
            ))}
          </ul>
        </section>
      )}

      <Faq preguntas={p.preguntas} />

      <section className="flex ancho-texto flex-col gap-2">
        <h2 className={H2}>Te puede servir</h2>
        <ul className="list-disc space-y-1 pl-5">
          {p.enlaces.map((e) => (
            <li key={e.ruta}>
              <Link href={e.ruta} className={ENLACE}>{e.texto}</Link>
            </li>
          ))}
        </ul>
      </section>

      <EnlacesTipo titulo="¿Tienes otro Tesla?" paginas={mismo} porCoche />
      <EnlacesTipo titulo={`Más accesorios para tu ${hub.nombre}`} paginas={otros} />
      <Link href={`/modelo/${hub.version}`} className={`w-fit ${ENLACE}`}>Ver todo lo que vale para el {hub.nombre} →</Link>
      <AvisoTelegram pos="modelo-accesorio" />
    </main>
  );
}
