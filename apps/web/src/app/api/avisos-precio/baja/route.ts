import { borrarEmailDe, borrarUna, firmaBaja } from "@/lib/avisos-precio";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function pagina(texto: string, estado = 200, boton = "") {
  const html = `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Alertas de precio</title><body style="font-family:system-ui,sans-serif;max-width:520px;margin:60px auto;padding:0 16px"><h1 style="font-size:22px">Alertas de precio</h1><p>${texto}</p>${boton}</body></html>`;
  return new Response(html, { status: estado, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

/** «t» quita una alerta; «id» y «f» (firma, en los correos) quitan todas las de ese email. */
async function valido(request: Request) {
  const p = new URL(request.url).searchParams;
  const token = p.get("t") ?? "";
  if (UUID.test(token)) return { token };
  const id = Number(p.get("id"));
  const firma = Number.isInteger(id) && id > 0 ? await firmaBaja(id) : null;
  return firma && firma === p.get("f") ? { id } : null;
}

/** Pide confirmar con un botón: los filtros de correo abren los enlaces solos y borrarían la alerta sin querer. */
export async function GET(request: Request) {
  const v = await valido(request);
  if (!v) return pagina("El enlace no es válido.", 400);
  const que = "id" in v ? "todas tus alertas de precio" : "esta alerta de precio";
  return pagina(
    `¿Quieres borrar ${que}?`,
    200,
    `<form method="post"><button style="font:inherit;font-weight:700;padding:10px 18px;border:0;border-radius:8px;background:#111827;color:#fff;cursor:pointer">Sí, borrar</button></form>`,
  );
}

/** Desde el botón de arriba o con un clic desde el gestor de correo (List-Unsubscribe-Post). */
export async function POST(request: Request) {
  const v = await valido(request);
  if (!v) return pagina("El enlace no es válido.", 400);
  const hecho = "id" in v ? await borrarEmailDe(v.id!) : await borrarUna(v.token!);
  return hecho ? pagina("Hecho: ya está borrado.") : pagina("No hemos podido borrarla ahora mismo. Prueba en un rato.", 503);
}
