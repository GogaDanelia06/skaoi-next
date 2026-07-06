import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudRain,
  CloudSnow,
  CloudLightning,
  type LucideProps,
} from "lucide-react";
import { weatherKind, type WeatherKind } from "@/lib/weather";

const icons: Record<WeatherKind, React.ComponentType<LucideProps>> = {
  clear: Sun,
  partly: CloudSun,
  cloudy: Cloud,
  fog: CloudFog,
  rain: CloudRain,
  snow: CloudSnow,
  thunder: CloudLightning,
};

export function WeatherIcon({
  code,
  className,
}: {
  code: number;
  className?: string;
}) {
  const Icon = icons[weatherKind(code)];
  return <Icon className={className} aria-hidden="true" />;
}
