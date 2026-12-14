/** URL pública de la web (sin barra final). Se cambia con NEXT_PUBLIC_SITIO cuando exista el dominio. */
// El host canónico es sin www: si la variable viniera con www, canonical/OG/schema/sitemap
// seguirían apuntando a la versión que el Worker redirige, así que se normaliza aquí.
export const SITIO = (process.env.NEXT_PUBLIC_SITIO ?? "https://chollesla.es")
  .replace(/\/+$/, "")
  .replace("://www.chollesla.es", "://chollesla.es");

/** Solo se permite indexar en Google cuando Vic lo active (NEXT_PUBLIC_INDEXAR=si), para que las pruebas no se indexen. */
export const INDEXAR = process.env.NEXT_PUBLIC_INDEXAR === "si";
