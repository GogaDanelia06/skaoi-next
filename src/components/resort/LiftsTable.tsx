import { getLocale, getTranslations } from "next-intl/server";
import type { Resort, OpenStatus } from "@/data/types";
import { liftKindLabel } from "@/lib/ski";
import { pick } from "@/lib/content";
import { StatusPill } from "@/components/ui/StatusPill";

export async function LiftsTable({
  resort,
  statuses,
}: {
  resort: Resort;
  statuses: Record<string, OpenStatus>;
}) {
  const locale = await getLocale();
  const t = await getTranslations("resort");

  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <table className="w-full text-sm">
        <thead className="bg-fg/5 text-left text-xs uppercase tracking-wider text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">{t("liftName")}</th>
            <th className="hidden px-4 py-3 font-medium sm:table-cell">
              {t("type")}
            </th>
            <th className="hidden px-4 py-3 text-right font-medium md:table-cell">
              {t("capacity")}
            </th>
            <th className="px-4 py-3 text-right font-medium" />
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {resort.lifts.map((lift) => (
            <tr key={lift.id} className="transition hover:bg-white/[0.03]">
              <td className="px-4 py-3 font-medium text-fg">
                {pick(lift.name, locale)}
              </td>
              <td className="hidden px-4 py-3 text-muted sm:table-cell">
                {pick(liftKindLabel[lift.kind], locale)}
              </td>
              <td className="hidden px-4 py-3 text-right text-muted md:table-cell">
                {lift.capacity.toLocaleString()} {t("perHour")}
              </td>
              <td className="px-4 py-3 text-right">
                <StatusPill status={statuses[lift.id]} locale={locale} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
