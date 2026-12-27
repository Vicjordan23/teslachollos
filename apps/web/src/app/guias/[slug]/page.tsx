import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { notFound } from "next/navigation";
import { CATEGORIAS, formatoEuros, jsonLdColeccion } from "@chollesla/core";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { Comparativa } from "@/components/Comparativa";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { PortadaGuia } from "@/components/PortadaGuia";
import { SuscripcionEmail } from "@/components/SuscripcionEmail";
import { Volver } from "@/components/Volver";
import { COMPARATIVAS } from "@/lib/comparativas";
import { GUIAS_CATEGORIA } from "@/lib/guias-categoria";
import { TarjetasTema } from "@/components/TarjetasTema";
import { TiraChollos } from "@/components/TiraChollos";
import { CHOLLOS, chollosDeVersion, primeros, resumen, TEXTO_REVISION, ULTIMA_REVISION } from "@/datos/chollos";
import { listaDelBloque, MIN_BLOQUE, portadaDe, seleccion } from "@/lib/guias-fotos";
import { CONSEJOS_CATEGORIA, HUBS_VERSION } from "@/lib/contenido";
import { hayPaginaDeModelo } from "@/lib/enlaces";
import { GUIA_POR_SLUG, GUIAS, guiasRelacionadas, type BloqueGuia, type Guia } from "@/lib/guias";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";
import { temasQueEnlazan } from "@/lib/tu-tesla/indice";

export const dynamicParams = false;

/** Guías de quien espera o acaba de recibir el coche: enlazan al checklist de entrega. */
const GUIAS_CARGA = new Set([
  "cargar-tesla-en-enchufe-normal",
  "cargadores-y-cables-para-tesla",
  "cargador-y-cable-tipo-2-para-tesla-en-espana",
  "tesla-wall-connector-precio-potencia-alternativas",
  "wall-connector-o-wallbox-para-cargar-tesla-en-casa",
  "accesorios-camping-y-viaje-para-tesla",
]);

const GUIAS_MANTENIMIENTO = new Set(["mantenimiento-tesla-que-revisar-y-cada-cuanto", "itv-tesla-cuando-toca-y-que-miran", "mejores-filtros-de-cabina-hepa-para-tesla"]);

const GUIAS_ENTREGA = new Set([
  "chuches-para-tesla-antes-de-la-entrega",
  "chuches-tesla-model-y-juniper",
  "chuches-tesla-model-3-highland",
  "errores-al-comprar-accesorios-antes-de-tener-el-tesla",
  "que-llevar-el-dia-de-la-entrega-del-tesla",
  "regalo-para-quien-espera-su-tesla",
  "primera-semana-con-tu-tesla-checklist",
  "accesorios-imprescindibles-model-y-juniper",
  "accesorios-imprescindibles-model-3-highland",
]);

export function generateStaticParams() {
  return GUIAS.map((g) => ({ slug: g.slug }));
}

function enlaceDelBloque(b: BloqueGuia, total: number): { href: string; texto: string } | null {
  const nombre = CATEGORIAS.find((c) => c.id === b.categoria)?.nombre.toLowerCase();
  if (b.version && b.categoria && hayPaginaDeModelo(b.version, b.categoria)) return { href: `/modelo/${b.version}/${b.categoria}`, texto: `Ver las ${total} opciones de ${nombre}` };
  if (b.categoria) return { href: `/categoria/${b.categoria}`, texto: `Ver todas las opciones de ${nombre}` };
  if (b.version && HUBS_VERSION[b.version]) return { href: `/modelo/${b.version}`, texto: "Ver todos los accesorios" };
  return null;
}

export async function generateMetadata({ params }: PageProps<"/guias/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = GUIA_POR_SLUG.get(slug);
  if (!g) return {};
  return metaPagina({ titulo: g.titulo, descripcion: g.descripcion, ruta: `/guias/${g.slug}`, imagen: portadaDe(g.slug)[0]?.foto });
}

function JsonLdArticulo({ g }: { g: Guia }) {
  return (
    <JsonLd
      datos={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: g.h1,
        description: g.descripcion,
        inLanguage: "es-ES",
        image: portadaDe(g.slug).slice(0, 3).map((x) => x.foto),
        ...(g.creada ? { datePublished: g.creada } : {}),
        dateModified: ULTIMA_REVISION,
        mainEntityOfPage: `${SITIO}/guias/${g.slug}`,
        author: { "@type": "Organization", name: "Chollesla", url: SITIO },
        publisher: { "@type": "Organization", name: "Chollesla", url: SITIO },
      }}
    />
  );
}

export default async function PaginaGuia({ params }: PageProps<"/guias/[slug]">) {
  const { slug } = await params;
  const g = GUIA_POR_SLUG.get(slug);
  if (!g) notFound();

  const candidatos = g.bloques
    .map((b) => ({ b, total: listaDelBloque(b).length, lista: seleccion(b) }))
    .filter((x) => x.lista.length > 0);
  // Se piden al menos MIN_BLOQUE por bloque; si ninguno llega, se enseña lo que haya (mejor uno que la guía vacía).
  const completos = candidatos.filter((x) => x.lista.length >= MIN_BLOQUE);
  const bloques = completos.length > 0 ? completos : candidatos;
  const base = g.version ? chollosDeVersion(g.version) : bloques[0] ? listaDelBloque(bloques[0].b) : CHOLLOS;
  const r = resumen(base);
  const hub = g.version ? HUBS_VERSION[g.version] : undefined;
  const otras = guiasRelacionadas(g);
  const dudas = temasQueEnlazan(`/guias/${g.slug}`);
  const suCategoria = CATEGORIAS.find((c) => c.id === g.bloques[0]?.categoria);
  const categorias = COMPARATIVAS.filter((c) => GUIAS_CATEGORIA[c.id]?.guias.includes(g.slug));

  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Guías de compra", ruta: "/guias" }, { nombre: g.h1, ruta: `/guias/${g.slug}` }]} />
      <Volver />
      <JsonLdArticulo g={g} />
      {bloques.length > 0 && (
        <JsonLd
          datos={jsonLdColeccion({
            url: `${SITIO}/guias/${g.slug}`,
            nombre: g.h1,
            descripcion: g.descripcion,
            elementos: bloques.flatMap((x) => primeros(x.lista, 3)).map((c) => ({ nombre: c.titulo, url: `${SITIO}/chollo/${c.slug}` })),
          })}
        />
      )}

      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">{g.h1}</h1>
        <PortadaGuia slug={g.slug} className="h-44 sm:h-64" prioridad />
        {g.intro.map((p) => (
          <p key={p.slice(0, 30)} className="text-texto-suave">
            {p}
          </p>
        ))}
        {g.aviso && <p className="rounded-lg border border-current/20 p-3 text-sm font-medium">{g.aviso}</p>}
        {g.destacada && (
          <Link href={`/guias/${g.destacada.slug}`} className="w-fit font-medium text-verde-boton hover:underline">
            {g.destacada.texto} →
          </Link>
        )}
        {GUIAS_CARGA.has(g.slug) && (
          <Link href="/calculadora-coste-carga-tesla" className="w-fit font-medium text-verde-boton hover:underline">
            🔌 Calculadora: cuánto cuesta cargar tu Tesla en casa al mes →
          </Link>
        )}
        {GUIAS_MANTENIMIENTO.has(g.slug) && (
          <Link href="/calendario-mantenimiento-tesla" className="w-fit font-medium text-verde-boton hover:underline">
            📅 Añade a tu calendario la ITV, los filtros y el resto →
          </Link>
        )}
        {GUIAS_ENTREGA.has(g.slug) && (
          <Link href="/checklist-entrega-tesla" className="w-fit font-medium text-verde-boton hover:underline">
            📋 Checklist imprimible: qué revisar el día de la entrega →
          </Link>
        )}
        {bloques.length > 0 && (
          <p>
            En el catálogo hay ahora <strong>{r.total.toLocaleString("es-ES")}</strong> productos relacionados, desde{" "}
            <strong>{formatoEuros(r.minimo)}</strong> hasta <strong>{formatoEuros(r.maximo)}</strong> en Amazon.es. Precios revisados el{" "}
            {TEXTO_REVISION}.
          </p>
        )}
      </section>

      <AvisoTelegram pos="guia-arriba" texto="¿Prefieres que los accesorios para tu Tesla te lleguen al móvil?" />

      {g.comparativa && <Comparativa datos={g.comparativa} />}

      <section className="flex ancho-texto flex-col gap-2">
        <h2 className="text-2xl font-semibold">{g.tituloLista ?? "Qué mirar antes de comprar"}</h2>
        <ul className="list-disc space-y-1 pl-5 text-texto-suave">
          {g.comoElegir.map((t) => (
            <li key={t.slice(0, 30)}>{t}</li>
          ))}
        </ul>
      </section>

      {bloques.map(({ b, total, lista }) => {
        const enlace = enlaceDelBloque(b, total);
        const consejo = b.texto ?? (b.categoria ? CONSEJOS_CATEGORIA[b.categoria] : undefined);
        return (
          <div key={b.titulo} className="flex flex-col gap-2">
            <TiraChollos titulo={b.titulo} etiqueta={b.titulo} lista={lista} />
            {consejo && <p className="ancho-texto text-sm text-texto-suave">{consejo}</p>}
            {enlace && (
              <Link href={enlace.href} className="w-fit text-sm font-medium text-verde-boton hover:underline">
                {enlace.texto} →
              </Link>
            )}
          </div>
        );
      })}

      {g.fuentes && (
        <section className="flex ancho-texto flex-col gap-2 text-texto-suave">
          <h2 className="text-2xl font-semibold text-texto">Manual oficial de Tesla</h2>
          <ul className="list-disc space-y-1 pl-5">
            {g.fuentes.map((f) => (
              <li key={f.url}>
                <a href={f.url} target="_blank" rel="noopener noreferrer" className="font-medium text-verde-boton hover:underline">
                  {f.texto}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex ancho-texto flex-col gap-2 text-texto-suave">
        <h2 className="text-2xl font-semibold text-texto">Sigue leyendo</h2>
        <ul className="list-disc space-y-1 pl-5">
          {suCategoria && (
            <li>
              <Link href={`/categoria/${suCategoria.id}`} className="font-medium text-verde-boton hover:underline">
                Todos los productos de {suCategoria.nombre.toLowerCase()} con precio de hoy
              </Link>
            </li>
          )}
          {categorias.map((c) => (
            <li key={c.id}>
              <Link href={`/comparativas/${c.id}`} className="font-medium text-verde-boton hover:underline">
                {c.nombre} para Tesla: guía, instalación y comparativa
              </Link>
            </li>
          ))}
          {hub && (
            <li>
              <Link href={`/modelo/${hub.version}`} className="font-medium text-verde-boton hover:underline">
                Todos los accesorios para {hub.completo}
              </Link>
            </li>
          )}
          <li>
          </li>
          <li>
            <Link href="/chollos-tesla-esta-semana" className="font-medium text-verde-boton hover:underline">
              Chollos Tesla de esta semana
            </Link>
          </li>
          {otras.map((o) => (
            <li key={o.slug}>
              <Link href={`/guias/${o.slug}`} className="font-medium text-verde-boton hover:underline">
                {o.h1}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {dudas.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold">Dudas resueltas sobre esto</h2>
          <TarjetasTema temas={dudas} />
        </section>
      )}

      <AvisoTelegram pos="guia-final" />
      <SuscripcionEmail origen={`guia-${g.slug}`.slice(0, 60)} />

      <Faq preguntas={g.preguntas} />
      <Volver />
    </main>
  );
}
