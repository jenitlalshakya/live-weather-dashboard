'use client';

import { Card, CardContent } from '@/components/ui/Card';
import { WeatherIconLarge } from '@/components/weather/WeatherIcon';
import { getWeatherDescription } from '@/lib/weather-api';
import { CurrentWeather as CurrentWeatherType } from '@/types/weather';
import { MapPin } from 'lucide-react';

interface CurrentWeatherProps {
  current: CurrentWeatherType;
  locationName: string;
  country: string;
}

export function CurrentWeather({ current, locationName, country }: CurrentWeatherProps) {
  return (
    <Card className="col-span-full lg:col-span-2">
      <CardContent>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3">
            <WeatherIconLarge code={current.weatherCode} isDay={current.isDay} />
            <div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
                <MapPin size={16} />
                <span className="text-sm font-medium">
                  {locationName}, {country}
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-500 text-sm">
                {getWeatherDescription(current.weatherCode)}
              </p>
            </div>
          </div>

          <div className="text-center md:text-right">
            <div className="text-6xl md:text-7xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
              {current.temperature}°
            </div>
            <p className="text-slate-500 dark:text-slate-500 text-sm mt-1">
              Feels like {current.feelsLike}°
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}