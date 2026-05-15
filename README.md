# 🌤️ Live Weather Dashboard

A modern, real-time weather dashboard built with Next.js 16, featuring current conditions, hourly and daily forecasts, weather charts, and location search.

## Features

- **Current Weather** - Temperature, feels-like, humidity, wind speed, pressure, and UV index
- **Hourly Forecast** - 24-hour forecast with temperature and precipitation probability
- **7-Day Forecast** - Extended forecast with daily highs/lows and weather conditions
- **Interactive Charts** - Temperature and precipitation probability visualizations using Recharts
- **Location Search** - Search and select any city worldwide via Open-Meteo Geocoding API
- **Geolocation Support** - Auto-detect user's current location
- **Responsive Design** - Fully responsive layout optimized for all screen sizes
- **Dark/Light Theme** - System preference detection with smooth transitions
- **Loading States** - Skeleton loading components for better UX

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Weather Data**: [Open-Meteo API](https://open-meteo.com/)
- **Geocoding**: [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

## Installation

```bash
# Install pnpm if not already installed
npm install -g pnpm

# Install dependencies
pnpm install
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_BASE_URL=https://api.open-meteo.com/v1/forecast
NEXT_PUBLIC_GEO_URL=https://geocoding-api.open-meteo.com/v1/search
NEXT_PUBLIC_REVERSE_GEOCODE=https://nominatim.openstreetmap.org/reverse
```

## Running Locally

```bash
# Development server
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Folder Structure

```
live-weather/
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main dashboard page
├── components/
│   ├── ui/               # Reusable UI components
│   │   ├── Card.tsx
│   │   └── Skeleton.tsx
│   └── weather/          # Weather-specific components
│       ├── CurrentWeather.tsx
│       ├── DailyForecast.tsx
│       ├── Header.tsx
│       ├── HourlyForecast.tsx
│       ├── RainChart.tsx
│       ├── SearchBar.tsx
│       ├── TemperatureChart.tsx
│       ├── WeatherDetails.tsx
│       └── WeatherIcon.tsx
├── hooks/
│   ├── useGeolocation.ts
│   ├── useTheme.ts
│   └── useWeather.ts
├── lib/
│   ├── utils.ts
│   └── weather-api.ts
├── types/
│   └── weather.ts
└── package.json
```

## API Information

### Weather API (Open-Meteo)

- **Endpoint**: `https://api.open-meteo.com/v1/forecast`
- **Parameters**: temperature, humidity, wind speed, UV index, weather codes
- **Forecast**: 7-day hourly and daily forecasts
- **No API key required**

### Geocoding API (Open-Meteo)

- **Endpoint**: `https://geocoding-api.open-meteo.com/v1/search`
- **Parameters**: city name, country, language
- **No API key required**

### Reverse Geocoding (OpenStreetMap)

- **Endpoint**: `https://nominatim.openstreetmap.org/reverse`
- **Used for**: Converting coordinates to location names
- **Requires**: User-Agent header

## Deployment

### Vercel (Recommended)

1. Push your code to a GitHub repository
2. Import the project on [Vercel](https://vercel.com)
3. Add the environment variables in the Vercel dashboard
4. Deploy with a single click

### Environment Variables on Vercel

Add the following environment variables in your Vercel project settings:

- `NEXT_PUBLIC_BASE_URL` = `https://api.open-meteo.com/v1/forecast`
- `NEXT_PUBLIC_GEO_URL` = `https://geocoding-api.open-meteo.com/v1/search`
- `NEXT_PUBLIC_REVERSE_GEOCODE` = `https://nominatim.openstreetmap.org/reverse`

## Future Improvements

- [ ] Add weather alerts and notifications
- [ ] Implement unit preferences (C/F)
- [ ] Add more detailed hourly breakdown (48-hour forecast)
- [ ] Include air quality index
- [ ] Add weather animations and visual effects
- [ ] PWA support for offline functionality
- [ ] Multi-language support

## License

MIT