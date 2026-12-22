import type { Metadata } from "next";
import Link from "next/link";
import { Dato, Legal } from "@/components/Legal";
import { TITULAR } from "@/lib/titular";

export const metadata: Metadata = { title: "Política de privacidad", alternates: { canonical: "/privacidad" }, robots: { index: false, follow: true } };

export default function Privacidad() {
  const t = TITULAR;
  return (
    <Legal titulo="Política de privacidad">
      <p>
        Chollesla se puede usar <strong>sin cuenta y sin dar ningún dato personal</strong>. Si creas una cuenta, tratamos
        los datos que se explican abajo.
      </p>

      <h2>Responsable</h2>
      <p>
        <Dato valor={t.nombre} /> (NIF <Dato valor={t.nif} />), contacto:{" "}
        {t.email ? <a href={`mailto:${t.email}`}>{t.email}</a> : <Dato valor={null} />}.
      </p>

      <h2>Qué datos se tratan</h2>
      <ul>
        <li>
          <strong>Datos técnicos de la conexión</strong> (dirección IP, navegador, página pedida y hora). Los trata
          Cloudflare, que aloja la web, para servirla y protegerla de ataques. Base legal: interés legítimo en que la web
          funcione y sea segura (art. 6.1.f del RGPD).
        </li>
        <li>
          <strong>Clics en «Ir al chollo»</strong>: se anota qué chollo, qué tienda y el día, sin la IP ni ningún
          identificador tuyo, para saber qué ofertas interesan. Son recuentos sin datos personales y se conservan para
          las estadísticas de la web. Los registros técnicos del servidor se borran automáticamente en pocos días.
        </li>
        <li>
          <strong>Fotos de producto</strong>: se cargan directamente desde los servidores de Amazon y Shopify, que
          reciben tu IP al mostrarlas, como en cualquier imagen enlazada.
        </li>
        <li>
          <strong>Si creas una cuenta</strong>: tu email (para entrar con un enlace y para las alertas), tu alias público, tus
          votos, guardados, alertas, reportes y los chollos que publicas. Base legal: la ejecución de las condiciones de uso
          que aceptas (art. 6.1.b del RGPD). Se conservan mientras tengas la cuenta; si pides borrarla, se eliminan, salvo
          lo que haya que guardar por ley.
        </li>
        <li>
          <strong>Emails de alertas</strong>: solo si creas alertas. Puedes borrarlas cuando quieras en la página de
          alertas.
        </li>
        <li>
          <strong>Email semanal de chollos</strong>: si te apuntas, guardamos tu email, la página desde la que te apuntaste
          y la fecha, solo para enviarte ese email. Base legal: tu consentimiento (art. 6.1.a del RGPD). Cada email lleva un
          enlace para darte de baja con un clic; al darte de baja dejamos de enviarte nada.
        </li>
        <li>
          <strong>Alertas «Avísame si baja»</strong>: si pides una, guardamos tu email (o el identificador de tu chat con
          nuestro bot, si eliges Telegram), el producto, el precio de ese momento y la fecha, solo para enviarte ese aviso.
          Base legal: tu consentimiento (art. 6.1.a del RGPD). La alerta se cierra al enviarte el aviso y se borra 90 días
          después, o al año si el precio no baja. Puedes borrarla antes con el enlace de cada correo o escribiendo /borrar
          al bot.
        </li>
      </ul>
      <p>No usamos cookies publicitarias, analítica con cookies ni perfiles. No vendemos ni cedemos datos.</p>

      <h2>Al salir a una tienda</h2>
      <p>
        Al pulsar «Ir al chollo» pasas a la web de la tienda (Amazon.es). Desde
        ese momento se aplica su política de privacidad y de cookies; el enlace de afiliado les indica que vienes de
        Chollesla.
      </p>

      <h2>Encargados y transferencias</h2>
      <ul>
        <li>
          Cloudflare, Inc. aloja la web. Es una empresa de EE. UU. adherida al Marco de Privacidad de Datos UE-EE. UU. y
          que ofrece cláusulas contractuales tipo de la Comisión Europea.
        </li>
        <li>Las alertas de precio se guardan en la base de datos de Cloudflare (D1). Las de Telegram se envían a través de Telegram.</li>
        <li>Supabase guarda las cuentas y sus datos en servidores de la UE (Fráncfort, Alemania).</li>
        <li>
          Los emails (enlace para entrar y alertas) se envían a través de un proveedor de envío de correo con contrato de
          encargo y garantías del RGPD.
        </li>
      </ul>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo al contacto de
        arriba. Si crees que no se han respetado, puedes reclamar ante la Agencia Española de Protección de Datos
        (aepd.es).
      </p>
      <p>
        Ver también: <Link href="/cookies">política de cookies</Link> y <Link href="/aviso-legal">aviso legal</Link>.
      </p>
    </Legal>
  );
}
