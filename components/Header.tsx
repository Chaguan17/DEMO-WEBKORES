"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { otherLocale, type Locale } from "@/lib/i18n";
import { ArrowUpRight } from "./icons";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isHome = pathname === `/${locale}`;
  const solid = scrolled || !isHome || open;

  const links = [
    { href: `/${locale}/proyectos`, label: dict.nav.projects },
    { href: `/${locale}/estudio`, label: dict.nav.studio },
    { href: `/${locale}/servicios`, label: dict.nav.services },
    { href: `/${locale}/contacto`, label: dict.nav.contact },
  ];

  const rest = pathname.split("/").slice(2).join("/");
  const switchHref = `/${otherLocale(locale)}${rest ? `/${rest}` : ""}`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid
            ? "border-b border-line/70 bg-bone/90 text-ink backdrop-blur-md"
            : "border-b border-transparent text-bone"
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-6">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-3"
            aria-label={`${dict.meta.title} — inicio`}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center border font-display text-[19px] leading-none ${
                solid ? "border-ink/25" : "border-bone/40"
              }`}
            >
              FA
            </span>
            <span className="text-[9.5px] uppercase leading-[1.45] tracking-[0.22em]">
              Fernando Artacho
              <span className="hidden opacity-55 sm:block">Arquitectura e Interiorismo</span>
            </span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
            {links.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[10.5px] uppercase tracking-[0.18em] transition-opacity hover:opacity-100 ${
                    active ? "opacity-100" : "opacity-65"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em]">
              <span className="opacity-100">{locale.toUpperCase()}</span>
              <span className="opacity-30">/</span>
              <Link
                href={switchHref}
                hrefLang={otherLocale(locale)}
                className="opacity-50 transition-opacity hover:opacity-100"
              >
                {otherLocale(locale).toUpperCase()}
              </Link>
            </div>

            <Link
              href={`/${locale}/contacto`}
              className={`hidden items-center gap-2 border px-4 py-2.5 text-[9.5px] uppercase tracking-[0.18em] transition-colors md:inline-flex ${
                solid
                  ? "border-ink/25 hover:bg-ink hover:text-bone"
                  : "border-bone/40 hover:bg-bone hover:text-ink"
              }`}
            >
              {dict.nav.cta}
              <ArrowUpRight />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? dict.nav.close : dict.nav.menu}
              className="relative z-50 flex h-9 w-9 flex-col items-center justify-center gap-[5px] lg:hidden"
            >
              <span
                className={`block h-px w-6 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-6 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="menu-movil"
          className="fixed inset-0 z-40 flex flex-col bg-bone text-ink lg:hidden"
        >
          <div className="shell flex flex-1 flex-col justify-between pb-10 pt-28">
            <nav aria-label="Menú" className="fade-up flex flex-col">
              {links.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-baseline justify-between border-b border-line py-5"
                >
                  <span className="font-display text-[clamp(30px,9vw,44px)] leading-none">
                    {link.label}
                  </span>
                  <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
                </Link>
              ))}
              <Link
                href="/portal"
                className="flex items-baseline justify-between border-b border-line py-5"
              >
                <span className="font-display text-[clamp(30px,9vw,44px)] leading-none">
                  {dict.nav.portal}
                </span>
                <ArrowUpRight className="h-4 w-4 text-clay" />
              </Link>
            </nav>

            <div className="fade-up mt-10 flex items-end justify-between gap-6">
              <div className="text-[11px] leading-relaxed tracking-[0.04em] text-ink/60">
                <p>Alcobendas, Madrid</p>
                <p>{dict.footer.tagline}</p>
              </div>
              <div className="text-right text-[10px] uppercase tracking-[0.16em]">
                <Link href={switchHref} hrefLang={otherLocale(locale)} className="underline">
                  {locale === "es" ? "English" : "Español"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
