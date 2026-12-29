"use client";

import { olvidar } from "./pedir";
import { TodasWebs } from "./TodasWebs";
import { useCallback, useEffect, useState } from "react";
import Link from "@/components/Enlace";
import type { Session } from "@supabase/supabase-js";
import { NO_MEDIR } from "@/lib/no-medir";
import { CUENTAS_ACTIVAS, supabase } from "@/lib/supabase";
import { SeccionAfiliados, SeccionModeracion, SeccionRedes } from "./Secciones";
import { Cifras, Periodos, PestanaContenido, PestanaOrigen, PestanaProductos, PestanaTrafico, useTrafico } from "./Trafico";

interface Canal { id: string; suscriptores: number | null }
interface Avisos {
  bot: boolean;
  activo: boolean;
  ultimoError: { mensaje: string; fecha: string | null } | null;
  eventos: { creado: string; canal: string; tipo: "alta" | "baja" }[] | null;
  aviso: string | null;
}

const META = 200;
const PESTANAS = [["resumen", "Resumen"], ["todas", "Todas las webs"], ["trafico", "Tráfico"], ["origen", "De dónde vienen"], ["contenido", "Contenido"], ["productos", "Productos"], ["telegram", "Telegram y redes"], ["moderacion", "Moderación"]] as const;
type Pestana = (typeof PESTANAS)[number][0];
const DE_TRAFICO: Pestana[] = ["trafico", "origen", "contenido", "productos"];
const pestanaDe = (hash: string): Pestana => PESTANAS.find(([id]) => `#${id}` === hash)?.[0] ?? "resumen";
const diaMadrid = (d: Date | string) => new Date(d).toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" });

export const Icono = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const hora = (d: Date) => d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" });

/** Este navegador es de Vic: deja de contar en Analytics y en los clics (lo mismo que ?medir=no). */
export function noMedir() {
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
export function Entrar({ volver = "/admin", titulo = "Chollesla Admin" }: { volver?: string; titulo?: string }) {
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
      localStorage.setItem("chollesla:volver", volver); // el enlace del correo vuelve aquí tras /auth/confirmar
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
          <h1>{titulo}</h1>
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
  const [estado, setEstado] = useState<"cargando" | "ok" | "no-admin" | "error">("cargando");
  const [canales, setCanales] = useState<Canal[]>([]);
  const [cuando, setCuando] = useState<Date | null>(null);
  const [avisos, setAvisos] = useState<Avisos | null>(null);
  const [accion, setAccion] = useState<{ ocupado: boolean; texto: string }>({ ocupado: false, texto: "" });
  const [version, setVersion] = useState(0);
  const [pestana, setPestana] = useState<Pestana>("resumen");
  const trafico = useTrafico(sesion.access_token, version);
  useEffect(() => {
    queueMicrotask(() => setPestana(pestanaDe(window.location.hash)));
  }, []);
  const ir = (p: Pestana) => {
    setPestana(p);
    history.replaceState(null, "", `#${p}`);
    window.scrollTo(0, 0);
  };
  const auth = { Authorization: `Bearer ${sesion.access_token}` };

  const cargarAvisos = useCallback(async () => {
    const r = await fetch("/api/control/telegram", { headers: { Authorization: `Bearer ${sesion.access_token}` }, cache: "no-store" }).catch(() => null);
    if (r?.ok) setAvisos((await r.json()) as Avisos);
  }, [sesion.access_token]);

  /** Solo si los avisos de altas están caídos aparece el botón para reactivarlos. */
  const activarAvisos = async () => {
    setAccion({ ocupado: true, texto: "" });
    const r = await fetch("/api/control/telegram", { method: "POST", headers: { ...auth, "Content-Type": "application/json" }, body: JSON.stringify({ accion: "activar" }) }).catch(() => null);
    const j = (await r?.json().catch(() => ({}))) as { error?: string };
    setAccion({ ocupado: false, texto: r?.ok ? "Hecho: mira el chat de @teslaaccesorios_bot." : (j.error ?? "No se pudo.") });
    void cargarAvisos();
  };

  const cargar = useCallback(async () => {
    void cargarAvisos();
    setVersion((x) => x + 1);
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

  const salir = () => {
    olvidar();
    void supabase()?.auth.signOut();
  };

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

  const principal = canales.find((c) => c.id === "principal")?.suscriptores ?? null;
  const hoy = diaMadrid(new Date());
  const deHoy = (tipo: "alta" | "baja") => (avisos?.eventos ?? []).filter((e) => e.canal.toLowerCase() === "chollesla" && e.tipo === tipo && diaMadrid(e.creado) === hoy).length;
  const marca = (
    <Link className="ctl-brand" href="/" aria-label="Ir a la página de inicio de Chollesla">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.svg" alt="" />
      <div><b>Chollesla</b><small>Admin</small></div>
    </Link>
  );

  const telegram = (
    <>
      <section className="ctl-card" style={{ "--n": 0 } as React.CSSProperties}>
        <h2>Tráfico de la web</h2>
        <p className="ctl-nota">De dónde llegan, qué miran, qué buscan y dónde pinchan.</p>
        <button type="button" className="ctl-enlace" onClick={() => ir("trafico")}>Ver el tráfico completo →</button>
      </section>
      <section className="ctl-card" style={{ "--n": 1 } as React.CSSProperties}>
        <h2>Suscriptores · t.me/chollesla</h2>
        <div className="ctl-big">{estado === "cargando" ? "…" : principal ?? "—"}</div>
        <p className="ctl-nota" style={{ marginTop: 6 }}>
          {avisos?.eventos ? (
            <>
              Hoy: <span style={{ color: "var(--c-ok)" }}>▲ {deHoy("alta")} altas</span> <span style={{ color: "var(--c-bad)" }}>▼ {deHoy("baja")} bajas</span>
              {" · "}sin contarte a ti ni al bot
            </>
          ) : (
            "Sin contarte a ti ni al bot."
          )}
        </p>
        {principal !== null && (
          <>
            <div className="ctl-fila" style={{ marginTop: 12 }}><span>Meta: {META} suscriptores</span><span>{Math.min(100, Math.round((principal / META) * 100))} % · faltan {Math.max(0, META - principal)}</span></div>
            <div className="ctl-bar rojo"><span style={{ "--v": Math.min(1, principal / META) } as React.CSSProperties} /></div>
          </>
        )}
        {avisos && !avisos.activo && (
          <p className="ctl-error" style={{ marginTop: 10 }}>
            Los avisos de altas por Telegram están caídos.{" "}
            <button className="ctl-enlace" style={{ margin: 0 }} disabled={accion.ocupado || !avisos.bot} onClick={() => void activarAvisos()}>Reactivar</button>
          </p>
        )}
        {avisos?.ultimoError && <p className="ctl-error">Último error de Telegram: {avisos.ultimoError.mensaje}</p>}
        {accion.texto && <p className="ctl-nota" role="status" style={{ marginTop: 8 }}>{accion.texto}</p>}
        <div className="ctl-upd">{estado === "error" ? "No se pudo leer Telegram. Pulsa actualizar." : cuando ? `Actualizado a las ${hora(cuando)} · t.me (público)` : "Cargando…"}</div>
      </section>
    </>
  );

  return (
    <div className="ctl-app">
      <nav className="ctl-side" aria-label="Secciones y cuenta">
        {marca}
        {PESTANAS.map(([id, t]) => (
          <button key={id} aria-current={pestana === id ? "page" : undefined} onClick={() => ir(id)}>{t}</button>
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
        <nav className="ctl-seg ctl-pestanas" aria-label="Secciones del panel">
          {PESTANAS.map(([id, t]) => (
            <button key={id} aria-pressed={pestana === id} onClick={() => ir(id)}>{t}</button>
          ))}
        </nav>
        {pestana === "resumen" && <SeccionAfiliados token={sesion.access_token} primera={false} refresco={version} extra={telegram} periodo={trafico.periodo} setPeriodo={trafico.setPeriodo} />}
        {DE_TRAFICO.includes(pestana) && (
          <div className="ctl-grid dos">
            <Periodos periodo={trafico.periodo} cambiar={trafico.setPeriodo} />
            {trafico.error && <p className="ctl-error ctl-ancha">{trafico.error}</p>}
            {!trafico.datos ? (
              !trafico.error && <div className="ctl-vacio ctl-ancha">Cargando…</div>
            ) : (
              <>
                <Cifras d={trafico.datos} periodo={trafico.periodo} />
                {pestana === "trafico" && <PestanaTrafico d={trafico.datos} />}
                {pestana === "origen" && <PestanaOrigen d={trafico.datos} />}
                {pestana === "contenido" && <PestanaContenido d={trafico.datos} />}
                {pestana === "productos" && <PestanaProductos d={trafico.datos} />}
              </>
            )}
          </div>
        )}
        {pestana === "todas" && <TodasWebs token={sesion.access_token} refresco={version} ir={(p) => ir(pestanaDe(`#${p}`))} />}
        {pestana === "telegram" && (
          <>
            <div className="ctl-grid dos" style={{ marginBottom: 12 }}>{telegram}</div>
            <SeccionRedes token={sesion.access_token} primera={false} />
          </>
        )}
        {pestana === "moderacion" && <SeccionModeracion token={sesion.access_token} usuario={sesion.user.id} primera={false} />}
      </main>
    </div>
  );
}
