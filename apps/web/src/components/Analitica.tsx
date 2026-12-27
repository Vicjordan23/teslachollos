"use client";

import Link from "@/components/Enlace";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NO_MEDIR } from "@/lib/no-medir";

/** Contenedor de Google Tag Manager (analítica). Solo se carga si la persona lo acepta. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-T78HDVK3";
const CLAVE = "chollesla-analitica";

function leer(): string | null {
  try {
    return localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
}

/** Aviso al recuento propio (sin cookies ni identificadores). No cuenta navegadores automáticos ni los excluidos. */
function avisar(ruta: string, cuerpo?: string) {
  try {
    if (navigator.webdriver || localStorage.getItem(NO_MEDIR) === "1") return;
  } catch {
    /* sin almacenamiento: se cuenta igual */
  }
  navigator.sendBeacon?.(ruta, cuerpo);
}

/** De dónde llega la visita: el `utm_source` del enlace o el dominio de la página anterior. Nunca la dirección entera. */
function origen(): string {
  const p = new URLSearchParams(window.location.search);
  let de = p.get("utm_source") ?? "";
  if (!de && document.referrer) de = new URL(document.referrer).hostname.replace(/^www\./, "");
  const limpio = (t: string) => t.toLowerCase().replace(/[^a-z0-9.\-]/g, "");
  // Con campaña (el canal de Telegram, la guía anunciada…) se guarda como «origen_campaña».
  const campana = limpio(p.get("utm_campaign") ?? "");
  return `${limpio(de) || "directo"}${campana ? `_${campana}` : ""}`.slice(0, 60);
}

/** Aplica `?medir=no|si` y dice si este navegador está excluido. Renueva la cookie en cada visita. */
function excluido(): boolean {
  const pedido = new URLSearchParams(window.location.search).get("medir");
  try {
    if (pedido === "no") localStorage.setItem(NO_MEDIR, "1");
    if (pedido === "si") localStorage.removeItem(NO_MEDIR);
    const si = localStorage.getItem(NO_MEDIR) === "1";
    document.cookie = `${NO_MEDIR}=1; path=/; max-age=${si ? 63072000 : 0}; samesite=lax; secure`;
    return si;
  } catch {
    return false;
  }
}

function cargarGtm() {
  if (document.getElementById("gtm-script")) return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = "gtm-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

export function Analitica() {
  const [decidido, setDecidido] = useState(true); // true = no se muestra el aviso hasta saber qué hay guardado

  const [aviso, setAviso] = useState("");

  useEffect(() => {
    const fuera = excluido();
    const pedido = new URLSearchParams(window.location.search).get("medir");
    const mensaje =
      pedido === "no"
        ? fuera
          ? "Este navegador ya no cuenta en las estadísticas."
          : "No se pudo guardar: este navegador sigue contando."
        : pedido === "si"
          ? "Este navegador vuelve a contar en las estadísticas."
          : "";
    // Fuera del cuerpo del efecto: el aviso depende de lo que hay en el navegador.
    if (mensaje) queueMicrotask(() => setAviso(mensaje));
    if (fuera) return;
    const guardado = leer();
    if (guardado === "si") cargarGtm();
    setDecidido(guardado !== null);
  }, []);

  const ruta = usePathname();
  const primera = useRef(true);

  useEffect(() => {
    // Página vista, un instante después para que `?medir=no` ya esté aplicado.
    // «Entrada» = primera página de la visita y se llega desde fuera de la web.
    const t = setTimeout(() => {
      const entrada = primera.current && !document.referrer.startsWith(window.location.origin);
      primera.current = false;
      avisar("/api/visita", `${ruta}\n${entrada ? `entrada:${origen()}` : ""}`);
      const busqueda = ruta === "/buscar" ? new URLSearchParams(window.location.search).get("q")?.trim().toLowerCase().slice(0, 60) : "";
      if (busqueda) avisar("/api/visita", `/buscar/${encodeURIComponent(busqueda).replace(/[!'()*~]/g, "")}\n`);
    }, 300);
    return () => clearTimeout(t);
  }, [ruta]);

  useEffect(() => {
    // Clic en «Ir al chollo»: se anota siempre en el recuento propio; a Google Analytics solo si aceptó las cookies.
    const alPulsar = (e: MouseEvent) => {
      const canal = (e.target as Element | null)?.closest?.("a[data-telegram]") as HTMLAnchorElement | null;
      if (canal && e.isTrusted && e.type === "click") avisar("/api/visita", `/telegram/${canal.dataset.telegram}\n`);
      const enlace = (e.target as Element | null)?.closest?.("a[data-ir-slug]") as HTMLAnchorElement | null;
      // Pulsado de verdad (no por un programa) con el botón principal o, en auxclick, con el central.
      if (!enlace || !e.isTrusted || e.button !== (e.type === "auxclick" ? 1 : 0)) return;
      const cesta = enlace.dataset.irTipo === "cesta";
      avisar(`/api/clic/${enlace.dataset.irSlug}?tipo=${cesta ? "cesta" : "ir"}${leer() === "si" ? "" : "&ga=servidor"}`);
      if (leer() !== "si" || localStorage.getItem(NO_MEDIR) === "1") return;
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer ?? [];
      w.dataLayer.push({
        event: cesta ? "cesta_amazon" : "ir_al_chollo",
        chollo_slug: enlace.dataset.irSlug,
        chollo_titulo: enlace.dataset.irTitulo,
        tienda: enlace.dataset.irTienda,
      });
    };
    document.addEventListener("click", alPulsar);
    document.addEventListener("auxclick", alPulsar);
    return () => {
      document.removeEventListener("click", alPulsar);
      document.removeEventListener("auxclick", alPulsar);
    };
  }, []);

  function decidir(valor: "si" | "no") {
    try {
      localStorage.setItem(CLAVE, valor);
    } catch {
      /* sin almacenamiento: se aplica solo en esta visita */
    }
    if (valor === "si") cargarGtm();
    setDecidido(true);
  }

  if (aviso) {
    return (
      <p role="status" className="fixed inset-x-0 bottom-0 z-50 border-t border-borde bg-superficie px-4 py-4 text-center text-sm font-medium text-texto shadow-2xl">
        {aviso}
      </p>
    );
  }

  if (decidido) return null;

  const en = ruta === "/en" || ruta.startsWith("/en/");

  return (
    <div
      data-aviso-cookies
      role="dialog"
      aria-label="Aviso de cookies de analítica"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-borde bg-superficie px-4 py-4 shadow-2xl"
    >
      <div className="mx-auto flex ancho-web flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-texto">
          {en ? "We use Google Analytics to count visits and see which deals are useful. It only runs if you accept." : "Usamos Google Analytics para saber cuántas personas visitan la web y qué chollos interesan. Solo se activa si lo aceptas."}{" "}
          <Link href="/cookies" className="underline">
            {en ? "More information" : "Más información"}
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => decidir("no")}
            className="rounded border border-borde px-4 py-2 text-sm font-bold hover:bg-fondo"
          >
            {en ? "Decline" : "Rechazar"}
          </button>
          <button
            type="button"
            onClick={() => decidir("si")}
            className="rounded bg-[#d62a0c] px-4 py-2 text-sm font-bold text-white hover:brightness-110"
          >
            {en ? "Accept" : "Aceptar"}
          </button>
        </div>
      </div>
    </div>
  );
}
