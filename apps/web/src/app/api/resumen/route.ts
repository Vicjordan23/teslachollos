import { TIENDA_VISITA } from "@/lib/clics";
import { periodo } from "@/lib/panel";
import { servicio } from "@/lib/supabase-servidor";
import { totales, type Fila } from "@/lib/trafico";

const PAGINA = 1000; // Supabase devuelve como mucho 1.000 filas por petición.
const MAXIMO = 30;
const TIENDA_AMAZON = "amazon";

const respuesta = (cuerpo: object, status = 200) =>
  Response.json(cuerpo, { status, headers: { "Cache-Control": status === 200 ? "public, s-maxage=300, max-age=60" : "no-store", "Access-Control-Allow-Origin": "*" } });

/**
 * Resumen público para el widget del móvil: SOLO cifras por periodo (visitas, páginas vistas, clics a Amazon y, de ellos, los que fueron a la cesta),
 * sin páginas, productos, países ni ningún dato de personas. Las mismas cuentas que el panel /admin.
 */
export async function GET() {
  const hoy = periodo("hoy");
  const treinta = periodo("30");
  const ayer = periodo("ayer");
  const ahora = Date.now();
  const horas = Math.floor((ahora - Date.parse(hoy.desde)) / 3600000); // horas completas de hoy; hoy y ayer se comparan hasta esa hora
  const transcurrido = horas * 3600000;
  const filas: Fila[] = [];
  for (let i = 0; i < MAXIMO; i++) {
    const r = await servicio(`clics_ir?select=creado,slug,tienda,titulo&creado=gte.${treinta.desde}&creado=lt.${treinta.hasta}&order=creado.desc&limit=${PAGINA}&offset=${i * PAGINA}`);
    if (!r?.ok) return respuesta({ error: "sin datos" }, 503);
    const lote = (await r.json()) as Fila[];
    filas.push(...lote);
    if (lote.length < PAGINA) break;
  }
  const cifrasEntre = (desde: number, hasta: number) => {
    // Solo visitas de la web y clics a Amazon; los de otras tiendas no cuentan aquí.
    const t = totales(filas.filter((f) => { const ms = Date.parse(f.creado); return ms >= desde && ms < hasta && (f.tienda === TIENDA_VISITA || f.tienda === TIENDA_AMAZON); }), TIENDA_VISITA);
    return { visitas: t.entradas, paginas: t.paginas, clics: t.clics, cestas: t.cestas };
  };
  const cifras = (p: { desde: string }) => cifrasEntre(Date.parse(p.desde), Infinity);
  return respuesta({ web: "chollesla", generado: new Date().toISOString(), hoy: cifras(hoy), d7: cifras(periodo("7")), d30: cifras(treinta), ayer: cifrasEntre(Date.parse(ayer.desde), Date.parse(ayer.hasta)), hasta_hora: horas, hoy_h: cifrasEntre(Date.parse(hoy.desde), Date.parse(hoy.desde) + transcurrido), ayer_h: cifrasEntre(Date.parse(ayer.desde), Date.parse(ayer.desde) + transcurrido) });
}
