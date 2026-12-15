import { useEffect, useRef, useState } from 'react'

/**
 * Sticky "On this page" navigation that highlights the section being read and keeps
 * the active link in view when the row scrolls sideways on small screens.
 */
export default function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el)
    if (!els.length) return
    let frame = 0
    // Active = the last section whose top has passed just below the header and this nav.
    const update = () => {
      frame = 0
      const line = 200
      let current = els[0].id
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      setActive(atBottom ? els[els.length - 1].id : current)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [sections])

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
