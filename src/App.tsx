import { useEffect, useMemo, useRef } from 'react'
import MobileBookingBar from './components/MobileBookingBar'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import ChatWidget from './chat/ChatWidget'
import { chatConfig } from './config/chat'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import { getService, hasResults, hasVideos, pageLaunch, showPreviewNotices } from './config/site'
import { useSeo } from './lib/useSeo'
import { useSpotlight } from './lib/useSpotlight'
import { matchRoute, RouterProvider, useRouter, type Route } from './lib/router'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Results from './pages/Results'
import About from './pages/About'
import Team from './pages/Team'
import Blog from './pages/Blog'
import Article from './pages/Article'
import Contact from './pages/Contact'
import { Accessibility, Privacy } from './pages/Legal'
import ServiceDetail from './pages/ServiceDetail'
import Services from './pages/Services'
import InternationalClients from './pages/InternationalClients'
import Videos from './pages/Videos'
import './styles/chrome.css'

/**
 * The assistant only appears to patients once a live backend is connected. Until then
 * its sample-reply preview is available in development builds for review.
 */
const showAssistant = (chatConfig.mode === 'live' && !!chatConfig.backendUrl) || showPreviewNotices

function Page({ route }: { route: Route }) {
  switch (route.name) {
    case 'home': return <Home />
    case 'services': return <Services />
    case 'service': return <ServiceDetail slug={route.slug} />
    // Empty pages stay viewable for review in development only.
    // /work/ and /reviews/ are older addresses for the combined Results page.
    case 'results':
    case 'work':
    case 'reviews': return hasResults || showPreviewNotices ? <Results /> : <NotFound />
    case 'team': return <Team />
    case 'about': return <About />
    case 'international-clients': return pageLaunch.internationalClients ? <InternationalClients /> : <NotFound />
    case 'videos': return hasVideos || showPreviewNotices ? <Videos /> : <NotFound />
    case 'blog': return <Blog />
    case 'article': return <Article slug={route.slug} />
    case 'contact': return <Contact />
    case 'privacy': return <Privacy />
    case 'accessibility': return <Accessibility />
    default: return <NotFound />
  }
}

function Shell() {
  const { path } = useRouter()
  const route = useMemo(() => matchRoute(path), [path])
  const mainRef = useRef<HTMLElement>(null)
  const first = useRef(true)
  useSeo(route, path)
  useSpotlight()

  useEffect(() => {
    if (first.current) { first.current = false; return }
    mainRef.current?.focus({ preventScroll: true })
  }, [path])

  const treatment = route.name === 'service' ? getService(route.slug)?.name : undefined

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[8px] focus:bg-surface focus:px-4 focus:py-3 focus:font-semibold focus:text-action">Skip to content</a>
      <SiteHeader />
      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        <Page key={path} route={route} />
      </main>
      <SiteFooter />
      <MobileBookingBar treatment={treatment} />
      <FloatingWhatsApp />
      {showAssistant && <ChatWidget />}
    </>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  )
}
