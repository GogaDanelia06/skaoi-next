import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import {
  Snowflake,
  CloudSnow,
  Wind,
  Eye,
  Droplets,
  CableCar,
  Route,
  Mountain,
  CalendarRange,
  Ticket,
  MapPin,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { StatusPill } from "@/components/ui/StatusPill";
import { StatTile } from "@/components/conditions/StatTile";
import { ForecastStrip } from "@/components/conditions/ForecastStrip";
import { WeatherIcon } from "@/components/weather/WeatherIcon";
import { DifficultyBar } from "@/components/resort/DifficultyBar";
import { TrailMap } from "@/components/resort/TrailMap";
import { LiftsTable } from "@/components/resort/LiftsTable";
import { Gallery } from "@/components/resort/Gallery";
import { getResortSnapshot } from "@/lib/resort-data";
import { resortSlugs } from "@/data/resorts";
import { getResort } from "@/data/resorts";
import { pick } from "@/lib/content";
import { weatherKind, weatherLabels } from "@/lib/weather";
import { visibilityLabels } from "@/lib/conditions";
import { difficultyMeta, difficultyOrder } from "@/lib/ski";

export function generateStaticParams() {
  return resortSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const resort = getResort(slug);
  if (!resort) return {};
  return {
    title: pick(resort.name, locale),
    description: pick(resort.short, locale),
  };
}

export default async function ResortDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const snapshot = await getResortSnapshot(slug);
  if (!snapshot) notFound();
  const { resort, weather, conditions } = snapshot;

  const t = await getTranslations("resort");
  const c = await getTranslations("conditions");
  const common = await getTranslations("common");
  const vertical = resort.summit - resort.base;
  const weatherLabel = pick(weatherLabels[weatherKind(weather.code)], locale);

  const chip =
    "inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm text-white backdrop-blur";

  return (
    <article>
      {/* -------------------------------------------------------------- Hero */}
      <section className="relative flex min-h-[62vh] items-end overflow-hidden">
        <Image
          src={resort.heroImage}
          alt={pick(resort.name, locale)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/50 to-night-950/40" />

        <Container className="relative z-10 pb-12 pt-28">
          <Link
            href="/resorts"
            className="mb-5 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" />
            {common("back")}
          </Link>
          <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-brand-200">
            <MapPin className="h-4 w-4" />
            {pick(resort.region, locale)}
          </p>
          <h1 className="mt-2 font-display text-5xl font-extrabold text-white sm:text-6xl">
            {pick(resort.name, locale)}
          </h1>
          <p className="mt-3 max-w-xl text-lg text-slate-200/90">
            {pick(resort.tagline, locale)}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <StatusPill
              status={conditions.overall}
              locale={locale}
              className="bg-white/10 backdrop-blur"
            />
            <span className={chip}>
              <Mountain className="h-4 w-4 text-brand-200" />
              {resort.base.toLocaleString()}–{resort.summit.toLocaleString()} m
            </span>
            <span className={chip}>
              <Snowflake className="h-4 w-4 text-brand-200" />
              {resort.pisteKm} km
            </span>
            <span className={chip}>
              <CalendarRange className="h-4 w-4 text-brand-200" />
              {pick(resort.season.start, locale)} – {pick(resort.season.end, locale)}
            </span>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------- Live conditions */}
      <section className="py-16">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-3xl font-bold text-fg">
              {t("liveConditions")}
            </h2>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
              <span className="relative flex h-2 w-2">
                {weather.isLive && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${weather.isLive ? "bg-emerald-400" : "bg-slate-500"}`}
                />
              </span>
              {weather.isLive ? c("lastUpdated") : c("offline")}
            </span>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {/* current weather */}
            <div className="glass flex flex-col justify-between rounded-3xl p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display text-6xl font-bold text-fg">
                    {weather.tempC}°
                  </div>
                  <div className="mt-1 text-muted">{weatherLabel}</div>
                </div>
                <WeatherIcon code={weather.code} className="h-16 w-16 text-brand-200" />
              </div>
              <div className="mt-6 text-sm text-muted">
                {c("feelsLike")} {weather.feelsLikeC}°
              </div>
            </div>

            {/* stat tiles */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-2">
              <StatTile
                icon={<Snowflake className="h-4 w-4" />}
                label={c("snowDepth")}
                value={`${conditions.snowBaseCm} cm`}
              />
              <StatTile
                icon={<CloudSnow className="h-4 w-4" />}
                label={c("freshSnow")}
                value={`${conditions.freshSnowCm} cm`}
              />
              <StatTile
                icon={<Wind className="h-4 w-4" />}
                label={c("wind")}
                value={`${weather.windKmh} km/h`}
              />
              <StatTile
                icon={<Eye className="h-4 w-4" />}
                label={c("visibility")}
                value={pick(visibilityLabels[conditions.visibility], locale)}
              />
              <StatTile
                icon={<CableCar className="h-4 w-4" />}
                label={c("liftsOpen")}
                value={`${conditions.liftsOpen}/${conditions.liftsTotal}`}
              />
              <StatTile
                icon={<Route className="h-4 w-4" />}
                label={c("trailsOpen")}
                value={`${conditions.trailsOpen}/${conditions.trailsTotal}`}
              />
            </div>
          </div>

          <ForecastStrip
            daily={weather.daily}
            locale={locale}
            todayLabel={common("today")}
            className="mt-4"
          />
        </Container>
      </section>

      {/* --------------------------------------------------------- Trail map */}
      <section className="border-y border-line bg-surface/40 py-16">
        <Container>
          <h2 className="font-display text-3xl font-bold text-fg">
            {t("trailMap")}
          </h2>
          <div className="mt-8">
            <TrailMap
              seed={resort.slug}
              trails={resort.trails}
              lifts={resort.lifts}
              trailStatuses={conditions.trailStatuses}
              liftStatuses={conditions.liftStatuses}
            />
          </div>
        </Container>
      </section>

      {/* ----------------------------------------------------- Lifts + terrain */}
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-display text-2xl font-bold text-fg">
              {t("lifts")}
            </h2>
            <LiftsTable resort={resort} statuses={conditions.liftStatuses} />
          </div>
          <div>
            <h2 className="mb-6 font-display text-2xl font-bold text-fg">
              {t("terrain")}
            </h2>
            <div className="glass rounded-2xl p-6">
              <DifficultyBar mix={resort.difficultyMix} />
              <div className="mt-5 space-y-2">
                {difficultyOrder.map((d) => (
                  <div
                    key={d}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="flex items-center gap-2 text-muted">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: difficultyMeta[d].color }}
                      />
                      {pick(difficultyMeta[d].label, locale)}
                    </span>
                    <span className="font-medium text-fg">
                      {resort.difficultyMix[d]}%
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-line pt-5">
                <div className="text-xs uppercase tracking-wider text-muted">
                  {t("bestFor")}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {resort.bestFor.map((b, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-brand-500/15 px-3 py-1 text-sm text-brand-200"
                    >
                      {pick(b, locale)}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5 text-center">
                <div>
                  <div className="font-display text-lg font-bold text-fg">
                    {vertical.toLocaleString()} m
                  </div>
                  <div className="text-xs text-muted">{t("verticalDrop")}</div>
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-fg">
                    ₾{resort.passPrice.adult}
                  </div>
                  <div className="text-xs text-muted">{t("dayPass")}</div>
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-fg">
                    {resort.distanceFromTbilisiKm} km
                  </div>
                  <div className="text-xs text-muted">{t("fromTbilisi")}</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- Guide + gallery */}
      <section className="py-8">
        <Container className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="mb-6 font-display text-2xl font-bold text-fg">
              {t("guide")}
            </h2>
            <div className="space-y-4 text-muted leading-relaxed">
              {resort.guide.map((p, i) => (
                <p key={i}>{pick(p, locale)}</p>
              ))}
            </div>
          </div>
          <aside>
            <h2 className="mb-6 font-display text-2xl font-bold text-fg">
              {t("highlights")}
            </h2>
            <div className="space-y-3">
              {resort.highlights.map((h, i) => (
                <div key={i} className="glass flex gap-3 rounded-2xl p-4">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
                  <div>
                    <div className="font-semibold text-fg">
                      {pick(h.title, locale)}
                    </div>
                    <div className="mt-1 text-sm text-muted">
                      {pick(h.text, locale)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="mb-6 font-display text-2xl font-bold text-fg">
            {t("gallery")}
          </h2>
          <Gallery images={resort.gallery} alt={pick(resort.name, locale)} />
        </Container>
      </section>

      {/* ------------------------------------------------------------------ CTA */}
      <section className="pb-24">
        <Container>
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 p-10 text-center md:flex-row md:text-left">
            <div>
              <h2 className="font-display text-2xl font-bold text-night-950">
                {t("planTripHere")}
              </h2>
              <p className="mt-1 text-night-950/80">
                {pick(resort.name, locale)} · ₾{resort.passPrice.adult} {common("perDay")}
              </p>
            </div>
            <Button
              href={`/plan?resort=${resort.slug}`}
              size="lg"
              className="bg-night-950 text-white shadow-none hover:bg-night-900 hover:shadow-none"
            >
              {t("planTripHere")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>
    </article>
  );
}
