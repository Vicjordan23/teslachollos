"use client";

import Link from "@/components/Enlace";
import { useEffect, useState } from "react";
import { DESTACADO_POR_DEFECTO, type Destacado } from "@/lib/destacado";

let peticion: Promise<Destacado> | null = null;
const pedir = () =>
  (peticion ??= fetch("/api/destacado")
    .then((r) => (r.ok ? (r.json() as Promise<Destacado>) : DESTACADO_POR_DEFECTO))
    .catch(() => DESTACADO_POR_DEFECTO));

/** Llamada a la página más buscada: pastilla en el menú de la cabecera o franja grande en la portada. */
export function LoMasBuscado({ grande = false }: { grande?: boolean }) {
  const [d, setD] = useState<Destacado>(DESTACADO_POR_DEFECTO);
  useEffect(() => {
    pedir().then(setD);
  }, []);
  if (grande)
    return (
      <Link href={d.ruta} className="brillo brillo-fijo flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-gradient-to-r from-[#d31a20] to-[#ff7a45] px-5 py-4 text-white hover:brightness-110">
        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase text-[#d31a20]">🔥 Lo más buscado ahora</span>
        <span className="text-lg font-bold">{d.titulo} →</span>
      </Link>
    );
  return (
    <Link href={d.ruta} className="-my-0.5 max-w-[26rem] shrink-0 truncate rounded-full bg-verde-boton px-3 py-0.5 font-bold text-white hover:bg-verde-boton-hover">
      🔥 Lo más buscado: {d.titulo}
    </Link>
  );
}
