import { flushSync } from 'react-dom'
import { createContext, useCallback, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react'

export const normalize = (p: string) => (p.endsWith('/') ? p : `${p}/`)

const Ctx = createContext<{ path: string; navigate: (to: string) => void }>({ path: '/', navigate: () => {} })

export function RouterProvider({ children, prepare, initialPath }: { children: ReactNode; prepare?: (path: string) => Promise<unknown>; initialPath?: string }) {
  const [path, setPath] = useState(() => normalize(initialPath ?? window.location.pathname))

  useEffect(() => {
    const onPop = async () => {
      const p = normalize(window.location.pathname)
      await prepare?.(p).catch(() => undefined)
      setPath(p)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [prepare])

  const navigate = useCallback(async (to: string) => {
    const [p, hash] = to.split('#')
    const next = normalize(p || '/')
    // Fetch the next page's code first, so the change is instant once it happens.
    await prepare?.(next).catch(() => undefined)
    const go = () => {
      // After the first navigation, page entrance animations play as normal again.
      document.documentElement.removeAttribute('data-prerendered')
      window.history.pushState({}, '', to)
      flushSync(() => setPath(next))
      if (hash) document.getElementById(hash)?.scrollIntoView()
      else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    // Crossfade between pages where the browser supports it, unless motion is reduced.
    if (typeof document.startViewTransition === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t = document.startViewTransition(go)
      // A newer navigation can skip this transition; that's expected, not an error.
      t.ready.catch(() => undefined)
      t.finished.catch(() => undefined)
    } else go()
  }, [prepare])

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
