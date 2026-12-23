import type { Metadata } from "next";
import Link from "next/link";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { CalendarioMantenimiento } from "@/components/CalendarioMantenimiento";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { SuscripcionEmail } from "@/components/SuscripcionEmail";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

const RUTA = "/calendario-mantenimiento-tesla";

export const metadata: Metadata = metaPagina({
  titulo: "Calendario de mantenimiento Tesla: qué toca y cuándo",
  descripcion: "Pon la fecha de matriculación de tu Model 3 o Model Y y añade a tu calendario la ITV, los filtros, las escobillas, los neumáticos y los frenos.",
  ruta: RUTA,
});

const INTERVALOS = [
  ["Rotación de neumáticos", "10.000 km, o 1,5 mm de diferencia de dibujo"],
  ["Escobillas", "1 año"],
  ["Filtro del habitáculo", "2 años"],
  ["Filtros HEPA y de carbón, si los lleva", "3 años"],
  ["Estado del líquido de frenos", "4 años"],
  ["Limpieza de pinzas, si hay sal en la carretera", "1 año o 20.000 km"],
  ["ITV de un turismo particular", "A los 4 años, luego cada 2 y anual desde los 10"],
];

const PREGUNTAS = [
  {
    pregunta: "¿Guardáis la fecha de mi coche?",
    respuesta: "No. El cálculo se hace en tu navegador y el archivo se crea en tu móvil u ordenador. No nos llega ningún dato, así que si cierras la página tendrás que volver a ponerla.",
  },
  {
    pregunta: "¿Y si ya cambié algo por mi cuenta?",
    respuesta: "Las fechas cuentan desde la matriculación, como si todo se hubiera hecho a su tiempo. Si cambiaste el filtro más tarde, mueve ese evento en tu calendario.",
  },
  {
    pregunta: "¿Manda este calendario o lo que diga el coche?",
    respuesta: "El coche. Los plazos exactos de tu versión están en la pantalla, en Controles > Servicio > Mantenimiento, y en su manual. Esto es un recordatorio para que no se te pase.",
  },
];

export default function PaginaCalendario() {
  return (
    <main className="mx-auto flex w-full max-w-[900px] flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Guías", ruta: "/guias" }, { nombre: "Calendario de mantenimiento", ruta: RUTA }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Calendario de mantenimiento Tesla",
          url: `${SITIO}${RUTA}`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web",
          inLanguage: "es-ES",
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        }}
      />
      <section className="flex max-w-3xl flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">Calendario de mantenimiento de tu Tesla</h1>
        <p className="text-texto-suave">Dinos cuándo se matriculó tu Model 3 o Model Y y verás qué toca y cuándo. Puedes pasarlo al calendario del móvil para que te avise.</p>
      </section>
      <CalendarioMantenimiento sitio={SITIO} />
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Cada cuánto se revisa cada cosa</h2>
        <div className="overflow-x-auto rounded-xl border border-borde">
          <table className="w-full text-left text-sm">
            <thead className="bg-superficie">
              <tr>
                <th scope="col" className="p-3">Qué</th>
                <th scope="col" className="p-3">Cada cuánto</th>
              </tr>
            </thead>
            <tbody>
              {INTERVALOS.map(([que, cada]) => (
                <tr key={que} className="border-t border-borde">
                  <th scope="row" className="p-3 font-medium">{que}</th>
                  <td className="p-3">{cada}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-texto-suave">
          Fuentes: <a href="https://www.tesla.com/ownersmanual/modely/en_eu/GUID-E95DAAD9-646E-4249-9930-B109ED7B1D91.html" target="_blank" rel="noopener" className="text-verde-boton hover:underline">manual de Tesla, intervalos de mantenimiento</a> y{" "}
          <a href="https://www.race.es/cuando-pasar-itv-matricula" target="_blank" rel="noopener" className="text-verde-boton hover:underline">RACE, plazos de la ITV</a>. Consultadas el 23/12/2026.
        </p>
      </section>
      <section className="flex flex-col gap-2 print:hidden">
        <h2 className="text-xl font-semibold">Para hacerlo tú</h2>
        <ul className="list-disc pl-5">
          <li><Link href="/guias/mantenimiento-tesla-que-revisar-y-cada-cuanto" className="text-verde-boton hover:underline">Qué se revisa en un Tesla y qué puedes hacer en casa</Link></li>
          <li><Link href="/guias/mejores-filtros-de-cabina-hepa-para-tesla" className="text-verde-boton hover:underline">Qué filtro de cabina elegir</Link></li>
          <li><Link href="/guias/itv-tesla-cuando-toca-y-que-miran" className="text-verde-boton hover:underline">La ITV de un Tesla: cuándo toca y qué miran</Link></li>
        </ul>
      </section>
      <SuscripcionEmail origen="calendario-mantenimiento" titulo="Un email los viernes" texto="Las mayores bajadas de precio de la semana en accesorios para Model 3 y Model Y. Gratis y te das de baja con un clic." />
      <div className="print:hidden"><Faq preguntas={PREGUNTAS} /></div>
      <div className="print:hidden"><AvisoTelegram texto="Accesorios para tu Tesla con su precio de hoy, en Telegram. Gratis y sin spam." /></div>
    </main>
  );
}
