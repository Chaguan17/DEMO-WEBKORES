import type { Metadata } from "next";
import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ArrowUpRight } from "@/components/icons";
import { dictionaries } from "@/content/dictionaries";
import { projects } from "@/content/projects";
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
    path: "/proyectos",
    title: dict.nav.projects,
    description: dict.projects.lead,
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = dictionaries[locale];

  return (
    <>
      <section className="shell pt-36 md:pt-44">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <p className="eyebrow">{dict.projects.eyebrow}</p>
            <h1 className="mt-6 font-display text-[clamp(48px,8vw,120px)] leading-[0.92]">
              {dict.projects.title}
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-[1.75] text-ink/60 lg:pb-3">
            {dict.projects.lead}
          </p>
        </div>
      </section>

      <section className="shell pb-[clamp(80px,10vw,140px)] pt-12 md:pt-16">
        <ProjectGrid projects={projects} locale={locale} dict={dict} />
      </section>

      <section className="border-t border-line bg-paper">
        <div className="shell flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">{dict.home.ctaEyebrow}</p>
            <h2 className="mt-5 max-w-xl font-display text-[clamp(28px,3.4vw,48px)] leading-[1.05]">
              {dict.home.ctaTitle}
            </h2>
          </div>
          <Link
            href={`/${locale}/contacto`}
            className="inline-flex items-center gap-8 bg-ink px-7 py-4 text-[10px] uppercase tracking-[0.18em] text-bone transition-colors hover:bg-clay"
          >
            {dict.home.ctaButton}
            <ArrowUpRight />
          </Link>
        </div>
      </section>
    </>
  );
}
