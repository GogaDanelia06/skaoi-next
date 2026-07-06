"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { Trail, Lift, OpenStatus, Difficulty } from "@/data/types";
import { difficultyMeta, difficultyOrder, statusMeta } from "@/lib/ski";
import { pick } from "@/lib/content";
import { hashString, mulberry32 } from "@/lib/seed";
import { cn } from "@/lib/utils";

const W = 1000;
const H = 600;
const BASE_Y = 500;

type Point = { x: number; y: number };

function makeRidge(
  rnd: () => number,
  count: number,
  peakY: number,
  sideY: number,
): Point[] {
  return Array.from({ length: count }, (_, i) => {
    const x = (i / (count - 1)) * W;
    const hump = Math.sin((i / (count - 1)) * Math.PI);
    const y = sideY - hump * (sideY - peakY) - (rnd() - 0.5) * 44;
    return { x, y: Math.max(36, y) };
  });
}

function ridgeArea(pts: Point[]): string {
  return (
    `M0 ${H} L${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} ` +
    pts
      .slice(1)
      .map((p) => `L${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ") +
    ` L${W} ${H} Z`
  );
}

function ridgeLine(pts: Point[]): string {
  return (
    `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} ` +
    pts
      .slice(1)
      .map((p) => `L${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ")
  );
}

function yAt(pts: Point[], x: number): number {
  for (let i = 1; i < pts.length; i++) {
    if (x <= pts[i].x) {
      const a = pts[i - 1];
      const b = pts[i];
      const t = (x - a.x) / (b.x - a.x || 1);
      return a.y + (b.y - a.y) * t;
    }
  }
  return pts[pts.length - 1].y;
}

function cubic(p0: number, p1: number, p2: number, p3: number, t: number) {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

export function TrailMap({
  seed,
  trails,
  lifts,
  trailStatuses,
  liftStatuses,
}: {
  seed: string;
  trails: Trail[];
  lifts: Lift[];
  trailStatuses: Record<string, OpenStatus>;
  liftStatuses: Record<string, OpenStatus>;
}) {
  const locale = useLocale();
  const t = useTranslations("resort");
  const [active, setActive] = useState<string | null>(null);
  const uid = seed.replace(/[^a-z0-9]/gi, "");

  const geo = useMemo(() => {
    const rnd = mulberry32(hashString(`map:${seed}`));
    const back = makeRidge(rnd, 6, 70, 190);
    const front = makeRidge(rnd, 8, 150, 300);

    const n = trails.length;
    const trailGeo = trails.map((tr, i) => {
      const frac = (i + 0.5) / n;
      const sx = 120 + frac * (W - 240) + (rnd() - 0.5) * 40;
      const sy = yAt(front, sx) + 8;
      const ex = 120 + frac * (W - 240) + (rnd() - 0.5) * 150;
      const ey = BASE_Y - 6;
      const c1x = sx + (rnd() - 0.5) * 130;
      const c1y = sy + (ey - sy) * 0.34;
      const c2x = ex + (rnd() - 0.5) * 130;
      const c2y = sy + (ey - sy) * 0.72;
      const d = `M${sx.toFixed(1)} ${sy.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      const lx = cubic(sx, c1x, c2x, ex, 0.5);
      const ly = cubic(sy, c1y, c2y, ey, 0.5);
      return { trail: tr, d, sx, sy, lx, ly };
    });

    const m = Math.min(lifts.length, 6);
    const liftGeo = lifts.slice(0, m).map((lf, i) => {
      const bx = 170 + ((i + 0.5) / m) * (W - 340);
      const tx = bx + (rnd() - 0.5) * 70;
      const ty = yAt(front, tx) + 20;
      return { lift: lf, x1: bx, y1: BASE_Y - 6, x2: tx, y2: ty };
    });

    return {
      backArea: ridgeArea(back),
      frontArea: ridgeArea(front),
      frontLine: ridgeLine(front),
      trailGeo,
      liftGeo,
    };
  }, [seed, trails, lifts]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-surface to-bg">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
          <defs>
            <linearGradient id={`back-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--mtn-back)" />
              <stop offset="1" stopColor="var(--mtn-mid)" />
            </linearGradient>
            <linearGradient id={`front-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--mtn-mid)" />
              <stop offset="1" stopColor="var(--mtn-front)" />
            </linearGradient>
            <filter id={`glow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* mountains */}
          <path d={geo.backArea} fill={`url(#back-${uid})`} opacity="0.7" />
          <path d={geo.frontArea} fill={`url(#front-${uid})`} />
          <path
            d={geo.frontLine}
            fill="none"
            stroke="var(--mtn-snow)"
            strokeOpacity="0.25"
            strokeWidth="2"
          />

          {/* lifts */}
          {geo.liftGeo.map(({ lift, x1, y1, x2, y2 }) => {
            const open = liftStatuses[lift.id] === "open";
            return (
              <g key={lift.id} opacity={open ? 0.55 : 0.28}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="var(--color-muted)"
                  strokeWidth="1.5"
                  strokeDasharray="1 9"
                  strokeLinecap="round"
                />
                <circle cx={x1} cy={y1} r="3" fill="var(--color-muted)" />
                <circle cx={x2} cy={y2} r="3" fill="var(--color-muted)" />
              </g>
            );
          })}

          {/* trails */}
          {geo.trailGeo.map(({ trail, d, sx, sy }) => {
            const status = trailStatuses[trail.id];
            const color = difficultyMeta[trail.difficulty].color;
            const isActive = active === trail.id;
            const dim = active !== null && !isActive;
            const closed = status === "closed";
            return (
              <g
                key={trail.id}
                onMouseEnter={() => setActive(trail.id)}
                onMouseLeave={() => setActive(null)}
                onClick={() => setActive((a) => (a === trail.id ? null : trail.id))}
                className="cursor-pointer"
                style={{ transition: "opacity .2s", opacity: dim ? 0.25 : 1 }}
              >
                {/* fat invisible hit area */}
                <path d={d} fill="none" stroke="transparent" strokeWidth="20" />
                <path
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth={isActive ? 6 : 4}
                  strokeLinecap="round"
                  strokeDasharray={closed ? "3 8" : undefined}
                  opacity={closed ? 0.6 : 1}
                  filter={isActive ? `url(#glow-${uid})` : undefined}
                />
                <circle
                  cx={sx}
                  cy={sy}
                  r={isActive ? 6 : 4.5}
                  fill={color}
                  stroke="var(--color-bg)"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
        </svg>

        {/* hovered-run tooltip */}
        {active &&
          (() => {
            const g = geo.trailGeo.find((x) => x.trail.id === active);
            if (!g) return null;
            const status = trailStatuses[g.trail.id];
            return (
              <div
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full"
                style={{ left: `${(g.lx / W) * 100}%`, top: `${(g.ly / H) * 100}%` }}
              >
                <div className="mb-2 whitespace-nowrap rounded-xl bg-bg/90 px-3 py-2 text-center shadow-lg ring-1 ring-line backdrop-blur">
                  <div className="text-sm font-semibold text-fg">
                    {pick(g.trail.name, locale)}
                  </div>
                  <div className="mt-0.5 flex items-center justify-center gap-2 text-xs">
                    <span
                      className="inline-flex items-center gap-1"
                      style={{ color: difficultyMeta[g.trail.difficulty].color }}
                    >
                      ● {pick(difficultyMeta[g.trail.difficulty].label, locale)}
                    </span>
                    <span className={statusMeta[status].text}>
                      {pick(statusMeta[status].label, locale)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })()}

        <p className="absolute bottom-3 left-4 text-xs text-subtle">
          {t("hoverHint")}
        </p>
      </div>

      {/* run list / legend */}
      <div className="rounded-3xl border border-line bg-surface/40 p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {difficultyOrder.map((d: Difficulty) => (
            <span
              key={d}
              className="inline-flex items-center gap-1.5 text-xs text-muted"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: difficultyMeta[d].color }}
              />
              {pick(difficultyMeta[d].label, locale)}
            </span>
          ))}
        </div>
        <ul className="max-h-[420px] space-y-1 overflow-auto pr-1">
          {trails.map((tr) => {
            const status = trailStatuses[tr.id];
            const isActive = active === tr.id;
            return (
              <li key={tr.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(tr.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(tr.id)}
                  onBlur={() => setActive(null)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition",
                    isActive ? "bg-white/10" : "hover:bg-fg/5",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: difficultyMeta[tr.difficulty].color }}
                    />
                    <span className="truncate text-fg">
                      {pick(tr.name, locale)}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 text-xs font-medium",
                      statusMeta[status].text,
                    )}
                  >
                    {pick(statusMeta[status].label, locale)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
