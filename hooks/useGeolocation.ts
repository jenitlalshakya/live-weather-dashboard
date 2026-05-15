'use client';

import { useState, useCallback } from 'react';

interface GeolocationState {
  loading: boolean;
  error: string | null;
  coordinates: { lat: number; lon: number } | null;
}

interface UseGeolocationReturn {
  state: GeolocationState;
  getLocation: () => void;
}

export function useGeolocation(onLocationFound: (lat: number, lon: number) => void): UseGeolocationReturn {
  const [state, setState] = useState<GeolocationState>({
    loading: false,
    error: null,
    coordinates: null,
  });

  const getLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setState((prev) => ({ ...prev, error: 'Geolocation is not supported by your browser' }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({ loading: false, error: null, coordinates: null });
        onLocationFound(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        let errorMessage = 'Unable to retrieve your location';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location permission denied. Please enable location access.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out.';
            break;
        }
        setState({ loading: false, error: errorMessage, coordinates: null });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [onLocationFound]);

  return { state, getLocation };
}