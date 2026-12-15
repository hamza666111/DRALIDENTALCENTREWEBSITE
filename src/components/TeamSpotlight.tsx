import type { Clinician } from '../config/site'
import { buildWhatsAppUrl, clinicianMessage } from '../lib/whatsapp'
import { displayName } from './ClinicianProfile'
import { portraitImage } from '../lib/images'
import { ArrowRight, WhatsApp } from './Icons'

/**
 * Hover preview of a clinician for the Team page hero (mouse users on wide screens).
 * It repeats details from the full profile further down the page, so it is hidden from
 * assistive technology and its links are left out of the tab order; keyboard and
 * screen-reader users reach the same content, and the same actions, in the profile itself.
 */
export default function TeamSpotlight({
  clinician: c,
  index,
  total,
  open,
  onEnter,
  onLeave,
}: {
  clinician: Clinician | null
  index: number
  total: number
  open: boolean
  onEnter: () => void
  onLeave: () => void
}) {
  const name = c ? displayName(c, index) : ''
  const whatsapp = c?.name ? buildWhatsAppUrl(clinicianMessage(c.name)) : null
  const registration = c ? [c.registrationBody, c.registrationNumber].filter(Boolean).join(' · ') : ''
  const rows = c
    ? ([
        ['Qualifications', c.qualifications.join(' · ')],
        ['Experience', c.experienceText],
        ['Registration', registration],
      ].filter(([, v]) => v) as [string, string][])
    : []

  return (
    <div
      className="team-spotlight"
      data-open={open}
      aria-hidden="true"
      inert={!open}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {c && (
        // Keyed so the inner sequence replays when moving from one dentist to the next.
        <div key={c.id} className="team-spotlight-inner">
          <figure className="team-spotlight-portrait">
            {c.portrait && <img {...portraitImage(c.portrait.src, '300px')} width={c.portrait.width} height={c.portrait.height} alt="" />}
            <figcaption className="data">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</figcaption>
          </figure>
          <div className="team-spotlight-body">
            <p className="team-spotlight-step data" style={{ ['--i' as string]: 0 }}>{c.role}</p>
            <p className="team-spotlight-name"><span>{name}</span></p>
            <dl className="team-spotlight-rows">
              {rows.map(([k, v], i) => (
                <div key={k} className="team-spotlight-step" style={{ ['--i' as string]: i + 2 }}>
                  <dt className="data">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            {c.clinicalFocus.length > 0 && (
              <ul className="team-spotlight-focus team-spotlight-step" style={{ ['--i' as string]: rows.length + 2 }}>
                {c.clinicalFocus.slice(0, 4).map((f) => <li key={f}>{f}</li>)}
              </ul>
            )}
            {c.approachToCare && (
              <blockquote className="team-spotlight-quote team-spotlight-step" style={{ ['--i' as string]: rows.length + 3 }}>
                {c.approachToCare}
              </blockquote>
            )}
            <div className="team-spotlight-actions team-spotlight-step" style={{ ['--i' as string]: rows.length + 4 }}>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" tabIndex={-1} className="btn btn-light">
                  <WhatsApp size={17} />Request with {c.name}
                </a>
              )}
              <a href={`#${c.slug}`} tabIndex={-1} className="team-spotlight-more">
                Full profile <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
