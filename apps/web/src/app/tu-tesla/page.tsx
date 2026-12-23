import type { Metadata } from "next";
import { jsonLdColeccion } from "@chollesla/core";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { Seccion } from "@/components/Seccion";
import { TarjetasTema } from "@/components/TarjetasTema";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";
import { GRUPOS_TEMA, rutaTema, TEMAS } from "@/lib/tu-tesla/indice";

const RUTA = "/tu-tesla";
const DESCRIPCION = "Dudas de quien tiene un Tesla, con la respuesta en la primera línea: maletero, medidas, autonomía real, batería, reiniciar la pantalla y códigos de error.";

export const metadata: Metadata = metaPagina({ titulo: "Dudas de tu Tesla: medidas, batería y errores", descripcion: DESCRIPCION, ruta: RUTA });

export default function PaginaTuTesla() {
  return (
    <main className="mx-auto flex w-full max-w-[1250px] flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Dudas de tu Tesla", ruta: RUTA }]} />
      <JsonLd datos={jsonLdColeccion({ url: `${SITIO}${RUTA}`, nombre: "Dudas de tu Tesla", descripcion: DESCRIPCION, elementos: TEMAS.map((t) => ({ nombre: t.h1, url: `${SITIO}${rutaTema(t.slug)}` })) })} />
      <section className="flex max-w-3xl flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">Dudas de tu Tesla, resueltas</h1>
        <p className="text-texto-suave">Cuánto mide, cuánto anda de verdad, cómo se hace y qué significa ese aviso de la pantalla. Para Model 3 y Model Y, con la fuente al final de cada página.</p>
      </section>
      {GRUPOS_TEMA.map((g) => (
        <Seccion key={g.id} id={g.id} icono={g.icono} titulo={g.titulo} color={g.color}>
          <TarjetasTema temas={TEMAS.filter((t) => t.grupo === g.id)} />
        </Seccion>
      ))}
      <AvisoTelegram pos="tu-tesla" />
    </main>
  );
}
