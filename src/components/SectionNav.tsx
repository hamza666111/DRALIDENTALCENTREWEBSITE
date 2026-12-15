import { useEffect, useMemo, useRef } from 'react'
import { useActiveSection } from '../lib/useActiveSection'

/**
 * Sticky "On this page" navigation that highlights the section being read and keeps
 * the active link in view when the row scrolls sideways on small screens.
 */
export default function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  const active = useActiveSection(useMemo(() => sections.map((s) => s.id), [sections]))
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const link = listRef.current?.querySelector<HTMLElement>(`a[href="#${active}"]`)
    const list = listRef.current
    if (!link || !list || list.scrollWidth <= list.clientWidth) return
    list.scrollTo({ left: link.offsetLeft - list.clientWidth / 2 + link.offsetWidth / 2, behavior: 'smooth' })
  }, [active])

  return (
    <nav aria-label="On this page" className="section-nav glass sticky top-[72px] z-30 border-y border-line/80">
      <ul ref={listRef} className="shell flex gap-1 overflow-x-auto text-[0.9rem] font-medium [scrollbar-width:none]">
        {sections.map((x) => (
          <li key={x.id} className="shrink-0">
            <a href={`#${x.id}`} aria-current={active === x.id ? 'location' : undefined} className="section-nav-link">
              {x.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
