import type { Metadata } from "next";
import "@/app/globals.css";
import { instrument, interTight } from "@/app/fonts";

export const metadata: Metadata = {
  title: "Portal de cliente · Casa Miraflores",
  description: "Vista previa del portal privado de cliente (Sprint 3).",
  robots: { index: false, follow: false },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${instrument.variable} ${interTight.variable}`}>
      <body>{children}</body>
    </html>
  );
}
