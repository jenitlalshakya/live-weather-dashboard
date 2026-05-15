# Real-Time Weather Dashboard - Specification

## 1. Project Overview
- **Project Name**: Live Weather Dashboard
- **Type**: Next.js Web Application (App Router)
- **Core Functionality**: Real-time weather dashboard with current conditions, hourly/7-day forecasts, city search, and geolocation support
- **Target Users**: General public seeking weather information

## 2. UI/UX Specification

### Layout Structure
- **Header**: Search bar, location detector, dark/light mode toggle
- **Main Grid**:
  - Current Weather Card (large, prominent)
  - Hourly Forecast Section
  - 7-Day Forecast Section
  - Weather Details (humidity, wind, pressure, UV)
  - Charts Section (temperature graph, rain probability)

### Responsive Breakpoints
- **Mobile** (<640px): Single column, stacked cards
- **Tablet** (640-1024px): 2-column grid
- **Desktop** (>1024px): Full dashboard with sidebar details

### Visual Design

#### Color Palette
- **Light Mode**:
  - Background: `#f0f4f8` (soft blue-gray)
  - Card Background: `rgba(255, 255, 255, 0.8)` (glass effect)
  - Primary Text: `#1e293b`
  - Secondary Text: `#64748b`
  - Accent: `#3b82f6` (blue)
  - Highlight: `#f59e0b` (amber for sun/temp)

- **Dark Mode**:
  - Background: `#0f172a` (dark blue)
  - Card Background: `rgba(30, 41, 59, 0.8)`
  - Primary Text: `#f1f5f9`
  - Secondary Text: `#94a3b8`
  - Accent: `#60a5fa`
  - Highlight: `#fbbf24`

#### Typography
- **Font Family**: System UI / sans-serif
- **Headings**:
  - H1: 2.5rem (40px), bold, for temperature display
  - H2: 1.5rem (24px), semibold, for section titles
  - H3: 1.125rem (18px), medium, for card titles
- **Body**: 1rem (16px), regular
- **Small**: 0.875rem (14px), for details

#### Spacing System
- **Base unit**: 4px
- **Card padding**: 24px
- **Card gap**: 16px
- **Section gap**: 24px

#### Visual Effects
- **Glassmorphism**: `backdrop-filter: blur(12px)` on cards
- **Shadows**: `0 4px 24px rgba(0, 0, 0, 0.1)` for cards
- **Border radius**: 16px for cards, 8px for buttons
- **Animations**: Fade-in on load (300ms), hover scale (1.02)

### Components

#### Search Bar
- Rounded input with search icon
- Autocomplete dropdown for city suggestions
- States: default, focused, loading, error

#### Current Weather Card
- Large temperature display
- Weather condition icon (animated)
- "Feels like" temperature
- Location name with flag

#### Weather Detail Cards
- Humidity (water drop icon)
- Wind Speed (wind icon)
- Pressure (gauge icon)
- UV Index (sun icon)
- Sunrise/Sunset (sunrise/sunset icons)

#### Hourly Forecast
- Horizontal scrollable list
- Time, icon, temperature for each hour

#### 7-Day Forecast
- Vertical list with day name, icon, high/low temps

#### Charts (Recharts)
- Line chart for hourly temperature
- Bar chart for rain probability

#### Loading Skeleton
- Animated shimmer effect on cards while loading

#### Error State
- Error icon with message and retry button

## 3. Functionality Specification

### Core Features

1. **City Search**
   - Input field with autocomplete
   - Uses Open-Meteo Geocoding API
   - Shows top 5 matching cities
   - Click to select and fetch weather

2. **Geolocation**
   - "Use My Location" button
   - Uses browser Geolocation API
   - Requests permission on click
   - Fallback to default city (Kathmandu) on error

3. **Current Weather**
   - Temperature (Celsius)
   - Weather condition code
   - Humidity
   - Wind speed
   - Pressure
   - UV Index

4. **Hourly Forecast**
   - Next 24 hours
   - Hour, temperature, weather icon, precipitation

5. **7-Day Forecast**
   - Day name, weather icon, high/low temp
   - Precipitation probability

6. **Charts**
   - 24-hour temperature curve
   - Rain probability bars

7. **Dark/Light Mode**
   - Toggle button in header
   - Persists in localStorage
   - Respects system preference initially

### API Integration
- **Open-Meteo Weather API**: `https://api.open-meteo.com/v1/forecast`
- **Open-Meteo Geocoding API**: `https://geocoding-api.open-meteo.com/v1/search`

### Data Handling
- Fetch weather data on location change
- Auto-refresh every 10 minutes
- Cache last fetched data in state

### Edge Cases
- Invalid city name: Show error message
- Geolocation denied: Show default city
- Network error: Show retry button
- API rate limit: Show cached data with timestamp

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Glassmorphism cards with blur effect visible
- [ ] Smooth theme toggle transition
- [ ] Responsive layout works on mobile/tablet/desktop
- [ ] Weather icons display correctly
- [ ] Charts render with proper data
- [ ] Loading skeletons appear during fetch
- [ ] Error state displays on failure

### Functional Checkpoints
- [ ] City search returns and displays results
- [ ] Geolocation works and fetches local weather
- [ ] Current weather data displays correctly
- [ ] Hourly forecast shows next 24 hours
- [ ] 7-day forecast shows upcoming days
- [ ] Charts display temperature and rain data
- [ ] Dark/light mode toggles correctly
- [ ] Theme persists across page refresh

### Technical Checkpoints
- [ ] No TypeScript errors
- [ ] No console errors in browser
- [ ] Build completes successfully
- [ ] Proper folder structure maintained
- [ ] Server and client components used correctly