import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { concerns, type Concern } from '../config/servicesPage'
import { getService } from '../config/site'
import { Link } from '../lib/router'
import { useMediaQuery } from '../lib/useMediaQuery'
import { bookingMessage, formatFee } from '../lib/whatsapp'
import ConcernIllustration from './ConcernIllustration'
import { ArrowRight, Close } from './Icons'
import WhatsAppCTA from './WhatsAppCTA'
import './concerns.css'

const pad = (n: number) => String(n).padStart(2, '0')
const step = (i: number) => ({ ['--i' as string]: i }) as CSSProperties

/** Decorative backdrop for the illustration: slow orbits, a pulse on each change, drifting particles. */
function Orbits() {
  return (
    <svg className="cx-orbits" viewBox="0 0 240 240" aria-hidden focusable="false">
      <circle className="cx-orbit cx-orbit-1" cx="120" cy="120" r="112" />
      <circle className="cx-orbit cx-orbit-2" cx="120" cy="120" r="86" />
      <circle className="cx-orbit cx-orbit-3" cx="120" cy="120" r="60" />
      <circle className="cx-pulse" cx="120" cy="120" r="60" />
      <g className="cx-satellites">
        <circle cx="120" cy="8" r="3" />
        <circle cx="206" cy="120" r="2" />
        <circle cx="34" cy="120" r="2.5" />
      </g>
    </svg>
  )
}

/** One concern on the stage: illustration, signs and the treatments that can help. */
function Stage({ concern: c, index, titleId }: { concern: Concern; index: number; titleId: string }) {
  const items = c.treatments.flatMap((t) => {
    const s = getService(t.slug)
    return s ? [{ ...t, s }] : []
  })
  return (
    <div className="cx-stage-inner">
      <div className="cx-art" aria-hidden>
        <Orbits />
        <ConcernIllustration concern={c.id} className="cx-illustration" />
        <span className="cx-index data">{pad(index + 1)} / {pad(concerns.length)}</span>
      </div>
      <div className="cx-copy">
        <h3 id={titleId} className="cx-title"><span>{c.title}</span></h3>
        <p className="cx-signs cx-step" style={step(0)}>{c.signs}</p>
        <p className="cx-label data cx-step" style={step(1)}>Treatments that can help</p>
        <ul className="cx-treatments">
          {items.map(({ slug, when, s }, i) => (
            <li key={slug} className="cx-treatment cx-step" style={step(i + 2)}>
              <Link to={`/services/${s.slug}/`} className="cx-t-main" aria-label={`${s.name}: treatment details and fees`}>
                <span className="cx-t-name">{s.name}<ArrowRight size={15} aria-hidden /></span>
                <span className="cx-t-when">{when}</span>
              </Link>
              <div className="cx-t-side">
                <span className="cx-t-fee data">
                  {formatFee(s.fee)}
                  {s.fee.amount !== null && s.fee.basis && <small>{s.fee.basis.toLowerCase()}</small>}
                </span>
                <WhatsAppCTA label="Book now" message={bookingMessage(s.name, c.title)} variant="light" iconSize={16} className="cx-book" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Desktop: concerns on the left; hovering, focusing or clicking one lights up the stage. */
function DesktopExplorer() {
  const [active, setActive] = useState(0)
  const hoverTimer = useRef<number | undefined>(undefined)
  const listRef = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [indicator, setIndicator] = useState<{ y: number; h: number } | null>(null)

  // A short hover intent, so sweeping the pointer across the list doesn't flicker the stage.
  const preview = (i: number) => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setActive(i), 90)
  }
  const cancel = () => window.clearTimeout(hoverTimer.current)
  useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

  // The highlight glides to the active concern.
  useLayoutEffect(() => {
    const place = () => {
      const t = tabs.current[active]
      if (t) setIndicator({ y: t.offsetTop, h: t.offsetHeight })
    }
    place()
    // Rows share the explorer's height, which follows the window height.
    const ro = new ResizeObserver(place)
    if (listRef.current) ro.observe(listRef.current)
    return () => ro.disconnect()
  }, [active])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    let next: number | null = null
    if (e.key in keys) next = (active + keys[e.key] + concerns.length) % concerns.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = concerns.length - 1
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  const c = concerns[active]
  return (
    <div className="cx-desktop">
      <div ref={listRef} role="tablist" aria-orientation="vertical" aria-label="Concerns" className="cx-list" onKeyDown={onKeyDown}>
        {indicator && <span className="cx-indicator" style={{ translate: `0 ${indicator.y}px`, height: indicator.h }} aria-hidden />}
        {concerns.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => { tabs.current[i] = el }}
            type="button"
            role="tab"
            id={`cx-tab-${x.id}`}
            aria-selected={active === i}
            aria-controls="cx-stage"
            tabIndex={active === i ? 0 : -1}
            className="cx-tab"
            onMouseEnter={() => preview(i)}
            onMouseLeave={cancel}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <span className="cx-tab-art" aria-hidden><ConcernIllustration concern={x.id} /></span>
            <span className="cx-tab-text">
              <span className="cx-tab-title">{x.title}</span>
              <span className="cx-tab-count data">{pad(x.treatments.length)} {x.treatments.length === 1 ? 'treatment' : 'treatments'}</span>
            </span>
            <ArrowRight size={16} className="cx-tab-arrow" aria-hidden />
          </button>
        ))}
      </div>
      <div id="cx-stage" role="tabpanel" aria-labelledby={`cx-tab-${c.id}`} className="cx-stage" data-concern={c.id}>
        <div className="cx-stage-grid" aria-hidden />
        {/* Keyed so the entrance sequence replays for each concern. */}
        <Stage key={c.id} concern={c} index={active} titleId={`cx-title-${c.id}`} />
      </div>
    </div>
  )
}

/** Phones and tablets: a bottom sheet that slides up over the page. */
function Sheet({ index, onClose, returnTo }: { index: number; onClose: () => void; returnTo: HTMLElement | null }) {
  const ref = useRef<HTMLDivElement>(null)
  const [closing, setClosing] = useState(false)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const close = () => {
    if (closing) return
    setClosing(true)
    window.setTimeout(onClose, reduced ? 0 : 320)
  }

  useEffect(() => {
    const sheet = ref.current
    const focusables = () => Array.from(sheet?.querySelectorAll<HTMLElement>('a[href], button') ?? [])
    focusables()[0]?.focus({ preventScroll: true })
    document.documentElement.classList.add('cx-sheet-open')
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') close()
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
      document.documentElement.classList.remove('cx-sheet-open')
      document.body.style.overflow = prevOverflow
      returnTo?.focus({ preventScroll: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const c = concerns[index]
  return (
    <div className="cx-sheet-root" data-closing={closing}>
      <div className="cx-scrim" onClick={close} aria-hidden />
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={`cx-sheet-title-${c.id}`} className="cx-sheet" data-concern={c.id}>
        <div className="cx-sheet-bar">
          <span className="cx-handle" aria-hidden />
          <button type="button" className="cx-close" onClick={close}>
            <Close size={20} />
            <span className="sr-only">Close</span>
          </button>
        </div>
        <div className="cx-stage-grid" aria-hidden />
        <Stage concern={c} index={index} titleId={`cx-sheet-title-${c.id}`} />
      </div>
    </div>
  )
}

function MobileExplorer() {
  const [open, setOpen] = useState<number | null>(null)
  const [opener, setOpener] = useState<HTMLElement | null>(null)
  return (
    <>
      <ul className="cx-tiles">
        {concerns.map((x, i) => (
          <li key={x.id}>
            <button
              type="button"
              className="cx-tile"
              aria-haspopup="dialog"
              onClick={(e) => { setOpener(e.currentTarget); setOpen(i) }}
            >
              <span className="cx-tile-art" aria-hidden><ConcernIllustration concern={x.id} /></span>
              <span className="cx-tile-title">{x.title}</span>
              <span className="cx-tile-foot">
                <span className="data">{pad(x.treatments.length)} {x.treatments.length === 1 ? 'treatment' : 'treatments'}</span>
                <span className="cx-tile-go" aria-hidden><ArrowRight size={14} /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && createPortal(<Sheet index={open} onClose={() => setOpen(null)} returnTo={opener} />, document.body)}
    </>
  )
}

/** "What brings you in?" explorer for the Services page. */
export default function ConcernExplorer() {
  const wide = useMediaQuery('(min-width: 1024px)')
  return wide ? <DesktopExplorer /> : <MobileExplorer />
}
