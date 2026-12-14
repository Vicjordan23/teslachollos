// Host canónico único (sprint de consolidación, 14/12/2026): www.chollesla.es redirige 301 a
// chollesla.es conservando ruta y query. Search Console recibía impresiones en 33 URLs con www,
// así que el canonical solo no basta: la redirección se hace en el Worker, antes de OpenNext.

/**
 * Devuelve la URL de destino si la petición viene por www.chollesla.es, o null si no hay que redirigir.
 * Solo toca ese host exacto: el dominio sin www, workers.dev y cualquier otro pasan intactos.
 */
export function urlCanonica(url) {
  const u = new URL(url);
  if (u.hostname !== "www.chollesla.es") return null;
  u.protocol = "https:";
  u.hostname = "chollesla.es";
  u.port = "";
  return u.toString();
}
