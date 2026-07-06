import type { OpenStatus } from "@/data/types";
import { statusMeta } from "@/lib/ski";
import { pick } from "@/lib/content";
import { cn } from "@/lib/utils";

export function StatusPill({
  status,
  locale,
  className,
}: {
  status: OpenStatus;
  locale: string;
  className?: string;
}) {
  const meta = statusMeta[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-fg/5 px-2.5 py-1 text-xs font-semibold ring-1",
        meta.text,
        meta.ring,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />
      {pick(meta.label, locale)}
    </span>
  );
}
