import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ArrowRight } from '../components/Icons'
import Reveal from '../components/Reveal'
import WhatsAppCTA from '../components/WhatsAppCTA'
import { getService, hasPublishedCases, hasReviews, integrations, resultCases, resultReviews, showPreviewNotices, type CaseStudy, type Review } from '../config/site'
import { Link } from '../lib/router'
import { useActiveSection } from '../lib/useActiveSection'
import { visibleClinicians } from '../lib/clinicians'
import { useMediaQuery } from '../lib/useMediaQuery'
import { bookingMessage } from '../lib/whatsapp'
import BookingBand from '../components/BookingBand'
import GoogleRating, { Stars } from '../components/GoogleRating'
import './results.css'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Before/after comparison: drag (or use arrow keys on) the handle. Never moves by itself.
 * `hint` shows a "Drag to compare" label until the slider is first moved.
 */
export function Compare({ c, compact = false, hint = false }: { c: CaseStudy; compact?: boolean; hint?: boolean }) {
  const [pos, setPos] = useState(50)
  const [moved, setMoved] = useState(false)
  const id = useId()
  useEffect(() => { setPos(50); setMoved(false) }, [c.id])
  const side = (src: string, label: string) =>
    src ? <img src={src} alt={`${c.title}: ${label.toLowerCase()} treatment`} draggable={false} loading="lazy" decoding="async" style={label === 'Before' && c.sampleBeforeFilter ? { filter: c.sampleBeforeFilter } : undefined} /> : <span className={`rs-ph rs-ph-${label.toLowerCase()}`} aria-hidden><span className="data">{label} photo</span></span>
  return (
    <div className={`rs-compare ${compact ? 'is-compact' : ''}`} style={{ ['--pos' as string]: `${pos}%` }}>
      <div className="rs-layer">{side(c.after, 'After')}</div>
      <div className="rs-layer rs-before">{side(c.before, 'Before')}</div>
      <span className="rs-divider" aria-hidden><span className="rs-knob"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg></span></span>
      <span className="rs-tag rs-tag-before data" aria-hidden>Before</span>
      <span className="rs-tag rs-tag-after data" aria-hidden>After</span>
      {hint && <span className={`rs-hint ${moved ? 'is-gone' : ''}`} aria-hidden>Drag to compare</span>}
      <label htmlFor={id} className="sr-only">Compare before and after for {c.title}</label>
      <input id={id} type="range" min={0} max={100} value={pos} onChange={(e) => { setPos(Number(e.target.value)); setMoved(true) }} aria-valuetext={`${pos}% before photo shown`} />
    </div>
  )
}

/** One case in the gallery: the comparison, then "Treatment, case n", the title, a note and the dentist. */
function CaseCard({ c, n, treatment }: { c: CaseStudy; n: number; treatment: string }) {
  const dentist = c.clinician ? visibleClinicians().find((d) => d.name === c.clinician) : undefined
  return (
    <article className="rs-case" aria-labelledby={`case-${c.id}`}>
      <Compare c={c} hint />
      <div className="rs-case-body">
        <p className="rs-case-no data">{treatment} · Case {n}{showPreviewNotices && !hasPublishedCases && <span className="rs-case-sample">Sample</span>}</p>
        <h4 id={`case-${c.id}`}>{c.title}</h4>
        {c.summary && <p className="rs-case-note">{c.summary}</p>}
        {c.clinician && (dentist ? <Link to={`/team/#${dentist.slug}`} className="rs-case-by">Treated by {c.clinician}</Link> : <p className="rs-case-by">Treated by {c.clinician}</p>)}
      </div>
    </article>
  )
}

/**
 * Before-and-after gallery: a sticky "Find your treatment" bar that tracks the section being
 * read, then one numbered section per treatment with a grid of cases, the consent note and a
 * way to ask about that treatment.
 */
function Transformations({ cases }: { cases: CaseStudy[] }) {
  const groups = useMemo(() => {
    const order = Array.from(new Set(cases.map((c) => c.treatment)))
    return order.map((slug) => {
      const svc = getService(slug)
      return { slug, id: `cases-${slug}`, name: svc?.name ?? slug, summary: svc?.summary ?? '', svc, items: cases.filter((c) => c.treatment === slug) }
    })
  }, [cases])
  const active = useActiveSection(groups.map((g) => g.id), 220)
  const barRef = useRef<HTMLUListElement>(null)

  // Keep the active chip in view in the bar (it scrolls sideways on small screens).
  useEffect(() => {
    const bar = barRef.current
    const chip = bar?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!bar || !chip) return
    const left = chip.offsetLeft - bar.clientWidth / 2 + chip.offsetWidth / 2
    bar.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [active])

  // /results/?treatment=<slug> opens at that treatment.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('treatment')
    if (t) document.getElementById(`cases-${t}`)?.scrollIntoView()
  }, [])

  return (
    <section id="transformations" className="rs-gallery" aria-labelledby="transform-title">
      {groups.length > 1 && (
        <nav className="rs-findbar" aria-label="Find your treatment">
          <div className="shell rs-findbar-inner">
            <p className="data" aria-hidden>Find your treatment</p>
            <ul ref={barRef}>
              {groups.map((g) => (
                <li key={g.slug}>
                  <a href={`#${g.id}`} aria-current={active === g.id ? 'true' : undefined}>
                    {g.name} <span className="data">{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}

      <Reveal className="shell rs-gallery-intro">
        <div>
          <p className="section-index"><span>01</span>Transformations</p>
          <h2 id="transform-title">Browse before-and-after cases.</h2>
        </div>
        <div className="rs-gallery-help">
          <p>Every photo here is shared with the patient’s written permission. Results vary from person to person.</p>
          <p className="data">Drag the slider to compare. On a keyboard, use the arrow keys.</p>
        </div>
      </Reveal>

      {groups.map((g, gi) => (
        <section key={g.slug} id={g.id} className="rs-treatment" aria-labelledby={`${g.id}-title`}>
          <div className="shell">
            <header className="rs-treatment-head">
              <span className="rs-treatment-no" aria-hidden>{pad(gi + 1)}</span>
              <div>
                <h3 id={`${g.id}-title`}>{g.name}</h3>
                {g.summary && <p>{g.summary}</p>}
              </div>
              <span className="rs-treatment-count data">{g.items.length} {g.items.length === 1 ? 'case' : 'cases'}</span>
            </header>
            <Reveal as="ul" bare className="rs-case-grid stagger">
              {g.items.map((c, k) => <li key={c.id}><CaseCard c={c} n={k + 1} treatment={g.name} /></li>)}
            </Reveal>
            <footer className="rs-treatment-foot">
              <p>Photographs shared with the patient’s written permission.</p>
              <div className="rs-treatment-actions">
                {g.svc && <Link to={`/services/${g.svc.slug}/`} className="text-link">{g.name}: details and fees <ArrowRight size={16} /></Link>}
                <WhatsAppCTA label={`Ask about ${g.name}`} message={bookingMessage(g.name)} />
              </div>
            </footer>
          </div>
        </section>
      ))}
    </section>
  )
}

function ReviewCard({ r, full = false }: { r: Review; full?: boolean }) {
  const initial = r.author.trim().charAt(0).toUpperCase()
  return (
    <figure className={`rv-card ${full ? 'is-full' : ''}`}>
      {showPreviewNotices && !hasReviews && <span className="rv-sample">Sample</span>}
      <div className="rv-head">
        <span className="rv-avatar" aria-hidden>{initial}</span>
        <figcaption>
          <strong>{r.author}</strong>
          <span className="data">{r.source} · {r.date}</span>
        </figcaption>
      </div>
      {r.rating ? <Stars n={r.rating} className="rv-stars" /> : null}
      <blockquote dir="auto">{r.text}</blockquote>
      {r.url && <a href={r.url} target="_blank" rel="noopener noreferrer" className="rv-link">Read on {r.source}<span className="sr-only"> (opens in a new tab)</span></a>}
    </figure>
  )
}

/**
 * Reviews drift past in two rows, in opposite directions. The track is the list twice over so
 * it loops seamlessly; the copy is hidden from assistive technology. Pauses on hover/focus and
 * with the pause button; with reduced motion it becomes a row you scroll yourself.
 */
function ReviewMarquee({ items }: { items: Review[] }) {
  const [paused, setPaused] = useState(false)
  // Enough cards per row for a seamless loop on wide screens.
  const fill = (list: Review[]) => { let out = list; while (out.length < 6) out = [...out, ...list]; return out }
  const half = Math.ceil(items.length / 2)
  const rows = items.length >= 6 ? [items.slice(0, half), items.slice(half)] : [items, [...items].reverse()]
  return (
    <div className="rv-marquee" data-paused={paused}>
      {rows.map((row, i) => {
        const list = fill(row)
        return (
          <div key={i} className={`rv-row ${i ? 'is-reverse' : ''}`} style={{ ['--dur' as string]: `${list.length * 9}s` }}>
            <div className="rv-track">
              <ul className="rv-set">{list.map((r, j) => <li key={j}><ReviewCard r={r} /></li>)}</ul>
              <ul className="rv-set" aria-hidden>{list.map((r, j) => <li key={j} inert><ReviewCard r={r} /></li>)}</ul>
            </div>
          </div>
        )
      })}
      <button type="button" className="rv-pause" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
        {paused ? (
          <><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>Play reviews</>
        ) : (
          <><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /></svg>Pause reviews</>
        )}
      </button>
    </div>
  )
}

/**
 * Every review, 12 at a time, in masonry columns: review i goes to column i % n, so reading
 * across stays newest first and "Show more" only adds to the bottom of each column. It then
 * moves focus to the first new review.
 */
function AllReviews({ items }: { items: Review[] }) {
  const step = 12
  const [shown, setShown] = useState(step)
  const wide = useMediaQuery('(min-width: 1024px)')
  const mid = useMediaQuery('(min-width: 680px)')
  const cols = wide ? 3 : mid ? 2 : 1
  const listRef = useRef<HTMLDivElement>(null)
  const firstNew = useRef<number | null>(null)
  useEffect(() => {
    if (firstNew.current === null) return
    listRef.current?.querySelector<HTMLElement>(`[data-i="${firstNew.current}"]`)?.focus()
    firstNew.current = null
  }, [shown])
  const more = () => { firstNew.current = shown; setShown((n) => Math.min(n + step, items.length)) }
  const left = items.length - shown
  const visible = items.slice(0, shown).map((r, i) => ({ r, i }))
  return (
    <div className="shell rv-all">
      <div className="rv-all-head">
        <h3>All {items.length} reviews</h3>
        <p className="data">Newest first · copied word for word from Google</p>
      </div>
      <div ref={listRef} className="rv-grid">
        {Array.from({ length: cols }, (_, c) => (
          <ul key={c} className="rv-col">
            {visible.filter(({ i }) => i % cols === c).map(({ r, i }) => <li key={`${r.author}-${i}`} data-i={i} tabIndex={-1}><ReviewCard r={r} full /></li>)}
          </ul>
        ))}
      </div>
      {left > 0 && (
        <div className="rv-more">
          <button type="button" className="btn btn-secondary" onClick={more}>
            Show more reviews <span className="data">({left} more)</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default function Results() {
  const cases = resultCases()
  const reviewList = resultReviews()
  const c = cases[0]
  const preview = showPreviewNotices && (!hasPublishedCases || !hasReviews)

  return (
    <div className="results-page">
      <header className="rs-hero">
        <div className="rs-hero-glow" aria-hidden />
        <div className="shell relative">
          <p className="eyebrow enter">Results &amp; reviews</p>
          <h1 className="enter enter-2">Real smiles. <em>Real words.</em></h1>
          <p className="rs-lead enter enter-3">{c ? 'Transformations shared with our patients’ permission, and what they say about their visits in their own words.' : 'What our patients say about their visits, in their own words, copied from our Google profile.'}</p>
          {hasReviews && <GoogleRating tone="dark" className="rs-rating enter enter-3" />}
          {c && <a href="#transformations" className="rs-jump enter enter-4">See the transformations <ArrowRight size={16} /></a>}
          {preview && (
            <p role="note" className="rs-note enter enter-4">
              <strong>Layout preview.</strong> Items marked “Sample” are placeholders. Add {hasReviews ? 'consented before/after cases' : 'consented cases and genuine Google reviews'} in <code>src/config/site.ts</code>{hasPublishedCases || hasReviews ? '; samples disappear once real items exist.' : '; the page goes live once real content exists.'}
            </p>
          )}
        </div>
      </header>

      {c && <Transformations cases={cases} />}

      {reviewList.length > 0 && (
        <section id="reviews" className="rv-section" aria-labelledby="reviews-title">
          <Reveal className="shell rv-head-row">
            <div>
              <h2 id="reviews-title" className="section-index"><span>{c ? '02' : '01'}</span>Patient reviews</h2>
              <p className="rv-title">What patients say on Google.</p>
            </div>
            <div className="rv-cta">
              {integrations.reviewSummary && hasReviews && (
                <p className="rv-summary"><span className="data">{integrations.reviewSummary.score.toFixed(1)}</span> <Stars n={Math.round(integrations.reviewSummary.score)} className="rv-stars" /> <span>{integrations.reviewSummary.count} reviews on {integrations.reviewSummary.source}</span></p>
              )}
              {integrations.googleReviewsUrl && <a href={integrations.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Read all reviews on Google<span className="sr-only"> (opens in a new tab)</span></a>}
              {integrations.reviewSubmitUrl && <a href={integrations.reviewSubmitUrl} target="_blank" rel="noopener noreferrer" className="text-link">Leave a review <ArrowRight size={16} /><span className="sr-only"> (opens in a new tab)</span></a>}
            </div>
          </Reveal>
          <ReviewMarquee items={reviewList.slice(0, 20)} />
          {reviewList.length > 6 && <AllReviews items={reviewList} />}
        </section>
      )}

      <BookingBand title="Ready to start your own transformation?" />
    </div>
  )
}
