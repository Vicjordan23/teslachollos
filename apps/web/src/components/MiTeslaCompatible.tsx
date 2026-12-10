"use client";

import { useEffect, useState } from "react";
import { MODELOS_WEB as MODELOS, VERSIONES, modelosDe, versionesDe, type IdModelo, type IdVersion } from "@chollesla/core";

const CLAVE = "chollesla-mi-tesla";
export const EVENTO_MI_TESLA = "chollesla-mi-tesla";

function leer(): { modelo: IdModelo; version?: IdVersion } | null {
  try {
    const e = JSON.parse(localStorage.getItem(CLAVE) ?? "null");
    return MODELOS.some((m) => m.id === e?.modelo) ? e : null;
  } catch {
    return null;
  }
}

/** Tu Tesla elegido en la portada (o null), y se actualiza si lo cambias. */
export function useMiTesla() {
  const [e, setE] = useState<ReturnType<typeof leer>>(null);
  useEffect(() => {
    const al = () => setE(leer());
    al();
    window.addEventListener(EVENTO_MI_TESLA, al);
    window.addEventListener("storage", al);
    return () => {
      window.removeEventListener(EVENTO_MI_TESLA, al);
      window.removeEventListener("storage", al);
    };
  }, []);
  return e;
}

/**
 * Aviso de compatibilidad con el Tesla del visitante (08/12/2026). Solo habla cuando la ficha nombra modelos:
 * en productos universales no dice nada, para no afirmar lo que el vendedor no dice.
 */
export function MiTeslaCompatible({ modelos, grande = false }: { modelos: string; grande?: boolean }) {
  const mio = useMiTesla();
  if (!mio || !modelos) return null;
  const versiones = versionesDe(modelos);
  if (versiones.length === VERSIONES.length) return null;
  const v = VERSIONES.find((x) => x.id === mio.version);
  const m = MODELOS.find((x) => x.id === mio.modelo)!;
  const nombre = v ? `${m.nombre} ${v.nombre}` : m.nombre;
  const vale = v ? versiones.includes(v.id) : modelosDe(modelos).includes(m.id);
  const clase = grande ? "px-3 py-1.5 text-sm" : "px-2 py-0.5 text-xs sm:text-sm";
  return vale ? (
    <span className={`w-fit rounded-md bg-[#15803d] font-bold text-white ${clase}`}>✓ Vale para tu {nombre}</span>
  ) : (
    <span className={`w-fit rounded-md bg-[#52525b] font-bold text-white ${clase}`}>✗ No indica tu {nombre}</span>
  );
}
