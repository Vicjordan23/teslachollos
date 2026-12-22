import { crear, webDeOrigen } from "@/lib/avisos-precio";
import { esRobot } from "@/lib/clics";

const EMAIL = /^[^@\s<>"']+@[^@\s<>"']+\.[^@\s<>"']{2,}$/;

function cabeceras(request: Request): Record<string, string> {
  const origen = request.headers.get("origin");
  return {
    "Cache-Control": "no-store",
    Vary: "Origin",
    ...(webDeOrigen(origen) ? { "Access-Control-Allow-Origin": origen!, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" } : {}),
  };
}

export const OPTIONS = (request: Request) => new Response(null, { status: 204, headers: cabeceras(request) });

const centimos = (v: unknown) => (Number.isInteger(v) && (v as number) > 0 && (v as number) < 10_000_000 ? (v as number) : null);

/**
 * Alta de una alerta «avísame si baja» desde la ficha de un producto de cualquiera de las tres webs.
 * Con «email» avisa por correo; sin él devuelve el token para activarla en el bot de Telegram.
 */
export async function POST(request: Request) {
  const headers = cabeceras(request);
  const responder = (cuerpo: object, status = 200) => Response.json(cuerpo, { status, headers });
  const web = webDeOrigen(request.headers.get("origin"));
  if (!web || esRobot(request.headers.get("user-agent"))) return responder({ ok: false }, 403);
  const d = (await request.json().catch(() => ({}))) as { asin?: unknown; base?: unknown; objetivo?: unknown; email?: unknown; web?: unknown };
  // «web» es un campo trampa oculto, como en /api/suscribir.
  if (typeof d.web === "string" && d.web) return responder({ ok: true, token: null });

  const base = centimos(d.base);
  const objetivo = d.objetivo == null ? null : centimos(d.objetivo);
  if (typeof d.asin !== "string" || !/^[A-Z0-9]{10}$/.test(d.asin) || !base) return responder({ ok: false, error: "producto" }, 400);
  if (d.objetivo != null && (!objetivo || objetivo >= base)) return responder({ ok: false, error: "objetivo" }, 400);
  let email: string | null = null;
  if (d.email != null) {
    email = String(d.email).trim().toLowerCase();
    if (email.length > 254 || !EMAIL.test(email)) return responder({ ok: false, error: "email" }, 400);
  }
  const r = await crear({ web, asin: d.asin, base, objetivo, email });
  if ("error" in r) return responder({ ok: false, error: r.error }, r.error === "maximo" ? 409 : 503);
  return responder({ ok: true, token: r.token });
}
