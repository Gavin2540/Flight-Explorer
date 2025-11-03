# Flight Explorer

A modern flight tracking application built with React, TypeScript, and Tailwind CSS.

## Features
````markdown
# Flight Explorer

A modern flight tracking web application for searching and tracking flights. Built with React + TypeScript and styled using Tailwind CSS. The app supports searching by flight number or route, viewing flight details, and maintaining a small watchlist locally.

## Features (implemented)

- Search flights by flight number (e.g., AA123)
- Search flights by route (origin + destination)
- Filter results by status, airline substring (case-insensitive), and time range
- Clear filters and clear search options to restore the full list
- Flight details modal with departure/arrival information
- Watchlist with persistent storage (localStorage)
- Responsive layout and light/dark theme support
- Background video support (optional) with readable overlays in dark mode

## Tech Stack

- React 18+ with TypeScript
- Vite for bundling / dev server
- Tailwind CSS for styling
- Vitest + React Testing Library for unit tests
- Axios for API requests
- DayJS (or similar) for date formatting

## Project structure

```
flight-explorer/
├── public/               # Static assets (place video here)
├── src/
│   ├── components/       # React components (SearchForm, FlightList, etc.)
│   ├── services/         # API and storage services
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   ├── hooks/            # Custom React hooks
│   ├── __tests__/        # Test files
│   ├── App.tsx           # Main application component
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles
├── package.json
└── README.md
```

## Getting started (development)

1. Clone the repository:
```powershell
git clone <repository-url>
cd Flight_Explorer
```

2. Install dependencies:
```powershell
npm install
```

3. Environment variables

Create a `.env` file in the project root (Vite reads VITE_* variables):

```
VITE_API_BASE_URL=https://flight-explorer-api.codewalnut.com
```

If you don't have a real API, the app includes a fallback/mock response so it will still function.

4. (Optional) Add the background video

If you want the full-background video effect, place your MP4 file in `public/video-background/` and name it `142647-780599383_large.mp4` (or update the path in `src/App.tsx`). The app expects the file at:

```
public/video-background/142647-780599383_large.mp4
```

5. Start the dev server:
```powershell
npm run dev
```

## Available scripts

- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm run preview` - Preview built site
- `npm test` - Run unit tests (Vitest)
- `npm run lint` - Run linter

## Testing

Unit and component tests are written with Vitest and React Testing Library.

```powershell
# Run all tests once
npm test

# Watch mode
npm test -- --watch
```

If tests fail after changes, run them locally to see details and update expectations or mock data accordingly.

## API setup / Integration

- Base URL: controlled via `VITE_API_BASE_URL`
- Typical endpoint used: `/api/flights`
- No authentication is required for the public demo endpoint
- The application will fall back to in-repo mock/sample data when the API is unavailable

If you host your own API, point `VITE_API_BASE_URL` to your server and ensure the `/api/flights` endpoint returns JSON in the expected shape (see `src/types/flight.ts` for the data contract).

## Assumptions & decisions

- The app assumes flight times in the API are ISO strings; date parsing uses the browser/DayJS.
- Airline filtering is substring-based and case-insensitive for usability.
- Route search requires both origin and destination codes to avoid accidental broad matches.
- Watchlist is stored in `localStorage` and scoped to the browser; no server-side persistence is implemented yet.
- The background video is optional — if the file is not present in `public/video-background/` the app will continue to function with a subtle overlay instead.
- Dark mode is implemented via Tailwind `dark:` classes and a small custom hook; components use semi-transparent panels and backdrop blur to remain readable over the video.

## Troubleshooting

- If the app shows no flights, check your `VITE_API_BASE_URL` and network tab. The app should show mock data when the API is unreachable.
- If the video doesn't show, ensure the file exists at `public/video-background/142647-780599383_large.mp4`.
- If dark mode styles look off, clear localStorage or check for any custom theme overrides.

## Contributing

1. Fork the repository
2. Create a branch `feat/my-feature`
3. Open a PR with a clear description and related tests

## Notes / Next steps

- Improve accessibility (keyboard focus, ARIA labels) for interactive components
- Add server-side persistence for the watchlist
- Add pagination or server-side filtering for large datasets
- Add e2e tests (Cypress / Playwright) for major flows

````