# Development Log

Newest entries first. Add an entry for every meaningful working session: what changed, why, and what is next.

---

## 2026-12-17 (late night): Services cards, bigger photos, no numbering

- Feedback: the thumbnail was too small, the right side of each card looked empty, and the 01–04 numbering should go.
- Each service card is now a full-height photo (5 of 12 columns on desktop, 16:10 on top on mobile) beside the content: icon + title, summary, "included" chips, then the individual service cards. The photo alternates left/right down the page and zooms slightly on hover.
- Removed all numbering: the jump-nav numbers, "Service 0X" label, the large background numeral and the "01.1" item indexes. The dark ink panel is gone; cards use the paper surface.
- Verified: check and build pass; screenshotted at 1440 and 390.

---

## 2026-12-17 (night): Services thumbnails

- Request: add thumbnails to the four service cards; temporary Unsplash stock approved as a stand-in.
- Each dark service panel now opens with a 2:1 thumbnail, the orange icon disc overlapping its corner; the image zooms slightly on card hover. Item cards are vertically centred beside the taller panel.
- `ServiceGroup` gains `thumbnail?: ImageAsset` and `thumbnailLabel`. Until `thumbnail` is set, a labelled `ImagePlaceholder` shows instead (marked PLACEHOLDER).
- Stock photos (Unsplash License: Walls.io, Blake Wisz, Jakob Dalbjörn, Luke Chesser) downloaded by the user, resized to 1800×1200 (98–271 KB) in `public/images/services/`, and set as `thumbnail` in `serviceGroups`. Marked PLACEHOLDER; replace with Muniba's own photos before launch.
- Verified: check passes; screenshotted at 1440 and 390.

---

## 2026-12-17 (evening): Services page service cards

- Feedback: the Services list read as plain text and didn't look like a services menu.
- `ServiceGroups` rebuilt: a jump nav of pill links (icon + number + name) to each group, then one card per group. Left: dark ink panel with an orange icon disc, "Service 0X" label, title, summary, "included" chips and a faint oversized number. Right: each service as its own card (check marker, "01.1" index, title, body) that lifts with an orange top rule on hover; an odd last card spans both columns so single-service groups don't leave a gap. Groups reveal on scroll.
- New: `ui/ServiceIcon` (line icons keyed by group slug). `Reveal` accepts `id` so it can be an anchor target.
- No copy changed; all text still comes from `serviceGroups`.
- Verified: screenshotted in Chrome at 1440 and 390; check passes.

---

## 2026-12-17 (later): Compact footer, uncropped New in Asia banner

- Feedback: the footer was far too tall; the New in Asia image cut faces off at the bottom.
- Footer is now compact (about 290px on desktop, was about 1,070px): wordmark and tagline, nav links separated by small orange dots, email and a round LinkedIn button; bottom row with copyright, location and a round back-to-top button. The oversized wordmark and the footer "Book a call" are gone (the CTA band above already has it). One row from `xl`; below that the nav and contact share a row; on phones the nav is a 3-column grid.
- New in Asia: replaced the 16:9 crop with `umair-new-in-asia-banner.jpg`, the article's banner cropped from the portfolio screenshot (all ten portraits and the title visible). The old `umair-new-in-asia-feature.jpg` and the unused `Figure` `crop` prop were removed.
- Verified: footer and featured section screenshotted in real Chrome at 1440/1280/1024/768/360, no horizontal overflow; check and build pass.

---

## 2026-12-17: Design pass on Home sections and footer (client feedback)

- Feedback: footer and client list looked plain/off-design; featured result had a huge image beside an empty text column; stats band should animate; "Who I work with" needed to look more polished.
- Footer rebuilt: wordmark, tagline and location; Explore and Contact columns (email, LinkedIn with icon, "Book a call"); back-to-top; oversized pale wordmark cropped at the bottom edge.
- Home client list is now `ClientCards`: monogram avatar (orange / teal / ink), name, industry, LinkedIn link; card lifts on hover; staggered reveal. Results keeps the detailed `ClientList`.
- Featured result: text column is sticky on desktop and gains Umair's four stats; the New in Asia image is cropped to 16:9 (`Figure` `crop` prop) so the gallery no longer towers over the text.
- Stats band: numbers count up from zero when scrolled into view (`ui/CountUp`), items rise in one after another and the orange rule draws in. 4-stat bands go 2 columns until `xl`; figure size capped so "193% & 221%" never leaves its column.
- "Who I work with": the five client fields as a numbered card with the hero's teal slab behind it and a handwritten note. Field list in `home.fields`, worded from the approved copy.
- New: `ui/CountUp`, `ui/Reveal`, `ui/ScribbleArrow` (moved out of Hero), `sections/ClientCards`.
- `Reveal` is progressive: server HTML is visible; hiding starts only after hydration, so nothing stays hidden without JavaScript. `CountUp` renders the final value on the server and for reduced motion; screen readers always get the final value.
- Verified in real Chrome (playwright-core from the scratchpad, not a project dependency): count-up reaches the real values; with JS disabled stats are visible; no horizontal overflow and no stat overflowing its column at 360/390/768/1024/1280/1440 on Home and Results. `npm run check` and `npm run build` pass.

---

## 2026-12-16: Approved website copy applied to every page

- Sources: `Muniba Javed_ Website Copy.docx` (wording for all five pages) and `Muniba LinkedIn Portfolio (1).docx` (adds Umair Shahzad's results and three screenshots). `src/content/site-content.ts` rewritten from them, grouped by page.
- New sections: Home "Featured result"; Results "Featured case study" (first on the page, `#featured-case-study`), "Across my other client accounts", "Client snapshots"; About "My story" and a 4-step "How I work"; Contact message template with a Copy button and "What happens next". The About story and Results case-study placeholders are gone; the testimonials placeholder stays.
- Primary CTA label is now "Book a call" (header, hero, CTA bands). It still links to `/contact` because no booking link has been supplied.
- New components: `sections/CaseStudyGallery` (used on Home and Results), `ui/CopyButton` (client; clipboard + `aria-live` confirmation). `Hero` takes an optional `proof` line; `CtaBand` now requires `title` and `body`; `StatsBand` uses 3 columns when given more than 4 stats. `ServiceGroup` gains `cardBody` and `tags`; new `TextBlock` type.
- Images: `umair-favikon-ranking.jpg`, `umair-top-posts.jpg`, `umair-new-in-asia-feature.jpg` in `public/images/results/` (converted from PNG, 81–234 KB). The portfolio's six content-planner screenshots are not used: the copy doesn't call for them.
- Person JSON-LD gains `email` and `address` (Rawalpindi, PK). Meta descriptions rewritten (150–160 chars).
- Results h1 highlight is split per word: `.hl` is `nowrap`, and "straight from LinkedIn" is wider than a 360px screen.
- Small text that used `text-ink-mute` in new or rewritten spots uses `text-ink-soft` (mute is below 4.5:1 on oat).
- Verified: `npm run check` and `npm run build` pass; screenshots of all pages at 1440px and 360px, no horizontal overflow.
- Still pending: booking link, portraits, logo, testimonials, legal pages.

---

## 2026-12-14: Contact email and LinkedIn added

- `src/config/site.ts`: email `munibajaved121@gmail.com` and LinkedIn `https://www.linkedin.com/in/muniba-javed-97291a1a8/` (share-tracking query params stripped).
- They now render on Contact ("Email me" + "Message me on LinkedIn" buttons, plus the plain address) and in the footer; the contact placeholder disappears automatically. Home `Person` JSON-LD gains `sameAs`.
- Layout: the Contact page email button uses a short label (a nowrap pill with the full address overflowed at 360px); footer Contact column widened to 3/12 with `break-all` on the address.
- Still pending: booking link, portrait photos, story, testimonials.

---

## 2026-12-12: Restyle to match the reference

- Client feedback: the look didn't follow the reference. Tokens now mirror its CSS (colours, Newsreader/Hanken Grotesk/Caveat, type scale, 1480px container, section rhythm, 4px radius, shadow).
- New: `Hero` (strike + highlight headline, handwritten note, 4:5 frame with teal slab, rotated sticker, round stamp) and `Marquee` (orange band of Muniba's service names).
- Restyled: Button (orange pill with dark text; secondary = text + arrow), Header (solid oat, serif/italic wordmark, centred links), dark CTA band, StatsBand, sand Footer. Heading `<em>` = teal highlight, `<s>` = orange strike.
- Small orange labels use `accent-deep` for contrast.
- Verified: check + build pass; hero checked at 390/1024/1440/1920 (2-line headline on desktop like the reference).

---

## 2026-12-12: Split into its own project

- Muniba's site moved out of `~/personal-brand-site` (which belongs to a different client) into this standalone repo `~/muniba-website`, with fresh git history.
- Package renamed to `muniba-website`.

---

## 2026-12-11: Pages built from Muniba's portfolio

**Client:** Muniba Javed (LinkedIn management for founders and operators). Source material: `Muniba LinkedIn Portfolio.docx`.

**Done**

- Pages: Home, About, Services, Results (results & case studies), Contact. Nav, sitemap and per-page metadata updated; Person JSON-LD on Home.
- All copy lives in `src/content/site-content.ts`. Facts, figures, services and client details come only from the portfolio; headlines are light rewrites of its wording.
- New sections: `PageHero`, `StatsBand`, `ServiceGroups`, `ClientList`, `CtaBand`. New UI: `Figure` (framed screenshot), `ContentPlaceholder` (visible "content pending" block).
- Screenshots used (in `public/images/results/`): four analytics charts, two top-post screenshots (Jay Varman, Navin Ramharak) and one sample weekly report (Ayda Ahmed). The charts are not attributed to a client because the document doesn't say whose they are.
- Screenshots deliberately **not** used: outreach/lead lists, content calendars, connection trackers and the approval doc. They contain third-party names, LinkedIn URLs and internal client working files.
- `siteConfig` gained `bookingUrl`. The Contact page and footer render email/booking/LinkedIn automatically once set.

**Verified**

- `npm run check` and `npm run build` pass; all routes are static.
- Screenshots at 1440px and 390px for all five pages; no horizontal overflow; lazy-loaded images confirmed loading on scroll.

**Placeholders remaining:** portrait photos (Home, About), Muniba's story (About), contact details (Contact, footer), case studies & testimonials (Results), pricing (Services, optional), brand identity (colours/fonts/logo still provisional).

---

## 2026-12-11: Phase 1 foundation

**Done**

- Studied the benchmark (rachellounds.com.au): section flow, type pairing (serif display + grotesk body), warm neutral + deep ink + one warm accent, 4px image radius, pill buttons, fluid `clamp()` spacing, single easing curve. Recorded in `docs/DESIGN.md`. Its branding, copy and assets are not reused.
- Scaffolded Next.js 16.5.1 (App Router, Turbopack, Cache Components, Partial Prefetching), React 19.3, TypeScript 5, Tailwind CSS 4.3 with `src/` layout and the `@/*` alias.
- Created design tokens (`src/styles/theme.css`), base styles (`src/styles/base.css`) and provisional fonts (Source Serif 4 + Manrope, in `src/config/fonts.ts`).
- Built primitives: `Container`, `Section`, `Header` (sticky, scroll state, accessible full-screen mobile menu), `Footer`, `SkipLink`, `Button`, `Heading`, `Eyebrow`, `ImagePlaceholder`; hook `useInView`; helpers `cn`, `buildMetadata`.
- SEO: metadata helper, `robots.ts` and noindex meta until `NEXT_PUBLIC_SITE_INDEXABLE=true`, `sitemap.ts`, 404 page.
- Holding home page plus internal `/styleguide` (noindex).
- Added Prettier with Tailwind class sorting, plus `typecheck`, `format` and `check` scripts. ESLint ignores `_`-prefixed unused vars.
- Wrote docs, CLAUDE.md, README and the `website-development` skill.
- Initialised a standalone git repo with an initial commit. No remote, nothing pushed.

**Verified**

- `npm run check` passes (typecheck, lint, Prettier).
- `npm run build` passes; all routes prerender statically.
- Visual check (Playwright) at 1440px and 390px: home, styleguide and mobile menu.
- `robots.txt` disallows all and pages emit `noindex, nofollow` by default.

**Issues found & fixed**

- The mobile menu panel was invisible when opened: the header's `backdrop-filter` became the containing block for the `position: fixed` panel. Blur is now removed while the menu is open.
- Cache Components rejects `new Date()` during prerender, so the footer year comes from a `"use cache"` function.

**Next**

- Waiting on client materials (see `CONTENT_REQUIREMENTS.md`) and the GitHub repository URL.
