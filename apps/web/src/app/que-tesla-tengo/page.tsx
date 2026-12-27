import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { nombreVersion, VERSIONES } from "@chollesla/core";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { Faq } from "@/components/Faq";
import { IdentificaTesla } from "@/components/IdentificaTesla";
import { Migas } from "@/components/Migas";
import { HUBS_VERSION } from "@/lib/contenido";
import { urlFiltro } from "@/lib/explorar";
import { FUENTES, RASGOS } from "@/lib/identificar";
import { metaPagina } from "@/lib/seo";

const RUTA = "/que-tesla-tengo";

export const metadata: Metadata = metaPagina({
  titulo: "¿Qué Tesla tengo? Highland, Juniper, Legacy o Standard",
  descripcion: "Responde a dos o tres preguntas sobre lo que ves en tu Model 3 o Model Y y sabrás qué versión es y qué accesorios le valen.",
  ruta: RUTA,
});

const ENLACES: Record<string, string> = Object.fromEntries(
  VERSIONES.map((v) => [v.id, HUBS_VERSION[v.id] ? `/modelo/${v.id}` : urlFiltro({ modelo: v.modelo, version: v.id })]),
);

const PREGUNTAS = [
  {
    pregunta: "¿Puedo guiarme solo por el año?",
    respuesta: "No del todo. El Model 3 Highland empezó a venderse en Europa a finales de 2023, así que ese año hubo coches de las dos generaciones. Lo que se ve en el coche es más fiable que la fecha de matriculación.",
  },
  {
    pregunta: "¿Qué significa «Legacy»?",
    respuesta: "Es como se llama a la generación anterior: el Model 3 de 2017 a 2023 y el Model Y de 2020 a 2024. No es un nombre oficial de Tesla, pero muchas tiendas lo usan.",
  },
  {
    pregunta: "¿Por qué importa para comprar accesorios?",
    respuesta: "Lo que va a medida, como alfombrillas, protectores de pantalla u organizadores de consola, cambia de una generación a otra. Los cargadores, los infladores y los soportes universales suelen valer para todas.",
  },
];

export default function PaginaQueTesla() {
  const filas = VERSIONES.flatMap((v) => (RASGOS[v.id] ? [{ v, r: RASGOS[v.id]! }] : []));
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Guías", ruta: "/guias" }, { nombre: "¿Qué Tesla tengo?", ruta: RUTA }]} />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">¿Qué Tesla tengo?</h1>
        <p className="text-texto-suave">Contesta con lo que ves en el coche. En dos o tres toques sabrás si es Highland, Juniper, Standard o de la generación anterior.</p>
      </section>
      <IdentificaTesla enlaces={ENLACES} />
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Todas las versiones, de un vistazo</h2>
        <div className="overflow-x-auto rounded-xl border border-borde">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-superficie">
              <tr>
                <th scope="col" className="p-3">Versión</th>
                <th scope="col" className="p-3">A la venta</th>
                <th scope="col" className="p-3">Cómo reconocerla</th>
              </tr>
            </thead>
            <tbody>
              {filas.map(({ v, r }) => (
                <tr key={v.id} className="border-t border-borde align-top">
                  <th scope="row" className="p-3 font-semibold">
                    <Link href={ENLACES[v.id]!} className="text-verde-boton hover:underline">{nombreVersion(v.id)}</Link>
                  </th>
                  <td className="p-3">{r.venta}</td>
                  <td className="p-3">{r.rasgos.join(". ")}.</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ancho-texto text-sm text-texto-suave">
          Fuentes, consultadas el 23/12/2026:{" "}
          {FUENTES.map((f, i) => (
            <span key={f.url}>
              {i > 0 && " · "}
              <a href={f.url} target="_blank" rel="noopener" className="text-verde-boton hover:underline">{f.nombre}</a>
            </span>
          ))}
          . Si dudas, la app de Tesla y la ficha técnica dicen la versión exacta.
        </p>
      </section>
      <p>
        <Link href="/guias/compatibilidad-accesorios-tesla-highland-juniper-legacy" className="font-medium text-verde-boton hover:underline">
          Qué accesorios cambian de una versión a otra →
        </Link>
      </p>
      <p>
        <Link href="/tu-tesla" className="font-medium text-verde-boton hover:underline">
          Maletero, medidas, autonomía real y códigos de error de tu Tesla →
        </Link>
      </p>
      <Faq preguntas={PREGUNTAS} />
      <AvisoTelegram pos="que-tesla-tengo" />
    </main>
  );
}
