import { useEffect, useRef, useState } from 'react'
import ArchLine from '../components/ArchLine'
import TeamSpotlight from '../components/TeamSpotlight'
import BookingPanel from '../components/BookingPanel'
import ClinicianProfile, { displayName } from '../components/ClinicianProfile'
import { Clock, Pin } from '../components/Icons'
import { clinic, images } from '../config/site'
import { buildWhatsAppUrl, clinicianMessage } from '../lib/whatsapp'
import { visibleClinicians } from '../lib/clinicians'
import './team.css'
import { useMediaQuery } from '../lib/useMediaQuery'
import { portraitImage } from '../lib/images'

/** Short location for the dentist cards, e.g. "Galaxy Mall, Lahore". */
const addressParts = clinic.address?.split(',').map((s) => s.trim()).filter(Boolean) ?? []
const location = [addressParts.length > 1 ? addressParts[addressParts.length - 2] : addressParts[0], clinic.city].filter(Boolean).join(', ')

export default function Team() {
  const team = visibleClinicians()

  // Hover preview: mouse users on wide screens only. `shown` keeps the last dentist on
  // screen while the panel animates closed.
  const canPreview = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 1024px)')
  const [active, setActive] = useState<number | null>(null)
  const [shown, setShown] = useState(0)
  const closeTimer = useRef<number | undefined>(undefined)
  const cancelClose = () => window.clearTimeout(closeTimer.current)
  const openAt = (i: number) => {
    if (!canPreview) return
    cancelClose()
    setActive(i)
    setShown(i)
  }
  const scheduleClose = () => {
    cancelClose()
    closeTimer.current = window.setTimeout(() => setActive(null), 320)
  }
  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(null) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [active])
  useEffect(() => () => window.clearTimeout(closeTimer.current), [])
  useEffect(() => { if (!canPreview) setActive(null) }, [canPreview])

  // Dentist cards: a fanned hand of playing cards that shuffles once shortly after the page
  // opens. Each card's distance to the middle card is measured so they gather into one pile,
  // then deal back out. It starts and ends with the cards in place, so a pre-rendered page
  // never flickers.
  const deckRef = useRef<HTMLUListElement>(null)
  const [shuffling, setShuffling] = useState(false)
  useEffect(() => {
    const deck = deckRef.current
    if (!deck || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cards = Array.from(deck.children) as HTMLElement[]
    const middle = cards[Math.floor(cards.length / 2)]
    const centre = (el: HTMLElement) => el.offsetLeft + el.offsetWidth / 2
    cards.forEach((li) => li.style.setProperty('--pile', `${Math.round(centre(middle) - centre(li))}px`))
    const t = window.setTimeout(() => setShuffling(true), 650)
    return () => window.clearTimeout(t)
  }, [team.length])

  return (
    <>
      <header className="relative overflow-hidden border-b border-line bg-gradient-to-b from-surface to-canvas">
        <div className="aurora" aria-hidden />
        <ArchLine className="absolute -left-1/4 -top-10 h-[380px] w-[150%] opacity-70" />
        <div className="shell relative py-12 md:py-16 lg:py-20">
          <div className="team-hero grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12" data-spotlight={active !== null ? 'on' : undefined}>
            {/* Left Column: Headings & Clinical Overview */}
            <div className="relative lg:col-span-7">
              <div className="team-hero-copy">
              <p className="eyebrow enter mb-4">The people behind your care</p>
              <h1 className="display enter enter-2 text-ink">Meet your dentist.</h1>
              <div
                data-geo-answer="true"
                className="enter enter-3 mt-5 max-w-[56ch] rounded-[12px] border border-accent/20 bg-accent/5 p-4 text-[0.92rem] leading-relaxed text-ink/90 sm:p-5"
              >
                <div className="mb-1.5 flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-wider text-accent">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Our clinical team
                </div>
                <p className="text-muted">
                  Meet the dental clinicians at Dr Ali Dental Centre led by founder Dr. Ali Azhar, with Dr. Maria Khan (braces and clear aligners) and dental surgeon Dr. Usman Tariq. All three are PMDC-registered and share a gentle, patient-first approach to cosmetic, restorative, surgical and orthodontic care.
                </p>
              </div>
              <p className="enter enter-3 mt-4 max-w-[46ch] text-muted">Get to know our clinicians, their qualifications and the areas of care they focus on.</p>
              {canPreview && team.length > 0 && <p className="team-hover-hint data enter enter-4" aria-hidden>Hover over a dentist for a quick look →</p>}
              </div>
              {canPreview && team.length > 0 && (
                <TeamSpotlight
                  clinician={team[shown] ?? null}
                  index={shown}
                  total={team.length}
                  open={active !== null}
                  onEnter={cancelClose}
                  onLeave={scheduleClose}
                />
              )}
            </div>

            {/* Right Column: Floating Dentist Profiles Covering the Empty Space */}
            {team.length > 0 && (
              <div className="enter enter-4 relative lg:col-span-5">
                {/* Subtle luminous ambient glow */}
                <div
                  className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/10 via-brand/5 to-transparent blur-2xl"
                  aria-hidden="true"
                />

                <nav aria-label="Meet the team" className="relative flex flex-col gap-3.5 sm:gap-4 w-full" onMouseLeave={scheduleClose}>
                  <div className="flex items-center justify-between px-1">
                    <p className="data text-[0.75rem] uppercase tracking-[0.14em] text-muted">
                      Clinical Practitioners
                    </p>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-0.5 text-[0.8rem] font-semibold text-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                      {team.length} PMDC-registered dentists
                    </span>
                  </div>

                  <ul ref={deckRef} className={`team-deck ${shuffling ? 'is-shuffling' : ''}`}>
                    {team.map((c, i) => {
                      const name = displayName(c, i)
                      const booking = c.name ? buildWhatsAppUrl(clinicianMessage(c.name)) : null
                      return (
                        <li key={c.id} className={active === i ? 'is-active' : undefined} onMouseEnter={() => openAt(i)}>
                          <div className="spotlight deck-card">
                            {/* Photo, name and role link to the full profile below. */}
                            <a href={`#${c.slug}`} onFocus={() => openAt(i)} onBlur={scheduleClose} className="deck-profile">
                              <span className="deck-photo">
                                {c.portrait ? (
                                  <img
                                    {...portraitImage(c.portrait.src, '(min-width: 640px) 140px, 96px')}
                                    alt={c.portraitAlt ?? `${name} profile photo`}
                                    width={c.portrait.width}
                                    height={c.portrait.height}
                                    loading="lazy"
                                  />
                                ) : (
                                  <span className="deck-photo-initial" aria-hidden="true">{name.replace(/^Dr\.?\s*/i, '').charAt(0) || 'D'}</span>
                                )}
                              </span>
                              <span className="deck-name">
                                {name}
                                {c.placeholder && <span className="deck-placeholder"> (placeholder)</span>}
                              </span>
                              <span className="deck-role">{c.role}</span>
                            </a>
                            {c.qualifications?.[0] && <p className="deck-qual">{c.qualifications[0]}</p>}
                            <ul className="deck-facts">
                              {c.experienceText && <li><Clock size={14} />{c.experienceText}</li>}
                              {location && <li><Pin size={14} />{location}</li>}
                            </ul>
                            {booking && (
                              <a href={booking} target="_blank" rel="noopener noreferrer" className="deck-book" onFocus={() => openAt(i)} onBlur={scheduleClose}>
                                <span className="deck-book-long">Book appointment</span>
                                <span className="deck-book-short" aria-hidden="true">Book</span>
                                <span className="sr-only"> with {c.name} (opens WhatsApp in a new tab)</span>
                              </a>
                            )}
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="shell" aria-label="Clinician profiles">
        {team.length ? (
          team.map((c, i) => <ClinicianProfile key={c.id} c={c} index={i} priority={i === 0} />)
        ) : (
          <p className="my-16 max-w-[60ch] rounded-[12px] border border-dashed border-[#b8cbd1] bg-surface p-8 text-muted">
            Clinician profiles will appear here once names, roles and qualifications have been approved by the clinic.
          </p>
        )}
      </section>

      <BookingPanel
        eyebrow="Choosing an appointment"
        title="Not sure who to book with?"
        body="Tell us what you need, and our team can help you arrange the right appointment."
        ctaLabel="Ask the clinic on WhatsApp"
        image={images.waiting}
        imageAlt="Illustrative calm patient reception area"
        imageWidth={1000}
        imageHeight={750}
      />
    </>
  )
}
