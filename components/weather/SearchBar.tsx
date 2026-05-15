'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GeocodingResult } from '@/types/weather';

interface SearchBarProps {
  onSearch: (query: string) => Promise<void>;
  onSelect: (result: GeocodingResult) => void;
  results: GeocodingResult[];
  loading: boolean;
  onGeolocation: () => void;
  geolocationLoading: boolean;
}

export function SearchBar({
  onSearch,
  onSelect,
  results,
  loading,
  onGeolocation,
  geolocationLoading,
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    if (value.length >= 2) {
      await onSearch(value);
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  };

  const handleSelect = (result: GeocodingResult) => {
    onSelect(result);
    setQuery(result.name);
    setShowResults(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Search city..."
            className={cn(
              'w-full pl-10 pr-4 py-3 rounded-xl',
              'bg-white/90 dark:bg-slate-800/90',
              'border border-slate-200 dark:border-slate-700',
              'text-slate-800 dark:text-slate-200',
              'placeholder:text-slate-400',
              'focus:outline-none focus:ring-2 focus:ring-amber-500/50',
              'transition-all duration-200'
            )}
          />
          {loading && (
            <Loader2
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 animate-spin"
            />
          )}
        </div>

        <button
          onClick={onGeolocation}
          disabled={geolocationLoading}
          className={cn(
            'p-3 rounded-xl',
            'bg-amber-500 hover:bg-amber-600',
            'text-white transition-colors duration-200',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
          title="Use my location"
        >
          {geolocationLoading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <MapPin size={18} />
          )}
        </button>
      </div>

      {showResults && results.length > 0 && (
        <div
          className={cn(
            'absolute top-full mt-2 w-full',
            'bg-white dark:bg-slate-800',
            'rounded-xl shadow-xl shadow-black/10',
            'border border-slate-200 dark:border-slate-700',
            'overflow-hidden z-50'
          )}
        >
          {results.map((result, index) => (
            <button
              key={index}
              onClick={() => handleSelect(result)}
              className={cn(
                'w-full px-4 py-3 text-left',
                'hover:bg-slate-100 dark:hover:bg-slate-700',
                'transition-colors duration-150',
                'flex items-center gap-3',
                'border-b border-slate-100 dark:border-slate-700 last:border-0'
              )}
            >
              <MapPin size={16} className="text-slate-400 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {result.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-500">
                  {[result.admin1, result.country].filter(Boolean).join(', ')}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}