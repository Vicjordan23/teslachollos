/** Lecturas del panel: si la web falla un momento se vuelve a intentar, y lo último bueno queda guardado en este navegador. */

const ESPERAS = [600, 1800];
const LLAVE = "ctl-copia:";

export interface Respuesta<T> { datos: T | null; estado: number; error: string }

/** GET con la sesión. Repite hasta dos veces si no hay respuesta o el fallo es del servidor (5xx). */
export async function pedir<T>(url: string, token: string): Promise<Respuesta<T>> {
  for (let i = 0; ; i++) {
    const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => null);
    const j = (await r?.json().catch(() => null)) as (T & { error?: string }) | null | undefined;
    if (r?.ok && j) return { datos: j, estado: r.status, error: "" };
    if (i === ESPERAS.length || (r && r.status < 500 && !r.ok)) return { datos: null, estado: r?.status ?? 0, error: j?.error ?? "" };
    await new Promise((ok) => setTimeout(ok, ESPERAS[i]));
  }
}

const dia = (t: number) => new Date(t).toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" });

export function guardar(clave: string, datos: unknown) {
  try {
    localStorage.setItem(LLAVE + clave, JSON.stringify({ t: Date.now(), datos }));
  } catch {
    /* sin almacenamiento */
  }
}

/** Lo último guardado, solo si es de hoy: unas cifras de «hoy» de otro día engañarían. */
export function ultima<T>(clave: string): { t: number; datos: T } | null {
  try {
    const c = JSON.parse(localStorage.getItem(LLAVE + clave) ?? "null") as { t: number; datos: T } | null;
    return c && dia(c.t) === dia(Date.now()) ? c : null;
  } catch {
    return null;
  }
}

/** Al salir no queda nada en el navegador. */
export function olvidar() {
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith(LLAVE)) localStorage.removeItem(k);
  } catch {
    /* sin almacenamiento */
  }
}
