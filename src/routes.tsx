import type { ComponentType } from 'react'
import { hasPublishedArticles, hasResults, hasVideos, pageLaunch, showPreviewNotices } from './config/site'
import { matchRoute, type Route } from './lib/router'

/**
 * Each page is its own download. A page's code is fetched before it is shown (on first load
 * and before each navigation), so the page never flashes a loading state.
 */
type Props = Record<string, unknown>
type Loader = () => Promise<ComponentType<Props>>

const loaders: Record<string, Loader> = {
  home: () => import('./pages/Home').then((m) => m.default as ComponentType<Props>),
  services: () => import('./pages/Services').then((m) => m.default as ComponentType<Props>),
  service: () => import('./pages/ServiceDetail').then((m) => m.default as ComponentType<Props>),
  results: () => import('./pages/Results').then((m) => m.default as ComponentType<Props>),
  team: () => import('./pages/Team').then((m) => m.default as ComponentType<Props>),
  about: () => import('./pages/About').then((m) => m.default as ComponentType<Props>),
  international: () => import('./pages/InternationalClients').then((m) => m.default as ComponentType<Props>),
  videos: () => import('./pages/Videos').then((m) => m.default as ComponentType<Props>),
  blog: () => import('./pages/Blog').then((m) => m.default as ComponentType<Props>),
  article: () => import('./pages/Article').then((m) => m.default as ComponentType<Props>),
  contact: () => import('./pages/Contact').then((m) => m.default as ComponentType<Props>),
  privacy: () => import('./pages/Legal').then((m) => m.Privacy as ComponentType<Props>),
  accessibility: () => import('./pages/Legal').then((m) => m.Accessibility as ComponentType<Props>),
  notFound: () => import('./pages/NotFound').then((m) => m.default as ComponentType<Props>),
}

/** Which page component a route shows, with its props. Empty sections show "not found" on the live site. */
export function pageFor(route: Route): { key: string; props: Props } {
  switch (route.name) {
    case 'home': return { key: 'home', props: {} }
    case 'services': return { key: 'services', props: {} }
    case 'service': return { key: 'service', props: { slug: route.slug } }
    // /work/ and /reviews/ are older addresses for the combined Results page.
    case 'results':
    case 'work':
    case 'reviews': return { key: hasResults || showPreviewNotices ? 'results' : 'notFound', props: {} }
    case 'team': return { key: 'team', props: {} }
    case 'about': return { key: 'about', props: {} }
    case 'international-clients': return { key: pageLaunch.internationalClients ? 'international' : 'notFound', props: {} }
    case 'videos': return { key: hasVideos || showPreviewNotices ? 'videos' : 'notFound', props: {} }
    case 'blog': return { key: hasPublishedArticles || showPreviewNotices ? 'blog' : 'notFound', props: {} }
    case 'article': return { key: 'article', props: { slug: route.slug } }
    case 'contact': return { key: 'contact', props: {} }
    case 'privacy': return { key: 'privacy', props: {} }
    case 'accessibility': return { key: 'accessibility', props: {} }
    default: return { key: 'notFound', props: {} }
  }
}

const loaded = new Map<string, ComponentType<Props>>()
const pending = new Map<string, Promise<void>>()

/** Fetch a page's code (once). */
export function loadPage(key: string): Promise<void> {
  if (loaded.has(key)) return Promise.resolve()
  let p = pending.get(key)
  if (!p) {
    p = loaders[key]().then((C) => { loaded.set(key, C) })
    pending.set(key, p)
  }
  return p
}

/** Fetch the code for the page at a path, e.g. before navigating to it. */
export const preparePath = (path: string) => loadPage(pageFor(matchRoute(path)).key)

/** Fetch every page (used when pre-rendering the site to HTML). */
export const loadAllPages = () => Promise.all(Object.keys(loaders).map(loadPage))

/** Renders the page for a route. Suspends (React's loading protocol) if its code isn't loaded yet. */
export function RouteView({ route }: { route: Route }) {
  const { key, props } = pageFor(route)
  const C = loaded.get(key)
  if (!C) throw loadPage(key)
  return <C {...props} />
}
