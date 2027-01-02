// www.chollovoltio.es y www.chollobrico.es van con 301 a la dirección sin www (02/01/2027).
// Antes lo hacía el Worker de cada web, pero ahora las páginas se sirven como archivos fijos y ya no pasan por él.
export default {
  fetch(peticion) {
    const url = new URL(peticion.url);
    url.hostname = url.hostname.replace(/^www\./, "");
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url.href, 301);
  },
};
