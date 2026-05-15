'use client';

import { useCallback, useState } from 'react';
import { Header } from '@/components/weather/Header';
import { CurrentWeather } from '@/components/weather/CurrentWeather';
import { HourlyForecast } from '@/components/weather/HourlyForecast';
import { DailyForecast } from '@/components/weather/DailyForecast';
import { WeatherDetails } from '@/components/weather/WeatherDetails';
import { TemperatureChart } from '@/components/weather/TemperatureChart';
import { RainChart } from '@/components/weather/RainChart';
import { ErrorState } from '@/components/weather/ErrorState';
import {
  WeatherCardSkeleton,
  HourlySkeleton,
  DailySkeleton,
  DetailsSkeleton,
  ChartSkeleton,
} from '@/components/ui/Skeleton';
import { useWeather } from '@/hooks/useWeather';
import { useGeolocation } from '@/hooks/useGeolocation';
import { searchCities } from '@/lib/weather-api';
import { GeocodingResult } from '@/types/weather';

export default function Home() {
  const [searchResults, setSearchResults] = useState<GeocodingResult[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const {
    weather,
    loading,
    error,
    setLocation,
    refresh,
  } = useWeather();

  const REVERSE_GEOCODE = process.env.NEXT_PUBLIC_REVERSE_GEOCODE!;

  const handleLocationFound = useCallback(async (lat: number, lon: number) => {
    try {
      const response = await fetch(
        `${REVERSE_GEOCODE}?lat=${lat}&lon=${lon}&format=json`,
        { headers: { 'User-Agent': 'LiveWeatherDashboard/1.0' } }
      );
      const data = await response.json();
      if (data.address) {
        const city = data.address.city || data.address.town || data.address.village || data.address.county || 'Current Location';
        const country = data.address.country || '';
        setLocation(lat, lon, `Current Location (${city})`, country);
      } else {
        setLocation(lat, lon, 'Current Location', '');
      }
    } catch {
      setLocation(lat, lon, 'Current Location', '');
    }
  }, [setLocation]);

  const { state: geoState, getLocation } = useGeolocation(handleLocationFound);

  const handleSearch = useCallback(async (query: string) => {
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }
    setSearchLoading(true);
    try {
      const results = await searchCities(query);
      setSearchResults(results);
    } catch (err) {
      console.error('Search failed:', err);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  }, []);

  const handleSelect = useCallback((result: GeocodingResult) => {
    setLocation(result.latitude, result.longitude, result.name, result.country);
  }, [setLocation]);

  const handleGeolocation = useCallback(() => {
    getLocation();
  }, [getLocation]);

  if (error && !weather) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header
          onSearch={handleSearch}
          onSelect={handleSelect}
          results={searchResults}
          searchLoading={searchLoading}
          onGeolocation={handleGeolocation}
          geolocationLoading={geoState.loading}
        />
        <main className="flex-1 flex items-center justify-center p-4">
          <ErrorState message={error} onRetry={refresh} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        onSearch={handleSearch}
        onSelect={handleSelect}
        results={searchResults}
        searchLoading={searchLoading}
        onGeolocation={handleGeolocation}
        geolocationLoading={geoState.loading}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {loading && !weather ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <WeatherCardSkeleton />
            </div>
            <div className="md:col-span-2">
              <DetailsSkeleton />
            </div>
            <div className="md:col-span-2">
              <HourlySkeleton />
            </div>
            <div className="md:col-span-2">
              <DailySkeleton />
            </div>
            <div className="md:col-span-2">
              <ChartSkeleton />
            </div>
            <div className="md:col-span-2">
              <ChartSkeleton />
            </div>
          </div>
        ) : weather ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
            <CurrentWeather
              current={weather.current}
              locationName={weather.location.name}
              country={weather.location.country}
            />
            <WeatherDetails
              current={weather.current}
              sunrise={weather.daily[0]?.sunrise || ''}
              sunset={weather.daily[0]?.sunset || ''}
            />
            <HourlyForecast
              hourly={weather.hourly}
              isDay={weather.current.isDay}
            />
            <DailyForecast
              daily={weather.daily}
              isDay={weather.current.isDay}
            />
            <TemperatureChart hourly={weather.hourly} />
            <RainChart hourly={weather.hourly} />
          </div>
        ) : null}

        {error && weather && (
          <div className="fixed bottom-4 right-4">
            <ErrorState message={error} onRetry={refresh} />
          </div>
        )}
      </main>

      {geoState.error && (
        <div className="fixed bottom-4 left-4 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 px-4 py-2 rounded-lg text-sm">
          {geoState.error}
        </div>
      )}
    </div>
  );
}