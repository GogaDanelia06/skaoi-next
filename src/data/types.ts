export type Localized = { en: string; ka: string };

export type Difficulty = "green" | "blue" | "red" | "black";
export type LiftKind = "gondola" | "cable-car" | "chairlift" | "drag";
export type OpenStatus = "open" | "closed" | "hold";

export interface Lift {
  id: string;
  name: Localized;
  kind: LiftKind;
  /** riders per hour */
  capacity: number;
  /** length in metres */
  length: number;
}

export interface Trail {
  id: string;
  name: Localized;
  difficulty: Difficulty;
  /** length in metres */
  length: number;
}

export interface Highlight {
  title: Localized;
  text: Localized;
}

export interface Resort {
  slug: string;
  name: Localized;
  region: Localized;
  tagline: Localized;
  /** one-line summary for cards */
  short: Localized;
  /** guide paragraphs */
  guide: Localized[];
  coords: { lat: number; lon: number };
  /** base elevation, metres */
  base: number;
  /** summit elevation, metres */
  summit: number;
  /** total groomed pistes, km */
  pisteKm: number;
  /** difficulty split as percentages, sums to 100 */
  difficultyMix: Record<Difficulty, number>;
  season: { start: Localized; end: Localized };
  /** day-pass prices in GEL */
  passPrice: { adult: number; child: number };
  distanceFromTbilisiKm: number;
  bestFor: Localized[];
  heroImage: string;
  cardImage: string;
  gallery: string[];
  /** brand accent, used for gradients/badges */
  accent: string;
  lifts: Lift[];
  trails: Trail[];
  highlights: Highlight[];
}
