import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { clinic, navItems } from '../config/site'
import { isActive, Link, useRouter } from '../lib/router'
import { Close, Clock, Menu, Phone, Pin } from './Icons'
import GoogleRating from './GoogleRating'
import Logo from './Logo'
import OpenStatus from './OpenStatus'
import WhatsAppCTA from './WhatsAppCTA'
import { phoneHref, phoneLocal } from '../lib/phone'

export default function SiteHeader() {
  const { path } = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1400px)')
    const closeDesktop = () => { if (mq.matches) setOpen(false) }
    mq.addEventListener('change', closeDesktop)
    return () => mq.removeEventListener('change', closeDesktop)
  }, [])

  useEffect(() => {
    if (!open) return
    const drawer = drawerRef.current
    const focusables = () => Array.from(drawer?.querySelectorAll<HTMLElement>('a, button') ?? [])
    focusables()[0]?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key === 'Tab') {
        const els = focusables()
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      toggleRef.current?.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <>
      {/* Info bar: live status and clinic details. It sits above the sticky header and simply
          scrolls away, so the sticky header stays 72px tall. */}
      <div className="site-topbar">
        <div className="shell site-topbar-inner">
          <div className="site-topbar-lead">
            <OpenStatus />
            <GoogleRating compact />
          </div>
          <ul>
            {clinic.address && (
              <li>
                <a href={clinic.mapUrl ?? '#'} target="_blank" rel="noopener noreferrer">
                  <Pin size={13} />{[clinic.address, clinic.city].filter(Boolean).join(', ')}<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
            )}
            {clinic.openingHours?.map((h) => <li key={h.days} className={h.hours === 'Closed' ? 'site-topbar-closed' : undefined}><Clock size={13} />{h.days} · <span className="data">{h.hours}</span></li>)}
            {clinic.phone && <li><a href={phoneHref()!}><Phone size={13} /><span className="data">{phoneLocal()}</span></a></li>}
          </ul>
        </div>
      </div>
    <header className={`site-header glass sticky top-0 z-40 border-b transition-[box-shadow,border-color] duration-300 ${scrolled ? 'border-line/80 shadow-[0_10px_30px_-18px_rgba(10,34,48,0.28)]' : 'border-transparent'}`}>
      <div className="shell site-header-main flex h-[72px] items-center justify-between gap-6">
        <Link to="/" className="inline-flex min-h-[44px] items-center shrink-0" aria-label={`${clinic.name} home`}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden flex-1 min-[1400px]:block">
          <ul className="flex items-center justify-center gap-1">
            {navItems.map((n) => {
              const active = isActive(path, n.to)
              return (
                <li key={n.to}>
                  <Link to={n.to} aria-current={active ? 'page' : undefined} className={`nav-link relative inline-flex min-h-[44px] items-center px-3 text-[0.92rem] font-medium transition-colors hover:text-action ${active ? 'text-action' : 'text-ink'}`}>
                    {n.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="hidden shrink-0 items-center min-[1400px]:flex">
          {path === '/' ? <a href="#home-booking" className="btn btn-primary header-booking">Request appointment</a> : <WhatsAppCTA label="Book appointment" showIcon={false} />}
        </div>
        <button ref={toggleRef} type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] text-ink hover:bg-pale min-[1400px]:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(true)}>
          <Menu />
          <span className="sr-only">Open menu</span>
        </button>
      </div>

      {(path.startsWith('/services/') && path !== '/services/') || (path.startsWith('/blog/') && path !== '/blog/') ? <span className="read-progress" aria-hidden /> : null}

      {/* Portal: the header's backdrop-filter would otherwise trap this fixed overlay inside the 72px header. */}
      {open && createPortal(
        <div className="fixed inset-0 z-[65] min-[1400px]:hidden">
          <div className="drawer-scrim absolute inset-0 bg-ink/30 backdrop-blur-[2px]" onClick={() => setOpen(false)} aria-hidden />
          <div ref={drawerRef} id="mobile-nav" role="dialog" aria-modal="true" aria-label="Site menu" className="drawer absolute right-0 top-0 flex h-full w-[min(88vw,380px)] flex-col bg-surface px-6 pb-[calc(24px+env(safe-area-inset-bottom))] shadow-2xl">
            <div className="flex h-[72px] items-center justify-between">
              <Logo />
              <button type="button" onClick={() => setOpen(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] hover:bg-pale">
                <Close />
                <span className="sr-only">Close menu</span>
              </button>
            </div>
            <nav aria-label="Main" className="mt-4 flex-1 overflow-y-auto">
              <ul className="drawer-links">
                {navItems.map((n, i) => {
                  const active = isActive(path, n.to)
                  return (
                    <li key={n.to} className="border-b border-line">
                      <Link to={n.to} aria-current={active ? 'page' : undefined} className={`group flex min-h-[60px] items-center justify-between font-serif text-[1.8rem] transition-colors hover:text-action ${active ? 'text-action' : 'text-ink'}`}>
                        <span className="flex items-baseline gap-4"><span className="data text-[0.72rem] text-muted" aria-hidden>{String(i + 1).padStart(2, '0')}</span>{n.label}</span>
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-action" aria-hidden />}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <OpenStatus className="mb-4" />
            <WhatsAppCTA full label="Book appointment" showIcon={false} />
          </div>
        </div>,
        document.body,
      )}
    </header>
    </>
  )
}
