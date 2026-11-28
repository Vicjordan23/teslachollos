"use client";

import { usePathname } from "next/navigation";

/** Rutas de la app privada Chollesla Admin: llevan su propio marco, sin la cabecera ni el pie de la web. */
export function esControl(ruta: string | null): boolean {
  return ["/control", "/admin"].some((r) => ruta === r || (ruta?.startsWith(`${r}/`) ?? false));
}

/** Pinta su contenido (cabecera, pie, analítica…) en toda la web salvo en /control. */
export function SoloSitio({ children }: { children: React.ReactNode }) {
  return esControl(usePathname()) ? null : <>{children}</>;
}
