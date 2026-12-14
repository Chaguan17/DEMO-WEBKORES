"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import {
  roomKeys,
  styleKeys,
  type Project,
  type RoomKey,
  type StyleKey,
} from "@/content/projects";
import type { Locale } from "@/lib/i18n";
import { ArrowUpRight } from "./icons";

type RoomFilter = RoomKey | "all";
type StyleFilter = StyleKey | "all";

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 border px-4 py-2 text-[10px] uppercase tracking-[0.16em] transition-colors ${
        active
          ? "border-ink bg-ink text-bone"
          : "border-line text-ink/55 hover:border-ink/40 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

export function ProjectGrid({
  projects,
  locale,
  dict,
}: {
  projects: Project[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [room, setRoom] = useState<RoomFilter>("all");
  const [style, setStyle] = useState<StyleFilter>("all");

  const filtered = projects.filter(
    (project) =>
      (room === "all" || project.room === room) &&
      (style === "all" || project.style === style),
  );

  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-line py-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
          <span className="eyebrow w-20 shrink-0">{dict.projects.filtersRoom}</span>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
            <Chip active={room === "all"} onClick={() => setRoom("all")}>
              {dict.common.allF}
            </Chip>
            {roomKeys.map((key) => (
              <Chip key={key} active={room === key} onClick={() => setRoom(key)}>
                {dict.rooms[key]}
              </Chip>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
          <span className="eyebrow w-20 shrink-0">{dict.projects.filtersStyle}</span>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
            <Chip active={style === "all"} onClick={() => setStyle("all")}>
              {dict.common.all}
            </Chip>
            {styleKeys.map((key) => (
              <Chip key={key} active={style === key} onClick={() => setStyle(key)}>
                {dict.styles[key]}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between py-6">
        <p className="text-[11px] uppercase tracking-[0.16em] text-ink/45">
          {String(filtered.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} ·{" "}
          {dict.common.results}
        </p>
        {(room !== "all" || style !== "all") && (
          <button
            type="button"
            onClick={() => {
              setRoom("all");
              setStyle("all");
            }}
            className="text-[10px] uppercase tracking-[0.16em] text-clay underline underline-offset-4"
          >
            {dict.projects.clear}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="border-t border-line py-20 text-center font-display text-2xl text-ink/50">
          {dict.common.empty}
        </p>
      ) : (
        <div key={`${room}-${style}`} className="fade-up grid gap-x-8 gap-y-14 md:grid-cols-2">
          {filtered.map((project, index) => (
            <Link
              key={project.slug}
              href={`/${locale}/proyectos/${project.slug}`}
              className={`group block ${index % 2 === 1 ? "md:mt-20" : ""}`}
            >
              <div
                className={`relative overflow-hidden bg-line ${
                  index % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={project.cover}
                  alt={project.coverAlt[locale]}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  loading={index < 2 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 bg-bone/90 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.16em] backdrop-blur-sm">
                  {project.index}
                </span>
                <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-bone text-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:opacity-100">
                  <ArrowUpRight />
                </span>
              </div>

              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-display text-[clamp(23px,2.3vw,31px)] leading-tight">
                    {project.title[locale]}
                  </h3>
                  <p className="eyebrow mt-2">
                    {project.location[locale]} · {project.year}
                  </p>
                </div>
                <div className="shrink-0 pt-1.5 text-right text-[10.5px] leading-relaxed text-ink/45">
                  <p>{project.area} m²</p>
                  <p>{dict.rooms[project.room]}</p>
                  <p>{dict.styles[project.style]}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
