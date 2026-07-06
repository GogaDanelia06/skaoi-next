import { getTranslations } from "next-intl/server";
import { MapPin, Snowflake, CloudSnow, Wind, Eye, CableCar, Route, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { ResortSnapshot } from "@/lib/resort-data";
import { pick } from "@/lib/content";
import { weatherKind, weatherLabels } from "@/lib/weather";
import { visibilityLabels } from "@/lib/conditions";
import { WeatherIcon } from "@/components/weather/WeatherIcon";
import { StatusPill } from "@/components/ui/StatusPill";
import { ForecastStrip } from "./ForecastStrip";

function Mini({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-fg/5 p-3">
      <div className="flex items-center gap-1.5 text-[0.7rem] font-medium uppercase tracking-wide text-muted">
        <span className="text-brand-300">{icon}</span>
        {label}
      </div>
      <div className="mt-1 font-semibold text-fg">{value}</div>
    </div>
  );
}

export async function ResortConditionsCard({
  snapshot,
  locale,
}: {
  snapshot: ResortSnapshot;
  locale: string;
}) {
  const { resort, weather, conditions } = snapshot;
  const c = await getTranslations("conditions");
  const weatherLabel = pick(weatherLabels[weatherKind(weather.code)], locale);

  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="shrink-0 lg:w-64">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Link
                href={`/resorts/${resort.slug}`}
                className="font-display text-2xl font-bold text-fg transition hover:text-brand-200"
              >
                {pick(resort.name, locale)}
              </Link>
              <div className="mt-1 flex items-center gap-1 text-sm text-muted">
                <MapPin className="h-3.5 w-3.5" />
                {pick(resort.region, locale)}
              </div>
            </div>
            <StatusPill status={conditions.overall} locale={locale} />
          </div>
          <div className="mt-4 flex items-center gap-4">
            <WeatherIcon code={weather.code} className="h-14 w-14 text-brand-200" />
            <div>
              <div className="font-display text-5xl font-bold text-fg">
                {weather.tempC}°
              </div>
              <div className="text-sm text-muted">{weatherLabel}</div>
            </div>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3">
          <Mini icon={<Snowflake className="h-3.5 w-3.5" />} label={c("snowDepth")} value={`${conditions.snowBaseCm} cm`} />
          <Mini icon={<CloudSnow className="h-3.5 w-3.5" />} label={c("freshSnow")} value={`${conditions.freshSnowCm} cm`} />
          <Mini icon={<Wind className="h-3.5 w-3.5" />} label={c("wind")} value={`${weather.windKmh} km/h`} />
          <Mini icon={<Eye className="h-3.5 w-3.5" />} label={c("visibility")} value={pick(visibilityLabels[conditions.visibility], locale)} />
          <Mini icon={<CableCar className="h-3.5 w-3.5" />} label={c("liftsOpen")} value={`${conditions.liftsOpen}/${conditions.liftsTotal}`} />
          <Mini icon={<Route className="h-3.5 w-3.5" />} label={c("trailsOpen")} value={`${conditions.trailsOpen}/${conditions.trailsTotal}`} />
        </div>
      </div>

      <ForecastStrip
        daily={weather.daily}
        locale={locale}
        todayLabel={pick({ en: "Today", ka: "დღეს" }, locale)}
        className="mt-6"
      />

      <Link
        href={`/resorts/${resort.slug}`}
        className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-300 transition hover:gap-2"
      >
        {pick(resort.name, locale)}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
