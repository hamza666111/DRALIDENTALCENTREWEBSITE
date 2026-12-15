/**
 * Server entry used only at build time (scripts/prerender.mjs) to write every page as real
 * HTML, so search engines and AI crawlers that don't run JavaScript still see the content,
 * title, description and structured data of each page.
 */
import { renderToString } from 'react-dom/server'
import App from './App'
import { articles, hasPublishedArticles, hasResults, hasVideos, pageLaunch, seo, services, showDrafts, showPreviewNotices } from './config/site'
import { matchRoute } from './lib/router'
import { absolute, metaFor } from './lib/seo'
import { loadAllPages } from './routes'

export const prepare = () => loadAllPages()

/** Every public page that should exist as a static HTML file. */
export function paths(): string[] {
  const list = ['/', '/services/', ...services.map((s) => `/services/${s.slug}/`), '/team/', '/about/', '/contact/', '/privacy/', '/accessibility/']
  if (pageLaunch.internationalClients) list.push('/international-clients/')
  // While previewing (previewOnLive), pages with only samples or drafts are built too.
  if (hasResults || showPreviewNotices) list.push('/results/')
  if (hasVideos || showPreviewNotices) list.push('/videos/')
  if (hasPublishedArticles || showDrafts) {
    list.push('/blog/')
    for (const a of articles) if (a.status === 'reviewed' || showDrafts) list.push(`/blog/${a.slug}/`)
  }
  return list
}

export const render = (path: string) => renderToString(<App initialPath={path} />)

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** <head> tags for a page: the same values the browser sets after load (see useSeo). */
export function head(path: string): string {
  const m = metaFor(matchRoute(path), path)
  const url = m.canonical || absolute(path)
  const image = absolute(m.ogImage || seo.socialImage || '/og-image.jpg')
  // Until the real domain is configured (VITE_SITE_URL), pages stay out of search results.
  const robots = !seo.domain ? 'noindex, nofollow' : m.noindex ? 'noindex, follow' : 'index, follow'
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    // Canonical links only once the real domain is known; never point at a placeholder.
    seo.domain && !m.noindex && url ? `<link rel="canonical" href="${esc(url)}" />` : '',
    `<meta property="og:site_name" content="${esc(seo.siteName)}" />`,
    `<meta property="og:locale" content="${esc(seo.locale || 'en')}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:type" content="${m.ogType}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    // JSON-LD: escape "</" so the data can never close the script element early.
    ...m.jsonLd.map((d) => `<script type="application/ld+json" data-seo>${JSON.stringify(d).replace(/<\//g, '<\\/')}</script>`),
  ]
  return tags.filter(Boolean).join('\n    ')
}
