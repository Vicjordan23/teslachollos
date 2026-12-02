import type { Metadata } from "next";
import Link from "next/link";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { TiraChollos } from "@/components/TiraChollos";
import { cholloPorSlug } from "@/datos/chollos";
import { metaPagina } from "@/lib/seo";

/** Página para el enlace de la bio (TikTok, Instagram, YouTube): los productos de cada vídeo, el más reciente primero. */
const ULTIMOS = [
  "inflador-digital-de-neumaticos-astroai",
  "protector-de-umbral-del-maletero-spigen",
  "organizador-de-frunk-con-divisores-spigen-pack-de-2",
  "soporte-de-pared-graft-para-cable-de-carga-tipo-2",
  "carga-ultrarrapida-45-w-con-dos-cables-usb-c-retractiles",
  "lantu-funda-de-respaldo-para-segunda-fila-para-tesla-model-y-2025-2026",
  "funda-exterior-de-10-capas-para-model-y",
  "lantu-protector-de-pantalla-mate-15-4-para-model-3-2024-2026-y-model-y",
  "lantu-protector-de-pantalla-mate-16-para-model-3-2027-y-model-y-2026-2",
  "tira-led-para-el-maletero-delantero-vhuhseda",
  "topabyte-funda-de-asiento-de-ajuste-para-tesla-model-y-juniper-2020-20",
  "hub-usb-4-en-1-para-la-guantera",
  "cargador-portatil-tipo-2-con-enchufe-schuko-y-pantalla-5-m",
  "guardabarros-wigoo",
  "soporte-de-movil-magsafe-spigen",
  "organizador-de-consola-central-con-flocado",
  "protector-de-pantalla-mate-spigen-ez-fit-15-4",
  "parasol-de-techo-vion",
  "alfombrilla-de-maletero-3w",
  "set-de-6-alfombrillas-para-model-y-juniper",
];

const ANTERIORES = [
  "pack-completo-de-parasoles-para-model-y-juniper-jowua",
  "streamer-ambient-light-for-model-y-y-juniper-model-3-3-highland-led-st",
  "model-y-juniper-power-frunk-kit-remote-control-tesla-electric-frunk-ki",
  "swiveling-mount-kit-2-0-for-model-y-y-juniper-model-3-3-highland-cente",
  "model-3-highland-backseat-ambient-light-seat-back-ambient-lighting-int",
  "protector-de-maletero-de-todo-tiempo-para-model-3-highland-jowua",
];

const GUIAS_DESTACADAS = [
  { slug: "tesla-sin-bateria-como-salir", texto: "Sin batería contigo dentro: cómo salir" },
  { slug: "black-friday-tesla-2026-hansshow-codigo-victor", texto: "Black Friday: 20 % en Hansshow con VICTOR" },
  { slug: "primera-semana-con-tu-tesla-checklist", texto: "Tu primera semana con un Tesla" },
  { slug: "accesorios-imprescindibles-model-y-juniper", texto: "Imprescindibles para el Model Y Juniper" },
  { slug: "accesorios-imprescindibles-model-3-highland", texto: "Imprescindibles para el Model 3 Highland" },
  { slug: "alfombrillas-de-maletero-tesla", texto: "Alfombrillas de maletero" },
];

export const metadata: Metadata = metaPagina({
  titulo: "Lo que sale en nuestros vídeos",
  descripcion: "Los accesorios para Tesla de los vídeos de Chollesla, con precio final, y las guías más útiles.",
  ruta: "/enlaces",
  noindex: true,
});

export default function Enlaces() {
  const ultimos = ULTIMOS.flatMap((s) => cholloPorSlug(s) ?? []);
  const anteriores = ANTERIORES.flatMap((s) => cholloPorSlug(s) ?? []);
  return (
    <main className="mx-auto flex w-full max-w-[1250px] flex-1 flex-col gap-6 px-4 py-6">
      <h1 className="text-2xl font-semibold sm:text-3xl">Lo que sale en nuestros vídeos</h1>
      <TiraChollos titulo="De los últimos vídeos" etiqueta="De los últimos vídeos" lista={ultimos} prioridad={2} />
      <TiraChollos titulo="De vídeos anteriores" etiqueta="De vídeos anteriores" lista={anteriores} />
      <AvisoTelegram />
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Guías de compra</h2>
        <ul className="flex flex-col gap-2">
          {GUIAS_DESTACADAS.map((g) => (
            <li key={g.slug}>
              <Link href={`/guias/${g.slug}`} className="block rounded-xl border border-tarjeta-borde bg-tarjeta p-4 font-medium hover:border-verde-boton">
                {g.texto}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <p className="text-sm text-texto-suave">Enlaces de afiliado: si compras desde ellos, podemos recibir una comisión sin coste extra para ti.</p>
    </main>
  );
}
