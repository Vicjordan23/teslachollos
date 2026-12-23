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
  faltan: string[];
}

const num = (v: number | null | undefined) => (v === null || v === undefined ? "—" : v.toLocaleString("es-ES", { useGrouping: "always" }));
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

type Dato = [etiqueta: string, valor: React.ReactNode];

/** Tarjeta de una red: cuánta gente la sigue, en grande, y debajo una línea por dato con su nombre completo. */
function Red({ nombre, usuario, gente, que, datos, reels }: { nombre: string; usuario?: string | null; gente: React.ReactNode; que: string; datos: Dato[]; reels: EstadoRed | undefined }) {
  const filas: Dato[] = [
    ...datos,
    ...(reels
      ? ([
          ["Reels publicados hoy", num(reels.hoy)],
          ["Reels publicados en 7 días", num(reels.d7)],
          ["Último reel", cuando(reels.ultimo)],
          ["Publicación", <span key="e" style={reels.atrasados ? mal : ok}>{reels.atrasados ? `✗ ${reels.atrasados} sin salir` : "✓ al día"}</span>],
        ] as Dato[])
      : []),
  ];
  return (
    <div className="ctl-red">
      <div className="ctl-red-nombre"><b>{nombre}</b>{usuario && <small>@{usuario}</small>}</div>
      <div className="ctl-red-gente"><b>{gente}</b> <span>{que}</span></div>
      <dl>
        {filas.map(([t, v]) => <div key={t}><dt>{t}</dt><dd>{v}</dd></div>)}
      </dl>
    </div>
  );
}

export function FichaMarca({ datos, error }: { datos: DatosMarca | null; error?: string }) {
  if (!datos) return <div className="ctl-vacio" style={{ marginTop: 14 }}>{error || "Cargando redes, reels y contenido…"}</div>;
  const { telegram, tiktok, reels, contenido, detalle, meta } = datos;
  const reelsDe = (red: string) => reels?.redes.find((r) => r.red === red);
  const caido = <span style={mal}>token caído</span>;
  const deMeta = (r: RedMeta | null | undefined): Dato[] => (r && !meta?.error ? [[`Vistas de sus ${r.reels} reels de ${meta!.dias} días`, vistas(r)]] : []);
  return (
    <>
      <div className="ctl-th" style={{ marginTop: 20 }}>Redes sociales</div>
      <div className="ctl-redes">
        <Red
          nombre="Telegram"
          usuario={telegram?.usuario}
          gente={num(telegram?.suscriptores)}
          que="suscriptores"
          // Sin mensajes leídos, Telegram no enseña el canal en su web: no es un cero.
          datos={telegram ? [[telegram.posts ? `Vistas de sus ${telegram.posts} últimos mensajes` : "Vistas de sus mensajes", telegram.posts ? num(telegram.vistas) : "sin dato"]] : []}
          reels={reelsDe("telegram")}
        />
        <Red nombre="Instagram" usuario={meta?.instagram?.usuario} gente={meta?.error ? caido : num(meta?.instagram?.seguidores)} que="seguidores" datos={deMeta(meta?.instagram)} reels={reelsDe("instagram")} />
        <Red nombre="Facebook" gente={meta?.error ? caido : num(meta?.facebook?.seguidores)} que="seguidores" datos={deMeta(meta?.facebook)} reels={reelsDe("facebook")} />
        <Red
          nombre="TikTok"
          usuario={tiktok?.usuario}
          gente={num(tiktok?.seguidores)}
          que="seguidores"
          datos={tiktok ? [["Me gusta en total", num(tiktok.meGusta)], ["Vídeos en total", num(tiktok.videos)]] : []}
          reels={reelsDe("tiktok")}
        />
      </div>
      <div className="ctl-upd">
        {reels ? <>{reels.porSalir} {reels.porSalir === 1 ? "reel" : "reels"} en cola. «Sin salir» = tocaba hace más de 90 minutos; suele ser un token caducado. </> : "No se pudo leer la cola de reels. "}
        {meta && !meta.error && <>Seguidores y vistas de Instagram y Facebook, leídos el {cuando(meta.generado)}.</>}
      </div>

      <div style={CELDAS}>
        <div>
          <div className="ctl-th">Contenido de la web</div>
          <div className="ctl-lista" style={{ marginTop: 6 }}>
            {datos.email !== null && <div className="ctl-fila"><span>Suscriptores del correo semanal</span><b>{num(datos.email)}</b></div>}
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
