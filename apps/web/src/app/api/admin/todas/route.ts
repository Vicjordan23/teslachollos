import { comprobarAdmin } from "@/lib/admin";

const respuesta = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

/** Las cuatro webs y su resumen público (solo cifras: visitas, páginas y clics a Amazon). */
const WEBS = [
  { id: "recetas", nombre: "Recetas Airfryer", url: "https://recetasdeairfryer.com/", resumen: "https://recetasdeairfryer.com/wp-json/raf2/v1/resumen" },
  { id: "chollesla", nombre: "Chollesla", url: "https://chollesla.es/", resumen: "https://chollesla.es/api/resumen" },
  { id: "voltio", nombre: "Chollo Voltio", url: "https://chollovoltio.es/", resumen: "https://chollovoltio.es/api/resumen" },
  { id: "brico", nombre: "Chollobrico", url: "https://chollobrico.es/", resumen: "https://chollobrico.es/api/resumen" },
] as const;

/** Reúne el resumen de las tres webs para el panel unificado. Solo administradores. */
export async function GET(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const webs = await Promise.all(
    WEBS.map(async (w) => {
      const r = await fetch(w.resumen, { cache: "no-store", signal: AbortSignal.timeout(10000) }).catch(() => null);
      const datos = r?.ok ? await r.json().catch(() => null) : null;
      return { id: w.id, nombre: w.nombre, url: w.url, datos };
    }),
  );
  return respuesta({ generado: new Date().toISOString(), webs });
}
