# Events Around

A React Native mobile app that aggregates nearby events from Yelp, Ticketmaster, and Foursquare and displays them in a categorized list.

## Features

- **Multi-source event aggregation** — Fetches and normalizes event data from three mock API providers into a unified format
- **Categorized event list** — Events grouped by category with section headers
- **Event cards** — Reusable card component with image, date, location, description, and source label
- **Event details** — Dedicated screen with full event info and source-specific pricing
- **Pull-to-refresh** — Refresh the event list from the home screen
- **Loading, error, and empty states** — Graceful UI feedback across the app
- **Stack navigation** — Navigate from the home list to event details and back

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React Native 0.79 |
| Language | TypeScript |
| Styling | [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native) |
| State management | [MobX](https://mobx.js.org/) with `mobx-react-lite` |
| Navigation | React Navigation (stack navigator) |
| Date formatting | [dayjs](https://day.js.org/) |
| Testing | Jest |

## Getting Started

### Prerequisites

- Node.js >= 18
- Yarn (recommended) or npm
- Xcode (iOS) or Android Studio (Android)

### Install and run

```bash
# Install dependencies
yarn

# Start Metro
yarn start

# Run on iOS
yarn ios

# Run on Android
yarn android
```

### Run tests

```bash
yarn test
```

## Project Structure

```
src/
├── components/
│   ├── AutoHeightImage/   # Image component that adapts to aspect ratio
│   ├── Event/             # Event card component
│   └── EventList/         # SectionList with pull-to-refresh
├── screens/
│   ├── HomeScreen.tsx     # Main event list
│   └── EventDetailsScreen.tsx
├── services/
│   └── apiService.ts      # Fetches and aggregates mock API data
├── stores/
│   └── eventStore.ts      # MobX store for events state
├── types/
│   ├── event.ts           # Event types and API response shapes
│   └── navigation.ts      # Navigation param types
└── utils/
    ├── apiService.ts      # Response mappers (Yelp, Ticketmaster, Foursquare)
    ├── date.ts            # Date/time formatting
    └── number.ts          # Price formatting

mock-data/                 # Mock JSON responses for each provider
__tests__/                 # Unit tests for stores, services, and utils
```

## Architecture

### Data flow

1. `HomeScreen` triggers `eventStore.fetchEvents()` on mount.
2. `apiService.getEvents()` loads mock JSON from Yelp, Ticketmaster, and Foursquare, maps each response to a shared `Event` type, and returns the combined list.
3. `eventStore` holds events, loading, and error state. The `eventsByCategory` computed property groups events for the section list.
4. `EventList` and `EventDetailsScreen` are wrapped with MobX `observer` and react to store changes.

### Unified event model

Each provider has a distinct API shape. Mapper functions in `src/utils/apiService.ts` transform provider-specific responses into a common `Event` interface, with source-specific fields for pricing:

- **Yelp** — `estimatedCost`
- **Foursquare** — `price`
- **Ticketmaster** — `priceRanges`

### Navigation

Stack navigator with two screens:

- **Home** — Event list grouped by category
- **Details** — Receives `id` and `source` params to look up the selected event from the store

## Mock Data

Event data is served from static JSON files in `mock-data/` to avoid requiring real API keys:

- `yelp.json`
- `ticketmaster.json`
- `foursquare.json`

The API service simulates network latency with a 1-second delay.

## Possible Enhancements

These were listed as optional in the original spec and are not yet implemented:

- Location parameter handling for APIs that accept lat/long, zip, or city
- Embedded map on the event details screen
- Internationalization / localization
- Add event to device calendar
- Favorites with local storage persistence
