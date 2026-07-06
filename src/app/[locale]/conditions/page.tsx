import { setRequestLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ResortConditionsCard } from "@/components/conditions/ResortConditionsCard";
import { getAllSnapshots } from "@/lib/resort-data";

export default async function ConditionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = await getTranslations("conditions");
  const nav = await getTranslations("nav");
  const snapshots = await getAllSnapshots();

  return (
    <div className="pb-24 pt-28">
      <Container>
        <SectionHeading
          align="left"
          kicker={nav("conditions")}
          title={c("title")}
          subtitle={c("subtitle")}
        />
        <div className="mt-12 space-y-6">
          {snapshots.map((s, i) => (
            <Reveal key={s.resort.slug} delay={i * 0.05}>
              <ResortConditionsCard snapshot={s} locale={locale} />
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
