"use client";

import Link from "@/components/Enlace";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MODELOS_WEB as MODELOS, VERSIONES, versionesDeModelo, type IdModelo, type IdVersion } from "@chollesla/core";
import { urlFiltro } from "@/lib/explorar";
import { FotoCoche } from "@/components/FotoCoche";

const CLAVE = "chollesla-mi-tesla";
interface Eleccion {
  modelo: IdModelo;
  version?: IdVersion;
}

const boton = "rounded-lg border border-borde bg-superficie px-3 py-2 text-sm font-semibold text-texto hover:border-verde-boton";
const tarjeta = "flex flex-col items-center gap-1 overflow-hidden rounded-xl border-2 border-borde bg-white pb-2 text-black transition hover:border-[#E31937] hover:shadow-md [&_.text-texto-suave]:text-neutral-600";

/** «¿Qué Tesla tienes?»: elige modelo y versión, se recuerda en este navegador y lleva a los accesorios compatibles. Solo Model 3 y Model Y. */
export function MiTesla() {
  const [eleccion, setEleccion] = useState<Eleccion | null>(null);
  const [editando, setEditando] = useState(false);
  const [listo, setListo] = useState(false);
  const router = useRouter();

  useEffect(() => {
    try {
      const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? "null") as Eleccion | null;
      const modelo = MODELOS.find((m) => m.id === guardado?.modelo);
      if (modelo) {
        const version = VERSIONES.find((v) => v.id === guardado?.version && v.modelo === modelo.id)?.id;
        setEleccion({ modelo: modelo.id, version });
      }
    } catch {
      /* sin almacenamiento: se elige en cada visita */
    }
    setListo(true);
  }, []);

  const guardar = (e: Eleccion | null) => {
    setEleccion(e);
    try {
      if (e) localStorage.setItem(CLAVE, JSON.stringify(e));
      else localStorage.removeItem(CLAVE);
      window.dispatchEvent(new Event("chollesla-mi-tesla"));
    } catch {
      /* ignorado */
    }
  };

  const modelo = MODELOS.find((m) => m.id === eleccion?.modelo);
  const version = VERSIONES.find((v) => v.id === eleccion?.version);

  if (listo && modelo && !editando) {
    const nombre = version ? `${modelo.nombre} ${version.nombre}` : modelo.nombre;
    return (
      <section aria-label="Tu Tesla" className="flex flex-col items-center justify-between gap-4 rounded-xl border-2 border-[#E31937] bg-superficie px-4 py-3 sm:flex-row">
        <div className="flex items-center gap-4">
          <FotoCoche id={version?.id ?? modelo.id} className="h-10 w-20" />
          <p className="flex flex-col">
            <span className="text-texto-suave">Tu Tesla</span>
            <b className="text-lg">{nombre}</b>
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Link href={urlFiltro({ modelo: modelo.id, version: version?.id })} className="rounded-lg bg-[#E31937] px-4 py-2 text-sm font-bold text-white hover:brightness-110">
            Ver accesorios para mi Tesla →
          </Link>
          <button type="button" onClick={() => setEditando(true)} className={boton}>
            Cambiar
          </button>
          <button type="button" onClick={() => guardar(null)} className={boton} title="Quita tu elección para ver los accesorios de todos los coches">
            Quitar
          </button>
        </div>
      </section>
    );
  }

  const versiones = modelo ? versionesDeModelo(modelo.id) : [];
  return (
    <section aria-label="Elige tu Tesla" className="flex flex-col items-center gap-2 rounded-xl border-2 border-[#E31937] bg-superficie p-3 text-center">
      <h2 className="text-xl font-bold sm:text-2xl">{modelo ? `¿Qué versión de ${modelo.nombre}?` : "¿Qué Tesla tienes?"}</h2>
      <p className="text-sm text-texto-suave">{modelo ? "Tócala y verás solo los accesorios que le valen." : "Toca tu coche y verás solo los accesorios que le valen."}</p>

      {!modelo ? (
        <div className="grid w-full max-w-md grid-cols-2 gap-3">
          {MODELOS.map((m) => (
            <button key={m.id} type="button" className={tarjeta} onClick={() => (guardar({ modelo: m.id }), setEditando(true))}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/coches/elegir-${m.id}.jpg`} alt="" width={640} height={360} className="aspect-video w-full object-cover" />
              <span className="text-base font-bold">{m.nombre}</span>
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="grid w-full max-w-xl grid-cols-3 gap-2">
            {versiones.map((v) => (
              <button
                key={v.id}
                type="button"
                className={tarjeta}
                onClick={() => {
                  guardar({ modelo: modelo.id, version: v.id });
                  setEditando(false);
                  router.push(urlFiltro({ modelo: modelo.id, version: v.id }));
                }}
              >
                <FotoCoche id={v.id} className="h-auto w-full max-w-36" />
                <span className="text-sm font-bold">{v.nombre}</span>
                <span className="px-1 text-xs text-texto-suave">{v.detalle}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link href={urlFiltro({ modelo: modelo.id })} className="font-semibold text-verde-boton hover:underline" onClick={() => setEditando(false)}>
              No sé la versión: ver todo para {modelo.nombre}
            </Link>
            <button type="button" className="text-texto-suave hover:underline" onClick={() => (guardar(null), setEditando(false))}>
              Volver atrás
            </button>
          </div>
        </>
      )}
    </section>
  );
}
