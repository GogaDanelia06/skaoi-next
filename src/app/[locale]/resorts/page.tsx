import { setRequestLocale, getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ResortCard } from "@/components/resort/ResortCard";
import { getAllSnapshots } from "@/lib/resort-data";

export default async function ResortsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const nav = await getTranslations("nav");
  const compare = await getTranslations("compare");
  const snapshots = await getAllSnapshots();

  return (
    <div className="pb-24 pt-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            align="left"
            kicker={nav("resorts")}
            title={t("resortsTitle")}
            subtitle={t("resortsSubtitle")}
          />
          <Button href="/compare" variant="secondary" size="sm">
            {compare("title")}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
    </div>
  );
}
