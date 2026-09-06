# Lumina Health Blog

A polished React + Vite health blog powered by Contentful.

## Run locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and add your Contentful Space ID and Delivery API token.

## Production checks

```bash
npm run lint
npm run build
```

## What was improved

- Reworked the visual system with a calm editorial health aesthetic, responsive layouts, stronger typography and consistent spacing.
- Redesigned the navbar, hero, article cards, library filters, article detail page, newsletter and footer.
- Improved mobile navigation with backdrop, active states and body-scroll locking.
- Fixed broken internal routes by adding backwards-compatible redirects for `/journal`, `/stories` and `/contact`.
- Made article metadata safer by supporting both `title` and the existing `tittle` Contentful field, normalizing Contentful asset URLs, and avoiding duplicated `min read` text.
- Improved Contentful fetching with optional category support, deterministic latest-first sorting, caching and a small retry policy.
- Improved search to include title, description, author and category, with a clear-search action.
- Added proper loading, empty and error states.
- Added accessible labels and better image fallback handling.
