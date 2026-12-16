@AGENTS.md

# CLAUDE.md: Project Instructions

Read this file **before every development task** in this repository. Then read the doc relevant to the task:

| Task                                  | Read first                                                        |
| ------------------------------------- | ----------------------------------------------------------------- |
| Any visual / UI work                  | `docs/DESIGN.md`                                                  |
| Structure, config, data, SEO plumbing | `docs/TECHNICAL_ARCHITECTURE.md`                                  |
| Adding client content or assets       | `docs/CONTENT_REQUIREMENTS.md`                                    |
| Planning what's next                  | `docs/PROJECT_PLAN.md`, latest entry in `docs/DEVELOPMENT_LOG.md` |
| Building pages/components             | `.claude/skills/website-development/SKILL.md`                     |

## 1. What this project is

A premium, conversion-focused **personal-brand website** for a client (details pending). Its quality and structural benchmark is **rachellounds.com.au**: editorial typography, photography-led, warm and calm, clear "book a call" style conversion path. At the client's request the **visual style matches the benchmark** (palette, fonts, layout devices); its copy, logo and photos are never used.

**Client:** Muniba Javed, who manages LinkedIn for founders and operators. **Source of truth:** `Muniba Javed_ Website Copy.docx` (approved wording for every page) and `Muniba LinkedIn Portfolio (1).docx` (facts and screenshots), both supplied 2026-12-16 and mapped into `src/content/site-content.ts`. Use the approved wording as written.

**Current phase:** All five pages (Home, About, Services, Results, Contact) are built from the portfolio. The remaining gaps are marked with `<ImagePlaceholder>` / `<ContentPlaceholder>` and listed in `docs/CONTENT_REQUIREMENTS.md`. Never fill them with invented content.

## 2. Technology stack

- **Next.js 16.5** App Router, Turbopack, **Cache Components** and **Partial Prefetching** enabled
- **React 19.3**, **TypeScript 5** (strict), path alias `@/*` → `src/*`
- **Tailwind CSS 4.3**, CSS-first config: tokens in `src/styles/theme.css` (`@theme`). There is no `tailwind.config.js`.
- `next/font` for fonts, `next/image` for images
- ESLint (next core-web-vitals + TS), Prettier with `prettier-plugin-tailwindcss`

This Next.js version is newer than most training data. **Check `node_modules/next/dist/docs/` before using an API you're unsure of** (see AGENTS.md).

## 3. Architecture

```
src/app/                 routes; each page exports `metadata = buildMetadata({...})`
src/components/layout/   Header, Footer, Container, Section, SkipLink
src/components/sections/ page sections (Hero, Offers, Testimonials…)
src/components/ui/       primitives: Button, Heading, Eyebrow, ImagePlaceholder
src/config/              site.ts (name, nav, CTA, socials, URL), fonts.ts
src/content/             (Phase 2) typed page content, kept out of JSX
src/hooks/  src/lib/  src/types/  src/styles/
public/brand|images|icons|fonts/
docs/                    project documentation
```

Full detail: `docs/TECHNICAL_ARCHITECTURE.md`.

## 4. Coding standards

- TypeScript strict; no `any`; export prop types when reused.
- **Server Components by default.** Add `"use client"` only to the smallest leaf that needs state, effects or browser APIs.
- **Cache Components rule:** no `new Date()`, `Date.now()`, `Math.random()` or uncached request-time APIs during render unless wrapped in `"use cache"` or a `<Suspense>` boundary. `npm run build` will fail otherwise.
- Named exports for components (`export function Hero`); default exports only where Next requires them (pages, layouts, route files).
- Keep components small and single-purpose. Extract repeated markup into a primitive when it appears a third time.
- Copy and data live in `src/config` / `src/content`, not hard-coded inside reusable components.
- No new dependency without a clear need; prefer platform features and a few lines of code. Note any new dependency in the dev log.
- Run `npm run check` (typecheck + lint + format check) and `npm run build` before declaring work done.

## 5. Component conventions

- Files: `PascalCase.tsx`, one component per file, in `layout/`, `sections/` or `ui/`.
- Sections: wrap in `<Section tone spacing labelledBy>`; give the heading an `id` and pass it to `labelledBy`.
- Headings: always `<Heading level size>`. Semantics (`level`) are separate from visuals (`size`). One `<h1>` per page.
- CTAs: always `<Button>` (handles internal/external/button). Never style raw `<a>` as buttons.
- Classes: Tailwind utilities from tokens only (`bg-surface`, `text-ink`, `text-h2`, `rounded-image`). **No raw hex, px font sizes or font names in components.** Use `cn()` for conditionals and typed variant maps for variants.
- Props: `className` passthrough on layout-level components; content via props/children.

## 6. Design principles (summary of DESIGN.md)

- Photography of the real person leads; UI stays quiet.
- Serif display headings (sentence case, tight tracking) + clean sans body.
- Warm neutral backgrounds, deep ink text, **one** accent used sparingly.
- Generous fluid whitespace; constrained measures; asymmetric 12-column layouts.
- One primary CTA site-wide, paired with a softer secondary.
- Calm motion: one easing curve, fades/rises only, reduced-motion respected.
- Colours and fonts match the reference design. Change them only in `theme.css` / `fonts.ts`.

## 7. Responsive requirements

- Mobile-first. Design and test at **360, 390, 768, 1024, 1280, 1440px**.
- Desktop nav from `lg` (1024px); hamburger below.
- Body text ≥ 16px; touch targets ≥ 44×44px; no unintended horizontal scroll.
- Fluid type and spacing are built in; use breakpoints for layout changes.

## 8. Asset management rules

- **Never invent client information, testimonials, stats, logos or case studies.**
- **Never use random stock photos as final assets.** Use `<ImagePlaceholder label="what goes here" ratio="4 / 5" />` until real assets arrive.
- Locations: logos/favicons/OG in `public/brand/`; photos in `public/images/<page-or-section>/`; SVG icons in `public/icons/`; licensed fonts in `public/fonts/`.
- File names: lowercase-kebab, descriptive (`about-portrait-desk.jpg`), never `IMG_1234.jpg`.
- Supply originals at high resolution; `next/image` handles formats and sizes. Keep source files under ~500 KB where possible (resize to ≤ 2400px on the long edge).
- Judge assets by **content**, not file name. Open and look at images before using them.
- Mark every placeholder with `PLACEHOLDER` in code comments so it can be found before launch.

## 9. SEO requirements

- Every page: `export const metadata = buildMetadata({ title, description, path })` with a unique title (≤ 60 chars) and description (150–160 chars).
- Semantic HTML landmarks (`header`, `nav`, `main`, `footer`, `section` with labels), a logical heading outline, descriptive link text.
- Add each new public route to `src/app/sitemap.ts`.
- Indexing stays **off** until launch (`NEXT_PUBLIC_SITE_INDEXABLE=true` only in production).
- Phase 2+: JSON-LD (`Person` / `ProfessionalService`), OG image, favicons from the real logo.

## 10. Accessibility requirements (WCAG 2.2 AA)

- Colour contrast ≥ 4.5:1 for body text, ≥ 3:1 for large text and UI. Re-check whenever tokens change.
- Fully keyboard operable; visible focus (global `:focus-visible` ring); skip link stays first.
- Meaningful `alt` text; `alt=""` for decorative images.
- Interactive widgets need correct ARIA: `aria-expanded`/`aria-controls` on toggles, `aria-current="page"` on active nav, labelled form fields with clear errors.
- Respect `prefers-reduced-motion` (handled globally in `base.css`; don't bypass it).
- No information conveyed by colour alone; no autoplaying motion without controls.

## 11. Updating documentation

Documentation is part of the work, not an afterthought. In the same session as the change:

- **DEVELOPMENT_LOG.md**: add a dated entry (newest first) covering what was done, what was verified, issues found, and what's next.
- **DESIGN.md**: update when any token, component style or interaction rule changes; add a changelog row.
- **TECHNICAL_ARCHITECTURE.md**: update for new folders, dependencies, env vars, integrations or architectural decisions.
- **CONTENT_REQUIREMENTS.md**: update item statuses as materials arrive.
- **PROJECT_PLAN.md**: tick off tasks; adjust phases.
- **/styleguide**: update when a token or primitive changes.
- **This file**: update when conventions change.

## 12. Maintaining consistency

- Before creating a component, check `components/` for an existing primitive to extend.
- Reuse tokens; if a new value seems necessary, add it to `theme.css` (and DESIGN.md) rather than inlining it.
- Keep the visual language coherent: one accent, one easing, one radius for images, pill buttons.
- When unsure about a design decision, follow DESIGN.md. If DESIGN.md doesn't cover it, decide, apply it consistently, and document it.

## 13. Git

- Default branch `main`. Commit in small, descriptive commits; run `npm run check` first.
- Never commit `.env*` (except `.env.example`), credentials or large raw assets that aren't used.
- **Do not push** without the user's instruction. Before the first push to the provided GitHub repo, inspect the remote (`git ls-remote`, fetch, compare history) and **never force-push over existing remote work**.

## 14. Commands

```bash
npm run dev         # http://localhost:3000
npm run build       # production build (must pass)
npm run check       # typecheck + lint + prettier check
npm run format      # auto-format
```
