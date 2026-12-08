/**
 * Clics de quien no aceptó las cookies: se cuentan en Google Analytics desde el servidor (Measurement Protocol).
 * No se guarda nada en su navegador ni se envían IP ni identificadores: cada clic lleva un número al azar.
 * Sin el secreto GA_API_SECRET no hace nada.
 */
const GA_ID = "G-7XKYJT4BPQ";

export async function clicEnAnalytics(evento: "cesta_amazon" | "ir_al_chollo", slug: string, tienda: string | null) {
  const secreto = process.env.GA_API_SECRET;
  if (!secreto) return;
  try {
    await fetch(`https://region1.google-analytics.com/mp/collect?measurement_id=${GA_ID}&api_secret=${secreto}`, {
      method: "POST",
      body: JSON.stringify({
        client_id: crypto.randomUUID(),
        non_personalized_ads: true,
        events: [{ name: evento, params: { chollo_slug: slug, tienda: tienda ?? "", engagement_time_msec: 1 } }],
      }),
      signal: AbortSignal.timeout(1500),
    });
  } catch {
    /* sin Analytics: el clic ya está en el recuento propio */
  }
}
