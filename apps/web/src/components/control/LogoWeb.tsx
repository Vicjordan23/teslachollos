/** Logo pequeño de cada web junto a su nombre en /central, para localizarla de un vistazo (30/12/2026). Web nueva = añadirla aquí. */
const LOGOS: Record<string, string> = {
  recetas: "/control/webs/recetas.webp",
  chollesla: "/icon.svg",
  voltio: "/control/webs/voltio.webp",
  brico: "/control/webs/brico.webp",
};

export function LogoWeb({ web }: { web: string }) {
  const src = LOGOS[web];
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img className={`ctl-logo-web ${web}`} src={src} alt="" width={20} height={20} /> : null;
}
