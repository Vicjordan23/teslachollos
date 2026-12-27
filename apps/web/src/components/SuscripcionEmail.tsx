"use client";

import Link from "@/components/Enlace";
import { useState } from "react";

/** Se enciende cuando exista la tabla `suscriptores_email` (migración 20261212000000). Mientras, el formulario no se pinta. */
export const EMAIL_ACTIVO = true;

/** Alta en el email semanal de chollos (sin cuenta). Los emails enlazan a Chollesla, nunca directo a la tienda. */
export function SuscripcionEmail({ origen, titulo, texto }: { origen: string; titulo?: string; texto?: string }) {
  const [estado, setEstado] = useState<"libre" | "enviando" | "hecho" | "error">("libre");
  if (!EMAIL_ACTIVO) return null;

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    setEstado("enviando");
    try {
      const r = await fetch("/api/suscribir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: datos.get("email"), web: datos.get("web"), origen }),
      });
      setEstado(r.ok ? "hecho" : "error");
    } catch {
      setEstado("error");
    }
  }

  return (
    <aside aria-label="Email semanal de chollos" className="flex ancho-texto flex-col gap-3 rounded-xl border border-borde bg-superficie p-4 print:hidden">
      <p className="text-sm">
        <b>✉️ {titulo ?? "Los chollos Tesla de la semana, en tu email."}</b>{" "}
        {texto ?? "Un email los viernes con las mayores bajadas de precio de la semana. Gratis, sin cuenta y te das de baja con un clic."}
      </p>
      {estado === "hecho" ? (
        <p className="text-sm font-medium text-verde-boton">Hecho: te llegará el próximo email semanal. Si no lo ves, mira en la carpeta de promociones.</p>
      ) : (
        <form onSubmit={enviar} className="flex flex-wrap items-center gap-2">
          <label htmlFor={`email-${origen}`} className="sr-only">
            Tu email
          </label>
          <input
            id={`email-${origen}`}
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="tu@email.com"
            className="min-w-0 flex-1 rounded-lg border border-borde bg-fondo px-3 py-2 text-sm"
          />
          {/* Campo trampa para robots: las personas no lo ven. */}
          <input name="web" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button type="submit" disabled={estado === "enviando"} className="rounded-lg bg-verde-boton px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60">
            {estado === "enviando" ? "Apuntando…" : "Apuntarme"}
          </button>
        </form>
      )}
      {estado === "error" && <p className="text-sm text-red-500">No se ha podido guardar. Revisa el email o prueba en un rato.</p>}
      <p className="text-xs text-texto-suave">
        Solo usamos tu email para este envío. Más en la <Link href="/privacidad" className="underline">política de privacidad</Link>.
      </p>
    </aside>
  );
}
