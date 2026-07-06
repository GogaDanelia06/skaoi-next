import type { Difficulty, LiftKind, OpenStatus, Localized } from "@/data/types";

export const difficultyOrder: Difficulty[] = ["green", "blue", "red", "black"];

export const difficultyMeta: Record<
  Difficulty,
  { color: string; label: Localized }
> = {
  green: {
    color: "var(--color-run-green)",
    label: { en: "Beginner", ka: "დამწყები" },
  },
  blue: {
    color: "var(--color-run-blue)",
    label: { en: "Intermediate", ka: "საშუალო" },
  },
  red: {
    color: "var(--color-run-red)",
    label: { en: "Advanced", ka: "მოწინავე" },
  },
  black: {
    color: "var(--color-run-black)",
    label: { en: "Expert", ka: "ექსპერტი" },
  },
};

export const liftKindLabel: Record<LiftKind, Localized> = {
  gondola: { en: "Gondola", ka: "გონდოლა" },
  "cable-car": { en: "Cable car", ka: "საბაგირო" },
  chairlift: { en: "Chairlift", ka: "საკიდი საბაგირო" },
  drag: { en: "Drag lift", ka: "ბაგირით ამწევი" },
};

export const statusMeta: Record<
  OpenStatus,
  { label: Localized; dot: string; text: string; ring: string }
> = {
  open: {
    label: { en: "Open", ka: "ღიაა" },
    dot: "bg-emerald-400",
    text: "text-emerald-300 light:text-emerald-600",
    ring: "ring-emerald-400/30",
  },
  closed: {
    label: { en: "Closed", ka: "დაკეტილია" },
    dot: "bg-rose-500",
    text: "text-rose-300 light:text-rose-600",
    ring: "ring-rose-500/30",
  },
  hold: {
    label: { en: "On hold", ka: "შეჩერებული" },
    dot: "bg-amber-400",
    text: "text-amber-300 light:text-amber-600",
    ring: "ring-amber-400/30",
  },
};
