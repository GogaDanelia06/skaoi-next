"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import type { OpenStatus } from "@/data/types";

export type MapPoint = {
  slug: string;
  name: string;
  lat: number;
  lon: number;
  accent: string;
  status: OpenStatus;
  temp: number;
};

const LON0 = 40.0;
const LON1 = 46.8;
const LAT0 = 43.7;
const LAT1 = 41.0;
const VBW = 1000;
const VBH = 520;

function project(lat: number, lon: number) {
  const x = 40 + ((lon - LON0) / (LON1 - LON0)) * 920;
  const y = 60 + ((LAT0 - lat) / (LAT0 - LAT1)) * 400;
  return { x, y };
}

// Stylised Georgia landmass (Black Sea to the west).
const LAND =
  "M250 150 C350 90 500 100 650 120 C780 135 900 140 945 190 C965 245 930 300 880 332 C760 384 620 402 500 405 C400 408 320 400 270 380 C210 356 178 322 190 276 C150 262 120 250 150 214 C176 180 215 166 250 150 Z";

export function GeorgiaMap({ points }: { points: MapPoint[] }) {
  const router = useRouter();
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-surface/40 p-2 sm:p-4">
      <svg
        viewBox={`0 0 ${VBW} ${VBH}`}
        className="h-auto w-full"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        <path
          d={LAND}
          fill="var(--map-land)"
          stroke="var(--map-land-line)"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {points.map((p) => {
          const { x, y } = project(p.lat, p.lon);
          const isActive = active === p.slug;
          const open = p.status === "open";
          return (
            <g
              key={p.slug}
              transform={`translate(${x} ${y})`}
              className="cursor-pointer"
              onMouseEnter={() => setActive(p.slug)}
              onMouseLeave={() => setActive(null)}
              onClick={() => router.push(`/resorts/${p.slug}`)}
            >
              {open && (
                <circle
                  r="9"
                  fill={p.accent}
                  opacity="0.5"
                  className="animate-ping"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                />
              )}
              <circle
                r={isActive ? 11 : 8}
                fill={p.accent}
                stroke="var(--color-bg)"
                strokeWidth="3"
                style={{ transition: "r .15s" }}
              />
              <circle r="3" fill="#fff" />
              <text
                y="30"
                textAnchor="middle"
                fontSize="15"
                fontWeight="700"
                fill="var(--color-fg)"
                stroke="var(--color-bg)"
                strokeWidth="4"
                paintOrder="stroke"
              >
                {p.name}
                {isActive ? ` · ${p.temp}°` : ""}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
