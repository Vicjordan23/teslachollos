import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Política de cookies", alternates: { canonical: "/cookies" }, robots: { index: false, follow: true } };

export default function Cookies() {
  return (
    <Legal titulo="Política de cookies">
      <p>
        Chollesla solo usa cookies de analítica si tú lo aceptas en el aviso que aparece al entrar. Sin tu permiso tu
        navegador no carga nada de Google y puedes rechazarlas con el mismo botón.
      </p>
      <p>
        <strong>Analítica (opcional):</strong> si aceptas, cargamos Google Tag Manager y Google Analytics (Google Ireland
        Ltd.) para medir visitas y páginas más vistas de forma agregada. Instalan cookies como <code>_ga</code>. Puedes
        cambiar de opinión borrando los datos del sitio en tu navegador; el aviso volverá a salir.
      </p>
      <p>
        Si entras en tu cuenta, el navegador guarda tu sesión en su almacenamiento local (localStorage) para que no tengas
        que entrar en cada visita. Es estrictamente necesario para el servicio que pides y desaparece al cerrar sesión.
      </p>
      <p>
        Para no repetir la invitación a nuestro canal de Telegram, tu navegador recuerda durante la visita que ya la has
        visto (sessionStorage) y, si pulsas «Unirme» o «Ya estoy dentro», que no hay que enseñártela más (localStorage). No
        se envía a ningún sitio. También contamos cuántas veces se pulsan los botones del canal, sin saber quién lo hace.
      </p>
      <p>
        Cloudflare, que aloja la web, puede usar cookies técnicas de seguridad (por ejemplo, para frenar bots) cuando
        detecta tráfico sospechoso. Son necesarias para el servicio y están exentas de consentimiento (art. 22.2 de la
        LSSI).
      </p>
      <p>
        Cuando pulsas «Ir al chollo», la tienda puede instalar sus propias cookies, incluidas las del programa de
        afiliados. Las gestiona la tienda con su propia política.
      </p>
      <p>
        Además, la web lleva un recuento propio de páginas vistas y de pulsaciones en «Ir al chollo». No usa cookies ni
        identificadores y no guarda tu dirección IP: solo la página o el producto, la hora y, al entrar, de qué web o enlace vienes, el país aproximado y si es móvil u ordenador. Si no aceptaste la analítica, de esas pulsaciones
        enviamos además a Google Analytics, desde nuestro servidor, solo el tipo de botón, el producto y la tienda, con un
        número al azar distinto cada vez: sin cookies, sin tu IP y sin nada que te identifique.
      </p>
      <p>
        Si algún día añadimos otras cookies que no sean técnicas, actualizaremos esta página y te pediremos permiso antes.
        Más información en la{" "}
        <Link href="/privacidad">política de privacidad</Link>.
      </p>
    </Legal>
  );
}
