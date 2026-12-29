import { cifrasDe, ultimosDias, type CifrasDia } from "@/lib/dias-web";
import { guardarCopia, leerCopia } from "@/lib/copia";
import { diaMadrid, inicioDiaMadrid, sumarDias } from "@/lib/panel";

const respuesta = (cuerpo: object, status = 200) =>
  Response.json(cuerpo, { status, headers: { "Cache-Control": status === 200 ? "public, s-maxage=300, max-age=60" : "no-store", "Access-Control-Allow-Origin": "*" } });

/** Lo piden a la vez el panel, /admin y el widget del móvil: durante un minuto reciben la misma cuenta. */
const DURA = 60;

/**
 * Resumen público para el widget del móvil: SOLO cifras por periodo (visitas, páginas vistas, clics a Amazon y, de ellos, los que fueron a la cesta),
 * sin páginas, productos, países ni ningún dato de personas. Las mismas cuentas que el panel /admin.
 */
export async function GET() {
  const guardado = await leerCopia<object>("resumen:1");
  if (guardado) return respuesta(guardado);
  const ahora = Date.now();
  const datos = await ultimosDias(30, ahora);
  if (!datos) return respuesta({ error: "sin datos" }, 503);
  const { dias, recientes } = datos;
  const inicioHoy = inicioDiaMadrid(diaMadrid(ahora));
  const inicioAyer = inicioDiaMadrid(sumarDias(diaMadrid(ahora), -1));
  const horas = Math.floor((ahora - inicioHoy) / 3600000); // horas completas de hoy; hoy y ayer se comparan hasta esa hora
  const hasta = (inicio: number) => cifrasDe(recientes.filter((f) => { const ms = Date.parse(f.creado); return ms >= inicio && ms < inicio + horas * 3600000; }));
  const suma = (n: number) =>
    dias.slice(-n).reduce<CifrasDia>((s, d) => ({ visitas: s.visitas + d.visitas, paginas: s.paginas + d.paginas, clics: s.clics + d.clics, cestas: s.cestas + d.cestas }), { visitas: 0, paginas: 0, clics: 0, cestas: 0 });
  const { visitas, paginas, clics, cestas } = dias[dias.length - 2]!;
  const cuerpo = { web: "chollesla", generado: new Date(ahora).toISOString(), hoy: suma(1), d7: suma(7), d30: suma(30), ayer: { visitas, paginas, clics, cestas }, hasta_hora: horas, hoy_h: hasta(inicioHoy), ayer_h: hasta(inicioAyer) };
  await guardarCopia("resumen:1", cuerpo, DURA);
  return respuesta(cuerpo);
}
