"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/content/projects";
import type { Dictionary } from "@/content/dictionaries";
import type { Locale } from "@/lib/i18n";
import { ArrowUpRight } from "./icons";

export function ProjectList({
  projects,
  locale,
  dict,
}: {
  projects: Project[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [active, setActive] = useState(0);
  const current = projects[active] ?? projects[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
      <div>
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/${locale}/proyectos/${project.slug}`}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            className="group grid grid-cols-[2.2rem_1fr_auto] items-baseline gap-4 border-t border-line py-6 transition-colors last:border-b hover:border-ink/30 md:py-7"
          >
            <span className="eyebrow transition-colors group-hover:text-clay">{project.index}</span>
            <span className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-5">
              <span className="font-display text-[clamp(24px,2.5vw,34px)] leading-none">
                {project.title[locale]}
              </span>
              <span className="eyebrow">{project.location[locale]}</span>
            </span>
            <span className="flex items-center gap-4 text-[11px] text-ink/45">
              <span className="hidden sm:inline">{project.year}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>

      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] overflow-hidden bg-line">
            {projects.map((project, index) => (
              <Image
                key={project.slug}
                src={project.cover}
                alt={project.coverAlt[locale]}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className={`object-cover transition-all duration-[1100ms] ease-out-expo ${
                  index === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent p-6 pt-16 text-bone">
              <p className="eyebrow text-bone/60">{current.scope[locale]}</p>
              <p className="mt-2 font-display text-[26px] leading-tight">
                {current.title[locale]}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-bone/65">
                {current.location[locale]} · {current.area} m² · {current.year}
              </p>
            </div>
          </div>
          <p className="mt-4 text-right text-[10px] uppercase tracking-[0.18em] text-ink/35">
            {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </p>
        </div>
      </div>
    </div>
  );
}
