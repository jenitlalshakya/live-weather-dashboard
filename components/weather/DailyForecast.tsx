'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { WeatherIcon } from '@/components/weather/WeatherIcon';
import { DailyData } from '@/types/weather';
import { formatDay } from '@/lib/weather-api';

interface DailyForecastProps {
  daily: DailyData[];
  isDay: boolean;
}

export function DailyForecast({ daily, isDay }: DailyForecastProps) {
  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader>
        <CardTitle>7-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {daily.map((day, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300 w-20">
                {formatDay(day.date)}
              </span>

              <WeatherIcon
                code={day.weatherCode}
                isDay={isDay}
                size={24}
                className="text-amber-500 dark:text-amber-400"
              />

              <div className="flex items-center gap-2 flex-1 justify-end">
                {day.precipitationProbability > 0 && (
                  <span className="text-xs text-blue-500 w-10 text-right">
                    {day.precipitationProbability}%
                  </span>
                )}
                <div className="flex items-center gap-2 w-24 justify-end">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {day.temperatureMax}°
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-500">
                    {day.temperatureMin}°
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}