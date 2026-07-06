import type { Localized } from "@/data/types";
import { seededRandom } from "./seed";

export interface DailyForecast {
  date: string;
  code: number;
  tMax: number;
  tMin: number;
  snowfallCm: number;
}

export interface Weather {
  tempC: number;
  feelsLikeC: number;
  humidity: number;
  windKmh: number;
  code: number;
  /** today's snowfall, cm */
  freshSnowCm: number;
  daily: DailyForecast[];
  /** false when the live API was unreachable and we fell back to a model */
  isLive: boolean;
}

const BASE = "https://api.open-meteo.com/v1/forecast";

export async function fetchWeather(
  lat: number,
  lon: number,
  seedKey = `${lat},${lon}`,
): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,snowfall",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum",
    timezone: "auto",
    forecast_days: "6",
  });

  try {
    const res = await fetch(`${BASE}?${params.toString()}`, {
      // Cache live weather for 15 minutes (ISR).
      next: { revalidate: 900 },
      // Never let a slow upstream hang a page render.
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`weather ${res.status}`);
    const data = await res.json();
    const c = data.current;
    const d = data.daily;
    const times: string[] = d.time;

    return {
      tempC: Math.round(c.temperature_2m),
      feelsLikeC: Math.round(c.apparent_temperature),
      humidity: Math.round(c.relative_humidity_2m),
      windKmh: Math.round(c.wind_speed_10m),
      code: c.weather_code,
      freshSnowCm: Math.max(0, Math.round(d.snowfall_sum?.[0] ?? c.snowfall ?? 0)),
      daily: times.map((date, i) => ({
        date,
        code: d.weather_code[i],
        tMax: Math.round(d.temperature_2m_max[i]),
        tMin: Math.round(d.temperature_2m_min[i]),
        snowfallCm: Math.max(0, Math.round(d.snowfall_sum[i])),
      })),
      isLive: true,
    };
  } catch {
    return fallbackWeather(seedKey);
  }
}

/** Deterministic plausible winter weather when the API is unreachable. */
function fallbackWeather(seedKey: string): Weather {
  const rnd = seededRandom(`weather:${seedKey}`);
  const codes = [0, 2, 3, 71, 73, 75, 85];
  const tempC = -14 + Math.round(rnd() * 12);
  const daily: DailyForecast[] = Array.from({ length: 6 }, (_, i) => {
    const tMax = tempC + 2 + Math.round(rnd() * 4);
    const tMin = tempC - 3 - Math.round(rnd() * 4);
    return {
      date: `day-${i}`,
      code: codes[Math.floor(rnd() * codes.length)],
      tMax,
      tMin,
      snowfallCm: Math.round(rnd() * 14),
    };
  });
  return {
    tempC,
    feelsLikeC: tempC - Math.round(rnd() * 4),
    humidity: 60 + Math.round(rnd() * 30),
    windKmh: 5 + Math.round(rnd() * 35),
    code: daily[0].code,
    freshSnowCm: daily[0].snowfallCm,
    daily,
    isLive: false,
  };
}

export type WeatherKind =
  | "clear"
  | "partly"
  | "cloudy"
  | "fog"
  | "rain"
  | "snow"
  | "thunder";

export function weatherKind(code: number): WeatherKind {
  if (code <= 1) return "clear";
  if (code === 2) return "partly";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 95) return "thunder";
  return "cloudy";
}

export const weatherLabels: Record<WeatherKind, Localized> = {
  clear: { en: "Clear", ka: "მზიანი" },
  partly: { en: "Partly cloudy", ka: "ნაწილობრივ მოღრუბლული" },
  cloudy: { en: "Cloudy", ka: "მოღრუბლული" },
  fog: { en: "Fog", ka: "ნისლი" },
  rain: { en: "Rain", ka: "წვიმა" },
  snow: { en: "Snowing", ka: "თოვს" },
  thunder: { en: "Storm", ka: "ჭექა-ქუხილი" },
};
