# nexops-folio

A configurable, minimalist developer portfolio and MDX blog built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Config-Driven Sections:** Toggle visibility and reorder sections (`hero`, `about`, `experience`, `projects`, `skills`, `blog`, `contact`) from one typed config.
- **Remote Content Repo + Local Fallback:** Fetches `generated/portfolio.json` and `blog/*.mdx` from a public GitHub repository (`CONTENT_REPO`), caches responses with Next.js `use cache`, and falls back to local [config/portfolio.ts](config/portfolio.ts) and [content/blog/](content/blog/) if unconfigured or unreachable.
- **On-Push Webhook Revalidation:** `POST /api/revalidate` verifies GitHub `X-Hub-Signature-256` (or `Authorization: Bearer`) and invalidates `"portfolio"` and `"blog"` cache tags immediately on push.
- **Auto-Calculated Work Experience:** Computes completed years of work experience from `startDate`/`endDate` intervals (merging overlaps) and auto-increments over time.
- **Theming:** Light/dark mode toggle with no-flash initialization and configurable accent presets (`emerald`, `blue`, `violet`, `amber`, `rose`, or `customAccent`).
- **MDX Blog & Projects Archive:** File-based MDX articles (`/blog`, `/blog/[slug]`) and filterable projects archive (`/projects`).

## Project Structure

```text
nexops-folio/
├── app/
│   ├── api/revalidate/route.ts   # GitHub push webhook for cache invalidation
│   ├── blog/                     # Blog index & [slug] MDX pages
│   ├── projects/                 # Filterable projects archive
│   ├── layout.tsx                # Metadata, theme & accent CSS variables
│   └── page.tsx                  # Renders enabled sections in configured order
├── components/
│   ├── layout/                   # Navbar, Footer (+ unit tests)
│   ├── sections/                 # Hero, About, Experience, Projects, Skills, BlogPreview, Contact
│   ├── ProjectsArchive/          # Client-side tag filter
│   ├── SocialIcon/               # Platform icons
│   └── ThemeProvider/            # Light/dark theme context
├── config/
│   ├── portfolio.ts              # Local fallback portfolio config
│   └── types.ts                  # Shared TypeScript interfaces
├── content/blog/                 # Local fallback MDX posts
└── lib/
    ├── blog.ts                   # Remote/local MDX loader
    ├── content-repo.ts           # CONTENT_REPO env parser
    ├── experience.ts             # Work experience interval calculator
    ├── remote-config.ts          # Cached remote portfolio.json loader
    └── theme.ts                  # Accent color preset resolver
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment (optional — uses local fallback if omitted):**
   Copy `.env.example` to `.env.local`:
   ```env
   CONTENT_REPO=syfulla/nexops-folio-data
   REVALIDATE_SECRET=your-random-secret
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

## Scripts

```bash
npm run dev      # Start Next.js dev server
npm run build    # Create production build
npm run start    # Start production server
npm test         # Run Vitest component tests
npm run lint     # Run ESLint
npx tsc --noEmit # Run TypeScript typecheck
```

## GitHub Webhook Setup (Optional)

In your content repository (**Settings → Webhooks → Add webhook**):
- **Payload URL:** `https://your-domain.com/api/revalidate`
- **Content type:** `application/json`
- **Secret:** Same value as `REVALIDATE_SECRET`
- **Events:** Just the `push` event

## Docker

Build and run the standalone production container:

```bash
docker build -t nexops-folio .
docker run -p 3000:3000 \
  -e CONTENT_REPO=syfulla/nexops-folio-data \
  -e REVALIDATE_SECRET=your-random-secret \
  nexops-folio
```

## CI

GitHub Actions ([.github/workflows/ci.yml](.github/workflows/ci.yml)) runs `tsc --noEmit`, `eslint`, `vitest`, and `next build` on every push and pull request to `main`.
