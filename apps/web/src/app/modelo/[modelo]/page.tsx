import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { notFound } from "next/navigation";
import { CATEGORIAS, formatoEuros, MODELOS_WEB, jsonLdColeccion, nombreModelo, type IdModelo } from "@chollesla/core";
import { EnlacesTipo } from "@/components/EnlacesTipo";
import { Faq } from "@/components/Faq";
import { Filtros } from "@/components/Filtros";
import { JsonLd } from "@/components/JsonLd";
import { ListaGuias } from "@/components/ListaGuias";
import { GUIAS, guiasMejores } from "@/lib/guias";
import { Migas } from "@/components/Migas";
import { Paginacion } from "@/components/Paginacion";
import { Rejilla } from "@/components/Rejilla";
import { TarjetasTema } from "@/components/TarjetasTema";
import { TiraChollos } from "@/components/TiraChollos";
import { chollosDeModelo, chollosDeVersion, chollosDeVersionCategoria, pagina, primeros, resumen, TEXTO_REVISION, totalPaginas } from "@/datos/chollos";
import { HUBS_VERSION, IDS_HUBS_VERSION, type HubVersion } from "@/lib/contenido";
import { hayPaginaDeModelo } from "@/lib/enlaces";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";
import { temasDeModelo } from "@/lib/tu-tesla/indice";
import { paginasDeVersion } from "@/lib/version-tipo/indice";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...MODELOS_WEB.map((m) => ({ modelo: m.id })), ...IDS_HUBS_VERSION.map((id) => ({ modelo: id }))];
}

function modeloValido(id: string): IdModelo | null {
  return MODELOS_WEB.some((m) => m.id === id) ? (id as IdModelo) : null;
}

export async function generateMetadata({ params }: PageProps<"/modelo/[modelo]">): Promise<Metadata> {
  const { modelo } = await params;
  const hub = HUBS_VERSION[modelo];
  if (hub) {
    const n = chollosDeVersion(hub.version).length;
    return metaPagina({
      titulo: `Accesorios Tesla ${hub.nombre}: ${n.toLocaleString("es-ES")} chollos`,
      descripcion: `Accesorios para el ${hub.completo} con el precio de Amazon.es revisado cada día: alfombrillas, protectores de pantalla, carga, iluminación y más.`,
      ruta: `/modelo/${hub.version}`,
    });
  }
  const id = modeloValido(modelo);
  if (!id) return {};
  const n = chollosDeModelo(id).length;
  return metaPagina({
    titulo: `Accesorios para Tesla ${nombreModelo(id)}: ${n.toLocaleString("es-ES")} chollos`,
    descripcion: `Accesorios compatibles con el Tesla ${nombreModelo(id)} con el precio de Amazon.es revisado cada día: alfombrillas, fundas, cargadores, organizadores y más.`,
    ruta: `/modelo/${id}`,
  });
}

export default async function PaginaModelo({ params }: PageProps<"/modelo/[modelo]">) {
  const { modelo } = await params;
  const hub = HUBS_VERSION[modelo];
  if (hub) return <PaginaHub id={hub.version} />;
  const id = modeloValido(modelo);
  if (!id) notFound();
  const lista = chollosDeModelo(id);
  const versiones = Object.values(HUBS_VERSION).filter((h) => h.modelo === id);
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-5 px-4 py-6">
      <Migas migas={[{ nombre: `Tesla ${nombreModelo(id)}`, ruta: `/modelo/${id}` }]} />
      <JsonLd
        datos={jsonLdColeccion({
          url: `${SITIO}/modelo/${id}`,
          nombre: `Accesorios para Tesla ${nombreModelo(id)}`,
          descripcion: `Chollos compatibles con el Tesla ${nombreModelo(id)}.`,
          elementos: primeros(lista, 24).map((c) => ({ nombre: c.titulo, url: `${SITIO}/chollo/${c.slug}` })),
        })}
      />
      <section className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">Accesorios para Tesla {nombreModelo(id)}</h1>
        <p className="text-texto-suave">{lista.length.toLocaleString("es-ES")} chollos compatibles, incluidos los universales.</p>
        {versiones.length > 0 && (
          <p>
            Los accesorios cambian mucho de un año a otro. Mira los que valen para tu versión:{" "}
            {versiones.map((v, i) => (
              <span key={v.version}>
                {i > 0 && ", "}
                <Link href={`/modelo/${v.version}`} className="font-medium text-verde-boton hover:underline">
                  {v.nombre}
                </Link>
              </span>
            ))}
            .
          </p>
        )}
        <nav aria-label="Categorías" className="flex flex-wrap gap-2">
          {CATEGORIAS.filter((c) => c.id !== "otros" && lista.some((x) => x.categoria === c.id)).map((c) => (
            <Link key={c.id} href={`/categoria/${c.id}`} className="rounded-full border border-borde bg-superficie px-4 py-1.5 text-sm hover:border-verde-boton">
              {c.nombre}
            </Link>
          ))}
        </nav>
        <Filtros filtro={{ modelo: id }} />
      </section>
      <Rejilla chollos={pagina(lista, 1)} prioridad={3} />
      <Paginacion actual={1} total={totalPaginas(lista)} base={`/modelo/${id}`} prefijo={`/modelo/${id}`} />
      <DudasModelo id={id} />
      <ListaGuias
        titulo={`Guías para tu Tesla ${nombreModelo(id)}`}
        guias={[...new Set([...GUIAS.filter((g) => versiones.some((v) => v.version === g.version)), ...guiasMejores()])].slice(0, 6)}
      />
    </main>
  );
}

function DudasModelo({ id }: { id: IdModelo }) {
  if (id !== "model-3" && id !== "model-y") return null;
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-2xl font-semibold">Dudas del {nombreModelo(id)}, resueltas</h2>
      <TarjetasTema temas={temasDeModelo(id)} />
    </section>
  );
}

/** Página de esa categoría para la versión o, si no la hay, la categoría general. */
function enlaceCategoria(hub: HubVersion, categoria: string) {
  return hayPaginaDeModelo(hub.version, categoria) ? `/modelo/${hub.version}/${categoria}` : `/categoria/${categoria}`;
}

function PaginaHub({ id }: { id: string }) {
  const hub = HUBS_VERSION[id]!;
  const lista = chollosDeVersion(hub.version);
  const r = resumen(lista);
  const secciones = CATEGORIAS.filter((c) => c.id !== "otros").map((c) => ({ c, lista: chollosDeVersionCategoria(hub.version, c.id) })).filter((s) => s.lista.length >= 3);
  const ruta = `/modelo/${hub.version}`;
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: `Tesla ${nombreModelo(hub.modelo)}`, ruta: `/modelo/${hub.modelo}` }, { nombre: hub.nombre, ruta }]} />
      <JsonLd
        datos={jsonLdColeccion({
          url: `${SITIO}${ruta}`,
          nombre: `Accesorios para ${hub.completo}`,
          descripcion: `Accesorios compatibles con el ${hub.completo}, con precio de Amazon.es revisado cada día.`,
          elementos: secciones.flatMap((s) => primeros(s.lista, 2)).map((c) => ({ nombre: c.titulo, url: `${SITIO}/chollo/${c.slug}` })),
        })}
      />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">Accesorios para {hub.completo}</h1>
        {hub.parrafos.map((p) => (
          <p key={p.slice(0, 30)} className="text-texto-suave">
            {p}
          </p>
        ))}
        <p>
          Hoy hay <strong>{r.total.toLocaleString("es-ES")}</strong> accesorios para el {hub.nombre}, desde{" "}
          <strong>{formatoEuros(r.minimo)}</strong> hasta <strong>{formatoEuros(r.maximo)}</strong> en Amazon.es. Precios
          revisados el {TEXTO_REVISION}.
        </p>
      </section>

      <EnlacesTipo titulo="¿Qué accesorio buscas?" paginas={paginasDeVersion(hub.version)} />

      {!hub.soloPropias && (
        <nav aria-label={`Categorías para ${hub.nombre}`} className="flex flex-wrap gap-2">
          {secciones.map((s) => (
            <Link key={s.c.id} href={enlaceCategoria(hub, s.c.id)} className="rounded-full border border-borde bg-superficie px-4 py-1.5 text-sm hover:border-verde-boton">
              {s.c.nombre} ({s.lista.length})
            </Link>
          ))}
        </nav>
      )}

      {secciones.map((s) => (
        <div key={s.c.id} className="flex flex-col gap-2">
          <TiraChollos titulo={`${s.c.nombre} para ${hub.nombre}`} etiqueta={`${s.c.nombre} para ${hub.nombre}`} lista={primeros(s.lista, hub.soloPropias ? 12 : 6)} />
          {(!hub.soloPropias || hayPaginaDeModelo(hub.version, s.c.id)) && (
            <Link href={enlaceCategoria(hub, s.c.id)} className="w-fit text-sm font-medium text-verde-boton hover:underline">
              Ver las {s.lista.length} opciones de {s.c.nombre.toLowerCase()} para {hub.nombre} →
            </Link>
          )}
        </div>
      ))}

      <ListaGuias
        titulo={`Los mejores accesorios para ${hub.nombre}: guías`}
        guias={[...new Set([...GUIAS.filter((g) => g.version === hub.version), ...guiasMejores().filter((g) => g.bloques.some((b) => !b.version || b.version === hub.version))])].slice(0, 12)}
      />

      <DudasModelo id={hub.modelo} />

      <section className="flex ancho-texto flex-col gap-2 text-texto-suave">
        <h2 className="text-2xl font-semibold text-texto">Más páginas útiles</h2>
        <p>
          Mira las <Link href="/comparativas" className="font-medium text-verde-boton hover:underline">comparativas</Link>, los{" "}
          <Link href="/chollos-tesla-esta-semana" className="font-medium text-verde-boton hover:underline">chollos de esta semana</Link> o todos los{" "}
          <Link href={`/modelo/${hub.modelo}`} className="font-medium text-verde-boton hover:underline">accesorios para Tesla {nombreModelo(hub.modelo)}</Link>.
        </p>
      </section>

      <Faq preguntas={hub.preguntas} />
    </main>
  );
}
