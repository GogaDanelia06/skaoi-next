import { Snowflake } from "lucide-react";
import type { DailyForecast } from "@/lib/weather";
import { WeatherIcon } from "@/components/weather/WeatherIcon";
import { cn } from "@/lib/utils";

function dayLabel(date: string, locale: string, index: number, today: string) {
  if (index === 0) return today;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return `+${index}`;
  return new Date(`${date}T12:00:00`).toLocaleDateString(
    locale === "ka" ? "ka-GE" : "en-US",
    { weekday: "short" },
  );
}

export function ForecastStrip({
  daily,
  locale,
  todayLabel,
  className,
}: {
  daily: DailyForecast[];
  locale: string;
  todayLabel: string;
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-3 gap-2 sm:grid-cols-6", className)}>
      {daily.slice(0, 6).map((d, i) => (
        <div
          key={i}
          className={cn(
            "glass rounded-xl p-3 text-center",
            i === 0 && "ring-1 ring-brand-400/40",
          )}
        >
          <div className="text-xs font-medium text-muted">
            {dayLabel(d.date, locale, i, todayLabel)}
          </div>
          <WeatherIcon code={d.code} className="mx-auto my-2 h-6 w-6 text-brand-200" />
          <div className="text-sm font-semibold text-fg">{d.tMax}°</div>
          <div className="text-xs text-subtle">{d.tMin}°</div>
          {d.snowfallCm > 0 && (
            <div className="mt-1 flex items-center justify-center gap-0.5 text-[0.65rem] font-medium text-brand-300">
              <Snowflake className="h-3 w-3" />
              {d.snowfallCm}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
