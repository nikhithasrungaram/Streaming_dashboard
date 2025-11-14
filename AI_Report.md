# AI Report — Streaming Dashboard

**AI tools used:** ChatGPT (GPT-5 Thinking mini) for code generation and prompt engineering.

## What I used AI for
- Scaffolding components (`HeroBanner`, `MovieRow`, `MovieCard`) with Next.js `<Image/>` usage.
- Writing server fetch helpers that use `process.env.TMDB_API_KEY` securely.
- Creating TypeScript interfaces for TMDB responses.
- UX polish: scroll-snap, responsive layout, skeleton loaders.
- Drafting `README.md` and deployment instructions.

## Example prompts (representative)
- *"Generate a Next.js App Router server component that fetches TMDB popular movies and renders a HeroBanner component with Next/Image using fill and priority."*
- *"Create a client MovieRow component in TypeScript that horizontally scrolls, supports scroll-snap, and wraps each poster in a Next.js Link."*
- *"Write a Movie detail server page that fetches movie by id and renders poster, title, overview, release date, and genres."*

## AI-assisted files
- `app/page.tsx`
- `components/HeroBanner.tsx`
- `components/MovieRow.tsx`
- `components/MovieCard.tsx`
- `app/movie/[id]/page.tsx`
- `lib/tmdb.ts`

## Notes on usage & ethics
- I reviewed and tested all generated code for correctness and security.
- API key is never committed; use `.env.local` and Vercel environment variables.

## Links
- GitHub: (add your repo link here)
- Vercel: (add your deployed URL here)
