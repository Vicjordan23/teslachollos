"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

const LLAVE = "ctl-abiertos";
const EVENTO = "ctl-abiertos";
const leer = () => {
  try {
    return localStorage.getItem(LLAVE) ?? "";
  } catch {
    return "";
  }
};
const escuchar = (f: () => void) => {
  window.addEventListener(EVENTO, f);
  return () => window.removeEventListener(EVENTO, f);
};

/**
 * Qué apartados están abiertos; se recuerda en este navegador.
 * Los de `deEntrada` salen abiertos mientras no se cierren (se guardan como «-id»).
 */
export function useAbiertos(deEntrada: readonly string[] = []) {
  // Sin almacenamiento (navegación privada estricta) se sigue pudiendo abrir y cerrar.
  const [propio, setPropio] = useState<string | null>(null);
  const guardado = useSyncExternalStore(escuchar, leer, () => "");
  const texto = propio ?? guardado;
  const cambiar = useCallback((id: string, abierto: boolean) => {
    const ids = new Set((propio ?? leer()).split(",").filter(Boolean));
    ids.delete(id);
    ids.delete(`-${id}`);
    ids.add(abierto ? id : `-${id}`);
    const nuevo = [...ids].join(",");
    setPropio(nuevo);
    try {
      localStorage.setItem(LLAVE, nuevo);
    } catch {
      /* solo dura mientras la página está abierta */
    }
  }, [propio]);
  const ids = texto.split(",");
  return { abierto: (id: string) => ids.includes(id) || (deEntrada.includes(id) && !ids.includes(`-${id}`)), cambiar };
}

/** Apartado que se abre y se cierra de un toque. Lo de dentro no se pinta ni pide datos hasta que se abre. */
export function Plegable({ id, titulo, resumen, color, abierto, cambiar, children }: { id: string; titulo: string; resumen?: React.ReactNode; color?: string; abierto: boolean; cambiar: (id: string, abierto: boolean) => void; children: React.ReactNode }) {
  return (
    <section id={`p-${id}`} className="ctl-ancha ctl-pleg">
      <h2>
        <button type="button" aria-expanded={abierto} onClick={() => cambiar(id, !abierto)}>
          <i aria-hidden="true">{abierto ? "▾" : "▸"}</i>
          {color && <span className="ctl-marca" style={{ background: color, margin: 0 }} />}
          <b>{titulo}</b>
          {resumen && <small>{resumen}</small>}
        </button>
      </h2>
      {abierto && <div className="ctl-grid ctl-pleg-dentro">{children}</div>}
    </section>
  );
}
