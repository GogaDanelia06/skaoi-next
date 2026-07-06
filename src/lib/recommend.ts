import type { ResortSnapshot } from "./resort-data";

const VIS_SCORE = { excellent: 1, good: 0.75, moderate: 0.5, poor: 0.2 } as const;

/** Higher is better — rewards deep + fresh snow, open lifts and good visibility. */
export function scoreSnapshot({ conditions }: ResortSnapshot): number {
  const liftRatio = conditions.liftsTotal
    ? conditions.liftsOpen / conditions.liftsTotal
    : 0;
  return (
    conditions.snowBaseCm * 0.5 +
    conditions.freshSnowCm * 4 +
    liftRatio * 60 +
    VIS_SCORE[conditions.visibility] * 30 +
    (conditions.overall === "open" ? 20 : 0)
  );
}

/** The resort with the best conditions right now. */
export function bestSnapshot(snapshots: ResortSnapshot[]): ResortSnapshot {
  return snapshots.reduce((best, s) =>
    scoreSnapshot(s) > scoreSnapshot(best) ? s : best,
  );
}
