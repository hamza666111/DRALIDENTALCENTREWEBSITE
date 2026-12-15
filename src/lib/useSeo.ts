import { useEffect } from 'react'
import { seo } from '../config/site'
import { absolute, metaFor } from './seo'
import type { Route } from './router'

function setMeta(attr: 'name' | 'property', key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!content) { el?.remove(); return }
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.content = content
}

/** Client-side head management. See README for the static-rendering handoff. */
export function useSeo(route: Route, path: string) {
  useEffect(() => {
    const m = metaFor(route, path)
    const url = m.canonical || absolute(path)
    const imageUrl = absolute(m.ogImage || seo.socialImage || '/og-image.jpg')

    // Document Title
    document.title = m.title

    // Standard Meta Tags
    setMeta('name', 'description', m.description)

    // Open Graph Metadata
    setMeta('property', 'og:site_name', seo.siteName)
    setMeta('property', 'og:locale', seo.locale || 'en')
    setMeta('property', 'og:title', m.title)
    setMeta('property', 'og:description', m.description)
    setMeta('property', 'og:type', m.ogType || (route.name === 'article' ? 'article' : 'website'))
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', imageUrl)
    setMeta('property', 'og:image:width', '1200')
    setMeta('property', 'og:image:height', '630')
    setMeta('property', 'og:image:alt', `${seo.siteName} Preview`)

    // Twitter Card Metadata
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', m.title)
    setMeta('name', 'twitter:description', m.description)
    setMeta('name', 'twitter:image', imageUrl)

    // Robots Directive
    const preview = !seo.domain
    if (!preview) setMeta('name', 'robots', m.noindex ? 'noindex, follow' : 'index, follow')
    else if (!document.head.querySelector('meta[name="robots"]')) setMeta('name', 'robots', 'noindex, nofollow')

    // Canonical Tag
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (url && !m.noindex && !preview) {
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = url
    } else {
      link?.remove()
    }

    // Machine-Readable JSON-LD Schemas (GEO / Rich Snippets)
    document.head.querySelectorAll('script[data-seo]').forEach((n) => n.remove())
    m.jsonLd.forEach((d) => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.dataset.seo = ''
      s.textContent = JSON.stringify(d)
      document.head.appendChild(s)
    })
  }, [route, path])
}
