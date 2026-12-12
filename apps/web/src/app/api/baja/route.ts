import { servicio } from "@/lib/supabase-servidor";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function pagina(texto: string, estado = 200) {
  const html = `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chollesla</title><body style="font-family:system-ui,sans-serif;max-width:520px;margin:60px auto;padding:0 16px"><h1 style="font-size:22px">Chollesla</h1><p>${texto}</p><p><a href="/">Volver a Chollesla</a></p></body></html>`;
  return new Response(html, { status: estado, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

/** Baja del email semanal con el enlace del propio email (un clic, sin cuenta). */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("t") ?? "";
  if (!UUID.test(token)) return pagina("El enlace de baja no es válido.", 400);
  const r = await servicio(`suscriptores_email?token=eq.${token}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ baja: new Date().toISOString() }),
  });
  if (!r?.ok) return pagina("No hemos podido darte de baja ahora mismo. Prueba más tarde o escríbenos.", 503);
  return pagina("Hecho: ya no recibirás el email semanal de chollos.");
}

/** Baja con un clic desde el gestor de correo (cabecera List-Unsubscribe-Post). */
export const POST = GET;
