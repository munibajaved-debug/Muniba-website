# Project Plan

**Project:** Muniba Javed personal website (separate project; foundation copied from the personal-brand-site template)
**Benchmark:** rachellounds.com.au (quality and structure only; no branding, copy or assets reused)

## Phase 1: Foundation ✅ (2026-12-11)

- [x] Next.js 16 + TypeScript + Tailwind v4 scaffold
- [x] Folder architecture (`src/`, `public/`, `docs/`, `.claude/`)
- [x] Provisional design tokens (colours, fonts, type scale, spacing, radii, motion)
- [x] Layout primitives: Container, Section, Header (sticky + mobile menu), Footer, SkipLink
- [x] UI primitives: Button, Heading, Eyebrow, ImagePlaceholder
- [x] SEO foundation: metadata helper, robots, sitemap, noindex-until-launch
- [x] Internal `/styleguide` route
- [x] Code quality: ESLint, Prettier (+ Tailwind class sorting), typecheck, `npm run check`
- [x] Documentation: DESIGN, TECHNICAL_ARCHITECTURE, CONTENT_REQUIREMENTS, DEVELOPMENT_LOG, CLAUDE.md, README
- [x] Project skill: `.claude/skills/website-development`
- [x] Git initialised with a clean initial commit (not pushed)

## Phase 2: Brand & content integration (in progress)

- [x] Client identified: Muniba Javed; portfolio document received
- [x] Sitemap confirmed: Home, About, Services, Results/Case studies, Contact
- [x] Content from the portfolio mapped into `src/content/site-content.ts`

1. Receive and review materials (see `CONTENT_REQUIREMENTS.md`).
2. Apply the brand identity: map colours to tokens, swap fonts, add logo + favicon + OG image. Re-check contrast. Update DESIGN.md.
3. Confirm sitemap and navigation; update `src/config/site.ts`.
4. Optimise and organise images in `public/images/<page>/`.
5. Create typed content files in `src/content/`.
6. Inspect the GitHub repository; connect the remote and push safely.

## Phase 3: Build pages (first pass done, placeholders remain)

- [x] Home, About, Services, Results, Contact built from the portfolio content

1. Section components (`src/components/sections/`): Hero, Intro, Offers, About teaser, Credibility strip, Testimonials, Lead magnet, CTA band, FAQ.
2. Home page, then About, Services, Contact, and optional pages.
3. Forms and integrations (booking, contact, newsletter).
4. Structured data (JSON-LD), per-page metadata, sitemap entries.
5. Motion polish (reveal on scroll, hover states).

## Phase 4: QA & launch

- Responsive review at 360 / 390 / 768 / 1024 / 1280 / 1440px
- Accessibility: keyboard, screen reader, contrast, axe/Lighthouse ≥ 95
- Performance: Lighthouse ≥ 90 mobile; LCP < 2.5s, CLS < 0.1, INP < 200ms
- SEO: titles/descriptions, canonical, OG previews, sitemap, robots
- Cross-browser: Chrome, Safari (iOS + macOS), Firefox, Edge
- Remove `/styleguide` from production, or keep it noindexed
- Search for leftover placeholders (`PLACEHOLDER`, `<ImagePlaceholder`)
- Set production env vars; enable `NEXT_PUBLIC_SITE_INDEXABLE=true`
- Deploy, connect domain, submit sitemap to Search Console

## Risks

| Risk                             | Mitigation                                                                              |
| -------------------------------- | --------------------------------------------------------------------------------------- |
| Late or low-quality photography  | Placeholders keep the build moving; the design relies on imagery, so plan a shoot early |
| Brand colours with poor contrast | Tokens are role-based; adjust shades while keeping hue                                  |
| Scope creep (blog, CMS)          | Treat as a separate phase with explicit sign-off                                        |
