import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import MobileBookingBar from './components/MobileBookingBar'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import ChatWidget from './chat/ChatWidget'
import { chatConfig } from './config/chat'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import { getService, showPreviewNotices } from './config/site'
import { useSeo } from './lib/useSeo'
import { useSpotlight } from './lib/useSpotlight'
import { matchRoute, RouterProvider, useRouter } from './lib/router'
import { preparePath, RouteView } from './routes'
import './styles/chrome.css'

/**
 * The assistant only appears to patients once a live backend is connected. Until then
 * its sample-reply preview shows while previewing (locally, or live while previewOnLive is on).
 */
const showAssistant = (chatConfig.mode === 'live' && !!chatConfig.backendUrl) || showPreviewNotices

function Shell() {
  const { path } = useRouter()
  const route = useMemo(() => matchRoute(path), [path])
  const mainRef = useRef<HTMLElement>(null)
  const first = useRef(true)
  // The assistant reads the browser window as it renders, so it is added once the page runs
  // in a browser (never in the pre-rendered HTML).
  const [inBrowser, setInBrowser] = useState(false)
  useEffect(() => setInBrowser(true), [])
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
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <RouteView key={path} route={route} />
        </Suspense>
      </main>
      <SiteFooter />
      <MobileBookingBar treatment={treatment} />
      <FloatingWhatsApp />
      {showAssistant && inBrowser && <ChatWidget />}
    </>
  )
}

/** initialPath: the page to render when pre-rendering to HTML (no browser location then). */
export default function App({ initialPath }: { initialPath?: string }) {
  return (
    <RouterProvider prepare={preparePath} initialPath={initialPath}>
      <Shell />
    </RouterProvider>
  )
}
