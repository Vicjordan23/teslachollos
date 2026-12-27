import Link from "@/components/Enlace";
import { rutaTema } from "@/lib/tu-tesla/indice";
import type { Tema } from "@/lib/tu-tesla/tipos";

/** Tarjetas de temas de /tu-tesla: icono y nombre corto. */
export function TarjetasTema({ temas }: { temas: Tema[] }) {
  return (
    <ul className="grid gap-3 rejilla-ancha sm:grid-cols-2 lg:grid-cols-3">
      {temas.map((t) => (
        <li key={t.slug}>
          <Link href={rutaTema(t.slug)} className="tarjeta-viva flex h-full items-center gap-3 rounded-xl border border-tarjeta-borde bg-tarjeta p-3 hover:border-verde-boton">
            <span aria-hidden className="text-2xl">{t.icono}</span>
            <span className="font-semibold leading-snug">{t.nombre}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
