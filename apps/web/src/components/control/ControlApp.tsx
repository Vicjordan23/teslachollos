"use client";

import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { NO_MEDIR } from "@/lib/no-medir";
import { CUENTAS_ACTIVAS, supabase } from "@/lib/supabase";
import { CANALES_TIENDA } from "@/lib/telegram";
import { SeccionAfiliados, SeccionModeracion, SeccionRedes } from "./Secciones";

/** Secciones de la app (orden de la barra inferior y de la lateral). */
const SECCIONES = [
  { id: "inicio", texto: "Inicio", icono: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /> },
  { id: "afiliados", texto: "Afiliados", icono: <><path d="M9 9l11 4-5 2-2 5z" /><path d="M4 4l2 2M9 2v3M2 9h3" /></> },
  { id: "redes", texto: "Redes", icono: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.2 11l7.6-3.8M8.2 13l7.6 3.8" /></> },
  { id: "moderacion", texto: "Moderar", icono: <><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></> },
] as const;
type Seccion = (typeof SECCIONES)[number]["id"];

const NOMBRE_CANAL: Record<string, string> = Object.fromEntries([["principal", "Principal"], ...CANALES_TIENDA.map((c) => [c.id, c.url.split("/").pop()!])]);

interface Canal { id: string; suscriptores: number | null }
interface Avisos {
  bot: boolean;
  activo: boolean;
  ultimoError: { mensaje: string; fecha: string | null } | null;
  eventos: { creado: string; canal: string; tipo: "alta" | "baja" }[] | null;
  aviso: string | null;
}

const META = 200;
const diaMadrid = (d: Date | string) => new Date(d).toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" });

const Icono = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const hora = (d: Date) => d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });

/** Este navegador es de Vic: deja de contar en Analytics y en los clics (lo mismo que ?medir=no). */
function noMedir() {
  try {
    localStorage.setItem(NO_MEDIR, "1");
    document.cookie = `${NO_MEDIR}=1; path=/; max-age=63072000; samesite=lax; secure`;
  } catch {
    /* sin almacenamiento */
  }
}

export function ControlApp() {
  const [sesion, setSesion] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/admin-sw.js", { scope: "/admin" }).catch(() => {});
    const sb = supabase();
    if (!sb) return queueMicrotask(() => setSesion(null));
    sb.auth.getSession().then(({ data }) => setSesion(data.session));
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSesion(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (sesion === undefined) return <div className="ctl-entrar" aria-busy="true" />;
  if (!sesion) return <Entrar />;
  return <Panel sesion={sesion} />;
}

/** Entrada con código numérico por correo: sirve también dentro de la app instalada en iPhone. */
function Entrar() {
  const [email, setEmail] = useState("");
  const [codigo, setCodigo] = useState("");
  const [paso, setPaso] = useState<"email" | "codigo">("email");
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");

  const pedir = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = supabase();
    if (!sb) return setError("Las cuentas no están activas en este entorno.");
    setOcupado(true);
    setError("");
    try {
      localStorage.setItem("chollesla:volver", "/admin"); // el enlace del correo vuelve aquí tras /auth/confirmar
    } catch {
      /* nada */
    }
    const { error } = await sb.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false, emailRedirectTo: `${location.origin}/auth/confirmar` } });
    setOcupado(false);
    if (error) setError(error.status === 429 ? "Demasiados intentos. Espera unos minutos." : "No se pudo enviar el código. Revisa el correo.");
    else setPaso("codigo");
  };

  const comprobar = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = supabase();
    if (!sb) return;
    setOcupado(true);
    setError("");
    const { error } = await sb.auth.verifyOtp({ email: email.trim(), token: codigo.trim(), type: "email" });
    setOcupado(false);
    if (error) setError("Código incorrecto o caducado. Pide otro.");
  };

  return (
    <main className="ctl-entrar">
      {paso === "email" ? (
        <form onSubmit={pedir}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.svg" alt="" width={56} height={56} />
          <h1>Chollesla Admin</h1>
          <p className="ctl-nota">Acceso privado. Te enviamos al correo de administrador un enlace (y un código numérico si el correo lo incluye).</p>
          <input className="ctl-input" type="email" required autoComplete="email" placeholder="tu@email.com" aria-label="Correo" value={email} onChange={(e) => setEmail(e.target.value)} disabled={!CUENTAS_ACTIVAS} />
          <button className="ctl-btn" disabled={ocupado || !CUENTAS_ACTIVAS}>{ocupado ? "Enviando…" : "Enviar código"}</button>
          {error && <p className="ctl-error" role="alert">{error}</p>}
        </form>
      ) : (
        <form onSubmit={comprobar}>
          <h1>Escribe el código</h1>
          <p className="ctl-nota">Lo hemos enviado a <b>{email}</b>. Pulsa el enlace del correo en este mismo navegador o escribe aquí el código. Si no llega en un par de minutos, mira en spam.</p>
          <input className="ctl-input codigo" required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,8}" maxLength={8} aria-label="Código recibido por correo" value={codigo} onChange={(e) => setCodigo(e.target.value.replace(/\D/g, ""))} autoFocus />
          <button className="ctl-btn" disabled={ocupado || codigo.length < 6}>{ocupado ? "Comprobando…" : "Entrar"}</button>
          {error && <p className="ctl-error" role="alert">{error}</p>}
          <button type="button" className="ctl-enlace" onClick={() => { setPaso("email"); setCodigo(""); setError(""); }}>Pedir otro código</button>
        </form>
      )}
    </main>
  );
}

function Panel({ sesion }: { sesion: Session }) {
  const [seccion, setSeccion] = useState<Seccion>("inicio");
  useEffect(() => {
    // /admin/afiliados y /admin/redes redirigen aquí con #seccion.
    const h = location.hash.slice(1);
    if (SECCIONES.some((s) => s.id === h)) queueMicrotask(() => setSeccion(h as Seccion));
  }, []);
  const [primera, setPrimera] = useState(true);
  const [estado, setEstado] = useState<"cargando" | "ok" | "no-admin" | "error">("cargando");
  const [canales, setCanales] = useState<Canal[]>([]);
  const [cuando, setCuando] = useState<Date | null>(null);
  const [avisos, setAvisos] = useState<Avisos | null>(null);
  const [accion, setAccion] = useState<{ ocupado: boolean; texto: string }>({ ocupado: false, texto: "" });
  const auth = { Authorization: `Bearer ${sesion.access_token}` };

  const cargarAvisos = useCallback(async () => {
    const r = await fetch("/api/control/telegram", { headers: { Authorization: `Bearer ${sesion.access_token}` }, cache: "no-store" }).catch(() => null);
    if (r?.ok) setAvisos((await r.json()) as Avisos);
  }, [sesion.access_token]);

  const pedirAvisos = async (tipo: "activar") => {
    setAccion({ ocupado: true, texto: "" });
    const r = await fetch("/api/control/telegram", { method: "POST", headers: { ...auth, "Content-Type": "application/json" }, body: JSON.stringify({ accion: tipo }) }).catch(() => null);
    const j = (await r?.json().catch(() => ({}))) as { error?: string };
    setAccion({ ocupado: false, texto: r?.ok ? "Hecho: mira el chat de @teslaaccesorios_bot." : (j.error ?? "No se pudo.") });
    void cargarAvisos();
  };

  const [hoyWeb, setHoyWeb] = useState<{ entradas: number | null; paginas: number | null; clics: number } | null>(null);
  const cargar = useCallback(async () => {
    void cargarAvisos();
    void fetch("/api/admin/afiliados?periodo=hoy", { headers: { Authorization: `Bearer ${sesion.access_token}` }, cache: "no-store" })
      .then((x) => (x.ok ? x.json() : null))
      .then((j: { visitas?: { entradas: number | null; paginas: number | null }; total?: { clics: number } } | null) => {
        if (j) setHoyWeb({ entradas: j.visitas?.entradas ?? null, paginas: j.visitas?.paginas ?? null, clics: j.total?.clics ?? 0 });
      })
      .catch(() => {});
    try {
      const r = await fetch("/api/admin/redes", { headers: { Authorization: `Bearer ${sesion.access_token}` }, cache: "no-store" });
      if (r.status === 403) return setEstado("no-admin");
      if (!r.ok) return setEstado("error");
      const j = (await r.json()) as { telegram: Canal[] };
      setCanales(j.telegram);
      setCuando(new Date());
      setEstado("ok");
      noMedir();
    } catch {
      setEstado("error");
    }
  }, [sesion.access_token, cargarAvisos]);

  useEffect(() => {
    // Carga inicial: el estado se actualiza cuando responde la API, no en el cuerpo del efecto.
    queueMicrotask(() => void cargar());
  }, [cargar]);

  const ir = (s: Seccion) => {
    setPrimera(false);
    setSeccion(s);
  };
  const salir = () => void supabase()?.auth.signOut();

  if (estado === "no-admin") {
    return (
      <main className="ctl-entrar">
        <div>
          <h1>Sin acceso</h1>
          <p className="ctl-nota">Esta cuenta no es de administrador.</p>
          <button className="ctl-btn sec" onClick={salir}>Salir</button>
        </div>
      </main>
    );
  }

  const indice = SECCIONES.findIndex((s) => s.id === seccion);
  const principal = canales.find((c) => c.id === "principal")?.suscriptores ?? null;
  const tiendas = canales.filter((c) => c.id !== "principal");
  const maxTienda = Math.max(1, ...tiendas.map((c) => c.suscriptores ?? 0));
  const hoy = diaMadrid(new Date());
  const delPrincipal = (avisos?.eventos ?? []).filter((e) => e.canal.toLowerCase() === "teslaaccesorios");
  const altasHoy = delPrincipal.filter((e) => e.tipo === "alta" && diaMadrid(e.creado) === hoy).length;
  const bajasHoy = delPrincipal.filter((e) => e.tipo === "baja" && diaMadrid(e.creado) === hoy).length;
  const marca = (
    <a className="ctl-brand" href="/" aria-label="Ir a la página de inicio de Chollesla">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.svg" alt="" />
      <div><b>Chollesla</b><small>Admin</small></div>
    </a>
  );

  return (
    <div className="ctl-app">
      <nav className="ctl-side" aria-label="Secciones">
        {marca}
        {SECCIONES.map((s) => (
          <button key={s.id} aria-current={s.id === seccion ? "page" : undefined} onClick={() => ir(s.id)}>
            <Icono>{s.icono}</Icono>
            {s.texto}
          </button>
        ))}
        <div className="ctl-pie">
          {sesion.user.email}
          <br />
          <button className="ctl-enlace" style={{ margin: 0, padding: 0 }} onClick={salir}>Salir</button>
        </div>
      </nav>

      <main className="ctl-main">
        <header className="ctl-top">
          {marca}
          <button className="ctl-icono" aria-label="Actualizar" onClick={() => void cargar()}>
            <Icono><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></Icono>
          </button>
        </header>

        {seccion === "inicio" ? (
          <div className={`ctl-grid dos${primera ? " ctl-entra" : ""}`}>
            <section className="ctl-card ctl-ancha" style={{ "--n": 0 } as React.CSSProperties}>
              <h2>Suscriptores · t.me/teslaaccesorios</h2>
              <div className="ctl-big">{estado === "cargando" ? "…" : principal ?? "—"}</div>
              <p className="ctl-nota" style={{ marginTop: 6 }}>
                {avisos?.eventos ? (
                  <>
                    <span style={{ color: "var(--c-ok)" }}>▲ {altasHoy} {altasHoy === 1 ? "alta" : "altas"} hoy</span>{" "}
                    <span style={{ color: "var(--c-bad)" }}>▼ {bajasHoy} {bajasHoy === 1 ? "baja" : "bajas"}</span> · sin contarte a ti ni al bot
                  </>
                ) : (
                  "Sin contarte a ti ni al bot. Las altas y bajas se cuentan desde que se activan los avisos."
                )}
              </p>
              {principal !== null && (
                <>
                  <div className="ctl-fila" style={{ marginTop: 12 }}><span>Meta: {META} suscriptores</span><span>{Math.min(100, Math.round((principal / META) * 100))} %</span></div>
                  <div className="ctl-bar rojo"><span style={{ "--v": Math.min(1, principal / META) } as React.CSSProperties} /></div>
                </>
              )}
              <div className="ctl-upd">{estado === "error" ? "No se pudo leer Telegram. Pulsa actualizar." : cuando ? `Actualizado a las ${hora(cuando)} · t.me (público)` : "Cargando…"}</div>
            </section>
            <section className="ctl-card" style={{ "--n": 1 } as React.CSSProperties}>
              <h2>Canales por tienda</h2>
              <div className="ctl-lista">
                {tiendas.map((c) => (
                  <div className="ctl-li" key={c.id}>
                    <span>{NOMBRE_CANAL[c.id] ?? c.id}</span>
                    <b>{c.suscriptores ?? "—"}</b>
                    <div className="ctl-bar"><span style={{ "--v": (c.suscriptores ?? 0) / maxTienda } as React.CSSProperties} /></div>
                  </div>
                ))}
                {!tiendas.length && <div className="ctl-vacio">{estado === "cargando" ? "Cargando…" : "Sin datos de Telegram."}</div>}
              </div>
              <div className="ctl-upd">{cuando ? `Actualizado a las ${hora(cuando)}` : ""}</div>
            </section>
            <section className="ctl-card" style={{ "--n": 2 } as React.CSSProperties}>
              <h2>
                Avisos de Telegram
                <span className="ctl-fase" style={{ color: avisos?.activo ? "var(--c-ok)" : "var(--c-warn)" }}>{avisos?.activo ? "✓ Activos" : "◷ Sin activar"}</span>
              </h2>
              <p className="ctl-nota">Mensaje privado de @teslaaccesorios_bot con cada alta en el canal principal. Se guardan altas y bajas de los 8 canales, sin datos de la persona.</p>
              {avisos?.aviso && <p className="ctl-error">{avisos.aviso}</p>}
              {avisos?.ultimoError && <p className="ctl-error">Último error de Telegram: {avisos.ultimoError.mensaje}</p>}
              <div style={{ display: "flex", gap: 8 }}>
                {!avisos?.activo && <button className="ctl-btn" disabled={accion.ocupado || !avisos?.bot} onClick={() => void pedirAvisos("activar")}>Activar avisos</button>}
              </div>
              {accion.texto && <p className="ctl-nota" role="status" style={{ marginTop: 8 }}>{accion.texto}</p>}
            </section>
            <section className="ctl-card" style={{ "--n": 3 } as React.CSSProperties}>
              <h2>Hoy en la web</h2>
              <div className="ctl-lista">
                <div className="ctl-li"><span>Visitas (entradas)</span><b>{hoyWeb?.entradas ?? "—"}</b></div>
                <div className="ctl-li"><span>Páginas vistas</span><b>{hoyWeb?.paginas ?? "—"}</b></div>
                <div className="ctl-li"><span>Clics en «Ir al chollo»</span><b>{hoyWeb ? hoyWeb.clics : "—"}</b></div>
              </div>
              <div className="ctl-upd">{hoyWeb ? "Datos de hoy, en directo" : "Cargando…"}</div>
            </section>
          </div>
        ) : seccion === "afiliados" ? (
          <SeccionAfiliados token={sesion.access_token} primera={primera} />
        ) : seccion === "redes" ? (
          <SeccionRedes token={sesion.access_token} primera={primera} />
        ) : (
          <SeccionModeracion token={sesion.access_token} usuario={sesion.user.id} primera={primera} />
        )}
      </main>

      <nav className="ctl-tabbar" aria-label="Secciones">
        <span className="ctl-pill" style={{ "--i": indice } as React.CSSProperties} aria-hidden />
        {SECCIONES.map((s) => (
          <button key={s.id} aria-current={s.id === seccion ? "page" : undefined} onClick={() => ir(s.id)}>
            <Icono>{s.icono}</Icono>
            {s.texto}
          </button>
        ))}
      </nav>
    </div>
  );
}
