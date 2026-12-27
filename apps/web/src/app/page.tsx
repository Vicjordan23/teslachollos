import type { Metadata } from "next";
import { CuentaAtrasPrecios } from "@/components/CuentaAtrasPrecios";
import Link from "@/components/Enlace";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { SuscripcionEmail } from "@/components/SuscripcionEmail";
import { ChollosDelDia } from "@/components/ChollosDelDia";
import { SeccionesPortada } from "@/components/SeccionesPortada";
import { GuiasPortada } from "@/components/GuiasPortada";
import { Escaparate } from "@/components/Escaparate";
import { CHOLLOS } from "@/datos/chollos";
import { MODELOS_WEB, VERSIONES } from "@chollesla/core";
import { FiltroModelo } from "@/components/FiltroModelo";
import { HUBS_VERSION } from "@/lib/contenido";
import { urlFiltro } from "@/lib/explorar";
import { MasClicados } from "@/components/MasClicados";
import { Comparativas } from "@/components/RejillaComparativas";
import { COMPARATIVAS, comparados } from "@/lib/comparativas";
import { popular } from "@/lib/populares";
import { DudasPortada, HerramientasPortada } from "@/components/HerramientasPortada";
import { KitsPortada } from "@/components/KitsPortada";
import { SelloPrecio } from "@/components/SelloPrecio";
import { Faq } from "@/components/Faq";
import { LoMasBuscado } from "@/components/LoMasBuscado";
import { portadaDe } from "@/lib/guias-fotos";
import { masRecientes } from "@/lib/calendario";
import { GUIAS } from "@/lib/guias";
import { metaPagina } from "@/lib/seo";

export const metadata: Metadata = metaPagina({
  titulo: "Accesorios Tesla baratos: chollos Model 3 y Model Y | Chollesla",
  absoluto: true,
  descripcion: `Más de ${Math.floor(CHOLLOS.length / 100) * 100} accesorios para Tesla Model 3 y Model Y con su precio en Amazon.es revisado cada día`,
  ruta: "/",
});

const PREGUNTAS = [
  {
    pregunta: "¿Qué es Chollesla?",
    respuesta:
      "Una web gratuita que reúne accesorios para Tesla Model 3 y Model Y de Amazon.es, con el precio revisado cada día y comparativas por tipo.",
  },
  {
    pregunta: "¿Cómo ganáis dinero?",
    respuesta:
      "Los enlaces son de afiliado: si compras, podemos recibir una comisión sin coste extra para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos.",
  },
  {
    pregunta: "¿Cómo sé si un accesorio vale para mi Tesla?",
    respuesta:
      "Cada chollo indica los modelos y años para los que está pensado. Para el Model Y Juniper (2025 en adelante) y el Model 3 Highland (2024 en adelante) hemos creado páginas propias; en cualquier caso, confirma el año y la versión en la tienda antes de comprar.",
  },
];

/** Mientras no haya clics suficientes: el primer producto de las primeras comparativas. */
const destacados = () => COMPARATIVAS.slice(0, 8).flatMap((c) => comparados(c).slice(0, 1).map((x) => popular(x.chollo)));

/** Destino de cada botón del filtro: la página propia si existe; si no, el buscador filtrado. */
const ENLACES_MODELO: Record<string, string> = Object.fromEntries([
  ...MODELOS_WEB.map((m) => [m.id, `/modelo/${m.id}`]),
  ...VERSIONES.map((v) => [v.id, HUBS_VERSION[v.id] ? `/modelo/${v.id}` : urlFiltro({ modelo: v.modelo, version: v.id })]),
]);

export default function Inicio() {
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-5 px-4 py-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <section className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold">Accesorios para tu Tesla, comparados</h1>
          <p className="text-texto-suave">
            Elige el tipo de accesorio: varias opciones de Amazon.es, con su precio, pros y contras.
          </p>
        </section>
        <FiltroModelo enlaces={ENLACES_MODELO} />
      </div>
      <Escaparate />
      <ChollosDelDia />
      <LoMasBuscado grande />
      <SeccionesPortada />
      <KitsPortada />
      <DudasPortada />
      <HerramientasPortada />
      <MasClicados inicial={destacados()} sello={<SelloPrecio />} />
      <GuiasPortada titulo="Guías para elegir" guias={masRecientes(GUIAS).filter((g) => portadaDe(g.slug).length > 0).slice(0, 4)} todas />
      <CuentaAtrasPrecios />
      <Comparativas />
      <p>
        <Link href="/buscar" className="font-medium text-verde-boton hover:underline">
          Buscar en todo el catálogo ({CHOLLOS.length.toLocaleString("es-ES")} accesorios) →
        </Link>
      </p>
      <AvisoTelegram pos="portada" />
      <SuscripcionEmail origen="portada" />
      <section className="flex ancho-texto flex-col gap-3 text-texto-suave">
        <h2 className="text-2xl font-semibold text-texto">Accesorios para tu Tesla, con el precio final</h2>
        <p>
          Chollesla reúne accesorios para Tesla Model 3 y Model Y que se venden en Amazon.es.
          En cada producto ves el <strong>precio de Amazon</strong>, que revisamos cada día.
        </p>
        <p>
          Empieza por tu coche:{" "}
          <Link href="/modelo/model-y-juniper" className="font-medium text-verde-boton hover:underline">accesorios para Model Y Juniper</Link> o{" "}
          <Link href="/modelo/model-3-highland" className="font-medium text-verde-boton hover:underline">para Model 3 Highland</Link>. Mira los{" "}
          <Link href="/chollos-tesla-esta-semana" className="font-medium text-verde-boton hover:underline">chollos de esta semana</Link> y los{" "}
          <Link href="/comparativas" className="font-medium text-verde-boton hover:underline">comparativas</Link> por tipo de accesorio. También
          puedes ir directo a <Link href="/categoria/alfombrillas" className="font-medium text-verde-boton hover:underline">alfombrillas</Link>,{" "}
          <Link href="/categoria/pantalla" className="font-medium text-verde-boton hover:underline">protectores de pantalla</Link> o{" "}
          <Link href="/categoria/carga" className="font-medium text-verde-boton hover:underline">carga</Link>.
        </p>
      </section>
      <Faq preguntas={PREGUNTAS} />
    </main>
  );
}
