"use client";

import { useEffect, useState } from "react";
import { REDES_REELS, visitasDeReels } from "@/lib/trafico";
import type { DatosTrafico } from "./Trafico";

const WEBS = [["chollesla", "Chollesla"], ["voltio", "Chollo Voltio"], ["brico", "Chollobrico"]] as const;
const FORMATOS = [["producto", "Enlace de un reel de producto"], ["espacio", "Enlace del reel del espacio"], ["bio", "Enlace de la bio"]] as const;
const DIAS: Record<string, string> = { hoy: "hoy", ayer: "ayer", d7: "7", d30: "30" };
type Fila = ReturnType<typeof visitasDeReels> | { error: string };

/** Visitas a cada web que llegan desde las redes donde salen los reels, por red y por tipo de enlace (utm_campaign). */
export function VisitasReels({ token, refresco, periodo }: { token: string; refresco: number; periodo: string }) {
  const [leido, setLeido] = useState<{ periodo: string; webs: Record<string, Fila> }>({ periodo, webs: {} });
  useEffect(() => {
    let vivo = true;
    for (const [id] of WEBS) {
      void (async () => {
        const r = await fetch(`/api/admin/trafico?periodo=${DIAS[periodo] ?? "7"}${id === "chollesla" ? "" : `&web=${id}`}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => null);
        const j = (await r?.json().catch(() => null)) as (DatosTrafico & { error?: string }) | null;
        const fila: Fila = r?.ok && j ? visitasDeReels(j) : { error: j?.error ?? "No ha respondido." };
        if (vivo) setLeido((v) => ({ periodo, webs: { ...(v.periodo === periodo ? v.webs : {}), [id]: fila } }));
      })();
    }
    return () => {
      vivo = false;
    };
  }, [token, refresco, periodo]);
  const webs = leido.periodo === periodo ? leido.webs : {};
  const celda = (id: string, f: (x: ReturnType<typeof visitasDeReels>) => number) => {
    const w = webs[id];
    return !w ? "…" : "error" in w ? "—" : f(w).toLocaleString("es-ES");
  };
  const filas: [string, (x: ReturnType<typeof visitasDeReels>) => number][] = [
    ["Total desde las redes", (x) => x.total],
    ...REDES_REELS.map((r): [string, (x: ReturnType<typeof visitasDeReels>) => number] => [r, (x) => x.redes[r]]),
    ...FORMATOS.map(([k, t]): [string, (x: ReturnType<typeof visitasDeReels>) => number] => [t, (x) => x.formatos[k]]),
  ];
  const errores = WEBS.flatMap(([id, n]) => { const w = webs[id]; return w && "error" in w ? [`${n}: ${w.error}`] : []; });
  const columnas = `minmax(0, 1.3fr) repeat(${WEBS.length}, minmax(0, 1fr))`;
  return (
    <section className="ctl-card ctl-ancha">
      <h2>Visitas que traen los reels</h2>
      <div className="ctl-comp">
        <div className="ctl-tabla" role="table">
          <div className="ctl-tr ctl-th" role="row" style={{ gridTemplateColumns: columnas }}>
            <span />
            {WEBS.map(([id, n]) => <span key={id} style={{ textAlign: "right" }}>{n}</span>)}
          </div>
          {filas.map(([t, f]) => (
            <div className="ctl-tr" role="row" key={t} style={{ gridTemplateColumns: columnas }}>
              <span>{t}</span>
              {WEBS.map(([id]) => <b key={id} style={{ textAlign: "right" }}>{celda(id, f)}</b>)}
            </div>
          ))}
        </div>
      </div>
      {errores.length > 0 && <p className="ctl-error">{errores.join(" · ")}</p>}
      <div className="ctl-upd">
        Visitas que entran desde Instagram, Facebook, TikTok y YouTube. En Instagram y TikTok solo se puede pulsar el enlace de la bio, así que no se sabe de qué reel vienen; en Facebook sí, por el enlace del texto y del primer comentario. Quien escribe la dirección a mano sale como «directo». Recetas lo mide en su propio panel de WordPress.
      </div>
    </section>
  );
}
