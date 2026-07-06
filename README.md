# Skaoi — Georgia Ski Hub

A bilingual (English / Georgian) web app for Georgia's four great ski resorts —
**Gudauri, Bakuriani, Goderdzi and Mestia** — rebuilt from a 2022 static
template into a modern Next.js application.

> This is a full rebuild of the original `Skaoi/` static site (Bootstrap +
> jQuery) into a data-driven, live, bilingual product.

## Features

- **🌨️ Live conditions** — real weather (temperature, wind, snowfall, 6-day
  forecast) pulled live from the free [Open-Meteo](https://open-meteo.com) API
  per resort, combined with a deterministic lift/piste operations model.
- **🗺️ Interactive trail map** — a procedurally generated SVG piste map per
  resort; runs coloured by difficulty, closed runs dashed, hover/tap-linked to
  a run list.
- **🎟️ Trip planner** — a multi-step booking flow (dates → resort → passes &
  gear → review) with live price calculation.
- **⚖️ Compare** — a side-by-side table of all four resorts (elevation,
  vertical, pistes, terrain mix, price, season, distance).
- **🏆 World Cup** — the 2023 FIS World Championships and event history, with a
  discipline filter.
- **🌐 Bilingual** — full English + Georgian via `next-intl`, with authentic
  Georgian content and a `Noto Sans Georgian` type stack.

## Tech

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4 (CSS-first `@theme` tokens)
- `next-intl` v4 for i18n routing (`/en`, `/ka`)
- Open-Meteo for live weather (no API key required)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000  → redirects to /en
npm run build    # production build
npm run start    # serve the production build
```

## Architecture notes (Next.js 16)

- **`src/proxy.ts`** — Next 16 renamed the `middleware` convention to `proxy`;
  the `next-intl` request handler lives here.
- **Async params** — `params` / `searchParams` are Promises in Next 16 and are
  awaited in every layout and page.
- **Data layer** — `src/data/` holds typed, bilingual resort/event content;
  `src/lib/` holds the weather fetch (`weather.ts`), the operations model
  (`conditions.ts`) and derived helpers. Weather is cached with ISR
  (`revalidate: 900`).
- **Content vs. UI strings** — UI chrome lives in `messages/{en,ka}.json`;
  domain content is co-located with the data as `{ en, ka }` objects and
  selected via `pick()`.

Resort photos are reused from the original project.
