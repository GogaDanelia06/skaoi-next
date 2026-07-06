import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import {
  Snowflake,
  Wallet,
  Landmark,
  ArrowRight,
  MapPin,
  Trophy,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { HeroBackdrop } from "@/components/layout/HeroBackdrop";
import { ResortCard } from "@/components/resort/ResortCard";
import { WeatherIcon } from "@/components/weather/WeatherIcon";
import { StatusPill } from "@/components/ui/StatusPill";
import { getAllSnapshots } from "@/lib/resort-data";
import { pick } from "@/lib/content";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const nav = await getTranslations("nav");
  const snapshots = await getAllSnapshots();
  const totalPiste = snapshots.reduce((s, x) => s + x.resort.pisteKm, 0);

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative flex min-h-[94vh] items-center overflow-hidden">
        <HeroBackdrop className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-bg/10 to-transparent" />

        <Container className="relative z-10 pt-20">
          <div className="max-w-2xl">
            <Reveal>
              <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-brand-300">
                {t("heroKicker")}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.05] text-fg sm:text-6xl md:text-7xl">
                {t("heroTitle")}
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                {t("heroSubtitle")}
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/plan" size="lg">
                  {t("heroCtaPrimary")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/conditions" size="lg" variant="secondary">
                  {t("heroCtaSecondary")}
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand-300" />4 {nav("resorts")}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Snowflake className="h-4 w-4 text-brand-300" />
                  {totalPiste} km
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {t("heroCtaSecondary")}
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------- Live conditions strip */}
      <section className="relative z-10 -mt-16">
        <Container>
          <Reveal>
            <div className="glass-strong rounded-3xl p-2 shadow-2xl shadow-black/40">
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
                {snapshots.map(({ resort, weather, conditions }) => (
                  <Link
                    key={resort.slug}
                    href={`/resorts/${resort.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl p-4 transition hover:bg-fg/5"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-fg">
                        {pick(resort.name, locale)}
                      </div>
                      <div className="mt-1">
                        <StatusPill status={conditions.overall} locale={locale} />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-right">
                      <WeatherIcon
                        code={weather.code}
                        className="h-7 w-7 text-brand-200"
                      />
                      <div>
                        <div className="font-display text-2xl font-bold text-fg">
                          {weather.tempC}°
                        </div>
                        <div className="text-xs text-brand-200">
                          ❄ {conditions.snowBaseCm} cm
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* -------------------------------------------------------------- Resorts */}
      <section className="py-24">
        <Container>
          <Reveal>
            <SectionHeading
              kicker={t("heroKicker")}
              title={t("resortsTitle")}
              subtitle={t("resortsSubtitle")}
            />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {snapshots.map(({ resort, weather, conditions }, i) => (
              <Reveal key={resort.slug} delay={i * 0.06}>
                <ResortCard
                  resort={resort}
                  locale={locale}
                  live={{ weather, conditions }}
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ Why Georgia */}
      <section className="border-y border-line bg-surface/40 py-24">
        <Container>
          <Reveal>
            <SectionHeading
              kicker={t("whyTitle")}
              title={t("whySubtitle")}
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: Snowflake, title: t("why.snowTitle"), text: t("why.snowText") },
              { icon: Wallet, title: t("why.priceTitle"), text: t("why.priceText") },
              { icon: Landmark, title: t("why.cultureTitle"), text: t("why.cultureText") },
            ].map((c, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="glass h-full rounded-3xl p-8">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-fg">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {c.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------- World Cup */}
      <section className="py-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-line">
              <Image
                src="/img/crowd.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-night-950 via-night-950/80 to-night-950/30" />
              <div className="relative grid gap-6 p-10 md:p-16 lg:max-w-2xl">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-500/20 px-3 py-1 text-sm font-semibold text-brand-200">
                  <Trophy className="h-4 w-4" />
                  {t("worldCupTitle")}
                </span>
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                  {t("worldCupSubtitle")}
                </h2>
                <div>
                  <Button href="/events" variant="secondary">
                    {t("worldCupCta")}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------------------- CTA */}
      <section className="pb-24">
        <Container>
          <Reveal>
            <div className="rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-700 px-8 py-16 text-center shadow-2xl shadow-brand-900/40 md:px-16">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold text-night-950 sm:text-4xl">
                {t("ctaTitle")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-night-950/80">
                {t("ctaSubtitle")}
              </p>
              <div className="mt-8">
                <Button
                  href="/plan"
                  size="lg"
                  className="bg-night-950 text-white shadow-none hover:bg-night-900 hover:shadow-none"
                >
                  {t("ctaButton")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
