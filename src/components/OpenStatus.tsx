import { useEffect, useState } from 'react'
import { openStatus } from '../lib/openStatus'

/** Live "Open now · until 10 PM" indicator, worked out on Lahore time and refreshed each minute. */
export default function OpenStatus({ className = '' }: { className?: string }) {
  const [status, setStatus] = useState(() => openStatus())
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
