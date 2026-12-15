import { useEffect, useRef, useState } from 'react'
import ArchLine from '../components/ArchLine'
import TeamSpotlight from '../components/TeamSpotlight'
import BookingPanel from '../components/BookingPanel'
import ClinicianProfile, { displayName } from '../components/ClinicianProfile'
import { ArrowRight } from '../components/Icons'
import { images } from '../config/site'
import { visibleClinicians } from '../lib/clinicians'
import './team.css'

/** True while the media query matches. */
function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const sync = () => setMatches(mq.matches)
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [query])
  return matches
}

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

                  <ul className="flex flex-col gap-3.5 sm:gap-4">
                    {team.map((c, i) => {
                      const floatClass = i === 0 ? 'animate-float-1' : i === 1 ? 'animate-float-2 lg:translate-x-3' : 'animate-float-3'
                      return (
                        <li key={c.id} className={`${floatClass} ${active === i ? 'is-active' : ''}`} onMouseEnter={() => openAt(i)}>
                          <a
                            href={`#${c.slug}`}
                            onFocus={() => openAt(i)}
                            onBlur={scheduleClose}
                            className="group spotlight flex items-center gap-4 rounded-[16px] border border-line bg-surface/90 p-3 sm:p-3.5 shadow-[0_10px_26px_-10px_rgba(17,23,25,0.08)] backdrop-blur-md transition-all duration-300 hover:border-[#9fd4e7] hover:bg-surface hover:shadow-[0_18px_36px_-10px_rgba(0,107,145,0.18)] hover:-translate-y-0.5"
                          >
                            <span className="relative h-16 w-16 sm:h-[68px] sm:w-[68px] shrink-0 overflow-hidden rounded-[14px] bg-[#e4ebee] ring-2 ring-line/80 transition-all duration-300 group-hover:ring-action/40">
                              {c.portrait ? (
                                <img
                                  src={c.portrait.src}
                                  alt={c.portraitAlt ?? `${displayName(c, i)} profile thumbnail`}
                                  width={68}
                                  height={68}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              ) : (
                                <span className="flex h-full w-full items-center justify-center font-serif text-lg font-bold text-muted">
                                  {c.name ? c.name.charAt(0) : 'D'}
                                </span>
                              )}
                            </span>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="truncate font-serif text-[1.08rem] font-bold text-ink transition-colors group-hover:text-action">
                                  {displayName(c, i)}
                                </span>
                                {c.placeholder && (
                                  <span className="text-[0.8rem] font-normal text-muted">(placeholder)</span>
                                )}
                              </div>
                              <p className="mt-0.5 truncate text-[0.82rem] font-semibold text-action">
                                {c.role}
                              </p>
                              <p className="data mt-0.5 truncate text-[0.72rem] text-muted">
                                {c.qualifications?.[0] ?? 'Verified PMDC Registered'}
                              </p>
                            </div>

                            <span
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pale text-action transition-all duration-200 group-hover:bg-action group-hover:text-white group-hover:translate-x-0.5"
                              aria-hidden="true"
                            >
                              <ArrowRight size={16} />
                            </span>
                          </a>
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
        imageAlt="Calm patient reception area at DADC Dental Clinic"
        imageWidth={1000}
        imageHeight={750}
      />
    </>
  )
}
