'use client';

import {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  className?: string;
  size?: number;
}

const iconMap: Record<string, LucideIcon> = {
  sun: Sun,
  moon: Moon,
  cloud: Cloud,
  'sun-cloud': CloudSun,
  'cloud-moon': CloudMoon,
  'cloud-fog': CloudFog,
  'cloud-drizzle': CloudDrizzle,
  'cloud-rain': CloudRain,
  'cloud-snow': CloudSnow,
  'cloud-lightning': CloudLightning,
};

function getIconName(code: number, isDay: boolean = true): string {
  const map: Record<number, string> = {
    0: isDay ? 'sun' : 'moon',
    1: isDay ? 'sun' : 'moon',
    2: isDay ? 'sun-cloud' : 'cloud-moon',
    3: 'cloud',
    45: 'cloud-fog',
    48: 'cloud-fog',
    51: 'cloud-drizzle',
    53: 'cloud-drizzle',
    55: 'cloud-drizzle',
    61: 'cloud-rain',
    63: 'cloud-rain',
    65: 'cloud-rain',
    71: 'cloud-snow',
    73: 'cloud-snow',
    75: 'cloud-snow',
    77: 'cloud-snow',
    80: 'cloud-rain',
    81: 'cloud-rain',
    82: 'cloud-rain',
    85: 'cloud-snow',
    86: 'cloud-snow',
    95: 'cloud-lightning',
    96: 'cloud-lightning',
    99: 'cloud-lightning',
  };
  return map[code] || 'cloud';
}

export function WeatherIcon({ code, isDay = true, className, size = 24 }: WeatherIconProps) {
  const iconName = getIconName(code, isDay);
  const Icon = iconMap[iconName] || Cloud;

  return <Icon className={cn(className)} size={size} />;
}

export function WeatherIconLarge({ code, isDay = true, className }: WeatherIconProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center',
        'text-amber-500 dark:text-amber-400',
        className
      )}
    >
      <WeatherIcon code={code} isDay={isDay} size={80} />
    </div>
  );
}