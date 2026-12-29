/** Solo para el servidor. Copia de un cálculo en el centro de datos de Cloudflare, para no repetirlo en cada carga. */

interface Almacen {
  match(k: string): Promise<Response | undefined>;
  put(k: string, r: Response): Promise<void>;
}
/** Dirección inventada: solo es la llave de la copia, no responde a nadie. */
const llave = (clave: string) => `https://copia.chollesla.es/${encodeURIComponent(clave)}`;
const almacen = () => (globalThis as unknown as { caches?: { default?: Almacen } }).caches?.default;

export async function leerCopia<T>(clave: string): Promise<T | null> {
  try {
    const r = await almacen()?.match(llave(clave));
    return r ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}

/** Guarda la copia. Si falla o no hay almacén (en local), se sigue sin ella. */
export async function guardarCopia(clave: string, datos: unknown, segundos: number): Promise<void> {
  try {
    await almacen()?.put(llave(clave), Response.json(datos, { headers: { "Cache-Control": `public, max-age=${segundos}` } }));
  } catch {
    /* sin copia */
  }
}

/** Lo que haya guardado o, si no, lo que calcule `hacer` (que se guarda salvo que sea null). */
export async function conCopia<T>(clave: string, segundos: number, hacer: () => Promise<T | null>): Promise<T | null> {
  const copia = await leerCopia<T>(clave);
  if (copia !== null) return copia;
  const nuevo = await hacer();
  if (nuevo !== null) await guardarCopia(clave, nuevo, segundos);
  return nuevo;
}
