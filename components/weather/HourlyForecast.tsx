'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { WeatherIcon } from '@/components/weather/WeatherIcon';
import { HourlyData, Location } from '@/types/weather';
import { formatTime } from '@/lib/weather-api';

interface HourlyForecastProps {
  hourly: HourlyData[];
  isDay: boolean;
}

export function HourlyForecast({ hourly, isDay }: HourlyForecastProps) {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Hourly Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {hourly.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 min-w-[60px] p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <span className="text-sm text-slate-600 dark:text-slate-400">
                {formatTime(item.time)}
              </span>
              <WeatherIcon
                code={item.weatherCode}
                isDay={isDay}
                size={28}
                className="text-amber-500 dark:text-amber-400"
              />
              <span className="text-base font-semibold text-slate-800 dark:text-slate-200">
                {item.temperature}°
              </span>
              {item.precipitation > 0 && (
                <span className="text-xs text-blue-500">{item.precipitation}%</span>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}