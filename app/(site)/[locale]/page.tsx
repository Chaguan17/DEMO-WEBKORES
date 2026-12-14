import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { ProjectList } from "@/components/ProjectList";
import { Reveal } from "@/components/Reveal";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/icons";
import { dictionaries } from "@/content/dictionaries";
import { featuredProjects } from "@/content/projects";
import { site, studioFacts } from "@/content/site";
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
    path: "",
    title: dict.meta.title,
    description: dict.meta.description,
    absoluteTitle: true,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = dictionaries[locale];
  const beforeAfterProject = featuredProjects.find((project) => project.beforeAfter);

  return (
    <>
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-bone">
        <Image
          src="/img/hero.jpg"
          alt={
            locale === "es"
              ? "Vivienda contemporánea de madera al atardecer, rodeada de árboles"
              : "Contemporary timber house at dusk, surrounded by trees"
          }
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/45" />

        <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-end pb-10 pt-32">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bone/20 pb-5">
            <p className="eyebrow text-bone/65">{dict.home.heroEyebrow}</p>
            <div className="hidden items-center gap-8 text-[9.5px] uppercase tracking-[0.18em] text-bone/50 md:flex">
              {dict.home.heroMeta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <h1 className="display mt-8 text-[clamp(54px,10.4vw,156px)]">
            {dict.home.heroTitle1}
            <br />
            <span className="italic text-bone/75">{dict.home.heroTitle2}</span>
          </h1>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
            <p className="max-w-xl text-[15px] leading-relaxed text-bone/70">
              {dict.home.heroLead}
            </p>
            <Link
              href="#proyectos"
              className="link-arrow self-start border-bone/30 text-bone/80 hover:border-bone hover:text-bone md:self-auto"
            >
              {dict.home.heroCta}
              <ArrowDown />
            </Link>
          </div>
        </div>
      </section>

      <section className="shell py-[clamp(80px,10vw,150px)]">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-24">
          <div>
            <p className="eyebrow">{dict.home.manifestoEyebrow}</p>
            <Reveal>
              <h2 className="mt-7 max-w-xl font-display text-[clamp(29px,3.4vw,48px)] leading-[1.08] tracking-[-0.015em]">
                {dict.home.manifestoTitle}
              </h2>
            </Reveal>
          </div>

          <div className="lg:pt-14">
            <Reveal delay={80}>
              <p className="text-[17px] leading-[1.8] text-ink/70">{dict.home.manifestoLead}</p>
              <p className="mt-6 text-[15px] leading-[1.8] text-ink/55">{dict.home.manifestoBody}</p>
              <Link href={`/${locale}/estudio`} className="link-arrow mt-10">
                {dict.home.manifestoLink}
                <ArrowRight />
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-line pt-8 md:grid-cols-4">
          {studioFacts.map((fact, index) => (
            <Reveal key={fact.value} delay={index * 60}>
              <p className="font-display text-[clamp(30px,3vw,44px)] leading-none">{fact.value}</p>
              <p className="eyebrow mt-2.5">{fact.label[locale]}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="proyectos" className="shell scroll-mt-24 pb-[clamp(80px,10vw,150px)]">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
          <div>
            <p className="eyebrow">{dict.home.projectsEyebrow}</p>
            <h2 className="mt-5 font-display text-[clamp(34px,4.4vw,62px)] leading-[0.98]">
              {dict.home.projectsTitle}
            </h2>
          </div>
          <p className="max-w-xs text-[13.5px] leading-relaxed text-ink/55 md:text-right">
            {dict.home.projectsLead}
          </p>
        </div>

        <ProjectList projects={featuredProjects} locale={locale} dict={dict} />

        <div className="mt-10 border-t border-line pt-6">
          <Link href={`/${locale}/proyectos`} className="link-arrow">
            {dict.common.seeAll}
            <ArrowUpRight />
          </Link>
        </div>
      </section>

      {beforeAfterProject?.beforeAfter && (
        <section className="border-y border-line bg-paper">
          <div className="shell grid gap-12 py-[clamp(70px,9vw,120px)] lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-20">
            <div>
              <p className="eyebrow">{dict.home.beforeAfterEyebrow}</p>
              <h2 className="mt-6 font-display text-[clamp(30px,3.9vw,54px)] leading-[1.02]">
                {dict.home.beforeAfterTitle}
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-ink/60">
                {dict.home.beforeAfterText}
              </p>
              <Link
                href={`/${locale}/proyectos/${beforeAfterProject.slug}`}
                className="link-arrow mt-8"
              >
                {dict.home.beforeAfterLink}
                <ArrowUpRight />
              </Link>
            </div>

            <BeforeAfter
              before={beforeAfterProject.beforeAfter.before}
              after={beforeAfterProject.beforeAfter.after}
              beforeLabel={dict.common.before}
              afterLabel={dict.common.after}
              compareLabel={dict.common.compare}
              caption={beforeAfterProject.beforeAfter.caption[locale]}
              className="aspect-[4/3]"
            />
          </div>
        </section>
      )}

      <section className="shell py-[clamp(80px,10vw,150px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{dict.home.servicesEyebrow}</p>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(32px,4.2vw,58px)] leading-[1]">
              {dict.home.servicesTitle}
            </h2>
          </div>
          <p className="max-w-xs text-[13.5px] leading-relaxed text-ink/55 md:text-right">
            {dict.home.servicesLead}
          </p>
        </div>

        <div className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {dict.services.items.map((item, index) => (
            <Link
              key={item.title}
              href={`/${locale}/servicios`}
              className="group flex flex-col bg-bone p-6 transition-colors hover:bg-paper md:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="eyebrow">0{index + 1}</span>
                <ArrowUpRight className="h-4 w-4 text-ink/30 transition-all duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-clay" />
              </div>
              <h3 className="mt-14 font-display text-[26px] leading-[1.1]">{item.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-ink/55">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-ink text-bone">
        <div className="shell py-[clamp(80px,9vw,130px)]">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <p className="font-display text-[clamp(28px,4vw,56px)] leading-[1.14]">
                <span className="text-clay">“</span>
                {dict.home.quote}
                <span className="text-clay">”</span>
              </p>
              <p className="mt-9 text-[9.5px] uppercase tracking-[0.2em] text-bone/50">
                {dict.home.quoteAuthor} · {dict.home.quoteMeta}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="shell py-[clamp(88px,12vw,170px)]">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow">{dict.home.ctaEyebrow}</p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(40px,6vw,92px)] leading-[0.97]">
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
            <p className="mt-5 text-[11px] text-ink/45">
              {site.email}
              <br />
              {site.phone}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
