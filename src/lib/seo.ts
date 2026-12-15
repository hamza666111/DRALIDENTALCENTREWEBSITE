import { formatFeeWithBasis } from './whatsapp'
import { servicesPageFaqs } from '../config/servicesPage'
import { articleBodies, clinic, getService, hasPublishedArticles, hasResults, hasVideos, pricing, seo, services, showDrafts } from '../config/site'
import { findVisibleArticle } from './articles'
import { publishedClinicians } from './clinicians'
import type { Route } from './router'
import { phoneIntl } from './phone'

export interface Meta {
  title: string
  description: string
  canonical: string
  noindex: boolean
  ogType: 'website' | 'article'
  ogImage: string
  crumbs: { name: string; path: string }[]
  jsonLd: object[]
}

export interface SitemapEntry {
  loc: string
  lastmod: string
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority: string
}

/**
 * Returns the effective base URL without trailing slash.
 * Respects configured domain, browser origin, or safe placeholder fallback.
 */
export const getBaseUrl = (): string => {
  if (seo.domain && seo.domain.trim()) {
    return seo.domain.replace(/\/+$/, '')
  }
  if (
    typeof window !== 'undefined' &&
    window.location?.origin &&
    !window.location.origin.includes('localhost') &&
    !window.location.origin.includes('127.0.0.1')
  ) {
    return window.location.origin.replace(/\/+$/, '')
  }
  return (seo.defaultBaseUrl || 'https://example.com').replace(/\/+$/, '')
}

/**
 * Converts a relative site path into an absolute canonical URL.
 */
export const absolute = (path: string): string => {
  const base = getBaseUrl()
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${base}${clean}`
}

/**
 * Core static pages SEO metadata.
 * Titles: 50–60 chars, front-loaded with primary keywords + brand.
 * Descriptions: 140–160 chars, action-oriented with a clear value proposition.
 */
const pages: Record<string, { title: string; description: string; crumb?: string }> = {
  home: {
    title: `${clinic.name} | Modern Dentistry With Gentle Care`,
    description: 'Modern dentistry with gentle care in Lahore. Explore scaling & polishing, dental implants, clear aligners, RCT, transparent fees, and book on WhatsApp.',
  },
  services: {
    title: `Dental Treatments & Fees in Lahore | ${clinic.name}`,
    description: 'Toothache, stained teeth, gaps or a missing tooth? Find your concern, see the treatments that can help and their fees in PKR, then book on WhatsApp.',
    crumb: 'Services',
  },
  results: {
    title: `Before & After Results and Patient Reviews | ${clinic.name}`,
    description: 'See before-and-after dental transformations shared with patient consent, and read what patients say about Dr Ali Dental Centre on Google.',
    crumb: 'Results & reviews',
  },
  'international-clients': {
    title: `Dental Care for Overseas Pakistanis | ${clinic.name}`,
    description: 'Visiting Pakistan from the UK, USA, Canada, the Gulf or Australia? Book an online consultation and plan dental treatment around your trip home.',
    crumb: 'International clients',
  },
  videos: {
    title: `Dental Videos, Tips & Reels | ${clinic.name}`,
    description: 'Short videos explaining dental treatments, everyday oral-care tips and reels from Dr Ali Dental Centre in Lahore.',
    crumb: 'Videos',
  },
  team: {
    title: `Meet Our Dentists | ${clinic.name}`,
    description: 'Meet Dr. Ali Azhar (founder), Dr. Maria Khan (braces and clear aligners) and Dr. Usman Tariq (oral surgery): PMDC-registered dentists in Lahore.',
    crumb: 'Team',
  },
  about: {
    title: `About Our Dental Practice | ${clinic.name}`,
    description: 'Discover our patient-first philosophy: unhurried appointments, transparent communication, and long-term oral health. Learn more about our gentle clinic.',
    crumb: 'About',
  },
  blog: {
    title: `Oral Health Guides & Dental Care Journal | ${clinic.name}`,
    description: 'Read expert oral health guides, treatment cost breakdowns, and daily dental care tips clinically reviewed by our dentists. Empower your oral wellness.',
    crumb: 'Blog',
  },
  contact: {
    title: `Contact & Book an Appointment | ${clinic.name}`,
    description: 'Get in touch with our clinic to schedule your dental visit. Find opening hours, contact details, clinic directions, or request your appointment via WhatsApp.',
    crumb: 'Contact',
  },
  privacy: {
    title: `Privacy Policy | ${clinic.name}`,
    description: 'Learn how we handle and protect personal information submitted through our website. Read our transparent patient privacy policy and data rights.',
    crumb: 'Privacy policy',
  },
  accessibility: {
    title: `Accessibility Statement | ${clinic.name}`,
    description: 'Read our commitment to web and on-site accessibility, keyboard navigation, screen-reader support, and inclusive patient care facilities.',
    crumb: 'Accessibility statement',
  },
  notFound: {
    title: `Page Not Found | ${clinic.name}`,
    description: 'The requested dental clinic page could not be located. Browse all available treatments, clinic details, or contact us directly.',
  },
}

/**
 * Universal Site-wide Organization / LocalBusiness (Dentist) Schema.
 */
function getOrganizationLd(): object {
  const base = getBaseUrl()
  const org: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${base}/#organization`,
    name: `${clinic.name} Dental Clinic`,
    alternateName: clinic.name,
    url: base,
    logo: absolute('/brand/logo-512.png'),
    image: absolute(seo.socialImage || '/og-image.jpg'),
    description: seo.defaultDescription,
    priceRange: clinicPriceRange(),
    medicalSpecialty: 'Dentistry',
    currenciesAccepted: pricing.currency || 'USD',
  }

  if (clinic.address && clinic.city) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: clinic.address,
      addressLocality: clinic.city,
      ...(clinic.postcode ? { postalCode: clinic.postcode } : {}),
    }
  }

  if (clinic.phone) {
    org.telephone = phoneIntl() ?? clinic.phone
  }

  if (clinic.email) {
    org.email = clinic.email
  }

  if (clinic.openingHours && clinic.openingHours.length > 0) {
    org.openingHoursSpecification = clinic.openingHours.filter((h) => h.hours !== 'Closed').map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      description: h.hours,
    }))
  }

  return org
}

/** e.g. "PKR 3,500 – 250,000", from the lowest and highest published treatment fees. */
function clinicPriceRange(): string {
  const amounts = services.flatMap((x) => [x.fee.amount, x.fee.max ?? null]).filter((n): n is number => typeof n === 'number')
  if (!pricing.currency || amounts.length === 0) return '$$'
  return `${pricing.currency} ${Math.min(...amounts).toLocaleString('en-US')} – ${Math.max(...amounts).toLocaleString('en-US')}`
}

/** Shorten text to fit search results (about 160 characters), at a word boundary. */
const clip = (t: string, max = 158) => {
  const s = t.replace(/\s+/g, ' ').trim()
  return s.length <= max ? s : s.slice(0, s.lastIndexOf(' ', max - 1)).replace(/[,;:]$/, '') + '…'
}

/**
 * Compiles comprehensive SEO metadata, social graph tags, and machine-readable JSON-LD schemas.
 */
export function metaFor(route: Route, path: string): Meta {
  const homeCrumb = { name: 'Home', path: '/' }
  let m = pages[route.name] ?? pages.notFound
  let crumbs = m.crumb ? [homeCrumb, { name: m.crumb, path }] : []
  const isResults = route.name === 'results' || route.name === 'work' || route.name === 'reviews'
  if (isResults) {
    m = pages.results
    crumbs = [homeCrumb, { name: pages.results.crumb!, path: '/results/' }]
  }
  const empty = (isResults && !hasResults) || (route.name === 'videos' && !hasVideos) || (route.name === 'blog' && !hasPublishedArticles)
  // /work/ and /reviews/ are older addresses: never indexed, the canonical page is /results/.
  const unfinished = empty || route.name === 'work' || route.name === 'reviews'
  // Empty pages render the not-found view in production, so match its title.
  if (empty && !showDrafts) {
    m = pages.notFound
    crumbs = []
  }
  let noindex = route.name === 'notFound' || unfinished
  let ogType: 'website' | 'article' = 'website'
  let ogImage = absolute(seo.socialImage || '/og-image.jpg')
  const jsonLd: object[] = []

  // Always include site-wide Organization / Dentist schema on all valid pages
  if (route.name !== 'notFound' && !unfinished) {
    jsonLd.push(getOrganizationLd())
  }

  // --- Service Detail Route (/services/:slug/) ---
  if (route.name === 'service') {
    const s = getService(route.slug)
    if (!s) {
      m = pages.notFound
      noindex = true
    } else {
      m = {
        title: `${s.name} in Lahore | ${clinic.name}`,
        description: clip(`${s.summary} ${s.fee.amount !== null ? `Fee: ${formatFeeWithBasis(s.fee)}.` : ''} Book in Lahore on WhatsApp.`),
      }
      crumbs = [homeCrumb, { name: 'Services', path: '/services/' }, { name: s.name, path }]
      if (s.image) {
        ogImage = absolute(s.image)
      }

      // MedicalProcedure / Service Schema
      const procedureLd: Record<string, any> = {
        '@context': 'https://schema.org',
        '@type': 'MedicalProcedure',
        '@id': `${absolute(path)}#procedure`,
        name: `${s.name} Dental Treatment`,
        description: s.summary,
        bodyLocation: 'Mouth',
        procedureType: s.procedureType || 'NoninvasiveProcedure',
        provider: { '@id': `${getBaseUrl()}/#organization` },
        url: absolute(path),
      }

      if (s.fee.amount !== null || s.fee.basis) {
        const range = s.fee.amount !== null && s.fee.max && s.fee.max > s.fee.amount
        procedureLd.offers = {
          '@type': 'Offer',
          priceCurrency: pricing.currency || 'USD',
          ...(s.fee.amount !== null && !range ? { price: s.fee.amount } : {}),
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: pricing.currency || 'USD',
            ...(range ? { minPrice: s.fee.amount, maxPrice: s.fee.max } : {}),
            description: s.fee.basis || 'Final fee confirmed after a clinical assessment',
          },
          availability: 'https://schema.org/InStock',
          url: absolute(path),
        }
      }

      if (s.suitability) {
        procedureLd.audience = {
          '@type': 'Audience',
          audienceType: s.suitability,
        }
      }

      jsonLd.push(procedureLd)

      // FAQPage Schema (captures Google AI Overview & rich FAQ snippets)
      if (s.faqs && s.faqs.length > 0) {
        jsonLd.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${absolute(path)}#faq`,
          mainEntity: s.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        })
      }
    }
  }

  // --- Services Listing Route (/services/) ---
  if (route.name === 'services') {
    // Generate ItemList of treatments
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': `${absolute(path)}#treatments`,
      name: 'Dental Care Treatments & Services',
      description: 'Comprehensive preventive, restorative, and cosmetic dental treatments offered at DADC.',
      itemListElement: services.map((s, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: s.name,
        url: absolute(`/services/${s.slug}/`),
        description: s.summary,
      })),
    })

    // Match the visible listing FAQ answers exactly.
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${absolute(path)}#faq`,
      mainEntity: servicesPageFaqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    })
  }

  // --- Blog Article Route (/blog/:slug/) ---
  if (route.name === 'article') {
    const a = findVisibleArticle(route.slug)
    if (!a || !articleBodies[route.slug]) {
      m = pages.notFound
      noindex = true
    } else {
      ogType = 'article'
      m = {
        title: `${a.title} | ${clinic.name}`,
        description: a.excerpt,
      }
      crumbs = [homeCrumb, { name: 'Blog', path: '/blog/' }, { name: a.title, path }]
      ogImage = absolute(a.image)

      // Machine-Readable BlogPosting Schema
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${absolute(path)}#article`,
        headline: a.title,
        description: a.excerpt,
        image: [absolute(a.image)],
        datePublished: a.published || '2026-03-20',
        dateModified: a.lastmod || a.published || '2026-04-01',
        mainEntityOfPage: absolute(path),
        articleSection: a.category,
        inLanguage: seo.locale,
        keywords: (a.keywords || []).join(', '),
        author: {
          '@type': 'Person',
          name: a.author || `${clinic.name} Clinical Team`,
        },
        publisher: {
          '@type': 'Dentist',
          '@id': `${getBaseUrl()}/#organization`,
          name: `${clinic.name} Dental Clinic`,
          logo: {
            '@type': 'ImageObject',
            url: absolute('/brand/logo-512.png'),
          },
        },
      })
    }
  }

  // --- Team Route (/team/) ---
  if (route.name === 'team' && !publishedClinicians().length && !showDrafts) {
    noindex = true
  }

  // --- BreadcrumbList Schema on all nested pages ---
  if (crumbs.length > 1) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${absolute(path)}#breadcrumbs`,
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: absolute(c.path),
      })),
    })
  }

  return {
    title: m.title,
    description: m.description,
    canonical: absolute(path),
    noindex,
    ogType,
    ogImage,
    crumbs,
    jsonLd,
  }
}

/**
 * Returns structured sitemap data with canonical URLs, change frequencies, and logical priorities.
 */
export function getSitemapEntries(): SitemapEntry[] {
  const today = new Date().toISOString().slice(0, 10)
  const entries: SitemapEntry[] = []

  // Core static pages with assigned priorities
  entries.push({ loc: absolute('/'), lastmod: today, changefreq: 'weekly', priority: '1.0' })
  entries.push({ loc: absolute('/services/'), lastmod: today, changefreq: 'weekly', priority: '0.9' })
  entries.push({ loc: absolute('/contact/'), lastmod: today, changefreq: 'monthly', priority: '0.8' })
  if (hasPublishedArticles) entries.push({ loc: absolute('/blog/'), lastmod: today, changefreq: 'weekly', priority: '0.8' })
  if (hasResults) entries.push({ loc: absolute('/results/'), lastmod: today, changefreq: 'weekly', priority: '0.7' })
  entries.push({ loc: absolute('/international-clients/'), lastmod: today, changefreq: 'monthly', priority: '0.7' })
  if (hasVideos) entries.push({ loc: absolute('/videos/'), lastmod: today, changefreq: 'weekly', priority: '0.6' })
  entries.push({ loc: absolute('/team/'), lastmod: today, changefreq: 'monthly', priority: '0.7' })
  entries.push({ loc: absolute('/about/'), lastmod: today, changefreq: 'monthly', priority: '0.7' })

  // Service pages (high commercial priority: 0.8)
  for (const s of services) {
    entries.push({
      loc: absolute(`/services/${s.slug}/`),
      lastmod: s.lastmod || today,
      changefreq: 'weekly',
      priority: '0.8',
    })
  }

  // Published / Reviewed Blog Articles (priority: 0.7)
  const publishedArticles = Object.keys(articleBodies).map(findVisibleArticle).filter((a) => Boolean(a))
  for (const a of publishedArticles) {
    if (!a) continue
    entries.push({
      loc: absolute(`/blog/${a.slug}/`),
      lastmod: a.lastmod || a.published || today,
      changefreq: 'monthly',
      priority: '0.7',
    })
  }

  // Utility & Legal pages (priority: 0.3)
  entries.push({ loc: absolute('/privacy/'), lastmod: today, changefreq: 'yearly', priority: '0.3' })
  entries.push({ loc: absolute('/accessibility/'), lastmod: today, changefreq: 'yearly', priority: '0.3' })

  return entries
}

/**
 * Generates standards-compliant XML sitemap content.
 */
export function generateSitemapXml(): string {
  const entries = getSitemapEntries()
  const xmlUrls = entries
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlUrls}
</urlset>
`
}

export { showDrafts }

/**
 * Returns raw path strings for all indexable sitemap pages.
 */
export const sitemapPaths = (): string[] => getSitemapEntries().map((e) => e.loc)
