import { flushSync } from 'react-dom'
import { createContext, useCallback, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react'

export const normalize = (p: string) => (p.endsWith('/') ? p : `${p}/`)

const Ctx = createContext<{ path: string; navigate: (to: string) => void }>({ path: '/', navigate: () => {} })

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(() => normalize(window.location.pathname))

  useEffect(() => {
    const onPop = () => setPath(normalize(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to: string) => {
    const [p, hash] = to.split('#')
    const go = () => {
      window.history.pushState({}, '', to)
      flushSync(() => setPath(normalize(p || '/')))
      if (hash) document.getElementById(hash)?.scrollIntoView()
      else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    // Crossfade between pages where the browser supports it, unless motion is reduced.
    if (typeof document.startViewTransition === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(go)
    } else go()
  }, [])

  return <Ctx.Provider value={{ path, navigate }}>{children}</Ctx.Provider>
}

export const useRouter = () => useContext(Ctx)

export function isActive(current: string, to: string) {
  return to === '/' ? current === '/' : current.startsWith(to)
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter()
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  )
}

export type Route =
  | { name: 'home' }
  | { name: 'services' }
  | { name: 'service'; slug: string }
  | { name: 'results' }
  | { name: 'work' }
  | { name: 'reviews' }
  | { name: 'team' }
  | { name: 'about' }
  | { name: 'international-clients' }
  | { name: 'videos' }
  | { name: 'blog' }
  | { name: 'article'; slug: string }
  | { name: 'contact' }
  | { name: 'privacy' }
  | { name: 'accessibility' }
  | { name: 'notFound' }

export function matchRoute(path: string): Route {
  const parts = path.split('/').filter(Boolean)
  if (parts.length === 0) return { name: 'home' }
  const [a, b] = parts
  if (parts.length === 1) {
    const simple = ['services', 'results', 'work', 'reviews', 'team', 'about', 'international-clients', 'videos', 'blog', 'contact', 'privacy', 'accessibility'] as const
    const hit = simple.find((s) => s === a)
    return hit ? ({ name: hit } as Route) : { name: 'notFound' }
  }
  if (parts.length === 2 && a === 'services') return { name: 'service', slug: b }
  if (parts.length === 2 && a === 'blog') return { name: 'article', slug: b }
  return { name: 'notFound' }
}
