import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIAS, jsonLdColeccion, nombreCategoria, type IdCategoria } from "@chollesla/core";
import { Faq } from "@/components/Faq";
import { ListaGuias } from "@/components/ListaGuias";
import { Filtros } from "@/components/Filtros";
import { Paginacion } from "@/components/Paginacion";
import { Rejilla } from "@/components/Rejilla";
import { chollosDeCategoria, pagina, primeros, totalPaginas } from "@/datos/chollos";
import Link from "@/components/Enlace";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { CONSEJOS_CATEGORIA, HUBS_VERSION } from "@/lib/contenido";
import { comparativasDeCategoria, hayPaginaDeModelo } from "@/lib/enlaces";
import { guiasDeCategoria } from "@/lib/guias";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

const PREGUNTAS_ALFOMBRILLAS = [
  {
    pregunta: "¿Qué alfombrillas de maletero elijo para mi Tesla?",
    respuesta: "Una bandeja a medida con borde elevado, de TPE o goma, que cubra el fondo y los laterales. Comprueba si el juego incluye el maletero trasero, el subsuelo y el frunk.",
  },
  {
    pregunta: "¿Valen las mismas alfombrillas para el Model 3 y el Model Y?",
    respuesta: "No. El suelo y el maletero son distintos entre modelos y entre versiones (Highland, Juniper y anteriores). Elige siempre el juego de tu modelo y año.",
  },
  {
    pregunta: "¿Es mejor TPE, goma o tela?",
    respuesta: "El TPE y la goma se lavan en segundos y retienen agua y barro; la tela queda más discreta pero se ensucia antes. Para el día a día y el maletero, suele convenir TPE o goma.",
  },
  {
    pregunta: "¿Por qué el precio es menor que en la tienda?",
    respuesta: "Es el de Amazon.es en la última revisión; se actualiza cada día. Confirma el importe en Amazon antes de pagar.",
  },
];

/** Preguntas de las categorías que ya aparecen en Google. */
const PREGUNTAS_CATEGORIA: Partial<Record<IdCategoria, { pregunta: string; respuesta: string }[]>> = {
  alfombrillas: PREGUNTAS_ALFOMBRILLAS,
  asientos: [
    { pregunta: "¿Las fundas de asiento afectan a los airbags?", respuesta: "Elige fundas que indiquen compatibilidad con airbags laterales y con tu modelo y año; una funda genérica puede tapar la zona por la que se despliegan." },
    { pregunta: "¿Valen las mismas fundas para Model 3 y Model Y?", respuesta: "No siempre. La forma de respaldos y reposacabezas cambia entre modelos y generaciones: usa las fichas que nombren el tuyo." },
    { pregunta: "¿Funcionan con asientos calefactados y ventilados?", respuesta: "El calor llega amortiguado según el material; en asientos ventilados conviene tejido perforado." },
  ],
  volante: [
    { pregunta: "¿Funda o volante nuevo para el Tesla?", respuesta: "La funda es barata y reversible. Cambiar el volante es una modificación mayor que afecta al airbag y puede afectar a la garantía y a la ITV: consúltalo antes." },
    { pregunta: "¿Es el mismo volante en Highland y Juniper que en los anteriores?", respuesta: "No. Los modelos renovados cambian forma y mandos, así que los accesorios son específicos." },
  ],
  carga: [
    { pregunta: "¿Merece la pena el Tesla Wall Connector?", respuesta: "Si cargas en casa a diario, sí: con una instalación trifásica admite hasta 22 kW, aunque el Model 3 y el Model Y aceptan como máximo unos 11 kW en corriente alterna. Con un enchufe doméstico normal la carga es mucho más lenta. La instalación debe hacerla un electricista autorizado." },
    { pregunta: "¿Qué cargador portátil necesito para mi Tesla?", respuesta: "Uno con conector Tipo 2 para el coche y la clavija que tengas en casa: Schuko (enchufe normal, carga lenta) o CEE (industrial, más potencia). Comprueba la potencia máxima y el largo del cable." },
    { pregunta: "¿Un cable de más kW carga más rápido?", respuesta: "No por sí solo: manda lo que admite tu coche y lo que da tu instalación. Un cable de más potencia no se aprovecha, aunque sirve si cambias de coche." },
  ],
  pantalla: [
    { pregunta: "¿Protector mate o brillante para la pantalla Tesla?", respuesta: "El mate reduce reflejos y huellas a cambio de algo de nitidez; el brillante conserva la imagen de serie." },
    { pregunta: "¿Qué tamaño de protector necesito?", respuesta: "Depende del modelo y el año, y los renovados tienen además pantalla trasera. Comprueba la medida y el año en la ficha." },
  ],
  iluminacion: [
    { pregunta: "¿Las luces ambientales se instalan sin cortar cables?", respuesta: "Muchas son de conectar para una generación concreta, pero exigen desmontar embellecedores. Mira las instrucciones antes de comprar." },
    { pregunta: "¿Se controlan desde la pantalla del coche?", respuesta: "Solo los kits que lo indican; otros usan una aplicación o un botón propio." },
  ],
};

/** Títulos propios de las categorías con búsquedas en Google. */
const TITULOS: Partial<Record<IdCategoria, string>> = {
  carga: "Cargadores Tesla: Wall Connector, portátiles y cables Tipo 2",
  volante: "Volante Tesla: fundas, yoke y accesorios Model 3 y Y",
  asientos: "Fundas de asiento Tesla Model 3 y Model Y en oferta",
  pantalla: "Protector de pantalla Tesla Model 3 y Model Y en oferta",
  iluminacion: "Luz ambiental y LED para Tesla Model 3 y Model Y",
};

/** Descripción de cada categoría para Google (29/12/2026). El título no cambia: Google ya enseña estas páginas. */
const DESCRIPCIONES: Partial<Record<IdCategoria, string>> = {
  carga: "Wall Connector, cargadores portátiles, cables Tipo 2 y soportes para cargar tu Tesla en casa o de viaje",
  volante: "Fundas de volante, volantes yoke y en forma de D para Tesla Model 3 y Model Y",
  asientos: "Fundas de asiento, protectores de respaldo y cojines para Tesla Model 3 y Model Y",
  pantalla: "Protectores de cristal templado, mate o brillo, para la pantalla delantera y trasera de tu Tesla",
  iluminacion: "Luz ambiental, tiras LED de maletero y luces de puerta para Tesla Model 3 y Model Y",
  organizacion: "Organizadores de consola, guantera, maletero y frunk para Tesla Model 3 y Model Y",
  soportes: "Soportes de móvil y de pantalla para Tesla, con imán, de salpicadero o con carga",
  electronica: "Hubs USB, llaveros para la tarjeta, memorias y otra electrónica para Tesla Model 3 y Model Y",
  interior: "Protectores, molduras y accesorios de interior para Tesla Model 3 y Model Y",
  exterior: "Guardabarros, alerones, fundas y protectores de exterior para Tesla Model 3 y Model Y",
  otros: "Pegatinas, kits de limpieza, tuercas y otros accesorios para Tesla Model 3 y Model Y",
};

// Solo existen las rutas generadas en el build; el resto da 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIAS.filter((c) => chollosDeCategoria(c.id).length > 0).map((c) => ({ categoria: c.id }));
}

function valida(id: string): IdCategoria | null {
  return CATEGORIAS.some((c) => c.id === id) ? (id as IdCategoria) : null;
}

export async function generateMetadata({ params }: PageProps<"/categoria/[categoria]">): Promise<Metadata> {
  const id = valida((await params).categoria);
  if (!id) return {};
  const n = chollosDeCategoria(id).length;
  if (id === "alfombrillas") {
    return metaPagina({
      titulo: "Alfombrillas Tesla Model 3 y Model Y: maletero, TPE y 3D en oferta",
      descripcion: `${n.toLocaleString("es-ES")} alfombrillas para Tesla Model 3 y Model Y (maletero, frunk, TPE y 3D) en Amazon.es, con el precio revisado cada día.`,
      ruta: `/categoria/${id}`,
    });
  }
  const titulo = TITULOS[id] ?? `${nombreCategoria(id)} para Tesla Model 3 y Model Y en oferta`;
  const descripcion = `${DESCRIPCIONES[id] ?? `Accesorios de ${nombreCategoria(id).toLowerCase()} para Tesla`}. ${n.toLocaleString("es-ES")} con el precio de Amazon.es al día.`;
  return metaPagina({ titulo, descripcion, ruta: `/categoria/${id}` });
}

export default async function PaginaCategoria({ params }: PageProps<"/categoria/[categoria]">) {
  const id = valida((await params).categoria);
  if (!id) notFound();
  const lista = chollosDeCategoria(id);
  const guias = guiasDeCategoria(id);
  const comparativas = comparativasDeCategoria(id);
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-5 px-4 py-6">
      <Migas migas={[{ nombre: nombreCategoria(id), ruta: `/categoria/${id}` }]} />
      <JsonLd
        datos={jsonLdColeccion({
          url: `${SITIO}/categoria/${id}`,
          nombre: `${nombreCategoria(id)} para Tesla Model 3 y Model Y`,
          descripcion: `Chollos de ${nombreCategoria(id).toLowerCase()} para Tesla.`,
          elementos: primeros(lista, 24).map((c) => ({ nombre: c.titulo, url: `${SITIO}/chollo/${c.slug}` })),
        })}
      />
      <h1 className="text-2xl font-semibold sm:text-3xl">{id === "otros" ? "Otros accesorios" : nombreCategoria(id)} para tu Tesla</h1>
      {/* En el móvil el texto va debajo de los productos (max-sm:order), sin cambiar el orden del HTML. */}
      <section className="flex flex-col gap-3 max-sm:order-1">
        <p className="text-texto-suave">
          {lista.length.toLocaleString("es-ES")} chollos de {nombreCategoria(id).toLowerCase()} para Tesla Model 3 y Model Y, con el precio de Amazon.es revisado cada día.
        </p>
        <p className="ancho-texto text-texto-suave">{CONSEJOS_CATEGORIA[id]}</p>
        {id === "alfombrillas" && (
          <p className="ancho-texto text-texto-suave">
            Aquí tienes alfombrillas de interior y de maletero (incluido el frunk) en TPE, goma y 3D, para el Model 3 Highland y el Model Y Juniper. ¿No sabes cuál elegir? Lee la{" "}
            <Link href="/guias/alfombrillas-para-tesla-model-3-y-model-y" className="font-medium text-verde-boton hover:underline">
              guía de alfombrillas para Tesla
            </Link>{" "}
            o, si lo que quieres proteger es la zona de carga, la{" "}
            <Link href="/guias/alfombrillas-de-maletero-tesla" className="font-medium text-verde-boton hover:underline">
              guía de alfombrillas de maletero
            </Link>
            .
          </p>
        )}
        <p className="ancho-texto text-texto-suave">
          Por versión:{" "}
          {Object.values(HUBS_VERSION)
            .filter((h) => hayPaginaDeModelo(h.version, id))
            .map((h, i) => (
              <span key={h.version}>
                {i > 0 && " · "}
                <Link href={`/modelo/${h.version}/${id}`} className="font-medium text-verde-boton hover:underline">
                  {nombreCategoria(id)} para {h.nombre}
                </Link>
              </span>
            ))}
        </p>
        {comparativas.length > 0 && (
          <p className="ancho-texto text-texto-suave">
            Cómo elegir:{" "}
            {comparativas.map((c, i) => (
              <span key={c.id}>
                {i > 0 && " · "}
                <Link href={`/comparativas/${c.id}`} className="font-medium text-verde-boton hover:underline">
                  {c.nombre}: guía y comparativa
                </Link>
              </span>
            ))}
          </p>
        )}
      </section>
      <Filtros filtro={{ categoria: id }} />
      <Rejilla chollos={pagina(lista, 1)} prioridad={3} />
      <Paginacion actual={1} total={totalPaginas(lista)} base={`/categoria/${id}`} prefijo={`/categoria/${id}`} />
      <AvisoTelegram pos="categoria" />
      <div className="flex flex-col gap-5 max-sm:order-2">
        <ListaGuias titulo="Guías para elegir bien" guias={guias} />
        {PREGUNTAS_CATEGORIA[id] && <Faq preguntas={PREGUNTAS_CATEGORIA[id]!} />}
      </div>
    </main>
  );
}
