import Link from "next/link";
import type { Dictionary } from "@/content/dictionaries";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { ArrowUpRight } from "./icons";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const links = [
    { href: `/${locale}/proyectos`, label: dict.nav.projects },
    { href: `/${locale}/estudio`, label: dict.nav.studio },
    { href: `/${locale}/servicios`, label: dict.nav.services },
    { href: `/${locale}/contacto`, label: dict.nav.contact },
  ];

  return (
    <footer className="overflow-hidden bg-ink text-bone">
      <div className="shell pt-16 md:pt-24">
        <div className="grid gap-14 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-bone/30 font-display text-[21px] leading-none">
                FA
              </span>
              <span className="text-[10px] uppercase leading-[1.5] tracking-[0.22em]">
                Fernando Artacho
                <span className="block opacity-50">Arquitectura e Interiorismo</span>
              </span>
            </div>
            <p className="mt-8 max-w-md font-display text-[clamp(26px,2.6vw,38px)] leading-[1.15] text-bone/90">
              {dict.footer.tagline}
            </p>
            <Link
              href={`/${locale}/contacto`}
              className="link-arrow mt-8 border-bone/25 text-bone/80 hover:border-bone hover:text-bone"
            >
              {dict.home.ctaButton}
              <ArrowUpRight />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="text-[9.5px] uppercase tracking-[0.2em] text-bone/40">
                {dict.footer.navTitle}
              </p>
              <ul className="mt-5 space-y-2.5 text-[12.5px] text-bone/75">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-bone">
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/portal" className="transition-colors hover:text-bone">
                    {dict.footer.portal}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[9.5px] uppercase tracking-[0.2em] text-bone/40">
                {dict.footer.contactTitle}
              </p>
              <ul className="mt-5 space-y-2.5 text-[12.5px] text-bone/75">
                <li>
                  <a href={`mailto:${site.email}`} className="transition-colors hover:text-bone">
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phoneHref}`} className="transition-colors hover:text-bone">
                    {site.phone}
                  </a>
                </li>
                <li className="text-bone/55">
                  {site.address}
                  <br />
                  {site.city}
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[9.5px] uppercase tracking-[0.2em] text-bone/40">
                {dict.footer.legalTitle}
              </p>
              <ul className="mt-5 space-y-2.5 text-[12.5px] text-bone/55">
                {dict.footer.legal.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                <li>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-bone"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="shell">
        <p
          aria-hidden="true"
          className="display select-none whitespace-nowrap text-[clamp(42px,11.6vw,194px)] leading-[0.8] text-bone/[0.09]"
        >
          FERNANDO ARTACHO
        </p>
      </div>

      <div className="shell">
        <div className="flex flex-col gap-3 border-t border-bone/15 py-6 text-[9.5px] uppercase tracking-[0.16em] text-bone/40 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Fernando Artacho · {dict.footer.rights}
          </p>
          <p className="text-bone/35">{dict.footer.credit}</p>
          <p className="text-clay">{dict.footer.demo}</p>
        </div>
      </div>
    </footer>
  );
}
