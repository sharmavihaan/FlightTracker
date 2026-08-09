# Running FlightTracker Locally

Prerequisites

- Node.js LTS (>=18 recommended) and npm. Install from https://nodejs.org and open a new terminal after installation.

Basic steps

```powershell
cd "c:\Users\sharm\source\FlightTracker"
npm install
npm run dev
```
Open http://localhost:3000

Production build

```powershell
npm run build
npm run start
```

Static export (for GitHub Pages)

1. Produce static export:
```powershell
npm run export
```
This builds and creates an `out/` directory.

2. Deploy `out/` to GitHub Pages (project includes `deploy:gh`):
```powershell
npm run deploy:gh
```

Troubleshooting (Windows)

- `npm` not found: reinstall Node.js LTS and ensure it's added to PATH; then open a new PowerShell window.
- `next export` fails: some App Router features or server-only modules may prevent static export. Recommended options:
  - Deploy to Vercel/Netlify (supports server-side features).
  - Convert problematic pages/components to client-safe/static patterns.

Verifying export locally

You can serve the `out/` folder locally to verify the static site using a simple static server (install `serve` globally or use Python):

```powershell
# with npx
npx serve out
# or with Python 3
python -m http.server 5000 --directory out
```
Open http://localhost:5000 (or the port shown).

Notes about API behavior

- When running in Next server mode (`npm run dev` or `npm run start`), the `GET /api/flights` route is available and used by `FlightSearch`.
- When using the static export, `FlightSearch` falls back to `/mock/flights.json` and a client-side deterministic generator so search remains functional without server routes.
