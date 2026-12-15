import { useEffect, useId, useMemo, useState } from 'react'
import { ArrowRight } from '../components/Icons'
import Reveal from '../components/Reveal'
import WhatsAppCTA from '../components/WhatsAppCTA'
import { getService, hasPublishedCases, hasReviews, integrations, resultCases, resultReviews, showPreviewNotices, type CaseStudy, type Review } from '../config/site'
import { Link } from '../lib/router'
import { bookingMessage } from '../lib/whatsapp'
import { BookingBand } from './Home'
import './results.css'

const pad = (n: number) => String(n).padStart(2, '0')

/** Before/after comparison: drag (or use arrow keys on) the handle. Never moves by itself. */
export function Compare({ c, compact = false }: { c: CaseStudy; compact?: boolean }) {
  const [pos, setPos] = useState(50)
  const id = useId()
  useEffect(() => setPos(50), [c.id])
  const side = (src: string, label: string) =>
    src ? <img src={src} alt={`${c.title}: ${label.toLowerCase()} treatment`} draggable={false} style={label === 'Before' && c.sampleBeforeFilter ? { filter: c.sampleBeforeFilter } : undefined} /> : <span className={`rs-ph rs-ph-${label.toLowerCase()}`} aria-hidden><span className="data">{label} photo</span></span>
  return (
    <div className={`rs-compare ${compact ? 'is-compact' : ''}`} style={{ ['--pos' as string]: `${pos}%` }}>
      <div className="rs-layer">{side(c.after, 'After')}</div>
      <div className="rs-layer rs-before">{side(c.before, 'Before')}</div>
      <span className="rs-divider" aria-hidden><span className="rs-knob"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg></span></span>
      <span className="rs-tag rs-tag-before data" aria-hidden>Before</span>
      <span className="rs-tag rs-tag-after data" aria-hidden>After</span>
      <label htmlFor={id} className="sr-only">Compare before and after for {c.title}</label>
      <input id={id} type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-valuetext={`${pos}% before photo shown`} />
    </div>
  )
}

function Stars({ n }: { n: number }) {
  return (
    <span className="rv-stars" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" width="16" height="16" aria-hidden className={i < n ? 'on' : ''}><path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" fill="currentColor" /></svg>
      ))}
    </span>
  )
}

function ReviewCard({ r }: { r: Review }) {
  const initial = r.author.trim().charAt(0).toUpperCase()
  return (
    <figure className="rv-card">
      {showPreviewNotices && !hasReviews && <span className="rv-sample">Sample</span>}
      <div className="rv-head">
        <span className="rv-avatar" aria-hidden>{initial}</span>
        <figcaption>
          <strong>{r.author}</strong>
          <span className="data">{r.source} · {r.date}</span>
        </figcaption>
      </div>
      {r.rating ? <Stars n={r.rating} /> : null}
      <blockquote>{r.text}</blockquote>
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

export default function Results() {
  const all = resultCases()
  const reviewList = resultReviews()
  const treatments = useMemo(() => Array.from(new Set(all.map((c) => c.treatment))).map(getService).filter((s) => !!s), [all])
  const initialT = new URLSearchParams(window.location.search).get('treatment')
  const [filter, setFilter] = useState<string>(initialT && all.some((c) => c.treatment === initialT) ? initialT : 'all')
  const list = filter === 'all' ? all : all.filter((c) => c.treatment === filter)
  const [index, setIndex] = useState(0)
  useEffect(() => setIndex(0), [filter])
  const c = list[index] ?? list[0]
  const svc = c ? getService(c.treatment) : undefined
  const go = (d: number) => setIndex((i) => (i + d + list.length) % list.length)
  const preview = showPreviewNotices && (!hasPublishedCases || !hasReviews)

  return (
    <div className="results-page">
      <header className="rs-hero">
        <div className="rs-hero-glow" aria-hidden />
        <div className="shell relative">
          <p className="eyebrow enter">Results &amp; reviews</p>
          <h1 className="enter enter-2">Real smiles. <em>Real words.</em></h1>
          <p className="rs-lead enter enter-3">Transformations shared with our patients’ permission, and what they say about their visits in their own words.</p>
          {preview && (
            <p role="note" className="rs-note enter enter-4">
              <strong>Layout preview.</strong> Items marked “Sample” are placeholders. Add consented cases and genuine Google reviews in <code>src/config/site.ts</code>; the page goes live once real content exists.
            </p>
          )}
        </div>

        {c && (
          <section className="shell relative rs-gallery" aria-labelledby="transform-title">
            <div className="rs-gallery-head">
              <h2 id="transform-title" className="section-index"><span>01</span>Transformations</h2>
              {treatments.length > 1 && (
                <div role="group" aria-label="Filter by treatment" className="rs-filters">
                  <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All</button>
                  {treatments.map((s) => <button key={s!.slug} type="button" aria-pressed={filter === s!.slug} onClick={() => setFilter(s!.slug)}>{s!.name}</button>)}
                </div>
              )}
            </div>

            <div className="rs-stage">
              <div className="rs-stage-compare" key={c.id}><Compare c={c} /></div>
              <aside className="rs-info" key={`info-${c.id}`}>
                <p className="rs-count data">{pad(index + 1)} / {pad(list.length)}</p>
                <h3>{c.title}</h3>
                {svc && <p className="rs-treat data">{svc.name}</p>}
                {c.summary && <p className="rs-summary">{c.summary}</p>}
                {c.clinician && <p className="rs-by">Treated by {c.clinician}</p>}
                <div className="rs-actions">
                  {svc && <WhatsAppCTA label={`Ask about ${svc.name}`} message={bookingMessage(svc.name)} variant="light" />}
                  {svc && <Link to={`/services/${svc.slug}/`} className="rs-more">Treatment details <ArrowRight size={16} /></Link>}
                </div>
                {list.length > 1 && (
                  <div className="rs-nav">
                    <button type="button" onClick={() => go(-1)} aria-label="Previous case"><ArrowRight size={18} style={{ rotate: '180deg' }} /></button>
                    <button type="button" onClick={() => go(1)} aria-label="Next case"><ArrowRight size={18} /></button>
                  </div>
                )}
                <p className="rs-consent">Shared with patient consent. Results vary from person to person.</p>
              </aside>
            </div>

            {list.length > 1 && (
              <ul className="rs-thumbs" aria-label="All cases">
                {list.map((x, i) => (
                  <li key={x.id}>
                    <button type="button" aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)}>
                      <span className="rs-thumb-img" aria-hidden>
                        {x.before ? <img src={x.before} alt="" style={x.sampleBeforeFilter ? { filter: x.sampleBeforeFilter } : undefined} /> : <span className="rs-ph rs-ph-before" />}
                        {x.after ? <img src={x.after} alt="" /> : <span className="rs-ph rs-ph-after" />}
                      </span>
                      <span className="rs-thumb-label">{getService(x.treatment)?.name ?? x.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </header>

      {reviewList.length > 0 && (
        <section className="rv-section" aria-labelledby="reviews-title">
          <Reveal className="shell rv-head-row">
            <div>
              <h2 id="reviews-title" className="section-index"><span>{c ? '02' : '01'}</span>Patient reviews</h2>
              <p className="rv-title">What patients say on Google.</p>
            </div>
            <div className="rv-cta">
              {integrations.reviewSummary && (
                <p className="rv-summary"><span className="data">{integrations.reviewSummary.score.toFixed(1)}</span> <Stars n={Math.round(integrations.reviewSummary.score)} /> <span>{integrations.reviewSummary.count} reviews on {integrations.reviewSummary.source}</span></p>
              )}
              {integrations.googleReviewsUrl && <a href={integrations.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Read all reviews on Google<span className="sr-only"> (opens in a new tab)</span></a>}
              {integrations.reviewSubmitUrl && <a href={integrations.reviewSubmitUrl} target="_blank" rel="noopener noreferrer" className="text-link">Leave a review <ArrowRight size={16} /><span className="sr-only"> (opens in a new tab)</span></a>}
            </div>
          </Reveal>
          <ReviewMarquee items={reviewList} />
        </section>
      )}

      <BookingBand title="Ready to start your own transformation?" />
    </div>
  )
}
