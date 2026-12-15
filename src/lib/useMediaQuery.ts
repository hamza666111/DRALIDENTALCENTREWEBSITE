import { useEffect, useState } from 'react'

/** True while the media query matches. */
export function useMediaQuery(query: string) {
  // false while pre-rendering (no browser); the real value is set on the client.
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const sync = () => setMatches(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [query])
  return matches
}
