"use client";

import { useLocale } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const labels: Record<string, string> = { en: "EN", ka: "GEO" };

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-fg/5 p-0.5 text-xs font-semibold",
        className,
      )}
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          disabled={pending}
          onClick={() =>
            startTransition(() => router.replace(pathname, { locale: l }))
          }
          className={cn(
            "rounded-full px-2.5 py-1 tracking-wide transition-colors",
            l === locale
              ? "bg-brand-500 text-night-950"
              : "text-muted hover:text-fg",
          )}
          aria-current={l === locale}
        >
          {labels[l] ?? l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
