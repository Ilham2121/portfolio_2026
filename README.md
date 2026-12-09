# Ilham Aly Abdillah — Portfolio & Local CMS

Personal portfolio website built with React 19 + Vite 8 + Lenis, paired with a local Express 5 JSON CMS for managing content before deploying statically to Vercel.

## Architecture

- **Public Portfolio (`/`)**: Single-page application reading consolidated static data from `/data/site.json` (`public/data/site.json`), with responsive fluid typography (`clamp()`), accessibility support (`inert`, focus trapping, `prefers-reduced-motion`), and optimized `.webp` image assets.
- **Local Admin CMS (`/admin`)**: Lazy-loaded dashboard backed by `server/index.js` (Express on port `3001`) that stores section data in `server/data/*.json`, saves uploaded images directly as static files in `public/images/uploads/`, and automatically syncs `public/data/site.json`.
- **Optional Sections**: `Certifications`, `Activities`, `Writing`, and `Stats` stay hidden on the public website and navigation menus while their `items` array is empty (`[]`), appearing automatically once populated via the Admin CMS.

## Local Development

1. Configure local admin password (optional in dev, required in production):
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set `ADMIN_PASSWORD`.

2. Install dependencies and run both Vite frontend & Express API server:
   ```bash
   npm install
   npm run dev:all
   ```
   - Public site: `http://localhost:5173`
   - Admin CMS: `http://localhost:5173/admin`

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev:all` | Sync data snapshot and run Vite + Express CMS server concurrently |
| `npm run dev` | Run Vite dev server only |
| `npm run server` | Run Express CMS server only |
| `npm run sync-data` | Compile `server/data/*.json` into `public/data/site.json` |
| `npm run build` | Sync data snapshot and build production bundle to `dist/` |
| `npm run lint` | Run `oxlint` across `src/` |
| `npm run preview` | Preview production `dist/` locally |

## Deploying to Vercel

1. Edit and save any content updates locally using `/admin` (with `npm run dev:all`).
2. Commit `server/data/*.json`, `public/data/site.json`, and `public/images/uploads/*`.
3. Push to Git / deploy to Vercel — `vercel.json` handles SPA routing and asset caching, and `npm run build` automatically runs `prebuild` (`sync-data`).
