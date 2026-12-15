# Dr Ali Dental Centre website: handoff guide

Read this file before changing anything. It explains what the site is, how it is built, where
everything lives, the rules the owner has set, what has changed, and what is still open.
Last updated: 16 December 2026 (`main` on GitHub: `hamza666111/DRALIDENTALCENTREWEBSITE`).

---

## 1. Quick facts

| | |
| --- | --- |
| Clinic | Dr Ali Dental Centre (short form DADC), Shop# 2 Ground Floor, Galaxy Mall, Airport Rd, Lahore 54000 |
| Phone / WhatsApp | 0328 2333999 / `923282333999` |
| Hours | Monday to Saturday 3:00 PM to 10:00 PM, Sunday closed (Pakistan time, UTC+5) |
| Dentists | Dr. Ali Azhar (founder), Dr. Maria Khan (braces and clear aligners), Dr. Usman Tariq (dental surgeon, oral and maxillofacial surgery) |
| Stack | React 19, TypeScript 5.9 (strict), Vite 8, Tailwind CSS v4, no UI or animation libraries |
| Rendering | Every public page is pre-rendered to static HTML at build time; the React app then takes over in the browser |
| Repository | GitHub `hamza666111/DRALIDENTALCENTREWEBSITE`, branch `main` (see rules) |
| Status | Design, content, prices and pages are done. Waiting on real reviews, before/after cases, videos, articles, clinic photos and the live domain |

---

## 2. Ground rules (set by the owner; follow them)

1. **Git: commit and push only when the owner asks.** The site lives on GitHub (`hamza666111/DRALIDENTALCENTREWEBSITE`, branch `main`). Never force-push or rewrite `main` without the owner's say-so, and don't open pull requests, deploy or publish anything unless asked. (On 16 December 2026 the owner replaced the earlier GitHub `main`, which had a separate history with an admin workspace; a copy is kept only on the owner's PC as local branch `backup/github-main-before-replace`.)
2. **No emojis anywhere on the website.**
3. **Clinic content is real and must stay word for word.** Doctors' details, treatments, descriptions and prices in `src/config/site.ts` were supplied by the clinic. Only cosmetic edits (capitalisation, punctuation, headings) are allowed.
4. **Never invent facts.** That means no fake reviews, patients, before/after results, statistics, credentials or claims. Figures about other countries (International page) must have a published source in `src/config/international.ts`.
5. **Samples stay labelled, and come off before launch.** `src/config/previewSamples.ts` holds labelled samples (stock photos, invented reviews, third-party YouTube videos). At the owner's request (16 December 2026) the live site currently shows the complete preview, samples and drafts included, so the owner can review it on the live link: `previewOnLive = true` in `src/config/site.ts`. Keep every sample labelled "Sample", and set `previewOnLive` to `false` before the real public launch.
6. **Verify changes in the browser** at phone (375px) and desktop (1440px) sizes, and run the typecheck and build before saying something works.
7. Use clear, plain language with the owner; they are not a developer.

---

## 3. Running the project

pnpm is pinned in `.mise.toml` but may not be on PATH. These commands always work from the project folder:

```powershell
node node_modules/typescript/bin/tsc --noEmit -p .        # typecheck
node node_modules/vite/bin/vite.js                         # dev server on http://localhost:8443
node node_modules/vite/bin/vite.js build                   # client build into dist/
node scripts/prerender.mjs                                 # pre-render pages into dist/ (after the build)
```

With pnpm available: `pnpm dev`, `pnpm build` (build plus pre-render), `pnpm build:spa` (no pre-render), `pnpm preview`.

If `node_modules` is broken (for example `ERR_MODULE_NOT_FOUND: rolldown`), reinstall with:

```powershell
$env:CI='true'; npx -y pnpm@10.34.3 install --config.confirmModulesPurge=false
```

Claude preview servers are defined in `.claude/launch.json`: `dadc-dev` (port 8443) and `dadc-prod-check` (serves a build folder on port 4174). `.claude/` is intentionally never committed.

### Going live (the one setting)

Set `VITE_SITE_URL` to the real address, for example `VITE_SITE_URL=https://www.example-clinic.com` (no trailing slash), in `.env.production` or the host's environment settings, then run the full build. That single value switches on:

- `index, follow` robots tags (otherwise every page is `noindex, nofollow`)
- canonical links (otherwise none are written)
- `sitemap.xml` and an `Allow` robots.txt (otherwise robots.txt is `Disallow: /` and no sitemap is built)

The host should serve `404.html` for unknown paths and redirect paths without a trailing slash to the slash version.

---

## 4. How the site works

```
index.html ─ main.tsx ─ (loads the current page's code) ─ App.tsx
                                                           ├─ SiteHeader (info bar + sticky header + menu drawer)
                                                           ├─ <main> RouteView ← routes.tsx (one code chunk per page)
                                                           ├─ SiteFooter
                                                           ├─ MobileBookingBar (phones/tablets)
                                                           ├─ FloatingWhatsApp (desktop)
                                                           └─ ChatWidget (development only, preview mode)
```

- **Routing:** `src/lib/router.tsx` is a small history-API router (`RouterProvider`, `useRouter`, `Link`, `matchRoute`). Always use `<Link to="/path/">` for internal links, with a trailing slash. Before each navigation the router fetches the next page's code (`preparePath`), then swaps pages inside a View Transition (crossfade), unless reduced motion is on.
- **Page loading:** `src/routes.tsx` maps each route to a lazily loaded page (`pageFor`, `loadPage`, `RouteView`). It also decides when a section shows "not found" on the live site (Results, Videos and Blog without content).
- **Pre-rendering:** `scripts/prerender.mjs` builds `src/entry-server.tsx` for Node, renders every path from `paths()`, and writes `dist/<page>/index.html` with that page's own `<head>` (title, description, robots, canonical, Open Graph, JSON-LD), plus `dist/404.html`. Pages carry `data-prerendered` on `<html>`, so entrance animations are skipped on that first view; the router removes it on the first navigation.
- **Browser-only code** (window, document, clocks, media queries) must not run during render, because pre-rendering has no browser. Use effects, or guard with `typeof window === 'undefined'`. Examples: `useMediaQuery` returns false on the server, and `OpenStatus` and the International clocks render nothing time-based on the server.
- **SEO at runtime:** `src/lib/useSeo.ts` updates the head after client navigation, using the same `metaFor()` in `src/lib/seo.ts` that pre-rendering uses.
- **Dev versus live behaviour** (all in `src/config/site.ts`):
  - `previewOnLive` (currently `true`, at the owner's request) makes the live build behave like local preview. Set it to `false` before the real launch.
  - `showPreviewNotices` and `showDrafts` are true in development builds and while `previewOnLive` is on: they show draft articles, internal notes, the assistant preview and labelled samples, and pre-rendering then also builds Results, Videos, Blog and draft articles.
  - `isDevPreview` makes Results, Videos and Blog appear in the menu while previewing.
  - On the live site the menu and sitemap use real content only: `hasResults` (consented cases or reviews), `hasVideos` (published videos), `hasPublishedArticles` (articles with `status: 'reviewed'`). `pageLaunch.internationalClients` controls the International page.
  - `resultCases()`, `resultReviews()` and `galleryVideos()` return real content, or samples in development.

---

## 5. Folder map

```
brand-source/dadc-logo.svg     Full logo artwork (1.2 MB, not served). Small renders live in public/brand/.
public/
  brand/logo-96.webp|png, logo-192.png, logo-512.png   Logo renders (header uses the 3 KB WebP)
  favicon.ico, favicon-32.png, apple-touch-icon.png
  og-image.jpg                 1200x630 share image
  team/*.png                   Original portraits; team/home/*.webp are the optimised copies used on pages
  chat/                        Assistant mascot images
scripts/prerender.mjs          Static HTML generation (see section 4)
src/
  main.tsx                     Entry: fonts, global CSS, loads current page code, mounts App
  App.tsx                      Shell (header, main, footer, booking bar, floating WhatsApp, dev chat)
  routes.tsx                   Page registry, code splitting, live/dev gating
  entry-server.tsx             Build-time renderer and <head> builder
  index.css                    Tailwind import, design tokens, shared utilities, motion system
  styles/chrome.css            Header, info bar, menu drawer, footer, booking bar, shared page details
  config/
    site.ts                    ALL clinic content: clinic, pricing, services, clinicians, articles,
                               reviews, cases, videos, nav, integrations, flags
    servicesPage.ts            "What brings you in?" concerns and Services FAQs
    international.ts           International page: country facts, cost table, sources, stay plans,
                               steps, FAQs, online consultation
    googleReviews.ts           Genuine Google reviews, the Google rating and profile link
    previewSamples.ts          Development-only samples (cases, reviews, videos)
    chat.ts                    Assistant mode ('preview' | 'live') and backendUrl
  lib/
    router.tsx                 Router and Link
    seo.ts                     metaFor(), JSON-LD, sitemap entries, base URL
    useSeo.ts                  Client-side head updates
    whatsapp.ts                WhatsApp URLs and messages, PKR fee formatting
    openStatus.ts              Live open/closed status and hours in the visitor's time zone
    phone.ts                   Local and international phone formats
    images.ts                  Unsplash srcset helper, portraitImage() WebP helper
    clinicians.ts, articles.ts Visibility helpers
    useMediaQuery, useReveal, useSpotlight, useActiveSection   Small hooks
  components/                  Shared UI (see section 7)
  pages/                       One file per page plus page CSS (home.css, services.css,
                               results.css, international.css, team.css)
  chat/                        DADC Assistant interface (preview mode, development only)
HANDOFF.md                     This guide
README.md                      Shorter developer notes
DADC-Technical-Audit.md, HOMEPAGE-REDESIGN.md   Older documents from before this work (historical)
```

---

## 6. Pages

| Address | File | What it does |
| --- | --- | --- |
| `/` | `pages/Home.tsx` | Hero with live status, location strip, featured treatments with prices, team, international teaser with animated globe, care philosophy, booking steps, FAQs, visit details, appointment form, journal (when published), closing CTA |
| `/services/` | `pages/Services.tsx` | "What brings you in today?" hero, concern explorer (section 8), "Not sure" banner, full fee list as a price sheet, FAQs, visit details |
| `/services/<slug>/` | `pages/ServiceDetail.tsx` | One template for all 13 treatments: hero with price, sticky section menu that tracks reading, clinic sections (myths, causes, benefits and so on), fees with price options and cost factors, Results and Videos when content exists, related treatments, booking band |
| `/team/` | `pages/Team.tsx` + `components/ClinicianProfile.tsx`, `TeamSpotlight.tsx` | Dentist cards with a cinematic hover preview on desktop, full profiles below |
| `/about/` | `pages/About.tsx` | 2023 story, principles, treatment tiles with prices, team, clinic space, first visit |
| `/international-clients/` | `pages/InternationalClients.tsx` | Flight-path hero, online consultation (video-call graphic, clocks, hours in the visitor's time zone), country tabs with sourced facts, cost comparison, what fits your stay, how it works, FAQs, sources |
| `/results/` (also `/work/`, `/reviews/`) | `pages/Results.tsx` | Dark intro with the Google rating, then a light before/after gallery: a sticky "Find your treatment" bar that tracks the section being read, one numbered section per treatment with a grid of case cards (slider, case title, note, treating dentist), a consent note and "Ask about" button. Then the drifting review rows and the full review list. Supports `?treatment=<slug>` |
| `/videos/` | `pages/Videos.tsx` + `components/VideoGallery.tsx` | Masonry gallery that keeps each video's shape, kind filters, full-screen player |
| `/blog/`, `/blog/<slug>/` | `pages/Blog.tsx`, `pages/Article.tsx` | Journal list and article template (contents list tracks the section being read). Hidden on the live site until an article is reviewed |
| `/contact/` | `pages/Contact.tsx` | Appointment request form (hands off to WhatsApp), details with live status, map, steps |
| `/privacy/`, `/accessibility/` | `pages/Legal.tsx` | Legal pages; "to confirm" notes show in development only |
| anything else | `pages/NotFound.tsx` | 404 |

---

## 7. Key components

- `SiteHeader`: desktop info bar (status, address, hours, phone) that scrolls away; sticky glass header with logo, centred menu (inline at 1400px and above, otherwise a drawer) and a booking button; reading-progress line on treatment and article pages.
- `SiteFooter`, `MobileBookingBar` (floating bar below 1200px: Call / WhatsApp / Book on Home and Services, a single WhatsApp button elsewhere), `FloatingWhatsApp` (1200px and above).
- `WhatsAppCTA`: every WhatsApp button. Messages come from `lib/whatsapp.ts` (`appointmentMessage`, `bookingMessage(treatment, concern)`, `clinicianMessage`).
- `ConcernExplorer` + `concerns.css` + `ConcernIllustration`: the Services concern explorer (section 8).
- `SectionNav`: sticky "On this page" menu for treatment pages.
- `OpenStatus`: "Open now · until 10 PM" style status, worked out on Lahore time.
- `VideoGallery` + `videos.css`: video cards and lightbox. `Compare` (exported from `pages/Results.tsx`) is the before/after slider used on Results and treatment pages.
- `PageIntro`, `BookingPanel`, `BookingBand`, `ContactPanel`, `FAQAccordion`, `Reveal`, `Breadcrumbs`, `AppointmentForm`, `ArticleCard`, `Logo`, `Icons`, `ToothIllustration`, `ArchLine`.
- Unused but kept: `PriceTable`, `TreatmentRow`, `BeforeAfter` (older versions).

---

## 8. Signature interactions

- **Concern explorer (Services):** on desktop (1024px and above), 8 concerns on the left, written as the patient would say them ("I have a toothache or sensitive teeth"). Hover, focus or click lights up a dark stage. It has a per-concern glow colour, orbiting graphics, an animated illustration, and treatment rows with price, Book now (WhatsApp message naming the treatment and concern) and a details link. The explorer is sized to fit one screen below the header. "Find your concern" scrolls to `#concern-explorer`. On phones and tablets it becomes illustrated tiles that open an animated bottom sheet. Concern data lives in `config/servicesPage.ts`.
- **Team hover preview:** on desktop with a mouse, hovering a dentist card opens a cinematic profile panel over the intro text. It is hidden from screen readers because the full profiles below carry the same content.
- **Results:** cases grouped into numbered treatment sections with a sticky jump bar; every case card has its own before/after slider with a "Drag to compare" hint (arrow keys work too). Below that, two rows of reviews drift in opposite directions with a pause button.
- **Videos:** any aspect ratio (16:9, 9:16, 1:1, 4:5) keeps its shape. YouTube, MP4 files in `/public/videos` and Instagram links are supported.
- **International:** clinic hours converted to the visitor's time zone, live clocks, and an animated video-call mock-up for online consultations.
- **Live status:** the info bar, hero, menu, footer and contact details show open/closed status worked out on Lahore time.

---

## 9. Design system

- **Fonts** (self-hosted via `@fontsource`, Latin only, imported in `main.tsx`): Instrument Serif (headings, italic accents), Manrope (body), JetBrains Mono (prices, hours, labels, section numbers).
- **Colours** (`@theme` in `index.css`): ink `#111719`, muted `#526169`, brand `#0788b8`, action `#006b91`, accent `#12a8d6`, glow `#5fd4f5`, pale `#e8f3f6`, night `#0c1a21`. Dark "stage" panels use `#10303c` to `#071419` gradients.
- **Motion:** one easing curve (`--ease`) and three speeds (`--t1` 160ms, `--t2` 320ms, `--t3` 720ms). Everything respects `prefers-reduced-motion`.
- **Utility classes:**
  - `.eyebrow`, `.data` (mono numbers) and `.section-index` (the "01 ── Title" markers)
  - `.lift` (hover rise) and `.spotlight` (pointer-following border glow, driven by `useSpotlight`)
  - `.glass`, `.bg-grid`, `.aurora` (hero light)
  - `.reveal` / `.stagger` (scroll-in, via `Reveal`), `.gradient-text`
  - `.btn`, `.btn-primary`, `.btn-secondary` and `.btn-light` (light sweep on hover), `.text-link`
- **CSS layout:**
  - `index.css`: tokens and global utilities.
  - `styles/chrome.css`: header, footer and booking bar, plus shared page details. It is imported last, so its rules can override the page styles.
  - Page CSS files load with their page.
  - Unlayered rules beat Tailwind utilities.
- **Breakpoints:** 1400px (full menu), 1360px (Team preview compact), 1200px (booking bar versus floating WhatsApp; info bar shown), 1024px (concern explorer, Results stage), 768px and 640px (phone layouts).
- **Accessibility conventions:**
  - tap targets of at least 44px
  - visible focus rings
  - keyboard support for tabs, sliders, sheets and lightboxes, with focus trapping and Escape to close
  - one `<h1>` per page and no skipped heading levels
  - meaningful `alt` text, and stock photos are labelled "Illustrative"

---

## 10. Content: where it lives and how to add more

All content is in `src/config/`. After editing, run the typecheck and check the page in the browser.

**Treatments** (`services` in `site.ts`): each has `slug`, `name`, `category`, `summary`, `headline`, `intro`, `geoDirectAnswer` (the "In short" box), and `fee: { amount, max, from, basis }`. They also carry `costFactors`, `priceOptions` (for example the crown types), `feeNotes`, `overview`, `sections` (clinic content blocks with `style: 'list' | 'numbered' | 'checks' | 'myths'`), `ctaTitle`, `related` and `articles`. Fees are formatted by `formatFee` and `formatFeeWithBasis` (for example "PKR 3,500 – 7,000"). Old slugs redirect through `slugAliases`. All treatments are real and `confirmed: true`, except Removable Dentures, which still uses earlier draft copy and an unconfirmed fee.

**Reviews** (`src/config/googleReviews.ts`): 96 genuine Google reviews, copied word for word on 16 December 2026 (emojis removed, spacing fixed, nothing reworded), newest first. The same file holds `googleRating` (5.0 from 152 reviews, with the month it was checked) and `googleProfileUrl`. When adding reviews, update the score, count and month together. Add new ones at the top in this format:

```ts
{ author: 'Name as on Google', date: 'November 2026', rating: 5, text: '…exact text…' },
```

`featuredReviews` picks the reviews shown on Home. The rating badge (`components/GoogleRating.tsx`) appears in the Home hero, the desktop info bar and the Results hero, and links to `/results/#reviews`. Still unset: `integrations.reviewSubmitUrl` (the "Leave a review" link; copy it from the clinic's Google Business Profile, under "Ask for reviews").

**Before/after cases** (`cases`): only with documented patient consent. Put photos in `public/results/`, with before and after framed the same way.

```ts
{ id: 'veneers-001', title: 'Composite veneers, four front teeth', treatment: 'veneers', clinician: 'Dr. Ali Azhar', consentConfirmed: true, before: '/results/veneers-001-before.jpg', after: '/results/veneers-001-after.jpg', summary: 'One visit.' }
```

**Videos** (`videos`): `aspect` is width divided by height.

```ts
{ id: 'rct-explained', title: 'What happens during a root canal', kind: 'informational', source: { type: 'youtube', id: 'VIDEO_ID' }, aspect: 16 / 9, treatments: ['rct-root-canal'], published: true }
{ id: 'whitening-reel', title: 'Whitening day', kind: 'reel', source: { type: 'file', src: '/videos/whitening.mp4' }, poster: '/videos/whitening.jpg', aspect: 9 / 16, treatments: ['teeth-whitening'], published: true }
```

Downloading the clinic's own reels as MP4 gives the best result. Instagram links only open on Instagram.

**Articles** (`articles` + `articleBodies`): an article appears on the live site only when `status: 'reviewed'`, ideally with `author`, `reviewer` and `published` filled in. The first reviewed article also brings back the Blog menu link and sitemap entries.

As soon as real reviews, cases or videos exist, the samples disappear and the menu links, sitemap entries and pre-rendered pages for Results and Videos appear automatically.

**Clinicians** (`clinicians`): real data. Portraits are in `public/team/`; add an optimised WebP copy and register it in `portraitWidths` in `lib/images.ts`.

---

## 11. SEO, answer engines (AEO) and generative search (GEO)

- Every public page is pre-rendered with full text, one `<h1>`, a unique title (65 characters or fewer) and a description (160 characters or fewer).
- **JSON-LD:**
  - `Dentist` (organisation, address, hours, phone and logo) on every page
  - `BreadcrumbList` on inner pages
  - `MedicalProcedure` with PKR price ranges on each treatment page
  - `FAQPage` and `ItemList` on Services
  - `Article` for reviewed articles
- **Answer-friendly writing:** question-style headings, "In short" summaries (`data-geo-answer`), FAQs, and cited statistics on the International page.
- **Indexing:** gated on `VITE_SITE_URL` (section 3). Results, Videos and Blog are excluded until they have real content. `/work/` and `/reviews/` are never indexed; they are aliases of `/results/`.

---

## 12. Change history (oldest first)

| Commit | Summary |
| --- | --- |
| `b236577`, `fd2ef8b`, `c2bb18d` | Original site, image fix, first homepage redesign (before this work) |
| `d7342db` | Launch-blocking UX fixes: Team overflow, floating buttons, tap targets, tiny text, honest phone formats, preview-only labels, empty pages hidden |
| `702dc1c` | Clinic-supplied content and PKR prices for all treatments; Wisdom Tooth Extraction and Dental Jewellery added; Services rebuilt as "What brings you in?"; 2023 story on About |
| `b106c4c` | Book now buttons with treatment and concern WhatsApp messages |
| `da36f16` | Design system (mono data type, accent, motion, buttons, spotlight cards, view transitions, live status, reading progress); restyled chrome, Services and treatment pages |
| `d5a481c` | Design applied to Home, Team, About, Blog, Contact, legal; legal notes development-only |
| `07e962c` | Team page cinematic hover preview |
| `b40a1a0` | Animated concern explorer (desktop stage, mobile bottom sheet) |
| `6343c3c` | International Clients, Results & reviews and Videos pages; results and videos on treatment pages |
| `c2eb827` | Header reorganised (info bar, centred menu); online consultation section |
| `bc0cc72` | Realistic development-only samples (Unsplash photos, sample reviews, YouTube videos) |
| `bcf2390` | Results gallery fits one screen; cases grouped by treatment |
| `354c1ea` | Pre-rendering, code splitting, self-hosted fonts, 3 KB logo, WebP portraits, Blog gating, indexing gated on the domain, copy and alt text fixes |
| `2bcc9d5` | Audit fixes: robots/sitemap without a domain, shorter titles and descriptions, noscript heading, small text and tap targets, this guide |
| `64a8236` | 96 Google reviews; 5.0 Google rating badge (info bar, Results); Home reviews band after treatments; full review list on Results; menu label "Results / Reviews" |
| `65cfa41` | Team page: dentists as profile cards (photo, details, Book appointment) that shuffle in, kept clear of the floating buttons |
| `09338ac` | Results gallery rebuilt as numbered treatment sections with a sticky "Find your treatment" bar and case cards |
| `39f571a` | Google rating badge removed from the Home hero |
| `18f3ea5` | Guide updated: the site is on GitHub `main`; push only when the owner asks |
| (next commit) | `previewOnLive`: the live site shows the complete preview (labelled samples, drafts, notes, assistant) until the real launch |

---

## 13. Open items (need the clinic or owner)

- [ ] Before the real launch: set `previewOnLive` to `false` in `src/config/site.ts` (hides samples, drafts and internal notes from the live site).
- [ ] Live domain: set `VITE_SITE_URL` (section 3).
- [x] Genuine Google reviews: 96 added (section 10). Google shows only about 100 of the 152 without signing in; the rest can be added later.
- [ ] Consented before/after cases, the clinic's own videos, and reviewed articles (section 10).
- [ ] Real clinic and treatment-room photos to replace the Unsplash stock images (`images` in `site.ts`, service `image` fields, About gallery).
- [ ] Confirm that wisdom tooth surgery is performed by a registered oral and maxillofacial surgeon (the clinic's own text says so; the Team page calls Dr Usman Tariq a dental surgeon).
- [ ] Removable Dentures: clinic text and fee are still missing.
- [ ] Online consultation: fee (or free), app used (WhatsApp video, Zoom, Meet) and duration.
- [ ] Privacy policy and accessibility statement: owner to complete the "to confirm" items (data contact, retention, step-free access).
- [ ] Appointment form backend (`integrations.appointmentEndpoint`), or confirm the WhatsApp-only flow (current behaviour).
- [ ] DADC Assistant chat is preview-only (`config/chat.ts`); it needs a separate backend before going live.
- [ ] International page sources to double-check: the UK private price ranges come from Whito (a small independent survey), and the 13 million figure is a British Dental Association estimate reported by PA Media.

---

## 14. Audit snapshot (16 December 2026, production build)

| Area | Score | Notes |
| --- | --- | --- |
| Visual design | 8.5 / 10 | Coherent system and distinctive interactions; stock photography is the main gap |
| UI / UX | 8.5 / 10 | Concern-first Services, prices everywhere, WhatsApp booking, accessible controls, sticky section menus |
| Content | 7.5 / 10 | Real clinic text and prices, sourced international facts; reviews, cases, videos and articles still to come |
| Technical SEO | 8.5 / 10 | Pre-rendered pages, unique titles and descriptions, JSON-LD, domain-gated indexing; needs the domain set |
| AEO / GEO | 8 / 10 | Full HTML for AI crawlers, question headings, direct answers, FAQs, cited facts |
| Performance | 8.5 / 10 | Home on a phone: 302 KB in 21 requests, first paint 0.33 s locally, no layout shift; fonts are the largest share (126 KB) |
| Accessibility | 8.5 / 10 | Clean automated checks on 9 pages; reduced motion was not testable in the preview browser |
| Authenticity | 7 / 10 | Real prices and local detail; becomes 8.5 or more with real photos, reviews and articles |

**How to re-check:**

1. Run the typecheck and the full build (with and without `VITE_SITE_URL`).
2. Inspect a few `dist/**/index.html` files: one `<h1>`, a title and description, robots, canonical and JSON-LD in each.
3. Serve the build (`dadc-prod-check`).
4. In the browser, at 375px and 1440px:
   - layout shift should be 0
   - the page should not scroll sideways
   - navigation and the back button should work
   - the console should show no errors

---

## 15. Tips for the next session

- Read `src/config/site.ts` first. Almost every request is a content edit there.
- New page: add a route name in `lib/router.tsx` (`Route` type and `matchRoute`), a loader and `pageFor` case in `routes.tsx`, metadata in `pages` in `lib/seo.ts`, and the path in `paths()` in `entry-server.tsx`. Add a menu item in `navItems` if needed. Keep it pre-render safe.
- Shared header or footer styles belong in `styles/chrome.css`, not page CSS (page CSS only loads with its page).
- After any change, test both a fresh page load (pre-rendered HTML) and client-side navigation.
- Screenshots in the preview pane can lag a step behind; trust measurements made with JavaScript in the page when they disagree.
