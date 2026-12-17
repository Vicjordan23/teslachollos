"use client";

/** Ficha de una marca en «Todas las webs»: redes, reels, contenido, lo más clicado y lo que falta. */

type Cuenta = { nombre: string; n: number }[];
export interface EstadoRed { red: string; hoy: number; d7: number; ultimo: string | null; atrasados: number }
interface RedMeta { seguidores: number | null; reels: number; reels_leidos: number; vistas: number }
export interface DatosMarca {
  id: string;
  meta: { generado: string; dias: number; facebook: (RedMeta & { pagina: string | null }) | null; instagram: (RedMeta & { usuario: string | null }) | null; error: string | null; avisos?: Record<string, string> | null } | null;
  telegram: { usuario: string; suscriptores: number | null; vistas: number | null; posts: number } | null;
  tiktok: { usuario: string; seguidores: number; videos: number; meGusta: number | null } | null;
  reels: { redes: EstadoRed[]; porSalir: number; total: number } | null;
  contenido: { urls: number | null; articulos: number | null; articulos7: number | null; ultimos: { titulo: string; url: string; fecha: string }[]; propuestas: number | null };
  detalle: { productos: Cuenta; paginas: Cuenta; origenes: Cuenta } | null;
  email: number | null;
  comisiones: { mes: number; ultima: string | null } | null;
  faltan: string[];
}

const num = (v: number | null | undefined) => (v === null || v === undefined ? "—" : v.toLocaleString("es-ES"));
const euros = (c: number) => (c / 100).toLocaleString("es-ES", { style: "currency", currency: "EUR" });
const NOMBRE_RED: Record<string, string> = { telegram: "Telegram", facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" };
const cuando = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("es-ES", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }) : "—";
const ok = { color: "var(--c-ok)" };
const mal = { color: "var(--c-bad)" };

/** Sin ningún reel leído, Meta no ha dado las vistas (casi siempre falta un permiso del token): no es un cero. */
const vistas = (r: RedMeta) => (r.reels > 0 && r.reels_leidos === 0 ? <span style={mal}>falta permiso</span> : num(r.vistas));

export const atrasadosDe = (d: DatosMarca | null) => d?.reels?.redes.reduce((s, r) => s + r.atrasados, 0) ?? null;
export const reels7De = (d: DatosMarca | null) => (d?.reels ? Math.max(0, ...d.reels.redes.map((r) => r.d7)) : null);

function Lista({ titulo, filas, vacio }: { titulo: string; filas: Cuenta; vacio: string }) {
  return (
    <div>
      <div className="ctl-th">{titulo}</div>
      <div className="ctl-lista" style={{ marginTop: 6 }}>
        {filas.map((f) => (
          <div className="ctl-fila" key={f.nombre}>
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.nombre}</span>
            <b>{num(f.n)}</b>
          </div>
        ))}
        {!filas.length && <div className="ctl-sub">{vacio}</div>}
      </div>
    </div>
  );
}

const CELDAS = { display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", marginTop: 14 } as const;

export function FichaMarca({ datos, error }: { datos: DatosMarca | null; error?: string }) {
  if (!datos) return <div className="ctl-vacio" style={{ marginTop: 14 }}>{error || "Cargando redes, reels y contenido…"}</div>;
  const { telegram, tiktok, reels, contenido, detalle } = datos;
  return (
    <>
      <div style={CELDAS}>
        <div>
          <div className="ctl-th">Comunidad</div>
          <div className="ctl-lista" style={{ marginTop: 6 }}>
            <div className="ctl-fila"><span>Telegram{telegram ? ` @${telegram.usuario}` : ""}</span><b>{num(telegram?.suscriptores)}</b></div>
            {telegram?.vistas != null && <div className="ctl-fila"><span className="ctl-sub">Vistas de los últimos {telegram.posts} mensajes</span><b>{num(telegram.vistas)}</b></div>}
            <div className="ctl-fila"><span>TikTok{tiktok ? ` @${tiktok.usuario}` : ""}</span><b>{tiktok ? `${num(tiktok.seguidores)} seg.` : "—"}</b></div>
            {tiktok && <div className="ctl-fila"><span className="ctl-sub">Vídeos · me gusta</span><b>{num(tiktok.videos)} · {num(tiktok.meGusta)}</b></div>}
            {datos.meta && !datos.meta.error && (
              <>
                <div className="ctl-fila"><span>Facebook</span><b>{datos.meta.facebook ? `${num(datos.meta.facebook.seguidores)} seg.` : "—"}</b></div>
                {datos.meta.facebook && <div className="ctl-fila"><span className="ctl-sub">Vistas de {datos.meta.facebook.reels} reels ({datos.meta.dias} d)</span><b>{vistas(datos.meta.facebook)}</b></div>}
                <div className="ctl-fila"><span>Instagram{datos.meta.instagram?.usuario ? ` @${datos.meta.instagram.usuario}` : ""}</span><b>{datos.meta.instagram ? `${num(datos.meta.instagram.seguidores)} seg.` : "—"}</b></div>
                {datos.meta.instagram && <div className="ctl-fila"><span className="ctl-sub">Vistas de {datos.meta.instagram.reels} reels ({datos.meta.dias} d)</span><b>{vistas(datos.meta.instagram)}</b></div>}
                <div className="ctl-sub">Facebook e Instagram leídos el {cuando(datos.meta.generado)}</div>
              </>
            )}
            {datos.meta?.error && <div className="ctl-fila"><span>Facebook e Instagram</span><b style={mal}>token caído</b></div>}
            {datos.email !== null && <div className="ctl-fila"><span>Correo semanal</span><b>{num(datos.email)}</b></div>}
            {datos.comisiones && <div className="ctl-fila"><span>Comisión anotada este mes</span><b>{euros(datos.comisiones.mes)}</b></div>}
            {datos.comisiones && <div className="ctl-sub">Último dato de afiliados: {datos.comisiones.ultima ?? "ninguno"}</div>}
          </div>
        </div>

        <div>
          <div className="ctl-th">Reels publicados</div>
          {reels ? (
            <div className="ctl-tabla" role="table" style={{ marginTop: 2 }}>
              <div className="ctl-tr ctl-th" role="row" style={{ gridTemplateColumns: "1.2fr .6fr .6fr 1.3fr" }}><span>Red</span><span>Hoy</span><span>7 d</span><span>Estado</span></div>
              {reels.redes.map((r) => (
                <div className="ctl-tr" role="row" key={r.red} style={{ gridTemplateColumns: "1.2fr .6fr .6fr 1.3fr" }}>
                  <span>{NOMBRE_RED[r.red] ?? r.red}</span>
                  <b>{r.hoy}</b>
                  <b>{r.d7}</b>
                  <span style={r.atrasados ? mal : ok} title={`Último: ${cuando(r.ultimo)}`}>{r.atrasados ? `✗ ${r.atrasados} sin salir` : "✓ al día"}</span>
                </div>
              ))}
              <div className="ctl-sub" style={{ marginTop: 6 }}>{reels.porSalir} en cola para hoy · «sin salir» = tocaba hace más de 90 min (últimas 48 h); suele ser un token caducado.</div>
            </div>
          ) : (
            <div className="ctl-sub" style={{ marginTop: 6 }}>No se pudo leer la cola de reels.</div>
          )}
        </div>

        <div>
          <div className="ctl-th">Contenido</div>
          <div className="ctl-lista" style={{ marginTop: 6 }}>
            {contenido.articulos !== null && <div className="ctl-fila"><span>Artículos publicados</span><b>{num(contenido.articulos)}</b></div>}
            {contenido.articulos7 !== null && <div className="ctl-fila"><span>Nuevos en 7 días</span><b>{num(contenido.articulos7)}</b></div>}
            {contenido.urls !== null && <div className="ctl-fila"><span>Páginas en el sitemap</span><b>{num(contenido.urls)}</b></div>}
            {contenido.propuestas !== null && <div className="ctl-fila"><span>Propuestas en «Qué crear ahora»</span><b>{num(contenido.propuestas)}</b></div>}
            {contenido.ultimos.map((p) => (
              <a key={p.url} href={p.url} target="_blank" rel="noreferrer" className="ctl-sub" style={{ display: "block" }}>
                {new Date(p.fecha).toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit" })} · {p.titulo}
              </a>
            ))}
          </div>
        </div>
      </div>

      {detalle && (
        <div style={CELDAS}>
          <Lista titulo="Más clicados en Amazon (7 d)" filas={detalle.productos} vacio="Sin clics esta semana." />
          <Lista titulo="Páginas más vistas (7 d)" filas={detalle.paginas} vacio="Sin visitas." />
          <Lista titulo="De dónde vienen (7 d)" filas={detalle.origenes} vacio="Sin datos de origen." />
        </div>
      )}

      {datos.faltan.length > 0 && (
        <details style={{ marginTop: 14 }}>
          <summary className="ctl-sub" style={{ cursor: "pointer" }}>Datos que aún no llegan ({datos.faltan.length})</summary>
          <ul className="ctl-nota" style={{ margin: "8px 0 0", paddingLeft: 18 }}>
            {datos.faltan.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </details>
      )}
    </>
  );
}
