import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { dictionaries } from "@/content/dictionaries";
import { isLocale, locales } from "@/lib/i18n";
import { instrument, interTight } from "@/app/fonts";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = dictionaries[locale];

  return {
    metadataBase: new URL("https://demo.fernandoartacho.es"),
    title: {
      default: dict.meta.title,
      template: `%s · Fernando Artacho`,
    },
    description: dict.meta.description,
    applicationName: "Fernando Artacho",
    authors: [{ name: "Kore" }],
    openGraph: {
      type: "website",
      siteName: "Fernando Artacho",
      locale: locale === "es" ? "es_ES" : "en_GB",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = dictionaries[locale];

  return (
    <html lang={locale} className={`${instrument.variable} ${interTight.variable}`}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-[11px] focus:uppercase focus:tracking-[0.16em] focus:text-bone"
        >
          {locale === "es" ? "Saltar al contenido" : "Skip to content"}
        </a>
        <Header locale={locale} dict={dict} />
        <main id="contenido">{children}</main>
        <Footer locale={locale} dict={dict} />
      </body>
    </html>
  );
}
