# FlightTracker — Architecture Overview

This document summarizes the app structure, runtime roles, and key files so you can reason about local runs and static exports.

- Framework: Next.js 16 (App Router)
- Runtime modes:
  - Full Next server (recommended): supports server components and API routes.
  - Static export (for GitHub Pages): `next export` produces `out/` static files; server routes won't run.

Folder map (important files)

- `src/app/`
  - `layout.jsx` — root layout using Google fonts and global styles.
  - `page.jsx` — home page with `FlightSearch` component.
  - `map/page.jsx` — interactive map page (client-only) with static SVG overlays.
  - `api/flights/route.js` — server API route `GET /api/flights` that returns mock or generated flight data (server runtime required).

- `src/components/`
  - `FlightSearch.jsx` — search UI that fetches `/api/flights` and now falls back to `public/mock/flights.json` or a client-side deterministic generator (static-safe).
  - `FlightCard.jsx` — presentational flight card component.

- `public/` — static assets. `public/mock/flights.json` is used as fallback for static deployments.

- `next.config.mjs` — configured with `output: 'export'` to enable `next export` static builds.

- `package.json` — scripts:
  - `dev` — run Next dev server
  - `build` — build Next app
  - `export` — build + export static `out/` directory
  - `deploy:gh` — publish `out/` to GitHub Pages via `gh-pages`

Design notes / suggestions

- Recommended deployment: Vercel or Netlify for full App Router + API route support.
- GitHub Pages: use static export with the `public/mock/flights.json` fallback and client-side generator for search. Some App Router/server-only features may not export; test `next export` locally.
- If you need dynamic server functionality on GH Pages, host the API separately (e.g., serverless function) and point client fetches to that endpoint.
