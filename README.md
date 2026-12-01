# Lumina Health

A health blog that **follows the sun**. Readers pick Morning, Midday or Evening and the whole site changes
with them: the sky, the colours, and which articles are featured. Evening doubles as dark mode.
Articles are written and managed in **Contentful**; the site is built with **React + Vite + Tailwind CSS** and hosted on **Vercel**.

Live site: https://lumina-health-n5ky.vercel.app

---

## Contents

1. [What the website does](#1-what-the-website-does)
2. [Pages and routes](#2-pages-and-routes)
3. [The "follow the sun" theme](#3-the-follow-the-sun-theme)
4. [How content flows (Contentful)](#4-how-content-flows-contentful)
5. [Project structure](#5-project-structure)
6. [Tech stack](#6-tech-stack)
7. [Run it locally](#7-run-it-locally)
8. [Environment variables](#8-environment-variables)
9. [Deploying on Vercel](#9-deploying-on-vercel)
10. [Adding or editing an article](#10-adding-or-editing-an-article)
11. [Things to know](#11-things-to-know)

---

## 1. What the website does

- Shows blog articles pulled live from Contentful (no database or server of our own).
- **Three moods of the day** (Morning / Midday / Evening). The choice recolours the whole site and filters which topics are featured on the home page. The first visit picks the mood from the reader's local time, and the choice is remembered.
- **Search and filters** on the articles page: search text, time of day, topic, and a "Quick reads" toggle (6 minutes or less). The filters live in the URL, so a filtered page can be shared as a link.
- **Full article reader**: cover image, author, reading time, a sticky "In this article" table of contents that highlights the section you are reading, a reading-progress bar, share buttons and related articles.
- Extra pages a real blog needs: Topics, About (with FAQ), Contact, Medical disclaimer and a 404 page.
- Responsive from phone to desktop, keyboard friendly, with a "skip to content" link, visible focus rings and reduced-motion support.

## 2. Pages and routes

| URL | Page | What it shows |
|---|---|---|
| `/` | Home | Sky hero with time switcher and 3 featured cards, topic marquee, reads for the chosen time of day, "Follow the sun" cards, why Lumina, topic chips, newsletter |
| `/blogs` | Articles | Search, time / topic filters, quick reads toggle, featured article, grid with "Load more" |
| `/post/:id` | Article | The full article (`:id` is the Contentful entry id) |
| `/topics` | Topics | The five topics with article counts and the latest article of each |
| `/about` | About | Story, values and FAQ |
| `/contact` | Contact | Contact form (opens the reader's email app) and the newsletter signup (`#subscribe`) |
| `/disclaimer` | Disclaimer | Medical disclaimer and how we work |
| `/journal`, `/stories` | Redirects | Old links that now go to `/blogs` |
| anything else | 404 | "This page set with the sun" |

Routes are defined in [`src/App.jsx`](src/App.jsx).

## 3. The "follow the sun" theme

| Mood | Looks like | Topics it features |
|---|---|---|
| Morning | Sunrise gradient, warm cream page | Fitness, Wellness |
| Midday | Blue sky, high sun, cool white page | Nutrition, Medical |
| Evening | Purple dusk, moon-pink sun and stars, dark page | Mental Health, Wellness |

How it works:

- `src/theme/TimeProvider.jsx` stores the mood, saves it in `localStorage` (key `lumina-time`) and writes it to `<body data-time="...">`.
- `index.html` has a tiny script that sets `data-time` **before the first paint**, so there is no colour flash on load.
- All colours are CSS variables defined per `body[data-time="..."]` in `src/index.css` (`--bg`, `--fg`, `--card`, `--sky1..3`, `--sun`, ...). Tailwind reads them through `@theme inline`, so classes like `bg-bg`, `text-muted`, `bg-card` automatically follow the mood.
- The topics of each mood are listed in `src/theme/timeContext.js` (`TIMES`). Change them there.

## 4. How content flows (Contentful)

```
Contentful  ──►  src/utils/contentful.js  ──►  src/hooks/useFetchPosts.js  ──►  pages & components
 (articles)        (API client)                 (fetch + clean up + cache)         (render)
```

- `src/utils/contentful.js` creates the Contentful client from the two environment variables.
- `src/hooks/useFetchPosts.js` fetches every entry of the content type `blogPost` with TanStack Query (cached, no refetch on window focus) and converts it to a simple object:

| Contentful field | Used as | Notes |
|---|---|---|
| `tittle` | `title` | The field name has a typo in Contentful. Keep it as is. |
| `blogDescription` | `description` | **Rich text. This is the whole article**, not just a summary. |
| `blogPic` | `image` | Cover image (asset) |
| `authorName` | `authorName` | |
| `authorPic` | `authorAvatar` | Author photo (asset). A generated avatar is used if missing. |
| `readingMinutes` | `readTime` | Number of minutes |
| `category` | `category` | One of: Mental Health, Nutrition, Fitness, Wellness, Medical |
| `dateAndTime` | `date` | Formatted for display |

- `src/utils/richText.jsx` turns Contentful rich text into React elements (headings, lists, quotes, links, embedded images).
- `src/utils/format.js` has small helpers: image URLs (asks Contentful for resized WebP images), short dates, reading minutes, plain-text excerpts, avatar fallback.
- The article page renders `description` as the body. The first paragraph is styled as a lead, the second gets a drop cap, and `heading-3` blocks feed the table of contents.

## 5. Project structure

```
Lumina-Health/
├─ index.html              Page shell + pre-paint theme script
├─ vercel.json             Makes deep links (/post/...) work on Vercel
├─ vite.config.js          Vite + React + Tailwind plugins
├─ eslint.config.js        Lint rules
├─ .env.example            Names of the required environment variables
├─ public/favicon.svg
└─ src/
   ├─ main.jsx             App entry: React Query + Router providers
   ├─ App.jsx              Routes + TimeProvider
   ├─ index.css            Design system: colours per mood, sky, buttons, article typography
   ├─ layout/Layout.jsx    Navbar + page + Footer, scroll to top on navigation
   ├─ pages/               Home, Blogs, Topics, Post, About, Contact, Disclaimer, NotFound
   ├─ components/
   │   ├─ Navbar.jsx       Fixed header, mobile menu, mood switcher
   │   ├─ Footer.jsx       Sunset footer with links
   │   ├─ Sky.jsx          Gradient sky, sun, clouds / stars
   │   ├─ PageHero.jsx     Compact sky banner at the top of inner pages
   │   ├─ TimeTabs.jsx     Morning / Midday / Evening switcher
   │   ├─ PostCard.jsx     Article card (default, feature, row) + loading skeletons
   │   ├─ Newsletter.jsx   Newsletter signup box
   │   ├─ Reveal.jsx       Fade-in on scroll
   │   └─ Icons.jsx        SVG icons
   ├─ theme/
   │   ├─ timeContext.js   Moods, topics per mood, category list, helpers
   │   └─ TimeProvider.jsx Saves and applies the chosen mood
   ├─ hooks/useFetchPosts.js
   └─ utils/               contentful.js, richText.jsx, format.js
```

## 6. Tech stack

| Purpose | Tool |
|---|---|
| UI | React 19 |
| Build tool / dev server | Vite 8 |
| Styling | Tailwind CSS 4 (plus CSS variables for the themes) |
| Routing | React Router 8 |
| Data fetching and cache | TanStack Query 5 |
| Content (CMS) | Contentful (`contentful` SDK, rich-text renderer packages) |
| Fonts | Bricolage Grotesque (headings), Figtree (text), from Google Fonts |
| Hosting | Vercel |

## 7. Run it locally

You need Node.js 20.19 or newer.

```bash
npm install
cp .env.example .env     # on Windows PowerShell: Copy-Item .env.example .env
# open .env and paste your Contentful values
npm run dev              # http://localhost:5173
```

Other commands:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # check the code
```

## 8. Environment variables

| Name | What it is |
|---|---|
| `VITE_CONTENTFUL_SPACE_ID` | Your Contentful space id |
| `VITE_CONTENTFUL_ACCESS_TOKEN` | The Content **Delivery** API token (read-only) |

- Locally they go in a `.env` file. It is listed in `.gitignore`, so it is never committed.
- On Vercel they go in **Settings → Environment Variables** (see below).
- Vite only exposes variables that start with `VITE_`. They end up inside the public JavaScript, so only ever use the read-only Delivery token, never a Management token.

## 9. Deploying on Vercel

1. Import the GitHub repository in Vercel. Vercel detects Vite by itself (build command `npm run build`, output folder `dist`).
2. Add the two environment variables from section 8 for **Production** and **Preview**.
3. Make sure **Settings → Git → Production Branch** is the branch you push to (`main`; `master` currently points at the same commit).
4. Every push to the production branch creates a new live deployment. Every other branch gets its own preview link.
5. After changing environment variables you must **Redeploy**, because they are baked in at build time.
6. `vercel.json` rewrites every path to `index.html`. Without it, refreshing a page like `/post/abc` would show a 404, because this is a single-page app.

## 10. Adding or editing an article

All content is edited in Contentful, no code change needed:

1. Create (or open) an entry of type **blogPost**.
2. Fill the fields: title (`tittle`), the article text in the rich-text field (`blogDescription`), cover image, author name and photo, reading minutes, date and category.
3. Choose a category exactly as spelled in section 4 so filters and topics work.
4. **Publish**. The site reads published content only.

Tips for good-looking articles:

- Use **Heading 3** for section titles. These become the "In this article" list.
- Write the opening paragraph as a strong lead-in; it is shown larger.
- Portrait or landscape cover images both work; they are shown uncropped on the article page.

## 11. Things to know

- **The field really is called `tittle`.** It is a typo in the Contentful model, and the code is written to match it. If you ever rename it in Contentful, change `src/hooks/useFetchPosts.js` too.
- **Article text lives in `blogDescription`.** The same field provides the short excerpts on cards (the first part of the text).
- **Duplicate entries** in Contentful will show up twice on the site. Delete or unpublish copies you do not want.
- **The newsletter box is not connected to an email service yet.** It only shows a success message. Connect Mailchimp, Resend, ConvertKit or similar when you are ready.
- **The contact form** opens the reader's email app with the message filled in (`mailto:`). There is no backend.
- **Not medical advice.** The site includes a medical disclaimer page; keep it linked in the footer.
- If a token was ever committed to a public repository (it was, in early history), create a new Contentful token, delete the old one and update Vercel.
