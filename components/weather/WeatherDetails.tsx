'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { CurrentWeather } from '@/types/weather';
import {
  Droplets,
  Wind,
  Gauge,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react';

interface WeatherDetailsProps {
  current: CurrentWeather;
  sunrise: string;
  sunset: string;
}

interface DetailItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function DetailItem({ icon, label, value }: DetailItemProps) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
      <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
        {icon}
      </div>
      <div>
        <p className="text-xs text-slate-500 dark:text-slate-500">{label}</p>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{value}</p>
      </div>
    </div>
  );
}

function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}

export function WeatherDetails({ current, sunrise, sunset }: WeatherDetailsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weather Details</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          <DetailItem
            icon={<Droplets size={20} />}
            label="Humidity"
            value={`${current.humidity}%`}
          />
          <DetailItem
            icon={<Wind size={20} />}
            label="Wind Speed"
            value={`${current.windSpeed} km/h`}
          />
          <DetailItem
            icon={<Gauge size={20} />}
            label="Pressure"
            value={`${current.pressure} hPa`}
          />
          <DetailItem
            icon={<Sun size={20} />}
            label="UV Index"
            value={current.uvIndex.toString()}
          />
          <DetailItem
            icon={<Sunrise size={20} />}
            label="Sunrise"
            value={formatTime(sunrise)}
          />
          <DetailItem
            icon={<Sunset size={20} />}
            label="Sunset"
            value={formatTime(sunset)}
          />
        </div>
      </CardContent>
    </Card>
  );
}