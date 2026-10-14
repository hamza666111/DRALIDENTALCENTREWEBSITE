# DADC dental clinic website

React 19 + TypeScript + Vite + Tailwind CSS v4. Client-rendered single-page app with a small built-in router (no extra routing library).

> Status: **not production-ready.** Clinic facts, fees, clinical review, booking delivery, logo and domain are still missing. See "Before public launch".

## Routes

| Route | File | Notes |
| --- | --- | --- |
| `/` | `src/pages/Home.tsx` | Hero, treatment index, booking steps, reserved reviews/cases, articles, visit info |
| `/services/` | `src/pages/Services.tsx` | Category filter, treatment list, fee table, FAQs |
| `/services/[slug]/` | `src/pages/ServiceDetail.tsx` | One template for every service in config |
| `/work/` | `src/pages/Work.tsx` | Consented cases + accessible before/after control |
| `/reviews/` | `src/pages/Reviews.tsx` | Genuine reviews only |
| `/about/` | `src/pages/About.tsx` | Story, Listen/Explain/Care, team, clinic space |
| `/blog/` | `src/pages/Blog.tsx` | Search, category filter, pagination (7 per page) |
| `/blog/[slug]/` | `src/pages/Article.tsx` | Reusable article template |
| `/contact/` | `src/pages/Contact.tsx` | WhatsApp, details, map, appointment request form |
| `/privacy/`, `/accessibility/` | `src/pages/Legal.tsx` | Owner-review fields highlighted |
| anything else | `src/pages/NotFound.tsx` | 404 with links to Home, Services, Contact |

Routing: `src/lib/router.tsx` (`matchRoute`, `Link`, history API, back/forward). Use `<Link to="/path/">` for internal links.

## Components (`src/components/`)

SiteHeader (sticky, scroll shadow, mobile drawer < 1200px), SiteFooter, WhatsAppCTA, MobileBookingBar, PageIntro, Breadcrumbs, TreatmentRow, PriceTable, FAQAccordion, ArticleCard, SectionHeading, plus BeforeAfter, AppointmentForm, BookingPanel, ContactPanel, Reveal, ArchLine, ToothIllustration, Logo, Icons.

Design tokens (colours, fonts, radii) live in `src/index.css` under `@theme`. Layout helpers: `.shell` (max 1280px, 20/24/32/48px gutters) and `.grid-layout` (4/8/12 columns).

## Editing content: `src/config/site.ts`

Everything editable is in this one file. Unknown values are `null` and render as "To be confirmed". Never use `0` as a placeholder fee.

- **Branding / logo**: put the original logo file in `public/` (e.g. `public/dadc-logo.svg`) and set `clinic.logo.src = '/dadc-logo.svg'` with its real `width`/`height`. Until then a plain "DADC" text wordmark is shown. Replace `public/favicon.svg` with a favicon derived from the logo.
- **Clinic details**: `clinic.address`, `city`, `postcode`, `phone`, `whatsapp`, `email`, `openingHours`, `mapEmbedUrl`. These feed the header CTAs, footer, contact page, home visit section and structured data.
- **Prices**: set `pricing.currency` (ISO code, e.g. `'MYR'`) and each service's `fee.amount` / `fee.from` / `fee.basis`, plus `included` and `additional`. A fee only shows once both the currency and the amount are set.
- **Add a service**: append an object to `services` with a unique `slug`. The list, fee table, footer, contact form options and detail route update automatically. Set `confirmed: true` and `review: { reviewer, date }` once a clinician has approved it.
- **Add an article**: append to `articles` (metadata) and add a matching entry in `articleBodies` (sections with `id`, `title`, `body`, optional `points`/`sub`, `services`, `references`). Set `status: 'reviewed'` plus real `author`, `reviewer` and `published` (ISO date) to publish.
- **Add a review**: append to `reviews` (`author`, `source`, `date`, `text`, `url` of the original). Genuine, attributable reviews only. `integrations.reviewSummary` shows a score only when you fill it from a verified source.
- **Add a consented case**: append to `cases` with `consentConfirmed: true`, `treatment` (a service slug), `clinician`, and `before`/`after` images of **identical dimensions**. Cases without consent are never shown.
- **Team** (`/team/`, About preview, service pages): edit `clinicians` in `src/config/site.ts` (type `Clinician`). Replace the two `placeholderClinician()` entries with real profiles: `name`, `role`, `portrait {src,width,height}` + `portraitAlt`, `qualifications[]` (exact wording), `clinicalFocus[]` ("Areas of clinical focus"; only say specialist if registered), `experienceText` (free text, never calculated), `registrationBody`/`registrationNumber`, `bio`, `approachToCare` (40–70 words, clinician-approved), `relatedServiceSlugs[]`, `displayOrder`, `published: true`. Empty fields are omitted on published profiles. Placeholders show only in development builds; `/team/` is noindex and left out of the sitemap until at least one profile is published. Helpers: `src/lib/clinicians.ts`.

## WhatsApp

`src/lib/whatsapp.ts` builds `https://wa.me/<digits>?text=<encoded message>`. Set `clinic.whatsapp` in international format (digits, no `+`). Messages ask for an appointment; they never claim one is reserved. Treatment pages add the treatment name. With no number set, buttons show an honest "not configured" note instead of a link. The Call button only appears when `clinic.phone` is set.

## Appointment form / backend

`src/components/AppointmentForm.tsx`. Set `integrations.appointmentEndpoint` to a URL that accepts a JSON POST: `{ name, phone, email, date, time, treatment, consent }`. Any 2xx response shows "Request received" (still not a confirmed booking). Anything else shows a failure message with Try again, and the form blocks duplicate submits while pending. With no endpoint, valid details are handed off to WhatsApp, or shown as "Prototype — not submitted" if there's no WhatsApp number either. A success message is never simulated. The form collects no medical history or attachments. No analytics are installed; if you add any, do not send form values.

## Motion

- Hero entrance: opacity + 12px rise, 450ms. Section reveal: one-time, 16px, triggered by IntersectionObserver, and always shown after 2.5s.
- Buttons: 160ms colour transition, 0.98 press. Treatment rows: pale-blue background + 4px arrow on hover **and** focus. Images: zoom capped at 1.025.
- `prefers-reduced-motion: reduce` removes the animations, transitions and smooth scrolling. Content is only hidden for reveals once JS has run, so it never stays hidden. No carousels, autoplay or scroll hijacking.

## SEO

- Per-route title, description, Open Graph, canonical and JSON-LD: `src/lib/seo.ts` + `src/lib/useSeo.ts`.
- `seo.domain` in `src/config/site.ts` is `null`, so **every page is noindex**, there are no canonical URLs and no sitemap is built. `public/robots.txt` has `Disallow: /`.
- **Production switch** (do deliberately, only on the production deployment):
  1. Set `seo.domain = 'https://your-verified-domain'` (no trailing slash) and optionally `seo.socialImage`.
  The build then writes `dist/sitemap.xml` (static routes + confirmed, reviewed services + reviewed articles) and an indexable `robots.txt` pointing to it (plugin `dadcSitemap` in `vite.config.ts`).
- Draft articles are excluded from production builds (`showDrafts` is only true in dev). Unreviewed service pages and the 404 are always `noindex`. Blog search/filter state is not in the URL, so there are no crawlable filter variants.
- Structured data: `Dentist` only when a verified address and domain exist; `BreadcrumbList` on inner pages; `Article` only for reviewed articles, with author/date/reviewer only when supplied. No review-star markup.

### Limitation: client rendering
This environment produces a client-rendered SPA. Crawlers that don't run JavaScript see only the `index.html` shell (with a `<noscript>` notice), and unknown URLs return HTTP 200 with the client-side 404 page. For production SEO, migrate to static generation:
1. Move to a framework with static export (e.g. Vite + `vite-react-ssg`, or Next.js / Astro). Pages and `src/config` port over unchanged; replace `src/lib/router.tsx` with that framework's router, and swap `Link` imports.
2. Pre-render every path from `sitemapPaths()` plus `/404`, writing `metaFor()` output into each page's `<head>`.
3. Configure the host to serve `404.html` with status 404 for unknown paths, and redirect paths without a trailing slash to the slash version.

## Performance

- Only the home hero image is `fetchpriority="high"`; other images use `loading="lazy"` where below the fold. Aspect-ratio boxes reserve image space to limit layout shift.
- Unsplash images use `auto=format` (AVIF/WebP), and the hero has a responsive `srcset` (`srcSet()` helper).
- Fonts load via `<link>` with preconnect and `display=swap`, with Georgia/system fallbacks. The map iframe is lazy and only renders when `mapEmbedUrl` is set.
- No animation or UI libraries. Targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (**not yet measured on a real deployment**).

## DADC Assistant (chat interface)

Files: `src/chat/` — `ChatWidget` (mount, open/close, scroll lock, focus), `ChatLauncher`, `ChatPanel` (conversation state), `ChatHeader`, `MessageList`, `MessageBubble`, `QuickActions`, `TreatmentCard`, `ChatComposer`, `ChatStatus`, `WhatsAppHandoff`; transport in `service.ts`, types in `types.ts`. Mounted once in `src/App.tsx`.

- **Mode switch**: `src/config/chat.ts` → `mode: 'preview' | 'live'` and `backendUrl`.
  - `preview` (current): deterministic sample replies from `previewAdapter`; nothing leaves the browser. The panel shows "Interface preview — AI not connected" and a **Preview states** menu (long reply, treatment card, connection error, usage limit, unavailable) for inspection.
  - `live` + `backendUrl`: `httpAdapter` POSTs `{ message, history, pagePath, locale }` and expects `{ text, sources?: [{label, href}], treatments?: [slug], handoff?: boolean }`. HTTP 429 → usage-limit state, 503 → unavailable, other failures/timeouts → connection error with Retry. Replies are sanitised: only internal routes or `https` links, and only configured treatment slugs.
  - `live` without `backendUrl`: honest "The live assistant hasn't been connected yet." state; composer disabled; no fake replies.
- **Backend responsibilities** (separately hosted, not in this repo): keep AI provider keys server-side, enforce allowed origins (CORS), rate-limit per client, validate and length-limit input (1,000 chars), constrain answers to verified clinic content, and return only verified source links. Never put secrets in frontend code.
- **Privacy**: history is held in React memory only (lost on reload/clear); nothing is written to localStorage, analytics or console. The WhatsApp handoff sends only the fixed message "Hello DADC, I would like some help planning my visit." — never the transcript. No confidentiality or encryption claims are made.
- **Behaviour**: Enter sends on devices with a keyboard (Shift+Enter = new line; touch-only devices insert a line), IME composition never submits; empty/whitespace blocked; soft 1,000-character limit with an announced message; failed text returns to the composer. Mobile (<640px) is a full-screen modal sized to the visual viewport, locks background scroll, hides the booking bar and restores scroll on close. Tablet/desktop is a 400px panel above the booking bar / bottom-right. Escape closes (or cancels the clear-confirmation first); focus returns to the launcher. New replies are announced via a polite live region; a "New message" button appears instead of force-scrolling.

## Commands and deployment

- Dev server: `pnpm dev`
- Build: `pnpm build` → `dist/`.
- Preview: `pnpm preview`
- The host must serve `index.html` for all routes.

## Before public launch

1. Add the original logo and favicon.
2. Fill in verified address, phone, WhatsApp, email, hours, map and directions.
3. Confirm the currency, fees, inclusions and additional charges.
4. Have a clinician review and sign off service and article copy, recording reviewer and date. Add references.
5. Add real team profiles, genuine reviews and consented cases, or leave the empty states.
6. Replace concept photography with clinic photos.
7. Have the owner complete the privacy policy and accessibility statement.
8. Connect the form backend, or confirm the WhatsApp-only flow.
9. Set the domain and switch on indexing, then migrate to static generation (see above).
10. Run Lighthouse/axe and real-device checks (iOS Safari keyboard, safe areas, 200% zoom).
