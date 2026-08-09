# FLIGHTX 📡 — High-Fidelity Flight Tracking Dashboard

[![GitHub Pages](https://github.com/sharmavihaan/FlightTracker/actions/workflows/deploy-gh-pages.yml/badge.svg)](https://github.com/sharmavihaan/FlightTracker/actions/workflows/deploy-gh-pages.yml)

Live demo: [https://sharmavihaan.github.io/FlightTracker/](https://sharmavihaan.github.io/FlightTracker/)

FLIGHTX is a professional, high-fidelity real-time flight tracking dashboard designed for an immersive orbital feed experience. Built with a futuristic dark-mode grid aesthetic, it features search intercepts, interactive radar maps, and custom algorithmic flight path generators.

Developed as a showcase portfolio project to demonstrate advanced web engineering, sleek glassmorphism UI/UX design, and complex coordinate mapping techniques.

---

## 🚀 Key Features

* **Real-Time Search Intercept**: Search-as-you-type search engine designed to scan frequencies and locate active flights, utilizing debounce timers to optimize server requests.
* **Futuristic Interactive Live Map**: High-fidelity SVG coordinate mapping system portraying global radar sweeps with active flight indicators moving across hemispherical curves.
* **Tactical Flight HUD**: Interactive HUD panels displaying detailed intercept stats (altitude, velocity, status, origin-to-destination routes).
* **Deterministic Flight Generator**: A custom hashing algorithm that spawns unique but consistent flight patterns, timings, and routes for any custom flight code entered.
* **Premium Glassmorphism Aesthetics**: Fully customized modern design system employing blurred backdrops, smooth gradient glow sweeps, and micro-interactions powered by custom animation timelines.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **Next.js 16 (App Router)** | Modern React framework providing optimized page routing and fast api capabilities. |
| **Library** | **React 19** | Stateful component lifecycle hooks, performance optimizations, and unified state rendering. |
| **Styling** | **Tailwind CSS v4** | Highly custom color palette, layout utility tokens, and modern flex/grid setups. |
| **Animations** | **Framer Motion v12** | Ultra-smooth page transitions, staggering hero items, interactive hover expansions, and exit-entry sweeps. |
| **Icons** | **Lucide React** | Sleek, minimalist vector graphics matching the dashboard's military/aeronautical style. |

---

## 🧠 Core Software Engineering Skills Demonstrated

### 1. Modern React & Server Architecture
* Utilized **Next.js App Router** structure separating client-rendered dynamic modules (`use client`) from fast, server-optimized layouts.
* Built modular, reusable components (`FlightCard`, `FlightSearch`) following clean code separation guidelines.
* Crafted a Next.js server route handler (`GET /api/flights`) to process and filter queries on the server-side.

### 2. Custom Algorithmic Generators
* Developed a **Deterministic String-Hash Generator** in JavaScript:
  ```javascript
  const getHash = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  };
  ```
  This creates a consistent seed from any flight number, mapping it programmatically to coordinates, airlines, schedules, and times so that any flight looks highly realistic and remains stable every time it is searched!

### 3. Advanced UI/UX & Micro-Animations
* Engineered custom glassmorphism layers combining `backdrop-blur-3xl`, semi-transparent border offsets (`border-white/10`), and pulsing glow meshes.
* Programmed synchronized animation timelines using Framer Motion's `staggerChildren` and layout-preserving `<AnimatePresence>` transitions.

---

## 💻 Getting Started

### Prerequisites
Make sure you have **Node.js** installed on your system.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/sharmavihaan/FlightTracker.git
   cd FlightTracker
   ```
2. Install the package dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the hot-reloading Next.js development server:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser to inspect the application in real-time.

### Building for Production
To generate a fully compiled, optimized static HTML and production JavaScript bundle:
```bash
npm run build
```

---

## 🛡️ License
This project is open-source and available under the [MIT License](LICENSE).

---

## 👤 Developer Profile
* **Developer**: Vihaan Sharma
* **Role**: High School Student & Builder
* **Location**: India
* **Interests**: Advanced Software Engineering, Frontend Arts, Interactive Web Designs
* **Website**: [www.vihaansharma.com](http://www.vihaansharma.com)

---

## 📦 Running & Deploying

**Run locally**

1. Install Node.js (LTS) and npm if you don't have them.
2. From the project root:
```bash
npm install
npm run dev
```
Open http://localhost:3000

**Deploy options**

- Recommended: Deploy to a Next-aware host such as Vercel or Netlify (supports App Router + API routes). Connect your GitHub repo and deploy in minutes.
- GitHub Pages: This repo includes a static-export fallback so the site can be exported and served as static files. Note: API routes will not run on GitHub Pages — the site falls back to `public/mock/flights.json` and a client-side generator for search.

### Deploy to GitHub Pages (static export)

1. Ensure `gh-pages` is installed (dev dependency is included in `package.json`).
2. Build and export static files:
```bash
npm install
npm run export
```
3. Publish the `out/` directory to GitHub Pages (this project includes a `deploy:gh` script that uses `gh-pages`):
```bash
npm run deploy:gh
```
4. In your GitHub repository settings → Pages, ensure the site is served from the `gh-pages` branch (default branch: `gh-pages`), and allow a minute for the site to appear.

Notes:
- Because this is a static export, server-only features (server components that require runtime, server-side API handlers) won't execute on GitHub Pages. The `FlightSearch` component falls back to `public/mock/flights.json` and a deterministic client generator to keep search usable.

### Windows troubleshooting (common)

- `npm` not found: install Node.js LTS from https://nodejs.org and ensure the installer adds Node to your PATH. Then open a new PowerShell window.
- Permission or EACCES errors: run PowerShell as Administrator or use `--no-bin-links` if using WSL/remote setups.
- If `npm run export` fails due to App Router features, consider deploying to Vercel or converting pages to static-safe implementations.

