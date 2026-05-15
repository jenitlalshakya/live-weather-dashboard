'use client';

import { useState, useEffect, useCallback } from 'react';
import { WeatherData, GeocodingResult } from '@/types/weather';
import { fetchWeather, searchCities } from '@/lib/weather-api';

interface UseWeatherReturn {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
  searchResults: GeocodingResult[];
  searchLoading: boolean;
  setLocation: (lat: number, lon: number, name: string, country: string) => void;
  searchCity: (query: string) => Promise<void>;
  clearSearch: () => void;
  refresh: () => Promise<void>;
}

const DEFAULT_LOCATION = {
  lat: 27.7172,
  lon: 85.3240,
  name: 'Kathmandu',
  country: 'Nepal',
};

export function useWeather(): UseWeatherReturn {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<GeocodingResult[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(DEFAULT_LOCATION);

  const fetchWeatherData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(
        currentLocation.lat,
        currentLocation.lon,
        currentLocation.name,
        currentLocation.country
      );
      setWeather(data);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentLocation]);

  useEffect(() => {
    fetchWeatherData();
    const interval = setInterval(fetchWeatherData, 600000);
    return () => clearInterval(interval);
  }, [fetchWeatherData]);

  const setLocation = useCallback((lat: number, lon: number, name: string, country: string) => {
    setCurrentLocation({ lat, lon, name, country });
  }, []);

  const searchCity = useCallback(async (query: string) => {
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

  const clearSearch = useCallback(() => {
    setSearchResults([]);
  }, []);

  const refresh = useCallback(async () => {
    await fetchWeatherData();
  }, [fetchWeatherData]);

  return {
    weather,
    loading,
    error,
    searchResults,
    searchLoading,
    setLocation,
    searchCity,
    clearSearch,
    refresh,
  };
}