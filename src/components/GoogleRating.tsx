import { integrations } from '../config/site'
import { Link } from '../lib/router'

/** Five stars, the first `n` filled. Announced as "n out of 5 stars". */
export function Stars({ n, size = 16, className = '' }: { n: number; size?: number; className?: string }) {
  return (
    <span className={`g-stars ${className}`} role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" width={size} height={size} aria-hidden className={i < n ? 'on' : ''}>
          <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" fill="currentColor" />
        </svg>
      ))}
    </span>
  )
}

/**
 * The clinic's Google rating ("5.0 ★★★★★ 152 Google reviews"), linking to the reviews on the
 * Results page. Renders nothing until a verified summary is set in config/googleReviews.ts.
 */
export default function GoogleRating({ tone = 'light', compact = false, className = '' }: { tone?: 'light' | 'dark'; compact?: boolean; className?: string }) {
  const s = integrations.reviewSummary
  if (!s) return null
  const score = s.score.toFixed(1)
  return (
    <Link
      to="/results/#reviews"
      className={`g-rating ${tone === 'dark' ? 'is-dark' : ''} ${compact ? 'is-compact' : ''} ${className}`}
      aria-label={`Rated ${score} out of 5 from ${s.count} ${s.source} reviews. Read the reviews`}
    >
      <span className="g-rating-score data" aria-hidden>{score}</span>
      <Stars n={Math.round(s.score)} size={compact ? 13 : 15} />
      <span className="g-rating-text" aria-hidden>
        {compact ? <>on {s.source}</> : <><strong>{s.count}</strong> {s.source} reviews</>}
      </span>
    </Link>
  )
}
