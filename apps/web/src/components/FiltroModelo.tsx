"use client";

import Link from "@/components/Enlace";
import { useState } from "react";
import { MODELOS_WEB, versionesDeModelo, type IdModelo } from "@chollesla/core";

/** Cuenta el clic sin cookies ni datos de la persona (lo ve el panel de administración). */
const contar = (id: string) => {
  try {
    navigator.sendBeacon("/api/modelo", id);
  } catch {
    /* sin recuento, la navegación sigue */
  }
};

const boton = "rounded-full border-2 px-4 py-1.5 text-sm font-bold transition";

/** Filtro de la portada: primero el modelo (3 o Y) y después su versión. */
export function FiltroModelo({ enlaces }: { enlaces: Record<string, string> }) {
  const [modelo, setModelo] = useState<IdModelo | null>(null);
  return (
    <nav aria-label="Filtrar por tu Tesla" className="flex shrink-0 flex-col gap-2 lg:items-end">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">¿Qué Tesla tienes?</span>
        {[...MODELOS_WEB].sort((a, b) => a.id.localeCompare(b.id)).map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={modelo === m.id}
            onClick={() => {
              setModelo(m.id);
              if (modelo !== m.id) contar(m.id);
            }}
            className={`${boton} ${modelo === m.id ? "border-[#E31937] bg-[#E31937] text-white" : "border-borde bg-superficie hover:border-[#E31937]"}`}
          >
            {m.nombre}
          </button>
        ))}
      </div>
      {!modelo && (
        <Link href="/que-tesla-tengo" className="text-sm font-medium text-verde-boton hover:underline">
          No sé qué versión es la mía →
        </Link>
      )}
      {modelo && (
        <ul className="flex flex-wrap gap-2 lg:justify-end">
          {versionesDeModelo(modelo).map((v) => (
            <li key={v.id}>
              <Link href={enlaces[v.id]!} onClick={() => contar(v.id)} title={v.detalle} className={`${boton} block border-borde bg-superficie hover:border-[#E31937]`}>
                {v.nombre}
              </Link>
            </li>
          ))}
          <li>
            <Link href={enlaces[modelo]!} className="block px-2 py-1.5 text-sm font-medium text-verde-boton hover:underline">
              Ver todo
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
