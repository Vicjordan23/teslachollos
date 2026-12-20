import type { Metadata, Viewport } from "next";
import "../admin/control.css";

export const metadata: Metadata = {
  title: { absolute: "Central · 4 webs" },
  description: "Panel privado con las estadísticas de Recetas Airfryer, Chollesla y Chollo Voltio.",
  robots: { index: false, follow: false },
  icons: { apple: "/control/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#000000", viewportFit: "cover" };

export default function LayoutCentral({ children }: LayoutProps<"/central">) {
  return <div className="ctl">{children}</div>;
}
