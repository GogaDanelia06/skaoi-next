import { cn } from "@/lib/utils";

export function StatTile({
  icon,
  value,
  label,
  sub,
  className,
}: {
  icon: React.ReactNode;
  value: React.ReactNode;
  label: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={cn("glass rounded-2xl p-4", className)}>
      <div className="flex items-center gap-2 text-brand-300">
        {icon}
        <span className="text-[0.7rem] font-medium uppercase tracking-wider text-muted">
          {label}
        </span>
      </div>
      <div className="mt-2 font-display text-2xl font-bold text-fg">
        {value}
      </div>
      {sub && <div className="text-xs text-muted">{sub}</div>}
    </div>
  );
}
