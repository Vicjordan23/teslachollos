import { desdeLaWeb, esRobot } from "@/lib/clics";
import { servicio } from "@/lib/supabase-servidor";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

/** Alta en el email semanal de chollos. Guarda solo el email, la página de origen y la fecha. */
export async function POST(request: Request) {
  const sinCache = { "Cache-Control": "no-store" };
  if (!desdeLaWeb(request) || esRobot(request.headers.get("user-agent"))) return Response.json({ ok: false }, { status: 403, headers: sinCache });
  const datos = (await request.json().catch(() => ({}))) as { email?: unknown; origen?: unknown; web?: unknown };
  // «web» es un campo trampa oculto: si viene relleno es un robot y se responde como si todo fuera bien.
  if (typeof datos.web === "string" && datos.web) return Response.json({ ok: true }, { headers: sinCache });
  const email = typeof datos.email === "string" ? datos.email.trim().toLowerCase() : "";
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ ok: false, error: "email" }, { status: 400, headers: sinCache });
  const origen = typeof datos.origen === "string" ? datos.origen.replace(/[^\w\-/]/g, "").slice(0, 60) : null;
  const r = await servicio("suscriptores_email?on_conflict=email", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ email, origen, baja: null }),
  });
  if (!r?.ok) {
    if (r) console.error(`suscribir: ${r.status} ${await r.text()}`);
    return Response.json({ ok: false, error: "servidor" }, { status: 503, headers: sinCache });
  }
  return Response.json({ ok: true }, { headers: sinCache });
}
