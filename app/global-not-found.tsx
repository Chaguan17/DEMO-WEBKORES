import type { Metadata } from "next";
import Link from "next/link";
import "@/app/globals.css";
import { instrument, interTight } from "@/app/fonts";
import { ArrowUpRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Página no encontrada · Fernando Artacho",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${instrument.variable} ${interTight.variable}`}>
      <body className="flex min-h-screen flex-col bg-bone text-ink">
        <header className="shell flex h-[72px] items-center justify-between border-b border-line">
          <Link href="/es" className="flex items-center gap-3" aria-label="Fernando Artacho — inicio">
            <span className="flex h-9 w-9 items-center justify-center border border-ink/25 font-display text-[19px] leading-none">
              FA
            </span>
            <span className="hidden text-[9.5px] uppercase leading-[1.45] tracking-[0.22em] sm:block">
              Fernando Artacho
              <span className="block opacity-55">Arquitectura e Interiorismo</span>
            </span>
          </Link>
          <Link href="/es/proyectos" className="link-arrow border-transparent text-[10px]">
            Proyectos
            <ArrowUpRight />
          </Link>
        </header>

        <main className="shell flex flex-1 flex-col justify-center py-20">
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-6 max-w-3xl font-display text-[clamp(46px,8vw,124px)] leading-[0.92]">
            Esta página no existe<span className="text-clay">.</span>
          </h1>
          <p className="mt-7 max-w-md text-[15px] leading-[1.75] text-ink/60">
            Puede que el proyecto haya cambiado de dirección o que el enlace esté mal escrito.
            Vuelve al inicio o explora los proyectos del estudio.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/es"
              className="inline-flex items-center gap-8 bg-ink px-7 py-4 text-[10px] uppercase tracking-[0.18em] text-bone transition-colors hover:bg-clay"
            >
              Volver al inicio
              <ArrowUpRight />
            </Link>
            <Link
              href="/en"
              className="inline-flex items-center border border-line px-7 py-4 text-[10px] uppercase tracking-[0.18em] text-ink/70 transition-colors hover:border-ink hover:text-ink"
            >
              Go to the English site
            </Link>
          </div>
        </main>

        <footer className="shell flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-[9.5px] uppercase tracking-[0.16em] text-ink/40">
          <span>Alcobendas, Madrid</span>
          <span>Demo S0 · datos de ejemplo</span>
        </footer>
      </body>
    </html>
  );
}
