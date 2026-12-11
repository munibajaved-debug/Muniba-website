# Muniba Javed: Website

The personal website of Muniba Javed (LinkedIn management for founders and operators) built with Next.js, TypeScript and Tailwind CSS.

> **Status:** Phase 1 (project foundation) is complete. Final pages will be built once client content and brand assets are supplied. See [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md).

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components)
- React 19 · TypeScript 5 (strict)
- Tailwind CSS 4 (CSS-first tokens in `src/styles/theme.css`)
- ESLint · Prettier (with Tailwind class sorting)

## Getting started

Requires **Node.js 20.9+**.

```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev                   # http://localhost:3000
```

The internal style guide (all tokens and primitives) is at **http://localhost:3000/styleguide**.

## Scripts

| Command             | Description                     |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start the development server    |
| `npm run build`     | Production build                |
| `npm start`         | Serve the production build      |
| `npm run lint`      | ESLint                          |
| `npm run typecheck` | TypeScript check                |
| `npm run format`    | Format with Prettier            |
| `npm run check`     | Typecheck + lint + format check |

## Environment variables

| Variable                     | Purpose                                                                   |
| ---------------------------- | ------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`       | Production URL (canonical, OG, sitemap)                                   |
| `NEXT_PUBLIC_SITE_INDEXABLE` | `true` only on production at launch; otherwise search engines are blocked |

## Project structure

```
src/app/          routes
src/components/   layout/, sections/, ui/
src/config/       site settings, fonts
src/styles/       design tokens + base styles
src/lib/ hooks/ types/
public/           brand/, images/, icons/, fonts/
docs/             design system, architecture, plan, content requirements, dev log
```

## Documentation

- [Design system](docs/DESIGN.md)
- [Technical architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [Project plan](docs/PROJECT_PLAN.md)
- [Content requirements](docs/CONTENT_REQUIREMENTS.md)
- [Development log](docs/DEVELOPMENT_LOG.md)
- [Contributor / AI instructions](CLAUDE.md)
