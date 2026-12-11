---
name: website-development
description: Workflow and quality bar for building premium, conversion-focused marketing and personal-brand websites in Next.js + Tailwind. Use when building or reviewing pages, sections or components in this project, analysing a reference site, doing responsive/accessibility/SEO/performance passes, or preparing a release.
---

# Website Development Skill

A repeatable process for building premium websites that look designed, not templated. Project-specific rules live in `CLAUDE.md` and `docs/DESIGN.md`; read those first. This skill is the _how_.

---

## 1. Premium design principles

1. **Content leads, UI recedes.** Real photography and sharp copy make a site feel expensive. Decoration can't fix weak content, so ask for real material and never fake it.
2. **Typography is the design.** Large serif or display headlines, generous line height for body, strict measures (headings ≤ 26ch, body ≤ 68ch), sentence case, tight negative tracking on big type.
3. **Restraint with colour.** Neutrals carry 70%+ of the surface. One accent for action. If everything is highlighted, nothing is.
4. **Whitespace is structure.** Big, consistent section padding; fewer, larger gaps. Cramped equals cheap.
5. **Asymmetry and overlap.** Offset 7/5 grids, images breaking section edges, varied section compositions. Avoid three identical icon cards in a row, centred everything, and every section looking alike.
6. **One clear action.** A single primary CTA repeated at natural decision points, always with a lower-commitment alternative.
7. **Calm motion.** One easing curve, short durations, opacity/transform only. Motion should confirm, not perform.
8. **Details compound.** Hover states, focus rings, balanced headline wraps, optical alignment, consistent radii, no orphans in headings.

**Anti-patterns (reject on sight):** gradient blobs, glassmorphism, emoji as icons, generic stock photography, fake testimonials, lorem ipsum left in, five different button styles, centred paragraphs longer than three lines, shadows on everything, carousels as a substitute for editing.

---

## 2. Reference analysis methodology

When given a reference site, extract _principles_, never assets.

1. **Fetch and inventory.** Page list, section order per page, navigation items, CTAs and their destinations.
2. **Read the CSS, not just the page.** Grep the HTML/CSS for custom properties (`--*`), `font-family`, Google Fonts links, hex values, `border-radius`, `max-width`, `clamp()`, transitions and `cubic-bezier`. This gives the real type scale, palette structure, radii and container widths.
3. **Screenshot** at 390px and 1440px when a browser is available to judge composition, density and image treatment.
4. **Abstract it.** Translate each finding into a role-based rule ("deep desaturated ink + warm neutral + one saturated warm accent") rather than a value to copy.
5. **Record it** in `docs/DESIGN.md` in the "Reference analysis" table: trait, observation, what we take.
6. **Differentiate.** Choose our own hues, fonts and imagery. Copy, logos, photos and distinctive brand elements of the reference are never reused.

---

## 3. Component development workflow

1. **Check what exists** in `src/components/{ui,layout,sections}`. Extend before creating.
2. **Define the content shape first.** Add a type in `src/types` and content in `src/content` / `src/config`. Components receive data via props.
3. **Build server-first.** Only the interactive leaf gets `"use client"`.
4. **Compose from primitives:** `<Section>` → `<Container>` (implicit) → `<Eyebrow>` / `<Heading level size>` / text / `<Button>`.
5. **Style with tokens only.** No raw hex, px font sizes or font names. Missing token? Add it to `theme.css` and document it.
6. **Mobile first.** Write the base (390px) layout, then layer `md:` and `lg:` changes.
7. **States:** hover, focus-visible, active, disabled, empty, loading, error (forms).
8. **Placeholders:** if an asset is missing, use `<ImagePlaceholder label ratio>` and mark copy gaps with a visible bracketed note plus a `PLACEHOLDER` comment. Never invent content.
9. **Verify:** `npm run check`, `npm run build`, then a visual check at the breakpoints below.
10. **Document:** add the component to `/styleguide` if it's a primitive; log the work in `docs/DEVELOPMENT_LOG.md`.

Section template:

```tsx
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";

type IntroProps = { eyebrow?: string; title: string; body: string; cta?: { label: string; href: string } };

export function Intro({ eyebrow, title, body, cta }: IntroProps) {
  return (
    <Section tone="surface" labelledBy="intro-title">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Heading level={2} id="intro-title" className="mt-5">
            {title}
          </Heading>
        </div>
        <div className="lg:col-span-5 lg:pt-12">
          <p className="text-lead">{body}</p>
          {cta && (
            <Button href={cta.href} className="mt-10">
              {cta.label}
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}
```

---

## 4. Responsive development workflow

1. Build at **390px** first; then check **360px** (smallest common width).
2. Widen through **768 → 1024 → 1280 → 1440px**, fixing layout at each breakpoint where it breaks, not at arbitrary ones.
3. Per breakpoint, check: no horizontal scroll; headline wraps look intentional (3–4 lines max on mobile); CTA visible in the first mobile viewport on hero sections; image crops keep faces (`object-position`); tap targets ≥ 44px; nav switches at `lg`.
4. Images: `next/image` with an accurate `sizes` (e.g. `"(min-width: 1024px) 40vw, 100vw"`); `priority` only for the LCP image.
5. Test real interactions on mobile: menu open/close, Escape, focus trap behaviour, forms with the on-screen keyboard.
6. Screenshot check (Playwright or browser) at 390 and 1440 before calling a page done.

---

## 5. Accessibility checks (WCAG 2.2 AA)

- [ ] One `<h1>`; heading levels never skip; sections labelled (`aria-labelledby`)
- [ ] Landmarks: `header`, `nav[aria-label]`, `main#main`, `footer`; skip link works
- [ ] Keyboard: every interactive element reachable in a logical order; visible focus; no traps; Escape closes overlays
- [ ] Contrast: text ≥ 4.5:1 (large ≥ 3:1), UI components and focus ring ≥ 3:1
- [ ] Images: meaningful `alt`, decorative `alt=""`; no text baked into images
- [ ] Links/buttons: descriptive text (no bare "click here"); external links signalled; `<button>` for actions, `<a>` for navigation
- [ ] Forms: visible labels, `autocomplete`, inline error messages linked via `aria-describedby`, success confirmation announced
- [ ] Motion: respects `prefers-reduced-motion`; no autoplay without pause
- [ ] Zoom to 200% and 400% (reflow) without loss of content
- [ ] Lighthouse/axe accessibility score ≥ 95, then spot-check with a screen reader (NVDA / VoiceOver)

---

## 6. SEO best practices

- Unique `title` (≤ 60 chars, keyword-led, brand suffix via template) and `description` (150–160 chars) per page through `buildMetadata`.
- Canonical URL per page; `metadataBase` from `NEXT_PUBLIC_SITE_URL`.
- Clean, readable slugs (`/services/brand-strategy`); internal links between related pages.
- Structured data: `Person` and/or `ProfessionalService` + `WebSite` on home; `FAQPage` where real FAQs exist; `Review` only for genuine reviews.
- Open Graph image 1200×630 per key page; favicons and app icons from the real logo.
- `sitemap.ts` lists every public route; `robots.ts` blocks everything until launch.
- Content: one primary topic per page, descriptive headings, real expertise and evidence (E-E-A-T).
- Redirect old URLs (in `next.config.ts` `redirects()`) when replacing an existing site.

---

## 7. Performance optimisation

Targets (mobile): **LCP < 2.5s, CLS < 0.1, INP < 200ms, Lighthouse ≥ 90.**

- Server Components by default; keep client JS small. Audit any new `"use client"` boundary.
- `next/image` everywhere: correct `sizes`, AVIF/WebP (configured), `priority` on the hero image only, explicit dimensions or aspect ratio (no CLS).
- `next/font` only, at most two families; no external font CSS.
- No heavy libraries for simple effects (CSS + IntersectionObserver first).
- Lazy-load below-the-fold embeds (video, booking widgets, maps) with a facade/placeholder.
- Third-party scripts via `next/script` with `strategy="lazyOnload"` or `afterInteractive`; question every one.
- Cache Components: keep pages fully static where possible; isolate dynamic parts in `<Suspense>`.
- Check the build output: every marketing route should be `○ (Static)`.

---

## 8. Code quality standards

- TypeScript strict, no `any`, no unused code, no commented-out blocks.
- Small components; data separated from presentation; typed variant maps instead of string concatenation.
- Tokens only, no magic values. `cn()` for conditional classes.
- Naming: components `PascalCase`, hooks `useX`, utilities `camelCase`, files match exports.
- Comments explain _why_, not _what_; placeholders tagged `PLACEHOLDER`.
- `npm run check` and `npm run build` must pass. Fix warnings; don't silence them without a reason in a comment.
- No new dependency without justification (size, maintenance, necessity), logged in the dev log.

---

## 9. Testing & review checklist (before marking work done)

**Build**

- [ ] `npm run check` passes
- [ ] `npm run build` passes; routes static where expected

**Visual**

- [ ] Matches DESIGN.md (tokens, type scale, spacing, buttons, image treatment)
- [ ] Checked at 360 / 390 / 768 / 1024 / 1280 / 1440px
- [ ] Hover, focus and active states present; no layout shift on load

**Content integrity**

- [ ] No invented client facts, testimonials, stats or logos
- [ ] No lorem ipsum; all placeholders clearly marked and listed
- [ ] Links resolve (no 404s); CTAs point to the right destinations

**Accessibility & SEO**

- [ ] Section 5 checklist
- [ ] Metadata, canonical, sitemap entry added for new pages

**Performance**

- [ ] Images optimised and sized; hero uses `priority`
- [ ] No unnecessary client components or third-party scripts

**Docs**

- [ ] DEVELOPMENT_LOG entry added; DESIGN / ARCHITECTURE / CONTENT docs updated if affected; `/styleguide` updated for new primitives

**Pre-launch extras**

- [ ] Search for `PLACEHOLDER` and `<ImagePlaceholder` returns nothing in production pages
- [ ] Legal pages present; forms tested end-to-end
- [ ] Production env vars set; `NEXT_PUBLIC_SITE_INDEXABLE=true` only on production
- [ ] OG previews checked (LinkedIn / Facebook debuggers); sitemap submitted to Search Console
