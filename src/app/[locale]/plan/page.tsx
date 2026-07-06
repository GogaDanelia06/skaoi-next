import { setRequestLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TripPlanner } from "@/components/plan/TripPlanner";
import { resorts } from "@/data/resorts";

export default async function PlanPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("plan");
  const nav = await getTranslations("nav");
  const preselect = typeof sp.resort === "string" ? sp.resort : undefined;

  const list = resorts.map((r) => ({
    slug: r.slug,
    name: r.name,
    region: r.region,
    passPrice: r.passPrice,
    cardImage: r.cardImage,
  }));

  return (
    <div className="pb-24 pt-28">
      <Container>
        <SectionHeading
          align="left"
          kicker={nav("plan")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-10">
          <TripPlanner locale={locale} resorts={list} preselect={preselect} />
        </div>
      </Container>
    </div>
  );
}
