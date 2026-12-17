# Design System

> **2026-12-12 update:** At the client's request the visual system now **matches the reference site** (rachellounds.com.au): oat `#F5F1E9` / sand `#E9E2D4` / paper `#FCFAF5` neutrals, ink `#14343A`, orange `#E55E34` (dark `#0B1D21` text on it), teal `#0396A6`; Newsreader 600 headings, Hanken Grotesk body, Caveat notes; 4px radius everywhere; hero strike/highlight devices, photo slab + sticker, orange marquee, dark CTA band, sand footer. Muniba's own copy is used throughout; the reference's text, logo and photos are not. Source of truth: `src/styles/theme.css`. Sections below describing the earlier provisional palette are superseded where they conflict.
>
> **Status (original): PROVISIONAL.** The structure, spacing, components and interaction rules are firm. **Colours and fonts are placeholders** until the client's brand identity is supplied. All values live in [`src/styles/theme.css`](../src/styles/theme.css) and [`src/config/fonts.ts`](../src/config/fonts.ts). Change them there and nowhere else.
>
> The live reference for every token is the internal style guide at `/styleguide` (noindexed).

---

## 1. Reference analysis

**Benchmark:** rachellounds.com.au, a founder-led personal-brand site for a consultant. We take its _quality bar and structural patterns_, not its branding, copy, imagery, colours or fonts.

What makes the reference feel premium:

| Trait                  | Observation                                                                                                                                                   | What we take                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Photography-led        | Real, natural-light lifestyle portraits of the founder carry the emotional weight. Decoration is minimal.                                                     | Imagery is the hero. Layouts give photos room; no stock filler.                |
| Editorial type pairing | A high-contrast serif for headings with a clean grotesk for body, plus a sparing handwritten accent. Headings are sentence case with tight negative tracking. | Serif display + sans body. Sentence case. Optional italic accent word.         |
| Restrained palette     | Deep, desaturated ink, a warm off-white/cream ground, one saturated warm accent and one cool secondary.                                                       | Same _structure_: ink / warm neutral / one accent / one support. Our own hues. |
| Generous whitespace    | Section padding scales fluidly with `clamp()`; wide container (~1480px) with constrained text measures (24–60ch).                                             | Fluid section rhythm, wide container, strict measure caps.                     |
| Soft geometry          | Images have barely-there 4px corners; buttons are full pills.                                                                                                 | `--radius-image: 4px`, `--radius-pill`.                                        |
| Conversion clarity     | One primary CTA ("book a call" style) repeated in nav, hero, mid-page and closing block, always paired with a lower-commitment secondary action.              | Primary + secondary CTA pairs; a single consistent primary action site-wide.   |
| Credibility rhythm     | Hero → intro → offers → founder story → stats + "featured in" logos → testimonials → lead magnet → closing CTA → footer.                                      | A provisional homepage blueprint (§13).                                        |
| Motion                 | Subtle: easing `cubic-bezier(0.22,1,0.36,1)`, fades/rises, a headline marquee.                                                                                | Calm reveal-on-scroll, one easing curve, no flashy effects.                    |

---

## 2. Visual direction

**Keywords:** warm, editorial, confident, personal, calm, uncluttered.

- The person is the brand. Photography of the real client does the persuading; UI stays quiet around it.
- Typography does the design work: big serif headlines, short declarative lines, lots of air.
- One accent colour, used with discipline (CTAs, links, a single highlighted word).
- Light, warm backgrounds with occasional full-width dark (ink) bands for emphasis.
- Asymmetry over centred symmetry: text and image offset on a 12-column grid.

**Avoid:** gradients, glassmorphism, heavy drop shadows, icon-card grids that look templated, stock photography, more than one accent, centred walls of text, all-caps headings.

---

## 3. Colour palette (PROVISIONAL)

Semantic tokens: components reference the _role_, never a hex value.

| Token                    | Hex                   | Role                                                   |
| ------------------------ | --------------------- | ------------------------------------------------------ |
| `surface`                | `#F7F3EC`             | Default page background (warm ivory)                   |
| `surface-alt`            | `#EDE6DA`             | Alternating section background                         |
| `surface-raised`         | `#FFFDF9`             | Cards sitting on `surface`                             |
| `ink`                    | `#1E2B30`             | Headings, dark sections, footer                        |
| `ink-soft`               | `#3C4A4F`             | Body copy                                              |
| `ink-mute`               | `#6B777B`             | Captions and meta (≥14px only)                         |
| `line`                   | `#D9D0C1`             | Borders, dividers                                      |
| `accent`                 | `#9A5B3F`             | Primary CTA, links, highlighted word                   |
| `accent-strong`          | `#7D4631`             | Accent hover/pressed                                   |
| `on-accent`              | `#FFFDF9`             | Text on accent                                         |
| `support`                | `#2F5D57`             | Secondary accent, used sparingly (tags, small details) |
| `on-ink` / `on-ink-soft` | `#F7F3EC` / `#C9D1CF` | Headings / body on dark sections                       |

**Usage ratio:** roughly 70% neutrals (surface family), 20% ink, ≤10% accent + support.

**Contrast (WCAG 2.2 AA):** ink-soft on surface and on-accent on accent both pass for body text. `ink-mute` is for ≥14px secondary text only. **Re-verify every pair when the real palette arrives.**

**When brand colours are supplied:** map them onto these roles in `theme.css`, check contrast, update this table and the style guide.

---

## 4. Typography (PROVISIONAL)

| Role               | Provisional font                            | Token / utility | Why                                                                                              |
| ------------------ | ------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------ |
| Display & headings | **Source Serif 4** (variable, with italics) | `font-display`  | Editorial serif with optical sizes; a stand-in for whatever serif or display face the brand uses |
| Body & UI          | **Manrope**                                 | `font-sans`     | Warm geometric grotesk, legible at small sizes                                                   |

- Loaded with `next/font` (self-hosted, no layout shift, `display: swap`).
- To swap: change the imports in `src/config/fonts.ts`. For licensed fonts, put the files in `public/fonts/` and use `next/font/local`.
- Maximum two families plus their italics. A third "handwritten" accent is allowed only if it is part of the client's brand.

### Heading hierarchy & type scale

Fluid sizes (mobile → desktop) via `clamp()`:

| Utility        | Size                 | Line height | Tracking | Use                           |
| -------------- | -------------------- | ----------- | -------- | ----------------------------- |
| `text-display` | 44 → 96px            | 1.02        | −0.03em  | Home hero only                |
| `text-h1`      | 40 → 72px            | 1.05        | −0.025em | Inner-page titles             |
| `text-h2`      | 32 → 52px            | 1.10        | −0.02em  | Section headlines             |
| `text-h3`      | 24 → 32px            | 1.20        | −0.015em | Card / offer titles           |
| `text-h4`      | 19 → 22px            | 1.30        | n/a      | Small headings, FAQ questions |
| `text-lead`    | 18 → 21px            | 1.60        | n/a      | Intro paragraphs              |
| `text-body`    | 17px                 | 1.70        | n/a      | Body copy                     |
| `text-eyebrow` | 13px, 600, uppercase | 1.40        | +0.14em  | Section labels                |

Rules:

- One `<h1>` per page. Never skip levels. Use `<Heading level size>` to separate semantics from appearance.
- Sentence case for headings. Headings use `text-wrap: balance`.
- Measure: headings ≤ 20–26ch, lead ≤ 52ch, body ≤ 60–68ch.
- Accent: at most one italic accent-coloured word or phrase per heading (`<em>`), and not in every heading.

---

## 5. Spacing system

Tailwind's 4px base scale for component spacing, plus fluid section rhythm:

| Token                  | Value                                                      | Use                   |
| ---------------------- | ---------------------------------------------------------- | --------------------- |
| `section-y`            | `clamp(4rem, 9vw, 8rem)` block padding                     | Standard section      |
| `section-y-tight`      | `clamp(3rem, 6vw, 5rem)`                                   | Strips, sub-sections  |
| Gutter                 | `clamp(1.25rem, 4vw, 3rem)` inline padding                 | Built into containers |
| Stack (heading → text) | `mt-6` – `mt-8`                                            | Inside sections       |
| Stack (text → CTA)     | `mt-10`                                                    | Inside sections       |
| Grid gap               | `gap-6` (cards) / `gap-12`–`gap-20` (text + image columns) |                       |

Prefer a few big, consistent gaps over many small ones. Whitespace is a feature.

---

## 6. Layout principles

- **Containers:** `container-site` 1280px (default), `container-wide` 1480px (header, footer, image-led sections), prose ≈ 42rem.
- **Grid:** 12 columns on `lg+`. Typical splits are 7/5, 6/6 and 5/7, with images offset or overlapping section edges for an editorial feel.
- **Rhythm:** alternate `surface` / `surface-alt` sections; at most one or two `ink` bands per page (credibility strip, closing CTA).
- **Hierarchy per section:** eyebrow (optional) → heading → one short paragraph → CTA or content. One idea per section.
- Use the `<Section>` and `<Container>` primitives; never hand-roll padding or max widths.

---

## 7. Buttons & CTAs

| Variant     | Look                                            | Use                                                                    |
| ----------- | ----------------------------------------------- | ---------------------------------------------------------------------- |
| `primary`   | Accent fill, pill, white text → darker on hover | The site's single primary action (e.g. book a call). Max one per view. |
| `secondary` | 1px ink outline, pill → ink fill on hover       | Lower-commitment action beside a primary                               |
| `ghost`     | Text with a 2px accent underline                | Tertiary "Read more" style links, card CTAs                            |
| `inverse`   | Light fill on dark sections                     | Primary action inside `ink` sections                                   |

- Sizes: `md` (44px min height), `lg` (52px). Touch targets are never under 44×44px.
- Labels: verb-first, 2–4 words, specific ("Book a strategy call", not "Submit").
- Pattern: **primary + secondary pair** in the hero and closing CTA; microcopy line beneath the primary where it reduces friction.
- Hover: colour change ~200ms; press: 1px down. No scaling or glow.

---

## 8. Navigation

- **Desktop (≥1024px):** wordmark/logo left; 4–6 links right; primary CTA button last. Sticky; transparent at the top, then a 95%-opaque surface with a hairline once scrolled. Active page: accent underline + `aria-current`.
- **Mobile (<1024px):** logo + hamburger (44px target). Opens a full-screen panel of large serif links with a full-width CTA. It closes on Escape, on link click and on route change, and locks body scroll while open.
- Keep labels short and concrete. Anchor links (e.g. "Newsletter") are allowed.
- Skip-to-content link is the first focusable element.

---

## 9. Cards

- Use cards only when content is genuinely repeated (services, case studies, articles). Two key offers can be **large image + text blocks**, not cards.
- Style: `surface-raised` or transparent, `rounded-card` (12px) _or_ no radius with a top `line` border; no heavy shadows (`shadow-soft` only on hover, if at all).
- Content order: image (optional) → eyebrow/meta → h3 → one or two lines → ghost CTA.
- Whole card clickable via an overlaid link, with a visible focus state.

---

## 10. Image treatment

- **Real client photography only** for final assets. Until supplied, use `<ImagePlaceholder label="…" ratio="…">`; never random stock.
- Preferred ratios: portrait **4:5** and **3:4** for people, **3:2** or **16:9** for environments; square for testimonial avatars.
- Corners: `rounded-image` (4px). Avatars round.
- Natural light, warm grading, consistent colour temperature across the set; no filters or heavy overlays. If text overlays an image, use a subtle ink gradient and check contrast.
- Compositions: single tall portrait beside text; clusters of two or three offset images; occasional full-bleed band.
- Always `next/image` with explicit `sizes`, meaningful `alt` (empty `alt=""` for decorative), `priority` only for the LCP hero image.
- Logos in `public/brand/` (SVG preferred); press/"featured in" logos monochrome at reduced opacity.

---

## 11. Responsive breakpoints

Tailwind defaults (mobile-first):

| Name  | Min width | Typical target                                         |
| ----- | --------- | ------------------------------------------------------ |
| base  | 0         | Phones (design at 375–390px)                           |
| `sm`  | 640px     | Large phones                                           |
| `md`  | 768px     | Tablets portrait                                       |
| `lg`  | 1024px    | Tablets landscape / small laptops: desktop nav appears |
| `xl`  | 1280px    | Laptops / desktops                                     |
| `2xl` | 1536px    | Large screens: content stops growing at container max  |

Typography and section spacing scale fluidly, so breakpoints mainly handle _layout_ changes (columns, nav).

---

## 12. Mobile design principles

- Design the 390px layout first; it is most of the traffic for a personal brand.
- Single column; image usually **after** the headline in the hero so the message is visible without scrolling.
- Hero headline fits in about 3–4 lines; CTA visible in the first viewport.
- Full-width primary buttons in stacked CTA pairs.
- Body text never below 16px; tap targets ≥44px with ≥8px spacing.
- Avoid horizontal scrolling except for intentional carousels (which must also be swipe- and keyboard-operable).
- Test at 360, 390, 768, 1024, 1280 and 1440px.

---

## 13. Provisional page blueprint (Home)

Structure inspired by the benchmark's conversion flow. Final sections depend on client content.

1. Header (sticky)
2. Hero: short headline, one-line sub-copy, primary + secondary CTA, microcopy, portrait image
3. Intro / positioning statement
4. Offers / ways to work together (2–3 large image + text blocks)
5. About / founder story teaser + photo
6. Credibility strip (ink band): real stats, "featured in" logos
7. Testimonials (real, approved quotes only)
8. Lead magnet / newsletter sign-up (if the client has one)
9. Closing CTA (headline question + CTA pair)
10. Footer

---

## 14. Animation & interaction

- **One easing curve:** `ease-out-soft` = `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Durations:** hover/colour 150–250ms; reveal 600–800ms; menu 300ms.
- **Reveal on scroll:** opacity 0→1 + 16px rise, once per element, staggered ≤ 80ms (`reveal` utility + `useInView` hook).
- **Allowed extras (sparingly):** a slow text marquee, subtle image parallax ≤ 20px.
- **Never:** bouncing, spinning, autoplaying carousels without controls, scroll-jacking, animating layout properties (animate `transform`/`opacity` only).
- **Reduced motion:** `prefers-reduced-motion` disables transitions and reveals globally (already in `base.css`).
- No animation library is installed; CSS covers the above. Add one only if a specific interaction justifies it.

---

## Changelog

| Date       | Change                                                                                                                                                                                                         |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-11 | Initial provisional design system created from reference analysis (Phase 1).                                                                                                                                   |
| 2026-12-12 | Restyled to match the reference: palette, fonts, buttons, hero devices, marquee, CTA band, footer.                                                                                                             |
| 2026-12-17 | Compact one-row footer (dot-separated nav, round LinkedIn and back-to-top buttons).                                                                                                                            |
| 2026-12-17 | Services page: jump-nav pills and service cards (ink panel with orange icon disc + light item cards, hover lift with orange top rule).                                                                         |
| 2026-12-17 | Services cards: full-height photo alternating sides, content + item cards beside it; numbering removed.                                                                                                        |
| 2026-12-17 | Footer rebuilt (columns, CTA, oversized wordmark, later replaced by the compact footer); client monogram cards; count-up stats with staggered reveal; fields card with teal slab; sticky featured-result text. |
| 2026-12-16 | Hero proof line (orange left rule); case-study gallery; copyable message template on Contact. Long highlights split per word so they can wrap on mobile.                                                       |
