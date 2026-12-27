import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { CalculadoraCarga } from "@/components/CalculadoraCarga";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { SuscripcionEmail } from "@/components/SuscripcionEmail";
import { TiraChollos } from "@/components/TiraChollos";
import { chollosDeCategoria, ordenar, primeros } from "@/datos/chollos";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

const RUTA = "/calculadora-coste-carga-tesla";

export const metadata: Metadata = metaPagina({
  titulo: "Calculadora: cuánto cuesta cargar tu Tesla en casa al mes",
  descripcion: "Calcula el coste mensual de cargar un Tesla Model 3 o Model Y en casa según tus kilómetros y tu precio del kWh, y compáralo con un coche de gasolina.",
  ruta: RUTA,
});

const PREGUNTAS = [
  {
    pregunta: "¿Cuánto consume un Tesla por cada 100 km?",
    respuesta: "Depende del modelo, la versión, la velocidad, la temperatura y el tipo de carretera. Lo más fiable es mirar el consumo medio en el ordenador de a bordo de tu coche y ponerlo en la calculadora.",
  },
  {
    pregunta: "¿Qué precio del kWh pongo?",
    respuesta: "El de tu factura de la luz en el tramo en el que cargas. Si tienes una tarifa con discriminación horaria y cargas de noche, será el del tramo barato. Los valores iniciales son solo un ejemplo.",
  },
  {
    pregunta: "¿Cuánto tarda en cargar con un cargador de casa?",
    respuesta: "Depende de la potencia de tu instalación y del cargador o cable. Antes de comprar nada, confirma qué enchufe tienes y qué potencia admite tu instalación; en caso de duda, consulta a un instalador autorizado.",
  },
];

export default function CalculadoraCosteCarga() {
  const carga = primeros(ordenar(chollosDeCategoria("carga").filter((c) => c.tienda === "amazon"), "descuento"), 6);
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Guías", ruta: "/guias" }, { nombre: "Calculadora de coste de carga", ruta: RUTA }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Calculadora de coste de carga de un Tesla en casa",
          url: `${SITIO}${RUTA}`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web",
          inLanguage: "es-ES",
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        }}
      />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">¿Cuánto cuesta cargar tu Tesla en casa al mes?</h1>
        <p className="text-texto-suave">
          Pon los kilómetros que haces, el consumo de tu coche y lo que pagas por el kWh, y te decimos el coste mensual y cuánto ahorrarías frente a la gasolina.
        </p>
      </section>
      <CalculadoraCarga />
      <TiraChollos titulo="Cables y cargadores con el precio de hoy" etiqueta="Cables y cargadores" lista={carga} />
      <p className="ancho-texto text-sm text-texto-suave">
        ¿Dudas con el cable o el cargador? Mira la <Link href="/comparativas/carga" className="text-verde-boton hover:underline">comparativa de cables y cargadores</Link> y la guía de{" "}
        <Link href="/guias/cargador-y-cable-tipo-2-para-tesla-en-espana" className="text-verde-boton hover:underline">cable tipo 2 para Tesla en España</Link>.
      </p>
      <SuscripcionEmail origen="calculadora-carga" />
      <Faq preguntas={PREGUNTAS} />
      <AvisoTelegram pos="calculadora-coste-carga-tesla" />
    </main>
  );
}
