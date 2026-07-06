import type { Localized } from "@/data/types";

/** Pick the string for the active locale from a bilingual value. */
export function pick(value: Localized, locale: string): string {
  return locale === "ka" ? value.ka : value.en;
}
