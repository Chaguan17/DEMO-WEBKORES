import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight } from "@/components/icons";
import { dictionaries } from "@/content/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = dictionaries[locale];
  return pageMetadata({
    locale,
    path: "/servicios",
    title: dict.nav.services,
    description: dict.services.lead,
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = dictionaries[locale];
  const s = dict.services;

  return (
    <>
      <section className="shell pt-36 md:pt-44">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="eyebrow">{s.eyebrow}</p>
            <h1 className="mt-6 max-w-4xl font-display text-[clamp(46px,7.6vw,116px)] leading-[0.92]">
              {s.title}
            </h1>
          </div>
          <p className="max-w-md text-[16px] leading-[1.75] text-ink/60 lg:pb-3">{s.lead}</p>
        </div>
      </section>

      <section className="shell pb-[clamp(70px,9vw,120px)] pt-14 md:pt-20">
        {s.items.map((item, index) => (
          <article
            key={item.title}
            className="group grid gap-5 border-t border-line py-10 transition-colors last:border-b md:grid-cols-[4.5rem_1fr_1.15fr] md:gap-10 md:py-12"
          >
            <span className="eyebrow pt-2 transition-colors group-hover:text-clay">
              0{index + 1}
            </span>
            <h2 className="font-display text-[clamp(28px,3.3vw,46px)] leading-[1.04]">
              {item.title}
            </h2>
            <div>
              <p className="text-[15px] leading-[1.75] text-ink/65">{item.text}</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
                {item.includes.map((entry) => (
                  <li
                    key={entry}
                    className="flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.13em] text-ink/50"
                  >
                    <span className="h-1 w-1 rounded-full bg-clay" aria-hidden="true" />
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-ink text-bone">
        <div className="shell py-[clamp(70px,9vw,120px)]">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <h2 className="max-w-2xl font-display text-[clamp(34px,4.6vw,64px)] leading-[1]">
              {s.processTitle}
            </h2>
            <p className="max-w-md text-[14px] leading-[1.75] text-bone/55">{s.processNote}</p>
          </div>

          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {s.process.map((step, index) => (
              <li key={step} className="border-t border-bone/20 pt-6">
                <span className="font-display text-[clamp(44px,4.6vw,68px)] leading-none text-bone/25">
                  0{index + 1}
                </span>
                <p className="mt-5 text-[15px] leading-snug">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-[clamp(70px,9vw,120px)]">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">{dict.home.ctaEyebrow}</p>
              <h2 className="mt-5 max-w-2xl font-display text-[clamp(34px,5vw,76px)] leading-[0.98]">
                {dict.home.ctaTitle}
              </h2>
            </div>
            <div className="max-w-sm">
              <p className="text-[15px] leading-[1.75] text-ink/60">{dict.home.ctaText}</p>
              <Link
                href={`/${locale}/contacto`}
                className="mt-7 inline-flex items-center gap-8 bg-ink px-7 py-4 text-[10px] uppercase tracking-[0.18em] text-bone transition-colors hover:bg-clay"
              >
                {dict.home.ctaButton}
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
