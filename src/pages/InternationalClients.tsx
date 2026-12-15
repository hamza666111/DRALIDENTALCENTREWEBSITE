import { useState } from 'react'
import FAQAccordion from '../components/FAQAccordion'
import { ArrowRight } from '../components/Icons'
import OpenStatus from '../components/OpenStatus'
import Reveal from '../components/Reveal'
import WhatsAppCTA from '../components/WhatsAppCTA'
import { clinic, getService } from '../config/site'
import { costRows, faqs, markets, sources, stayPlans, steps } from '../config/international'
import { Link } from '../lib/router'
import { formatFeeWithBasis } from '../lib/whatsapp'
import { BookingBand } from './Home'
import './international.css'

const pad = (n: number) => String(n).padStart(2, '0')
const travelMessage = `Hello ${clinic.name}, I live abroad and will be visiting Lahore. I would like to plan dental treatment during my stay. My travel dates are: ... The treatment I am interested in is: ... Thank you.`

/** Flight paths from cities abroad converging on Lahore. Decorative. */
function FlightMap() {
  const lahore = { x: 452, y: 214 }
  const cities = [
    { name: 'LONDON', x: 92, y: 96 },
    { name: 'TORONTO', x: 56, y: 186 },
    { name: 'NEW YORK', x: 74, y: 270 },
    { name: 'DUBAI', x: 300, y: 300 },
    { name: 'SYDNEY', x: 560, y: 340 },
  ]
  return (
    <svg className="ic-map" viewBox="0 0 620 380" aria-hidden focusable="false">
      <defs>
        <radialGradient id="ic-glow"><stop offset="0" stopColor="#5fd4f5" stopOpacity=".55" /><stop offset="1" stopColor="#5fd4f5" stopOpacity="0" /></radialGradient>
      </defs>
      <g className="ic-grid">
        {Array.from({ length: 9 }, (_, i) => <line key={`h${i}`} x1="0" x2="620" y1={i * 48} y2={i * 48} />)}
        {Array.from({ length: 14 }, (_, i) => <line key={`v${i}`} y1="0" y2="380" x1={i * 48} x2={i * 48} />)}
      </g>
      {cities.map((c, i) => {
        const mx = (c.x + lahore.x) / 2
        const my = Math.min(c.y, lahore.y) - 70 - (i % 2) * 20
        const d = `M${c.x} ${c.y} Q${mx} ${my} ${lahore.x} ${lahore.y}`
        return (
          <g key={c.name} style={{ ['--d' as string]: `${i * 0.7}s` }}>
            <path className="ic-route" d={d} pathLength={100} />
            <path className="ic-comet" d={d} pathLength={100} />
            <circle className="ic-city" cx={c.x} cy={c.y} r="4" />
            <text className="ic-label" x={c.x} y={c.y + (c.y > 250 ? 20 : -12)} textAnchor="middle">{c.name}</text>
          </g>
        )
      })}
      <circle cx={lahore.x} cy={lahore.y} r="60" fill="url(#ic-glow)" />
      <circle className="ic-ring" cx={lahore.x} cy={lahore.y} r="14" />
      <circle className="ic-ring ic-ring-2" cx={lahore.x} cy={lahore.y} r="14" />
      <circle className="ic-home" cx={lahore.x} cy={lahore.y} r="7" />
      <text className="ic-label ic-label-home" x={lahore.x + 16} y={lahore.y - 14}>LAHORE</text>
    </svg>
  )
}

function Cite({ id }: { id?: string }) {
  if (!id) return null
  const n = sources.findIndex((s) => s.id === id) + 1
  return n ? <sup className="ic-cite"><a href={`#source-${id}`} aria-label={`Source ${n}`}>{n}</a></sup> : null
}

export default function InternationalClients() {
  const [market, setMarket] = useState(0)
  const m = markets[market]
  return (
    <div className="ic-page">
      <header className="ic-hero">
        <div className="aurora" aria-hidden />
        <div className="shell ic-hero-grid">
          <div>
            <p className="eyebrow enter">International clients</p>
            <h1 className="enter enter-2">Coming home? Bring your <em>best smile</em> back with you.</h1>
            <p className="ic-lead enter enter-3">
              Long waits and high fees make dental care hard to fit in abroad. If you are visiting
              family in Pakistan, plan your treatment around your trip, with clear fees in PKR and
              modern care in Lahore.
            </p>
            <div className="ic-actions enter enter-4">
              <WhatsAppCTA label="Plan treatment before you fly" message={travelMessage} arrow />
              <a href="#plan" className="text-link">What fits your stay <ArrowRight size={16} /></a>
            </div>
            <OpenStatus className="ic-status enter enter-4" />
          </div>
          <div className="ic-map-wrap enter enter-3"><FlightMap /></div>
        </div>
      </header>

      {m && (
        <section className="ic-section" aria-labelledby="abroad-title">
          <div className="shell">
            <Reveal className="ic-head">
              <h2 id="abroad-title" className="section-index"><span>01</span>Dental care abroad</h2>
              <p className="ic-title">Why it is so hard to get to the dentist where you live.</p>
            </Reveal>
            <div className="ic-markets">
              <div role="tablist" aria-label="Countries" className="ic-tabs">
                {markets.map((x, i) => (
                  <button key={x.id} type="button" role="tab" id={`ic-tab-${x.id}`} aria-selected={market === i} aria-controls="ic-panel" tabIndex={market === i ? 0 : -1} onClick={() => setMarket(i)}
                    onKeyDown={(e) => {
                      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
                      if (!d) return
                      e.preventDefault()
                      const next = (market + d + markets.length) % markets.length
                      setMarket(next)
                      document.getElementById(`ic-tab-${markets[next].id}`)?.focus()
                    }}>
                    {x.country}
                  </button>
                ))}
              </div>
              <div id="ic-panel" role="tabpanel" aria-labelledby={`ic-tab-${m.id}`} className="ic-panel" key={m.id}>
                <p className="ic-panel-head">{m.headline}</p>
                <ul>
                  {m.points.map((p, i) => (
                    <li key={i} style={{ ['--i' as string]: i }}>{p.text}<Cite id={p.source} /></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="ic-section ic-why" aria-labelledby="why-title">
        <div className="shell">
          <Reveal className="ic-head">
            <h2 id="why-title" className="section-index"><span>{m ? '02' : '01'}</span>Why on your trip home</h2>
            <p className="ic-title">Proper treatment, without the wait or the bill.</p>
          </Reveal>
          <Reveal as="ul" bare className="ic-why-grid stagger">
            <li className="spotlight lift"><span className="data">PKR</span><h3>Clear fees</h3><p>Our treatment fees are published in rupees, and your exact fee is confirmed before any treatment begins.</p><Link to="/services/#fees" className="text-link">See all fees <ArrowRight size={16} /></Link></li>
            <li className="spotlight lift"><span className="data">ON TIME</span><h3>Planned around your dates</h3><p>Message us before you fly and we plan appointments to fit your stay, whether that is a week or a month.</p></li>
            <li className="spotlight lift"><span className="data">CARE</span><h3>Modern, hygienic care</h3><p>Professional dental care in a hygienic environment, following proper sterilization protocols and using modern dental technology.</p></li>
            <li className="spotlight lift"><span className="data">PMDC</span><h3>Registered dentists</h3><p>Treatment by PMDC-registered dentists, with an oral and maxillofacial surgeon for wisdom tooth surgery.</p><Link to="/team/" className="text-link">Meet the team <ArrowRight size={16} /></Link></li>
          </Reveal>
        </div>
      </section>

      {costRows.length > 0 && (
        <section className="ic-section" aria-labelledby="cost-title">
          <div className="shell">
            <Reveal className="ic-head">
              <h2 id="cost-title" className="section-index"><span>{m ? '03' : '02'}</span>Compare the cost</h2>
              <p className="ic-title">What the same treatment costs.</p>
            </Reveal>
            <Reveal className="ic-table-wrap">
              <table className="ic-table">
                <thead>
                  <tr>
                    <th scope="col">Treatment</th>
                    <th scope="col" className="is-us">Dr Ali Dental Centre</th>
                    {costRows[0].abroad.map((a) => <th key={a.country} scope="col">{a.country}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((r) => {
                    const s = getService(r.slug)
                    return (
                      <tr key={r.slug}>
                        <th scope="row">{s ? <Link to={`/services/${s.slug}/`}>{r.label}</Link> : r.label}</th>
                        <td className="is-us data" data-label="Dr Ali Dental Centre">{s ? formatFeeWithBasis(s.fee) : '—'}</td>
                        {r.abroad.map((a) => <td key={a.country} className="data" data-label={a.country}>{a.range}<Cite id={a.source} /></td>)}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </Reveal>
            <p className="ic-fine">Figures abroad are published typical ranges, not quotes, and vary by city and provider. Our fees are in Pakistani rupees; convert them at today’s exchange rate. Your exact fee is confirmed after a clinical assessment.</p>
          </div>
        </section>
      )}

      <section id="plan" className="ic-section ic-plan" aria-labelledby="plan-title">
        <div className="shell">
          <Reveal className="ic-head">
            <h2 id="plan-title" className="section-index"><span>{pad((m ? 3 : 2) + (costRows.length ? 1 : 0))}</span>Plan around your stay</h2>
            <p className="ic-title">What usually fits the time you have.</p>
          </Reveal>
          <Reveal as="ol" bare className="ic-plan-grid stagger">
            {stayPlans.map((p, i) => (
              <li key={p.id} className="ic-plan-card">
                <span className="ic-plan-step data">{pad(i + 1)}</span>
                <p className="ic-plan-stay data">{p.stay}</p>
                <h3>{p.title}</h3>
                <ul>
                  {p.slugs.map((slug) => {
                    const s = getService(slug)
                    return s ? <li key={slug}><Link to={`/services/${s.slug}/`}>{s.name}</Link></li> : null
                  })}
                </ul>
                <p className="ic-plan-note">{p.note}<Cite id={p.source} /></p>
              </li>
            ))}
          </Reveal>
          <p className="ic-fine">Every plan is confirmed after an examination; your dentist will tell you honestly what can be done safely in the time you have.</p>
        </div>
      </section>

      <section className="ic-section" aria-labelledby="how-title">
        <div className="shell">
          <Reveal className="ic-head">
            <h2 id="how-title" className="section-index"><span>{pad((m ? 4 : 3) + (costRows.length ? 1 : 0))}</span>How it works</h2>
            <p className="ic-title">From your first message to your flight home.</p>
          </Reveal>
          <Reveal as="ol" bare className="ic-steps stagger">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="data">{pad(i + 1)}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </Reveal>
          <div className="ic-steps-cta"><WhatsAppCTA label="Start planning on WhatsApp" message={travelMessage} arrow /></div>
        </div>
      </section>

      <section className="ic-section ic-faq" aria-labelledby="ic-faq-title">
        <div className="shell ic-faq-grid">
          <div>
            <p className="section-index"><span>{pad((m ? 5 : 4) + (costRows.length ? 1 : 0))}</span>Questions</p>
            <h2 id="ic-faq-title" className="ic-title">Planning from abroad.</h2>
          </div>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      {sources.length > 0 && (
        <section className="ic-sources" aria-labelledby="sources-title">
          <div className="shell">
            <h2 id="sources-title">Sources</h2>
            <ol>
              {sources.map((s) => (
                <li key={s.id} id={`source-${s.id}`}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}<span className="sr-only"> (opens in a new tab)</span></a></li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <BookingBand title="Visiting soon? Let’s plan your treatment." />
    </div>
  )
}
