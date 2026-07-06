import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Trophy } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventsGrid } from "@/components/events/EventsGrid";
import { events, championship } from "@/data/events";
import { pick } from "@/lib/content";

export default async function EventsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("events");
  const nav = await getTranslations("nav");

  return (
    <div className="pb-24 pt-28">
      <Container>
        <SectionHeading
          align="left"
          kicker={nav("events")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        {/* championship feature */}
        <div className="relative mt-10 overflow-hidden rounded-3xl border border-line">
          <Image
            src={championship.image}
            alt={pick(championship.title, locale)}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night-950 via-night-950/85 to-night-950/40" />
          <div className="relative max-w-2xl p-8 sm:p-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/20 px-3 py-1 text-sm font-semibold text-brand-200">
              <Trophy className="h-4 w-4" />
              {pick(championship.location, locale)}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
              {pick(championship.title, locale)}
            </h2>
            <p className="mt-4 text-slate-200/90">{pick(championship.blurb, locale)}</p>
            <div className="mt-8 flex gap-8">
              {championship.stats.map((s, i) => (
                <div key={i}>
                  <div className="font-display text-3xl font-bold text-brand-300">
                    {s.value}
                  </div>
                  <div className="text-sm text-muted">{pick(s.label, locale)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14">
          <EventsGrid events={events} locale={locale} allLabel={t("allDisciplines")} />
        </div>
      </Container>
    </div>
  );
}
