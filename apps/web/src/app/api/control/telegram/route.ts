import { comprobarAdmin } from "@/lib/admin";
import { servicio } from "@/lib/supabase-servidor";
import { avisarAVic, bot, claveWebhook, HAY_BOT, URL_WEBHOOK } from "@/lib/telegram-bot";

const respuesta = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers: { "Cache-Control": "no-store" } });

interface InfoWebhook { url: string; pending_update_count: number; last_error_date?: number; last_error_message?: string; allowed_updates?: string[] }

/** Estado del aviso de suscriptores y altas/bajas de hoy y de los últimos 30 días. Solo administradores. */
export async function GET(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const desde = new Date(Date.now() - 30 * 864e5).toISOString();
  const [info, r] = await Promise.all([
    bot<InfoWebhook>("getWebhookInfo"),
    servicio(`telegram_altas?select=creado,canal,tipo&creado=gte.${desde}&order=creado.desc&limit=2000`),
  ]);
  const w = info.result;
  return respuesta({
    bot: HAY_BOT(),
    activo: !!w && w.url === URL_WEBHOOK && (w.allowed_updates ?? []).includes("chat_member"),
    ultimoError: w?.last_error_message ? { mensaje: w.last_error_message, fecha: w.last_error_date ? new Date(w.last_error_date * 1000).toISOString() : null } : null,
    eventos: r?.ok ? await r.json() : null,
    aviso: !HAY_BOT() ? info.description : r?.ok ? null : "Falta crear la tabla telegram_altas (migración 20261128120000).",
  });
}

/** «activar»: apunta el webhook del bot a la web (solo chat_member) y manda un mensaje de prueba. «probar»: solo el mensaje. */
export async function POST(req: Request) {
  const a = await comprobarAdmin(req);
  if ("error" in a) return respuesta({ error: a.error }, a.status);
  const { accion } = (await req.json().catch(() => ({}))) as { accion?: string };
  if (accion === "activar") {
    const w = await bot("setWebhook", { url: URL_WEBHOOK, allowed_updates: ["chat_member"], secret_token: await claveWebhook() });
    if (!w.ok) return respuesta({ error: w.description ?? "Telegram no aceptó el webhook." }, 502);
  } else if (accion !== "probar") return respuesta({ error: "Acción desconocida." }, 400);
  const m = await avisarAVic(accion === "activar" ? "✅ Avisos de suscriptores activados. Te escribiré aquí con cada alta en t.me/teslaaccesorios." : "🧪 Prueba del aviso de suscriptores de Chollesla Control.");
  return m.ok ? respuesta({ ok: true }) : respuesta({ error: m.description ?? "No se pudo enviar el mensaje." }, 502);
}
