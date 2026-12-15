import ConcernIllustration from "../components/ConcernIllustration"
import FAQAccordion from "../components/FAQAccordion"
import { ArrowRight, Clock, Mail, Phone, Pin } from "../components/Icons"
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
    <li className="services-concern" aria-labelledby={titleId}>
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
      <div>
        <Link to={`/services/${s.slug}/`}>{s.name}</Link>
        {s.priceOptions?.length ? (
          <ul className="services-fee-options">
            {s.priceOptions.map((o) => (
              <li key={o.name}><span>{o.name}</span> <span>{formatPrice(o.amount)}</span></li>
            ))}
          </ul>
        ) : null}
      </div>
      <p className="services-fee-value">
        {formatFee(s.fee)}
        {s.fee.amount !== null && s.fee.basis && <span> {s.fee.basis.toLowerCase()}</span>}
      </p>
    </li>
  )
}

export default function Services() {
  const address = [clinic.address, clinic.city].filter(Boolean).join(", ")
  return (
    <div className="services-page">
      <section className="services-hero" aria-labelledby="services-title">
        <div className="services-shell services-hero-grid">
          <div>
            <p className="eyebrow">Dental treatments in Lahore</p>
            <h1 id="services-title">What brings you in today?</h1>
            <p className="services-lead">
              Start with what you are noticing. Find the concern closest to
              yours to see the treatments that can help and what they cost.
            </p>
            <a href="#concerns" className="btn btn-primary">
              Find your concern <ArrowRight size={17} />
            </a>
            <a href="#fees" className="text-link">
              See all {services.length} treatments and fees <ArrowRight size={16} />
            </a>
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
              <p className="eyebrow">Find your concern</p>
              <h2 id="concerns-title">Tell us what is bothering you.</h2>
            </div>
            <p>
              Each concern lists the treatments that may help. Your dentist
              confirms the right one after an examination.
            </p>
          </div>
          <ul className="services-concerns">
            {concerns.map((c) => (
              <ConcernCard key={c.id} concern={c} />
            ))}
            <li className="services-concern services-concern-unsure">
              <h3>Not sure what you need?</h3>
              <p className="services-concern-signs">
                That is completely fine. Tell us what you are noticing and the
                team will suggest the right first appointment.
              </p>
              <WhatsAppCTA label="Describe your concern" arrow />
            </li>
          </ul>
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
              <p className="eyebrow">Treatments and fees</p>
              <h2 id="fees-title">Our treatment fees.</h2>
            </div>
            <p>
              Fees are in Pakistani rupees (PKR). Where a range is shown, your
              exact fee depends on your teeth and the treatment you need.
            </p>
          </div>
          <ul className="services-fee-list">
            {services.map((s) => (
              <FeeRow key={s.slug} service={s} />
            ))}
          </ul>
          <p className="services-fee-footnote">{pricing.note}</p>
        </div>
      </section>

      <section
        className="services-section services-faq"
        aria-labelledby="faq-title"
      >
        <div className="services-shell">
          <p className="eyebrow">Frequently asked questions</p>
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
            <p className="eyebrow">Visit our clinic</p>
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
                        {h.hours}
                      </p>
                    ))}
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

      <section className="services-closing" aria-label="Request a consultation">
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
