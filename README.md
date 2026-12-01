# Lumina Health

A health blog built with React, Vite and Tailwind CSS v4, powered by Contentful.
The site follows the sun: Morning, Midday and Evening change the sky, colours and which topics are featured
(Evening doubles as dark mode). The default is chosen from the reader's local time.

## Run locally

```bash
npm install
npm run dev
```

Create a `.env` file with your Contentful credentials:

```
VITE_CONTENTFUL_SPACE_ID=...
VITE_CONTENTFUL_ACCESS_TOKEN=...
```

## Checks

```bash
npm run lint
npm run build
```

## Structure

- `src/pages` — Home, Blogs (articles), Topics, Post, About, Contact, Disclaimer, NotFound
- `src/components` — Navbar, Footer, Sky, PostCard, Newsletter, TimeTabs, Reveal, Icons
- `src/theme` — time-of-day context and provider
- `src/hooks/useFetchPosts.js` — Contentful fetching (TanStack Query)
- `src/utils` — Contentful client, rich-text rendering, formatting helpers
