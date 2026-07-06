import { resorts, getResort } from "@/data/resorts";
import { fetchWeather } from "./weather";
import { getConditions } from "./conditions";
import type { Resort } from "@/data/types";
import type { Weather } from "./weather";
import type { ResortConditions } from "./conditions";

export interface ResortSnapshot {
  resort: Resort;
  weather: Weather;
  conditions: ResortConditions;
}

export async function getResortSnapshot(
  slug: string,
): Promise<ResortSnapshot | null> {
  const resort = getResort(slug);
  if (!resort) return null;
  const weather = await fetchWeather(
    resort.coords.lat,
    resort.coords.lon,
    resort.slug,
  );
  return { resort, weather, conditions: getConditions(resort, weather) };
}

export async function getAllSnapshots(): Promise<ResortSnapshot[]> {
  return Promise.all(
    resorts.map(async (resort) => {
      const weather = await fetchWeather(
        resort.coords.lat,
        resort.coords.lon,
        resort.slug,
      );
      return { resort, weather, conditions: getConditions(resort, weather) };
    }),
  );
}
