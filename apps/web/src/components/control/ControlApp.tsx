"use client";

import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { NO_MEDIR } from "@/lib/no-medir";
import { CUENTAS_ACTIVAS, supabase } from "@/lib/supabase";
import { CANALES_TIENDA } from "@/lib/telegram";

/** Secciones de la app (orden de la barra inferior y de la lateral). */
const SECCIONES = [
  { id: "inicio", texto: "Inicio", icono: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /> },
  { id: "clics", texto: "Clics", icono: <><path d="M9 9l11 4-5 2-2 5z" /><path d="M4 4l2 2M9 2v3M2 9h3" /></> },
  { id: "redes", texto: "Redes", icono: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8.2 11l7.6-3.8M8.2 13l7.6 3.8" /></> },
  { id: "calendario", texto: "Calendario", icono: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></> },
  { id: "enviar", texto: "Enviar", icono: <><path d="M21 3L10 14" /><path d="M21 3l-7 18-4-7-7-4z" /></> },
] as const;
type Seccion = (typeof SECCIONES)[number]["id"];

/** Qué fase del plan trae cada sección (PLAN_CHOLLESLA_CONTROL.md). */
const PENDIENTE: Record<Exclude<Seccion, "inicio">, string> = {
  clics: "Clics por día, canal, tienda y producto, con avisos por Telegram (fases 2 y 3).",
  redes: "Seguidores, vistas e interacciones de cada red; TikTok y Pinterest se anotan a mano (fase 5).",
  calendario: "Vídeos y anuncios programados y publicados en cada red (fase 6).",
  enviar: "Mensajes a los canales de Telegram con vista previa y confirmación (fase 6).",
};

const NOMBRE_CANAL: Record<string, string> = Object.fromEntries([["principal", "Principal"], ...CANALES_TIENDA.map((c) => [c.id, c.url.split("/").pop()!])]);

interface Canal { id: string; suscriptores: number | null }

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
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/control-sw.js", { scope: "/control" }).catch(() => {});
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

/** Entrada con código de 6 dígitos por correo: sirve también dentro de la app instalada en iPhone. */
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
    const { error } = await sb.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false } });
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
          <h1>Chollesla Control</h1>
          <p className="ctl-nota">Acceso privado. Te enviamos un código de 6 dígitos al correo de administrador.</p>
          <input className="ctl-input" type="email" required autoComplete="email" placeholder="tu@email.com" aria-label="Correo" value={email} onChange={(e) => setEmail(e.target.value)} disabled={!CUENTAS_ACTIVAS} />
          <button className="ctl-btn" disabled={ocupado || !CUENTAS_ACTIVAS}>{ocupado ? "Enviando…" : "Enviar código"}</button>
          {error && <p className="ctl-error" role="alert">{error}</p>}
        </form>
      ) : (
        <form onSubmit={comprobar}>
          <h1>Escribe el código</h1>
          <p className="ctl-nota">Lo hemos enviado a <b>{email}</b>. Si no llega en un par de minutos, mira en spam.</p>
          <input className="ctl-input codigo" required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,8}" maxLength={8} aria-label="Código de 6 dígitos" value={codigo} onChange={(e) => setCodigo(e.target.value.replace(/\D/g, ""))} autoFocus />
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
  const [primera, setPrimera] = useState(true);
  const [estado, setEstado] = useState<"cargando" | "ok" | "no-admin" | "error">("cargando");
  const [canales, setCanales] = useState<Canal[]>([]);
  const [cuando, setCuando] = useState<Date | null>(null);

  const cargar = useCallback(async () => {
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
  }, [sesion.access_token]);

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
  const marca = (
    <div className="ctl-brand">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.svg" alt="" />
      <div><b>Chollesla</b><small>Control</small></div>
    </div>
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
              <p className="ctl-nota" style={{ marginTop: 6 }}>Sin contarte a ti ni al bot. Altas, bajas y evolución llegan en la fase 1.</p>
              {principal !== null && (
                <>
                  <div className="ctl-fila" style={{ marginTop: 12 }}><span>Meta: 100 suscriptores</span><span>{Math.min(100, principal)} %</span></div>
                  <div className="ctl-bar rojo"><span style={{ "--v": Math.min(1, principal / 100) } as React.CSSProperties} /></div>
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
              <h2>Lo que viene <span className="ctl-fase">Plan</span></h2>
              <div className="ctl-vacio">
                Clics, visitas, ingresos y automatizaciones se añaden por fases. Aquí solo se muestran cifras reales: lo que aún no está conectado sale vacío, nunca inventado.
              </div>
            </section>
          </div>
        ) : (
          <section className="ctl-card">
            <h2>{SECCIONES[indice].texto} <span className="ctl-fase">En construcción</span></h2>
            <div className="ctl-vacio">{PENDIENTE[seccion]}</div>
          </section>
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
