import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BeforeAfter } from "@/components/BeforeAfter";
import { ArrowRight } from "@/components/icons";
import { dictionaries } from "@/content/dictionaries";
import { getNextProject, getProject, projects } from "@/content/projects";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    locale,
    path: `/proyectos/${project.slug}`,
    title: project.title[locale],
    description: project.summary[locale],
    image: project.cover,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();

  const dict = dictionaries[locale];
  const nextProject = getNextProject(project.slug);

  const facts: [string, string][] = [
    [dict.common.location, project.location[locale]],
    [dict.common.year, String(project.year)],
    [dict.common.area, `${project.area} m²`],
    [dict.common.room, dict.rooms[project.room]],
    [dict.common.style, dict.styles[project.style]],
    [dict.common.scope, project.scope[locale]],
  ];

  return (
    <article>
      <header className="shell pt-32 md:pt-40">
        <Link href={`/${locale}/proyectos`} className="link-arrow">
          <ArrowRight className="rotate-180" />
          {dict.project.back}
        </Link>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-b border-line pb-8">
          <div>
            <p className="eyebrow">
              {dict.common.project} {project.index}
            </p>
            <h1 className="mt-5 font-display text-[clamp(46px,7.5vw,116px)] leading-[0.92]">
              {project.title[locale]}
            </h1>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60">
            {project.summary[locale]}
          </p>
        </div>
      </header>

      <div className="shell mt-8">
        <div className="relative aspect-[16/10] overflow-hidden bg-line md:aspect-[16/8]">
          <Image
            src={project.cover}
            alt={project.coverAlt[locale]}
            fill
            priority
            sizes="100vw"
            preload
            fetchPriority="high"
            className="object-cover"
          />
        </div>
      </div>

      <section className="shell grid gap-12 py-[clamp(60px,8vw,110px)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
        <div>
          <p className="eyebrow">
            {project.index} — {project.scope[locale]}
          </p>
          <div className="mt-6 space-y-5">
            {project.description[locale].map((paragraph) => (
              <p key={paragraph} className="text-[17px] leading-[1.8] text-ink/70">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <dl className="h-fit divide-y divide-line border-y border-line">
          {facts.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-6 py-3.5">
              <dt className="eyebrow">{label}</dt>
              <dd className="text-right text-[13px] text-ink/70">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="shell pb-[clamp(60px,8vw,110px)]">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <p className="eyebrow">{dict.project.gallery}</p>
          <p className="eyebrow">
            {String(project.gallery.length).padStart(2, "0")}
          </p>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {project.gallery.map((image) => (
            <figure key={image.src}>
              <div className="relative aspect-[4/3] overflow-hidden bg-line">
                <Image
                  src={image.src}
                  alt={image.alt[locale]}
                  fill
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>
            </figure>
          ))}
        </div>
      </section>

      {project.beforeAfter && (
        <section className="border-y border-line bg-paper">
          <div className="shell py-[clamp(60px,8vw,110px)]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">{dict.project.beforeAfter}</p>
                <h2 className="mt-4 font-display text-[clamp(28px,3.6vw,50px)] leading-[1.05]">
                  {project.title[locale]}
                </h2>
              </div>
              <p className="max-w-sm text-[13px] leading-relaxed text-ink/55">
                {dict.common.compare}
              </p>
            </div>
            <div className="mt-8">
              <BeforeAfter
                before={project.beforeAfter.before}
                after={project.beforeAfter.after}
                beforeLabel={dict.common.before}
                afterLabel={dict.common.after}
                compareLabel={dict.common.compare}
                caption={project.beforeAfter.caption[locale]}
                className="aspect-[4/3] md:aspect-[16/9]"
              />
            </div>
          </div>
        </section>
      )}

      <section className="shell py-[clamp(60px,8vw,110px)]">
        <Link
          href={`/${locale}/proyectos/${nextProject.slug}`}
          className="group grid gap-8 md:grid-cols-[1fr_0.55fr] md:items-end"
        >
          <div>
            <p className="eyebrow">{dict.project.next}</p>
            <p className="mt-5 font-display text-[clamp(38px,5.5vw,84px)] leading-[0.95] transition-colors duration-500 group-hover:text-clay">
              {nextProject.title[locale]}
            </p>
            <p className="eyebrow mt-4">
              {nextProject.location[locale]} · {nextProject.year}
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-line">
            <Image
              src={nextProject.cover}
              alt={nextProject.coverAlt[locale]}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.05]"
            />
          </div>
        </Link>
      </section>
    </article>
  );
}
