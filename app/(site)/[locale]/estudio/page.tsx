import type { Metadata } from "next";
import Image from "next/image";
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
    path: "/estudio",
    title: dict.nav.studio,
    description: dict.studio.lead,
    image: "/img/studio.jpg",
  });
}

export default async function StudioPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = dictionaries[locale];
  const s = dict.studio;

  return (
    <>
      <section className="shell pt-36 md:pt-44">
        <p className="eyebrow">{s.eyebrow}</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <h1 className="font-display text-[clamp(48px,8vw,124px)] leading-[0.92]">{s.title}</h1>
          <p className="max-w-md text-[16px] leading-[1.75] text-ink/60 lg:pb-3">{s.lead}</p>
        </div>
      </section>

      <section className="shell mt-12">
        <div className="relative aspect-[16/10] overflow-hidden bg-line md:aspect-[16/8]">
          <Image
            src="/img/studio.jpg"
            alt={
              locale === "es"
                ? "Interior del estudio: pasillo de oficinas con cocina y luz natural"
                : "Studio interior: office corridor with kitchen and natural light"
            }
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <p className="mt-3 text-[10px] uppercase tracking-[0.16em] text-ink/40">{s.imageCaption}</p>
      </section>

      <section className="shell grid gap-12 py-[clamp(60px,8vw,110px)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden bg-line">
            <Image
              src="/img/gal-06.jpg"
              alt={
                locale === "es"
                  ? "Arquitecto dibujando a mano los planos de un proyecto"
                  : "Architect drawing project plans by hand"
              }
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <p className="text-[17px] leading-[1.8] text-ink/70">{s.p1}</p>
          <p className="mt-6 text-[15px] leading-[1.8] text-ink/55">{s.p2}</p>
        </Reveal>
      </section>

      <section className="shell pb-[clamp(60px,8vw,110px)]">
        <p className="eyebrow">{s.processEyebrow}</p>
        <h2 className="mt-5 max-w-2xl font-display text-[clamp(32px,4.2vw,58px)] leading-[1]">
          {s.processTitle}
        </h2>

        <div className="mt-12 grid gap-x-12 md:grid-cols-2">
          {s.process.map((step, index) => (
            <Reveal key={step.title} delay={index * 60}>
              <div className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-line py-8">
                <span className="eyebrow pt-1.5">0{index + 1}</span>
                <div>
                  <h3 className="font-display text-[clamp(26px,2.6vw,36px)] leading-none">{step.title}</h3>
                  <p className="mt-3 max-w-sm text-[14px] leading-[1.7] text-ink/60">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink text-bone">
        <div className="shell py-[clamp(70px,9vw,120px)]">
          <p className="eyebrow text-bone/45">{s.valuesEyebrow}</p>
          <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {s.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 70}>
                <div className="border-t border-bone/20 pt-6">
                  <span className="eyebrow text-bone/40">0{index + 1}</span>
                  <h3 className="mt-6 font-display text-[clamp(32px,3.2vw,46px)] leading-none">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-[13.5px] leading-[1.75] text-bone/60">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-[clamp(70px,9vw,120px)]">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow">{s.teamEyebrow}</p>
            <p className="mt-6 max-w-3xl font-display text-[clamp(28px,3.6vw,50px)] leading-[1.1]">
              {s.teamText}
            </p>
          </div>
          <div className="max-w-sm">
            <p className="text-[15px] leading-[1.75] text-ink/60">{s.ctaText}</p>
            <Link
              href={`/${locale}/contacto`}
              className="mt-7 inline-flex items-center gap-8 bg-ink px-7 py-4 text-[10px] uppercase tracking-[0.18em] text-bone transition-colors hover:bg-clay"
            >
              {s.ctaTitle}
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
