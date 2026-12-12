import type { Metadata } from "next";
import Link from "next/link";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { BotonImprimir } from "@/components/BotonImprimir";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { SuscripcionEmail } from "@/components/SuscripcionEmail";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

/**
 * Checklist imprimible para el día de la entrega (12/12/2026). Consejos generales verdaderos para cualquier unidad:
 * sin plazos legales concretos ni datos de Tesla que puedan cambiar; para eso se remite a la documentación de la entrega.
 */

const RUTA = "/checklist-entrega-tesla";

export const metadata: Metadata = metaPagina({
  titulo: "Checklist de entrega Tesla: qué revisar al recoger tu Model 3 o Model Y",
  descripcion:
    "Lista imprimible para revisar tu Tesla el día de la entrega: carrocería, cristales, llantas, interior, maleteros, carga y documentación. Gratis, en PDF desde el navegador.",
  ruta: RUTA,
});

const SECCIONES: { titulo: string; nota?: string; puntos: string[] }[] = [
  {
    titulo: "Antes de ir",
    puntos: [
      "Revisa en la app de Tesla que el pedido, la financiación y el seguro están cerrados.",
      "Ten a mano el DNI y lo que te pida la app para la entrega.",
      "Carga el móvil y lleva una batería externa: vas a hacer fotos y configurar la app.",
      "Lleva un paño de microfibra y, si puedes, una linterna: con luz rasante se ven mejor los defectos.",
      "Si la entrega es al aire libre y de noche o con lluvia, pide revisar el coche en una zona iluminada.",
    ],
  },
  {
    titulo: "Carrocería y pintura",
    nota: "Da al menos dos vueltas al coche, una de lejos y otra de cerca, mirando la pintura desde distintos ángulos.",
    puntos: [
      "Arañazos, golpes o marcas de pulido en puertas, aletas, paragolpes y techo.",
      "Diferencias de color entre piezas (paragolpes frente a aletas, por ejemplo).",
      "Holguras entre paneles: capó, portón y puertas alineados y con la misma separación a ambos lados.",
      "Sellados y gomas bien colocados alrededor de puertas y portón.",
      "Restos de suciedad, pegamento o plástico de transporte (pueden ocultar defectos).",
    ],
  },
  {
    titulo: "Cristales, techo y luces",
    puntos: [
      "Parabrisas y techo de cristal sin impactos, grietas ni burbujas.",
      "Ventanillas que suben y bajan bien y cierran sin ruido.",
      "Faros y pilotos sin humedad ni condensación por dentro.",
      "Prueba luces de cruce, largas, intermitentes, marcha atrás y antiniebla si las tiene.",
    ],
  },
  {
    titulo: "Llantas y neumáticos",
    puntos: [
      "Llantas sin roces de bordillo ni marcas en el borde.",
      "Tapacubos (si los lleva) bien sujetos y sin arañazos.",
      "Los cuatro neumáticos de la misma marca y medida que indica tu pedido.",
      "Presión correcta en la pantalla del coche cuando lleve unos minutos circulando.",
    ],
  },
  {
    titulo: "Interior",
    puntos: [
      "Tapicería, volante y asientos sin manchas, cortes ni costuras sueltas.",
      "Embellecedores y plásticos bien encajados, sin piezas que bailen.",
      "Pantalla principal (y trasera, si la tiene) sin píxeles muertos ni rayas.",
      "Ajustes eléctricos de asientos, volante y retrovisores funcionando.",
      "Calefacción y aire acondicionado, asientos calefactados y luces interiores.",
      "Cargadores inalámbricos y puertos USB funcionando (prueba con tu móvil).",
      "Cinturones que salen y se recogen bien en todas las plazas.",
    ],
  },
  {
    titulo: "Maletero, frunk y bajos",
    puntos: [
      "Maletero y frunk limpios, con su moqueta y sin golpes por dentro.",
      "Doble fondo del maletero con todo lo que debe traer.",
      "Portón eléctrico que abre y cierra entero, sin tirones.",
      "Kit de reparación de pinchazos o lo que indique tu versión.",
    ],
  },
  {
    titulo: "Carga y llaves",
    puntos: [
      "Tapa del puerto de carga que abre y cierra bien.",
      "Cable o cargador incluidos según tu pedido (cada mercado y versión trae cosas distintas).",
      "Tarjetas llave entregadas y emparejadas; añade también la llave del móvil antes de irte.",
      "Kilómetros del cuentakilómetros acordes a una entrega (anótalos).",
      "Nivel de batería al recogerlo, por si tienes que cargar de camino.",
    ],
  },
  {
    titulo: "Papeles y qué hacer si ves algo",
    puntos: [
      "Haz fotos con fecha de cualquier defecto, de cerca y de lejos para que se vea dónde está.",
      "Pide que lo anoten antes de firmar la aceptación o que te digan por escrito cómo comunicarlo.",
      "Abre una cita de servicio desde la app con las fotos lo antes posible.",
      "Guarda la documentación de la entrega y revisa el plazo y la forma de reclamar que indique.",
      "Comprueba que el número de bastidor (VIN) de los papeles coincide con el del coche.",
    ],
  },
];

const PREGUNTAS = [
  {
    pregunta: "¿Puedo rechazar el coche si tiene un defecto?",
    respuesta:
      "Depende del defecto y de las condiciones de tu contrato. Lo práctico es documentarlo con fotos, que conste antes de firmar y pedir a Tesla que te explique por escrito cómo lo van a resolver.",
  },
  {
    pregunta: "¿Cuánto tiempo hace falta para revisar el coche?",
    respuesta: "Con esta lista, entre 20 y 40 minutos sin prisas. Merece la pena: es más fácil que se reconozca un defecto el mismo día de la entrega.",
  },
  {
    pregunta: "¿Qué accesorios conviene tener ya ese día?",
    respuesta: "Lo que protege desde el primer trayecto: alfombrillas y, si lo usas, un soporte para el móvil. El protector de pantalla mejor ponerlo en casa, sin polvo.",
  },
];

export default function ChecklistEntrega() {
  const total = SECCIONES.reduce((n, s) => n + s.puntos.length, 0);
  return (
    <main className="mx-auto flex w-full max-w-[900px] flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Guías", ruta: "/guias" }, { nombre: "Checklist de entrega", ruta: RUTA }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Checklist de entrega Tesla: qué revisar al recoger tu Model 3 o Model Y",
          url: `${SITIO}${RUTA}`,
          inLanguage: "es-ES",
          publisher: { "@type": "Organization", name: "Chollesla", url: SITIO },
        }}
      />
      <section className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">Checklist para la entrega de tu Tesla</h1>
        <p className="text-texto-suave">
          {total} puntos para revisar tu Model 3 o Model Y el día que lo recoges, de fuera hacia dentro. Imprímela o guárdala en PDF y ve marcando. Es una lista general: si la documentación de tu
          entrega dice otra cosa, manda la documentación.
        </p>
        <BotonImprimir />
      </section>

      {SECCIONES.map((s) => (
        <section key={s.titulo} className="flex flex-col gap-2 break-inside-avoid">
          <h2 className="text-xl font-semibold">{s.titulo}</h2>
          {s.nota && <p className="text-sm text-texto-suave">{s.nota}</p>}
          <ul className="flex flex-col gap-1.5">
            {s.puntos.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1 inline-block h-4 w-4 shrink-0 rounded border-2 border-texto-suave" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <SuscripcionEmail
        origen="checklist-entrega"
        titulo="¿Te acaban de entregar el Tesla?"
        texto="Apúntate al email de los viernes: las mayores bajadas de precio de la semana en accesorios para Model 3 y Model Y. Gratis y te das de baja con un clic."
      />

      <section className="flex flex-col gap-2 print:hidden">
        <h2 className="text-xl font-semibold">Después de la entrega</h2>
        <ul className="list-disc pl-5">
          <li>
            <Link href="/guias/que-llevar-el-dia-de-la-entrega-del-tesla" className="text-verde-boton hover:underline">
              Qué llevar en la mochila el día de la entrega
            </Link>
          </li>
          <li>
            <Link href="/guias/primera-semana-con-tu-tesla-checklist" className="text-verde-boton hover:underline">
              Tu primera semana con un Tesla: ajustes y accesorios básicos
            </Link>
          </li>
          <li>
            <Link href="/guias/chuches-para-tesla-antes-de-la-entrega" className="text-verde-boton hover:underline">
              Chuches para comprar antes de que llegue el coche
            </Link>
          </li>
          <li>
            <Link href="/guias/compatibilidad-accesorios-tesla-highland-juniper-legacy" className="text-verde-boton hover:underline">
              Qué accesorios valen para tu versión (Highland, Juniper o anterior)
            </Link>
          </li>
        </ul>
      </section>

      <div className="print:hidden">
        <Faq preguntas={PREGUNTAS} />
      </div>
      <div className="print:hidden">
        <AvisoTelegram texto="Te avisamos en Telegram cuando bajan de precio los accesorios para tu Tesla." />
      </div>
    </main>
  );
}
