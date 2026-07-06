import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names, resolving conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number with thousands separators for the given locale. */
export function formatNumber(value: number, locale: string) {
  return new Intl.NumberFormat(locale === "ka" ? "ka-GE" : "en-US").format(
    value,
  );
}
