import type { Resort, OpenStatus } from "@/data/types";
import type { Weather } from "./weather";
import { weatherKind } from "./weather";
import { seededRandom } from "./seed";

export type Visibility = "excellent" | "good" | "moderate" | "poor";

export interface ResortConditions {
  snowBaseCm: number;
  freshSnowCm: number;
  liftStatuses: Record<string, OpenStatus>;
  trailStatuses: Record<string, OpenStatus>;
  liftsOpen: number;
  liftsTotal: number;
  trailsOpen: number;
  trailsTotal: number;
  overall: OpenStatus;
  visibility: Visibility;
}

/**
 * Combine live weather with deterministic terrain data to produce a plausible,
 * stable operations report. Lift/trail status is seeded per resort so it does
 * not jump around between renders, but reacts to wind and storms from the API.
 */
export function getConditions(
  resort: Resort,
  weather: Weather,
): ResortConditions {
  const rnd = seededRandom(`conditions:${resort.slug}`);
  const kind = weatherKind(weather.code);
  const highWind = weather.windKmh >= 45;
  const storm = kind === "thunder" || (kind === "snow" && weather.windKmh >= 38);

  const elevationFactor = (resort.summit - 1500) / 1800; // ~0..1
  const snowBaseCm =
    Math.round(50 + elevationFactor * 90 + rnd() * 30) + weather.freshSnowCm;

  let visibility: Visibility = "excellent";
  if (kind === "partly" || kind === "cloudy") visibility = "good";
  if (kind === "snow" || kind === "rain") visibility = "moderate";
  if (kind === "fog" || storm) visibility = "poor";

  const liftStatuses: Record<string, OpenStatus> = {};
  resort.lifts.forEach((lift, i) => {
    const isUpper = i < 2;
    let status: OpenStatus = "open";
    if (storm) status = "closed";
    else if (highWind && isUpper) status = "hold";
    else if (rnd() < 0.08) status = "closed";
    liftStatuses[lift.id] = status;
  });

  const trailStatuses: Record<string, OpenStatus> = {};
  resort.trails.forEach((trail) => {
    let status: OpenStatus = "open";
    if (storm) status = "closed";
    else if (
      visibility === "poor" &&
      (trail.difficulty === "black" || trail.difficulty === "red")
    )
      status = "closed";
    else if (trail.difficulty === "black" && rnd() < 0.25) status = "closed";
    else if (rnd() < 0.1) status = "closed";
    trailStatuses[trail.id] = status;
  });

  const liftsOpen = Object.values(liftStatuses).filter(
    (s) => s === "open",
  ).length;
  const trailsOpen = Object.values(trailStatuses).filter(
    (s) => s === "open",
  ).length;

  return {
    snowBaseCm,
    freshSnowCm: weather.freshSnowCm,
    liftStatuses,
    trailStatuses,
    liftsOpen,
    liftsTotal: resort.lifts.length,
    trailsOpen,
    trailsTotal: resort.trails.length,
    overall: liftsOpen > 0 ? "open" : "closed",
    visibility,
  };
}

export const visibilityLabels: Record<
  Visibility,
  { en: string; ka: string }
> = {
  excellent: { en: "Excellent", ka: "შესანიშნავი" },
  good: { en: "Good", ka: "კარგი" },
  moderate: { en: "Moderate", ka: "საშუალო" },
  poor: { en: "Poor", ka: "ცუდი" },
};
