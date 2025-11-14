# Streaming Dashboard — Hire-ready Version

This repository is a polished implementation of the Streaming Dashboard assignment (Next.js 14, TypeScript, Tailwind).
It is intentionally minimal but production-minded and ready for deployment to Vercel.

## Quick start (local)
1. Install dependencies: `npm install` (or `pnpm install`)
2. Create `.env.local` with your TMDB API key:
   ```
   TMDB_API_KEY=your_tmdb_api_key_here
   ```
3. Run dev server: `npm run dev`
4. Open http://localhost:3000

## Features added (compared to scaffold)
- Responsive layout and improved styling
- Hero banner with gradient overlay
- Reusable `MovieRow` with horizontal scroll and scroll-snap
- `MovieCard` with hover interaction and accessible links
- Dynamic movie detail page with poster + metadata
- Loading skeletons and basic error display
- `next.config.js` configured for TMDB images
- `AI_Report.md` expanded with prompts and notes

## Deploying to Vercel
1. Push repo to GitHub.
2. Import project in Vercel.
3. In Vercel dashboard, add environment variable `TMDB_API_KEY` with your key.
4. Trigger a deploy — it will build and run in production.

## What to include when submitting
- GitHub repo link (public) with commit history
- Live Vercel URL
- `AI_Report.md` explaining how AI assisted in the project
