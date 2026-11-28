import type { Metadata, Viewport } from "next";
import "./control.css";

export const metadata: Metadata = {
  title: { absolute: "Chollesla Control" },
  description: "Panel privado de Chollesla.",
  robots: { index: false, follow: false },
  manifest: "/control/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Control", statusBarStyle: "black-translucent" },
  icons: { apple: "/control/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#000000", viewportFit: "cover" };

export default function LayoutControl({ children }: LayoutProps<"/control">) {
  return <div className="ctl">{children}</div>;
}
