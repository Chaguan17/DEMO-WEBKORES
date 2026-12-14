import type { Metadata } from "next";
import type { Locale } from "./i18n";

const BASE_URL = "https://demo.fernandoartacho.es";

export function pageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
  image = "/img/hero.jpg",
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
  image?: string;
}): Metadata {
  return {
    metadataBase: new URL(BASE_URL),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        es: `/es${path}`,
        en: `/en${path}`,
        "x-default": `/es${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Fernando Artacho",
      locale: locale === "es" ? "es_ES" : "en_GB",
      url: `${BASE_URL}/${locale}${path}`,
      title,
      description,
      images: [{ url: image, alt: title }],
    },
  };
}
