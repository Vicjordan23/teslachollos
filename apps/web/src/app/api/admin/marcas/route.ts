import { comprobarAdmin } from "@/lib/admin";
import { conCopia } from "@/lib/copia";
import { datosMarca, MARCAS, type IdMarca } from "@/lib/marcas";

const respuesta = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

/** Todo lo que se puede leer de una marca (redes, reels, contenido, detalle). Una marca por petición. Solo administradores. */
export async function GET(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const id = new URL(req.url).searchParams.get("web") as IdMarca;
  if (!MARCAS.some((m) => m.id === id)) return respuesta({ error: "Web desconocida." }, 400);
  // Seis o más lecturas de fuera por marca: durante 5 minutos vale la misma.
  const datos = await conCopia(`marca:2:${id}`, 300, () => datosMarca(id));
  return datos ? respuesta({ generado: new Date().toISOString(), datos }) : respuesta({ error: "Sin datos." }, 503);
}
