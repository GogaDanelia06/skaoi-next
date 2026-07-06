"use client";

import { useState } from "react";
import Image from "next/image";
import type { SkiEvent } from "@/data/events";
import type { Localized } from "@/data/types";
import { pick } from "@/lib/content";
import { cn } from "@/lib/utils";

export function EventsGrid({
  events,
  locale,
  allLabel,
}: {
  events: SkiEvent[];
  locale: string;
  allLabel: string;
}) {
  const disciplineMap: Record<string, Localized> = {};
  events.forEach((e) => {
    if (!disciplineMap[e.discipline.en]) disciplineMap[e.discipline.en] = e.discipline;
  });
  const disciplines = Object.keys(disciplineMap);

  const [filter, setFilter] = useState("all");
  const shown =
    filter === "all" ? events : events.filter((e) => e.discipline.en === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {[{ key: "all", label: allLabel }, ...disciplines.map((d) => ({ key: d, label: pick(disciplineMap[d], locale) }))].map(
          (chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => setFilter(chip.key)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition",
                filter === chip.key
                  ? "bg-brand-500 text-night-950"
                  : "bg-fg/5 text-muted hover:bg-fg/10",
              )}
            >
              {chip.label}
            </button>
          ),
        )}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((e) => (
          <article
            key={e.id}
            className="group overflow-hidden rounded-3xl border border-line bg-surface/50 transition hover:-translate-y-1 hover:border-line"
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={e.image}
                alt={pick(e.title, locale)}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night-900/80 to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-brand-500/90 px-2.5 py-1 text-xs font-semibold text-night-950">
                {pick(e.discipline, locale)}
              </span>
            </div>
            <div className="p-5">
              <div className="text-xs font-medium uppercase tracking-wide text-brand-200">
                {pick(e.date, locale)}
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-fg">
                {pick(e.title, locale)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {pick(e.description, locale)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
