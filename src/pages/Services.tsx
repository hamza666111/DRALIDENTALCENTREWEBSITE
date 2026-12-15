import ConcernIllustration from "../components/ConcernIllustration"
import FAQAccordion from "../components/FAQAccordion"
import { ArrowRight, Clock, Mail, Phone, Pin } from "../components/Icons"
import OpenStatus from "../components/OpenStatus"
import Reveal from "../components/Reveal"
import WhatsAppCTA from "../components/WhatsAppCTA"
import { clinic, getService, images, pricing, services, showPreviewNotices, type Service } from "../config/site"
import { concerns, servicesPageFaqs, type Concern } from "../config/servicesPage"
import { Link } from "../lib/router"
import { srcSet } from "../lib/images"
import { bookingMessage, formatFee, formatPrice } from "../lib/whatsapp"
import "./services.css"
import { phoneHref, phoneIntl, phoneLocal } from '../lib/phone'

/** Keeps the arrow on the same line as the last word of the name. */
function NameWithArrow({ name }: { name: string }) {
  const cut = name.lastIndexOf(" ")
  return (
    <>
      {name.slice(0, cut + 1)}
      <span className="whitespace-nowrap">{name.slice(cut + 1)}<ArrowRight size={15} aria-hidden /></span>
    </>
  )
}

function ConcernCard({ concern: c }: { concern: Concern }) {
  const titleId = `concern-${c.id}`
  return (
    <li className="services-concern spotlight lift" aria-labelledby={titleId}>
      <div className="services-concern-art">
        <ConcernIllustration concern={c.id} />
      </div>
      <h3 id={titleId}>{c.title}</h3>
      <p className="services-concern-signs">{c.signs}</p>
      <p className="services-concern-label">Treatments that can help</p>
      <ul>
        {c.treatments.map(({ slug, when }) => {
          const s = getService(slug)
          if (!s) return null
          return (
            <li key={slug}>
              <Link to={`/services/${s.slug}/`} className="services-concern-link" aria-label={`${s.name}: treatment details and fees`}>
                <span className="services-concern-name"><NameWithArrow name={s.name} /></span>
                <span className="services-concern-when">{when}</span>
              </Link>
              <div className="services-concern-book">
                <span className="services-concern-fee">
                  {formatFee(s.fee)}
                  {s.fee.amount !== null && s.fee.basis && <small>{s.fee.basis.toLowerCase()}</small>}
                </span>
                <WhatsAppCTA
                  label="Book now"
                  message={bookingMessage(s.name, c.title)}
                  variant="secondary"
                  iconSize={16}
                  className="services-book-btn"
                />
              </div>
            </li>
          )
        })}
      </ul>
    </li>
  )
}

function FeeRow({ service: s }: { service: Service }) {
  return (
    <li>
      <Link to={`/services/${s.slug}/`} className="services-fee-row">
        <span className="services-fee-name">{s.name}</span>
        <span className="services-fee-leader" aria-hidden />
        <span className="services-fee-value data">
          {formatFee(s.fee)}
          {s.fee.amount !== null && s.fee.basis && <small> {s.fee.basis.toLowerCase()}</small>}
        </span>
        <ArrowRight size={16} className="services-fee-arrow" aria-hidden />
      </Link>
      {s.priceOptions?.length ? (
        <ul className="services-fee-options">
          {s.priceOptions.map((o) => (
            <li key={o.name}><span>{o.name}</span><span className="data">{formatPrice(o.amount)}</span></li>
          ))}
        </ul>
      ) : null}
    </li>
  )
}

/** "01 ── Find your concern" */
const Index = ({ n, children }: { n: string; children: string }) => (
  <p className="section-index"><span>{n}</span>{children}</p>
)

export default function Services() {
  const address = [clinic.address, clinic.city].filter(Boolean).join(", ")
  return (
    <div className="services-page">
      <section className="services-hero" aria-labelledby="services-title">
        <div className="aurora" aria-hidden />
        <div className="services-shell services-hero-grid">
          <div className="services-hero-copy">
            <p className="eyebrow enter">Dental treatments in Lahore</p>
            <h1 id="services-title" className="enter enter-2">What brings you in <em>today?</em></h1>
            <p className="services-lead enter enter-3">
              Start with what you are noticing. Find the concern closest to
              yours to see the treatments that can help and what they cost.
            </p>
            <div className="services-hero-actions enter enter-4">
              <a href="#concerns" className="btn btn-primary">
                Find your concern <ArrowRight size={17} />
              </a>
              <a href="#fees" className="text-link">
                See all {services.length} treatments and fees <ArrowRight size={16} />
              </a>
            </div>
            <OpenStatus className="services-hero-status enter enter-4" />
          </div>
          <figure className="services-hero-image">
            <img
              src={images.clinicRoom2}
              srcSet={srcSet(images.clinicRoom2)}
              sizes="(min-width: 1200px) 640px, (min-width: 768px) 50vw, 100vw"
              alt="Illustrative bright dental treatment chair and operatory room; not a photograph of our clinic"
              width={1200}
              height={900}
              fetchPriority="high"
            />
            {showPreviewNotices && <figcaption>Concept imagery</figcaption>}
            <div className="services-hero-chip glass" aria-hidden>
              <span className="data">{String(services.length).padStart(2, "0")}</span> treatments
              <span className="services-hero-chip-sep" />
              fees in <span className="data">PKR</span>
            </div>
          </figure>
        </div>
      </section>

      <section
        id="concerns"
        className="services-section services-collection"
        aria-labelledby="concerns-title"
      >
        <div className="services-shell">
          <div className="services-section-heading">
            <div>
              <Index n="01">Find your concern</Index>
              <h2 id="concerns-title">Tell us what is bothering you.</h2>
            </div>
            <p>
              Each concern lists the treatments that may help. Your dentist
              confirms the right one after an examination.
            </p>
          </div>
          <Reveal as="ul" bare className="services-concerns stagger">
            {concerns.map((c) => (
              <ConcernCard key={c.id} concern={c} />
            ))}
            <li className="services-concern services-concern-unsure lift">
              <h3>Not sure what you need?</h3>
              <p className="services-concern-signs">
                That is completely fine. Tell us what you are noticing and the
                team will suggest the right first appointment.
              </p>
              <WhatsAppCTA label="Describe your concern" arrow />
            </li>
          </Reveal>
        </div>
      </section>

      <section
        id="fees"
        className="services-section services-estimate"
        aria-labelledby="fees-title"
      >
        <div className="services-shell">
          <div className="services-section-heading">
            <div>
              <Index n="02">Treatments and fees</Index>
              <h2 id="fees-title">Our treatment fees.</h2>
            </div>
            <p>
              Fees are in Pakistani rupees (PKR). Where a range is shown, your
              exact fee depends on your teeth and the treatment you need.
            </p>
          </div>
          <Reveal as="ul" bare className="services-fee-list stagger">
            {services.map((s) => (
              <FeeRow key={s.slug} service={s} />
            ))}
          </Reveal>
          <p className="services-fee-footnote">{pricing.note}</p>
        </div>
      </section>

      <section
        className="services-section services-faq"
        aria-labelledby="faq-title"
      >
        <div className="services-shell">
          <Index n="03">Frequently asked questions</Index>
          <h2 id="faq-title">Questions about treatment and fees</h2>
          <FAQAccordion items={servicesPageFaqs} />
        </div>
      </section>

      <section
        className="services-section services-visit"
        aria-labelledby="visit-title"
      >
        <div className="services-shell services-visit-grid">
          <div>
            <Index n="04">Visit our clinic</Index>
            <h2 id="visit-title">Find us at Galaxy Mall, Airport Road.</h2>
            <dl>
              <div>
                <Pin />
                <div>
                  <dt>Address</dt>
                  <dd>{address}</dd>
                </div>
              </div>
              <div>
                <Clock />
                <div>
                  <dt>Opening hours</dt>
                  <dd>
                    {clinic.openingHours?.map((h) => (
                      <p key={h.days}>
                        {h.days}
                        <br />
                        <span className="data">{h.hours}</span>
                      </p>
                    ))}
                    <OpenStatus className="mt-2" />
                  </dd>
                </div>
              </div>
              {clinic.phone && (
                <div>
                  <Phone />
                  <div>
                    <dt>Phone</dt>
                    <dd>
                      <a href={phoneHref()!}>{phoneLocal()}</a>
                      <span className="phone-intl">From abroad: <a href={phoneHref()!}>{phoneIntl()}</a></span>
                    </dd>
                  </div>
                </div>
              )}
              {clinic.email && (
                <div>
                  <Mail />
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                    </dd>
                  </div>
                </div>
              )}
            </dl>
          </div>
          <div className="services-directions">
            <Pin size={36} />
            <h3>Plan your visit.</h3>
            <p>{address}</p>
            {clinic.mapUrl && (
              <a
                href={clinic.mapUrl}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions <ArrowRight size={17} />
                <span className="sr-only">
                  {" "}
                  (opens Google Maps in a new tab)
                </span>
              </a>
            )}
            <Link to="/contact/" className="text-link">
              Contact the clinic <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="services-closing bg-grid" aria-label="Request a consultation">
        <div className="services-shell">
          <div>
            <h2>Ready to take the next step?</h2>
            <p>
              Request a consultation on WhatsApp. Your appointment is confirmed
              only when the clinic agrees a time with you.
            </p>
          </div>
          <WhatsAppCTA label="Request a consultation" arrow />
        </div>
      </section>
    </div>
  )
}
