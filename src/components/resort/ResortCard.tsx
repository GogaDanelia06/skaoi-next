import Image from "next/image";
import { Mountain, MoveUpRight, Snowflake } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Resort } from "@/data/types";
import type { Weather } from "@/lib/weather";
import type { ResortConditions } from "@/lib/conditions";
import { pick } from "@/lib/content";
import { DifficultyBar } from "./DifficultyBar";
import { WeatherIcon } from "@/components/weather/WeatherIcon";
import { StatusPill } from "@/components/ui/StatusPill";

export function ResortCard({
  resort,
  locale,
  live,
}: {
  resort: Resort;
  locale: string;
  live?: { weather: Weather; conditions: ResortConditions };
}) {
  return (
    <Link
      href={`/resorts/${resort.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface/50 transition-all duration-300 hover:-translate-y-1 hover:border-line hover:shadow-2xl hover:shadow-black/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={resort.cardImage}
          alt={pick(resort.name, locale)}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/20 to-transparent" />

        {live && (
          <div className="absolute right-3 top-3 flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
              <WeatherIcon code={live.weather.code} className="h-3.5 w-3.5 text-brand-200" />
              {live.weather.tempC}°
            </span>
            <StatusPill status={live.conditions.overall} locale={locale} className="bg-black/40 backdrop-blur" />
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-brand-200">
            {pick(resort.region, locale)}
          </p>
          <h3 className="font-display text-2xl font-bold text-white">
            {pick(resort.name, locale)}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-muted">
          {pick(resort.tagline, locale)}
        </p>

        <div className="mt-4 flex items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Mountain className="h-3.5 w-3.5 text-brand-300" />
            {resort.summit.toLocaleString()} m
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Snowflake className="h-3.5 w-3.5 text-brand-300" />
            {resort.pisteKm} km
          </span>
          {live && (
            <span className="inline-flex items-center gap-1.5">
              <span className="text-brand-300">❄</span>
              {live.conditions.snowBaseCm} cm
            </span>
          )}
        </div>

        <DifficultyBar mix={resort.difficultyMix} className="mt-4" />

        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <span className="text-sm text-muted">
            <span className="font-semibold text-fg">₾{resort.passPrice.adult}</span>{" "}
            / {resort.pisteKm} km
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-fg/5 text-brand-300 transition group-hover:bg-brand-500 group-hover:text-night-950">
            <MoveUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
