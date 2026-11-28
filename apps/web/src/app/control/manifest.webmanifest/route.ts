/** Manifiesto de la app privada: solo cubre /control, así la web pública no se ofrece como app. */
export const dynamic = "force-static";

export function GET() {
  return new Response(
    JSON.stringify({
      id: "/control",
      name: "Chollesla Control",
      short_name: "Control",
      description: "Panel privado de Chollesla: suscriptores, clics, redes y automatizaciones.",
      lang: "es-ES",
      start_url: "/control",
      scope: "/control",
      display: "standalone",
      orientation: "portrait",
      background_color: "#000000",
      theme_color: "#000000",
      icons: [
        { src: "/control/icono-192.png", sizes: "192x192", type: "image/png" },
        { src: "/control/icono-512.png", sizes: "512x512", type: "image/png" },
        { src: "/control/icono-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    }),
    { headers: { "Content-Type": "application/manifest+json", "Cache-Control": "public, max-age=3600" } },
  );
}
