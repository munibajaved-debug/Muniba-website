# Technical Architecture

## Stack

| Layer      | Choice                                     | Version    | Notes                                                                                                                        |
| ---------- | ------------------------------------------ | ---------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Framework  | Next.js (App Router)                       | 16.5       | Turbopack for dev and build. **Cache Components + Partial Prefetching enabled.**                                             |
| UI         | React                                      | 19.3       | Server Components by default                                                                                                 |
| Language   | TypeScript                                 | 5 (strict) | Path alias `@/*` → `src/*`                                                                                                   |
| Styling    | Tailwind CSS                               | 4.3        | CSS-first config (`@theme` in `src/styles/theme.css`); compiled by `@tailwindcss/turbopack` (configured in `next.config.ts`) |
| Fonts      | `next/font/google`                         | n/a        | Self-hosted at build time; provisional families                                                                              |
| Linting    | ESLint 10 + `eslint-config-next`           | n/a        | Core Web Vitals + TypeScript rules                                                                                           |
| Formatting | Prettier 3 + `prettier-plugin-tailwindcss` | n/a        | Sorts Tailwind classes, 120-char width                                                                                       |
| Runtime    | Node.js ≥ 20.9                             | n/a        | Developed on Node 24                                                                                                         |

**Deliberately not included (add only when needed):** UI kits, animation libraries, CSS-in-JS, state managers, CMS, icon packs. Inline SVG covers icons for now.

## Folder structure

```
src/
  app/                    Routes (App Router). Each page exports metadata via buildMetadata().
    layout.tsx            Root layout: fonts, SkipLink, Header, <main>, Footer
    page.tsx              PHASE 1 holding page (replace in Phase 2)
    styleguide/page.tsx   Internal living style guide (noindex, not in sitemap)
    not-found.tsx         404
    robots.ts             Blocks crawlers unless NEXT_PUBLIC_SITE_INDEXABLE=true
    sitemap.ts            Static route list
    globals.css           Imports Tailwind + theme + base
  components/
    layout/               Site chrome & structural primitives: Header, Footer, Container, Section, SkipLink
    sections/             Page sections: Hero, Marquee, StatsBand, ServiceGroups, ClientList, ClientCards, CaseStudyGallery, PageHero, CtaBand
    ui/                   Small reusable primitives: Button, Heading, Eyebrow, Figure, ScribbleArrow, ImagePlaceholder, ContentPlaceholder;
                          client: CopyButton, CountUp, Reveal (progressive: visible without JS)
  config/
    site.ts               Brand name, nav, social links, primary CTA, URL, indexing flag
    fonts.ts              Font loading (swap brand fonts here)
  hooks/                  Client hooks (useInView)
  lib/                    Pure helpers (cn, seo.buildMetadata)
  styles/
    theme.css             Design tokens (@theme): colours, fonts, type scale, radii, motion, containers
    base.css              Element defaults, layout utilities, reveal + reduced-motion
  types/                  Shared TypeScript types
public/
  brand/                  Logo files, favicon sources, OG image
  images/                 Client photography (organised by page/section)
  icons/                  SVG icons
  fonts/                  Licensed font files (if not Google Fonts)
docs/                     Project documentation (this folder)
.claude/skills/           Project Claude skills
```

## Rendering model

- Every route is a **Server Component** unless it needs interactivity. `"use client"` is limited to leaf components (e.g. `Header` for the mobile menu, `useInView`).
- With **Cache Components**, routes prerender to a static shell. Request-time or non-deterministic values (`Date`, `Math.random`, `cookies()`, uncached fetches) must be wrapped in `"use cache"` or a `<Suspense>` boundary. Example: `getBuildYear()` in `Footer.tsx`.
- Content is currently static TypeScript. When real content arrives, put structured content in `src/content/*.ts` (typed with `src/types`) rather than hard-coding it in JSX. Introduce a CMS only if the client needs to edit content themselves.

## Styling architecture

1. **Tokens** (`theme.css`): the only place for colours, fonts, type sizes, radii, shadows, easing, container widths. Tailwind generates utilities from them (`bg-accent`, `text-h2`, `rounded-image`, `ease-out-soft`, `font-display`).
2. **Base** (`base.css`): element defaults, focus ring, `container-*`, `section-y*`, `reveal` utilities, reduced motion.
3. **Components**: Tailwind utility classes only. Variants are expressed as typed maps (see `Button.tsx`). Use `cn()` for conditional classes.

No arbitrary hex values or raw font names in components.

## SEO architecture

- `src/lib/seo.ts` → `buildMetadata({ title, description, path, image, noIndex })` sets title, description, canonical, Open Graph, Twitter and robots for each page.
- Root layout sets `metadataBase` from `NEXT_PUBLIC_SITE_URL` and the `%s | Brand` title template.
- **Indexing is off by default** (robots meta + robots.txt). Set `NEXT_PUBLIC_SITE_INDEXABLE=true` only in production at launch.
- `sitemap.ts`: add each real route when built.
- Phase 2: JSON-LD (`Person` and/or `ProfessionalService`, `WebSite`), OG image (`app/opengraph-image.*` or `public/brand/og.jpg`), favicon/app icons from the real logo.

## Environment variables

See `.env.example`. Only `NEXT_PUBLIC_*` variables reach the browser; secrets must never use that prefix. `.env*` files are git-ignored except `.env.example`.

## Scripts

| Script                            | Purpose                                                   |
| --------------------------------- | --------------------------------------------------------- |
| `npm run dev`                     | Dev server at http://localhost:3000                       |
| `npm run build` / `npm start`     | Production build / serve                                  |
| `npm run lint`                    | ESLint                                                    |
| `npm run typecheck`               | `tsc --noEmit`                                            |
| `npm run format` / `format:check` | Prettier write / check                                    |
| `npm run check`                   | typecheck + lint + format check (run before every commit) |

## Deployment (proposed)

Vercel is the natural fit (zero-config Next.js, preview deployments per branch). Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_SITE_INDEXABLE` per environment. Any Node host that runs `next start` also works.

## Known decisions & trade-offs

| Decision                                           | Reason                                                                                                                         |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Kept Cache Components on (scaffold default)        | It is the framework's forward direction and gives static shells. Cost: non-deterministic values need `"use cache"`/Suspense.   |
| No animation library                               | CSS transitions plus one IntersectionObserver hook cover the design's motion needs                                             |
| "Book a call" links to /contact                    | Approved copy uses "Book a call"; no booking URL yet. Set `bookingUrl` in `site.ts` and point `primaryCta` at it when supplied |
| Text wordmark in header                            | No logo yet; swap for the real asset in Phase 2                                                                                |
| Provisional Google Fonts                           | Keeps the build realistic; trivially swappable in one file                                                                     |
| Header blur disabled while the mobile menu is open | `backdrop-filter` creates a containing block that collapses `position: fixed` children                                         |
