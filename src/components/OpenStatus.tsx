import { useEffect, useState } from 'react'
import { openStatus } from '../lib/openStatus'

/** Live "Open now · until 10 PM" indicator, worked out on Lahore time and refreshed each minute. */
export default function OpenStatus({ className = '' }: { className?: string }) {
  // Live status depends on the visitor's clock, so it is never baked into pre-rendered HTML.
  const [status, setStatus] = useState(() => (typeof window === 'undefined' ? null : openStatus()))
  useEffect(() => {
    const id = window.setInterval(() => setStatus(openStatus()), 60_000)
    return () => window.clearInterval(id)
  }, [])
  if (!status) return null
  return (
    <span className={`open-status ${className}`} data-open={status.open}>
      <i aria-hidden />
      {status.label}
    </span>
  )
}
