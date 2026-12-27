"use client";

import Link from "@/components/Enlace";
import { useState } from "react";
import { nombreVersion, type IdVersion } from "@chollesla/core";
import { PASOS, RASGOS, type IdPregunta } from "@/lib/identificar";

/** Dos o tres preguntas de lo que se ve en el coche y sale la versión. No guarda ni envía nada. */
export function IdentificaTesla({ enlaces }: { enlaces: Record<string, string> }) {
  const [camino, setCamino] = useState<IdPregunta[]>(["modelo"]);
  const [version, setVersion] = useState<IdVersion | null>(null);
  const paso = PASOS[camino.at(-1)!];
  const rasgos = version && RASGOS[version];
  const atras = () => (version ? setVersion(null) : setCamino((c) => c.slice(0, -1)));

  return (
    <section aria-label="Averigua tu versión" aria-live="polite" className="flex ancho-texto flex-col gap-4 rounded-2xl border border-tarjeta-borde bg-tarjeta p-5">
      {version && rasgos ? (
        <>
          <p className="text-sm text-texto-suave">Tu coche es un</p>
          <h2 className="text-3xl font-semibold">{nombreVersion(version)}</h2>
          <p>Se vende {rasgos.venta}. Compruébalo con estas pistas:</p>
          <ul className="list-disc pl-5">
            {rasgos.rasgos.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p>{rasgos.compra}</p>
          <Link href={enlaces[version]!} className="w-fit rounded-lg bg-verde-boton px-5 py-3 font-semibold text-white hover:bg-verde-boton-hover">
            Ver accesorios para {nombreVersion(version)}
          </Link>
        </>
      ) : (
        <>
          <h2 className="text-2xl font-semibold">{paso.pregunta}</h2>
          {paso.ayuda && <p className="text-texto-suave">{paso.ayuda}</p>}
          <div className="flex flex-col gap-3 sm:flex-row">
            {paso.opciones.map((o) => (
              <button
                key={o.texto}
                type="button"
                onClick={() => {
                  const l = o.lleva;
                  if ("version" in l) setVersion(l.version);
                  else setCamino((c) => [...c, l.paso]);
                }}
                className="flex-1 rounded-xl border-2 border-borde bg-superficie px-4 py-4 text-left font-semibold hover:border-verde-boton"
              >
                {o.texto}
              </button>
            ))}
          </div>
        </>
      )}
      {(version || camino.length > 1) && (
        <button type="button" onClick={atras} className="w-fit text-sm font-medium text-verde-boton hover:underline">
          Cambiar la respuesta anterior
        </button>
      )}
    </section>
  );
}
