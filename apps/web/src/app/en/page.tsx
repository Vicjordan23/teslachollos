import type { Metadata } from "next";
import Link from "next/link";
import { COMPARATIVAS } from "@/lib/comparativas";
import { GUIDES_EN, rutaEn } from "@/lib/guias-en";
import { metaPagina } from "@/lib/seo";

export const metadata: Metadata = metaPagina({
  titulo: "Tesla Model 3 and Model Y accessory guides",
  descripcion: "Guides to Tesla Model 3 Highland and Model Y Juniper accessories: what each one does, fitment, installation and where to buy them on Amazon.es.",
  ruta: "/en",
  ingles: "/en",
  espanol: "/comparativas",
});

export default function PaginaEn() {
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-5 px-4 py-6">
      <h1 className="text-3xl font-semibold">Tesla Model 3 and Model Y accessory guides</h1>
      <p className="ancho-texto text-texto-suave">What each accessory does, whether it fits your car, how it installs and what to check before buying. Written for Model 3 Highland and Model Y Juniper owners. Prices are from Amazon Spain, which ships to many European countries.</p>
      <p className="ancho-texto rounded-2xl border border-tarjeta-borde bg-tarjeta p-4">New accessory deals (in Spanish) on our Telegram channel: <a href="https://t.me/teslaaccesorios" target="_blank" rel="noopener" className="font-semibold underline">@teslaaccesorios</a></p>
      <ul className="grid gap-3 rejilla-ancha sm:grid-cols-2 lg:grid-cols-3">
        {COMPARATIVAS.map((c) => (
          <li key={c.id}>
            <Link href={rutaEn(c.id) ?? "/en"} className="flex h-full flex-col gap-1 rounded-2xl border border-tarjeta-borde bg-tarjeta p-4 hover:border-verde-boton">
              <span className="font-semibold">{c.icono} {GUIDES_EN[c.id]?.name}</span>
              <span className="text-sm text-texto-suave">{GUIDES_EN[c.id]?.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
