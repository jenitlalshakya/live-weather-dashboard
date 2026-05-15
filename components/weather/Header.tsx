'use client';

import { SearchBar } from '@/components/weather/SearchBar';
import { useTheme } from '@/hooks/useTheme';
import { Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GeocodingResult } from '@/types/weather';

interface HeaderProps {
  onSearch: (query: string) => Promise<void>;
  onSelect: (result: GeocodingResult) => void;
  results: GeocodingResult[];
  searchLoading: boolean;
  onGeolocation: () => void;
  geolocationLoading: boolean;
}

export function Header({
  onSearch,
  onSelect,
  results,
  searchLoading,
  onGeolocation,
  geolocationLoading,
}: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            Live Weather
          </h1>

          <div className="flex items-center gap-4">
            <SearchBar
              onSearch={onSearch}
              onSelect={onSelect}
              results={results}
              loading={searchLoading}
              onGeolocation={onGeolocation}
              geolocationLoading={geolocationLoading}
            />

            <button
              onClick={toggleTheme}
              className={cn(
                'p-3 rounded-xl transition-all duration-200',
                'bg-slate-100 dark:bg-slate-800',
                'hover:bg-slate-200 dark:hover:bg-slate-700',
                'text-slate-600 dark:text-slate-400'
              )}
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}