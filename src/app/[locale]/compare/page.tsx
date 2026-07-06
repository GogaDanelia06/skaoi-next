import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WeatherIcon } from "@/components/weather/WeatherIcon";
import { StatusPill } from "@/components/ui/StatusPill";
import { DifficultyBar } from "@/components/resort/DifficultyBar";
import { getAllSnapshots } from "@/lib/resort-data";
import { pick } from "@/lib/content";

export default async function ComparePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("compare");
  const nav = await getTranslations("nav");
  const snapshots = await getAllSnapshots();

  const rows: { label: string; render: (s: (typeof snapshots)[number]) => React.ReactNode }[] = [
    { label: t("elevation"), render: ({ resort: r }) => `${r.base.toLocaleString()}–${r.summit.toLocaleString()} m` },
    { label: t("vertical"), render: ({ resort: r }) => `${(r.summit - r.base).toLocaleString()} m` },
    { label: t("pistes"), render: ({ resort: r }) => `${r.pisteKm} km` },
    { label: t("lifts"), render: ({ resort: r }) => `${r.lifts.length}` },
    {
      label: t("terrain"),
      render: ({ resort: r }) => <DifficultyBar mix={r.difficultyMix} className="min-w-[120px]" />,
    },
    { label: t("dayPass"), render: ({ resort: r }) => `₾${r.passPrice.adult}` },
    { label: t("season"), render: ({ resort: r }) => `${pick(r.season.start, locale)} – ${pick(r.season.end, locale)}` },
    { label: t("distance"), render: ({ resort: r }) => `${r.distanceFromTbilisiKm} km` },
    {
      label: t("bestFor"),
      render: ({ resort: r }) => (
        <div className="flex flex-wrap gap-1.5">
          {r.bestFor.map((b, i) => (
            <span key={i} className="rounded-full bg-brand-500/15 px-2 py-0.5 text-xs text-brand-200">
              {pick(b, locale)}
            </span>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="pb-24 pt-28">
      <Container>
        <SectionHeading
          align="left"
          kicker={nav("compare")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mt-12 overflow-x-auto rounded-3xl border border-line">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 bg-surface/80 px-5 py-5 text-left" />
                {snapshots.map(({ resort, weather, conditions }) => (
                  <th key={resort.slug} className="border-l border-line px-5 py-5 text-left align-top">
                    <Link
                      href={`/resorts/${resort.slug}`}
                      className="font-display text-lg font-bold text-fg transition hover:text-brand-200"
                    >
                      {pick(resort.name, locale)}
                    </Link>
                    <div className="mt-1 text-xs font-normal text-muted">
                      {pick(resort.region, locale)}
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <WeatherIcon code={weather.code} className="h-5 w-5 text-brand-200" />
                      <span className="font-semibold text-fg">{weather.tempC}°</span>
                      <StatusPill status={conditions.overall} locale={locale} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className="border-t border-line even:bg-fg/[0.02]">
                  <td className="sticky left-0 bg-surface/80 px-5 py-4 text-xs font-medium uppercase tracking-wide text-muted">
                    {row.label}
                  </td>
                  {snapshots.map((s) => (
                    <td key={s.resort.slug} className="border-l border-line px-5 py-4 text-fg">
                      {row.render(s)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </div>
  );
}
