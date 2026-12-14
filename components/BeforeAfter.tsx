"use client";

import Image from "next/image";
import { useState } from "react";

export function BeforeAfter({
  before,
  after,
  beforeLabel,
  afterLabel,
  compareLabel,
  caption,
  className = "aspect-[4/3]",
}: {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  compareLabel: string;
  caption?: string;
  className?: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <figure className="group">
      <div
        className={`relative overflow-hidden bg-line focus-within:ring-2 focus-within:ring-clay focus-within:ring-offset-4 focus-within:ring-offset-bone ${className}`}
      >
        <Image
          src={after}
          alt={`${afterLabel} — ${caption ?? compareLabel}`}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={before}
            alt={`${beforeLabel} — ${caption ?? compareLabel}`}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>

        <span className="pointer-events-none absolute left-4 top-4 bg-bone/90 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.16em] text-ink backdrop-blur-sm">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 bg-ink/70 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.16em] text-bone backdrop-blur-sm">
          {afterLabel}
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-bone/90"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-bone text-ink shadow-[0_2px_20px_rgba(0,0,0,0.25)]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
            </svg>
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={compareLabel}
          aria-valuetext={`${Math.round(position)}%`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
        />
      </div>

      {caption && (
        <figcaption className="mt-4 flex items-start justify-between gap-6 text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-ink/45">
          <span>{caption}</span>
          <span className="shrink-0 text-clay">{Math.round(position)}%</span>
        </figcaption>
      )}
    </figure>
  );
}
