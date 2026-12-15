import { useEffect } from "react"
import ArchLine from "../components/ArchLine"
import ArticleCard from "../components/ArticleCard"
import AppointmentForm from "../components/AppointmentForm"
import BeforeAfter from "../components/BeforeAfter"
import FAQAccordion from "../components/FAQAccordion"
import {
  ArrowRight,
  Clock,
  Heart,
  Leaf,
  Mail,
  Phone,
  Pin,
  Tooth,
} from "../components/Icons"
import GoogleRating, { Stars } from "../components/GoogleRating"
import OpenStatus from "../components/OpenStatus"
import Reveal from "../components/Reveal"
import WhatsAppCTA from "../components/WhatsAppCTA"
import { featuredReviews } from "../config/googleReviews"
import { cases, clinic, images, integrations, pricing, services, showPreviewNotices } from "../config/site"
import { Link } from "../lib/router"
import { visibleArticles } from "../lib/articles"
import { publishedClinicians } from "../lib/clinicians"
import { portraitImage, srcSet } from "../lib/images"
import "./home.css"
import { phoneHref, phoneIntl, phoneLocal } from '../lib/phone'
import { formatFee } from '../lib/whatsapp'

/** "01 ── Our treatments" */
const Index = ({ n, children }: { n: string; children: string }) => (
  <p className="section-index"><span>{n}</span>{children}</p>
)

const reassurance = [
  {
    icon: Heart,
    title: "A calm, welcoming visit",
    body: "Time to settle in, ask questions and go at a pace that suits you.",
  },
  {
    icon: Tooth,
    title: "Care that fits you",
    body: "Options explained clearly, so decisions about treatment stay yours.",
  },
  {
    icon: Leaf,
    title: "Focused on the long term",
    body: "Preventive, restorative and cosmetic care with lasting oral health in mind.",
  },
]
const steps = [
  {
    title: "Send a request",
    body: "Message us on WhatsApp with what you need and times that may suit you.",
  },
  {
    title: "Discuss your needs",
    body: "Our team replies to understand your concern and suggest the right type of visit.",
  },
  {
    title: "Confirm your appointment",
    body: "Once a time is agreed, the clinic confirms your appointment with you directly.",
  },
]
const featuredSlugs = [
  "scaling-and-polishing",
  "dental-implants",
  "braces-and-alignment",
  "rct-root-canal",
  "crowns-and-bridges",
  "teeth-whitening",
]
const address = [clinic.address, clinic.city].filter(Boolean).join(", ")
const faqs = [
  { question: "Where is the clinic?", answer: address },
  {
    question: "How do I request an appointment?",
    answer:
      "Message us on WhatsApp with what you need and times that may suit you. Once a time is agreed, the clinic confirms your appointment with you directly.",
  },
  {
    question: "Who can I contact before travelling?",
    answer:
      "Contact the clinic on WhatsApp to discuss your needs and preferred dates before planning your visit.",
  },
  { question: "How are treatment fees confirmed?", answer: `Our fees are listed in PKR on the Services page. ${pricing.note}` },
]
function Directions() {
  return clinic.mapUrl ? (
    <a
      href={clinic.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link"
    >
      Get directions <ArrowRight size={17} />
      <span className="sr-only"> (Google Maps, opens in a new tab)</span>
    </a>
  ) : null
}
export default function Home() {
  useEffect(() => {
    // Keep floating controls away from the form and accordion touch targets.
    const section = document.querySelector(".home-booking-section")
    if (!section) return
    const observer = new IntersectionObserver(([entry]) => {
      document.documentElement.classList.toggle(
        "home-booking-visible",
        entry.isIntersecting,
      )
    })
    observer.observe(section)
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove("home-booking-visible")
    }
  }, [])
  const featured = featuredSlugs.flatMap((slug) =>
    services.filter((s) => s.slug === slug),
  )
  const remaining = services.filter((s) => !featuredSlugs.includes(s.slug))
  const team = publishedClinicians().sort(
    (a, b) => a.displayOrder - b.displayOrder,
  )
  const articles = visibleArticles()
  const consentedCases = cases.filter((c) => c.consentConfirmed)
  const summary = integrations.reviewSummary
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="aurora" aria-hidden />
        <div className="home-shell home-hero-grid">
          <div className="home-hero-copy">
            <GoogleRating className="home-hero-rating enter" />
            <h1 id="hero-title" className="enter">
              <span className="home-h1-context">Dental care in Lahore</span>Feel
              at ease.
              <br />
              Smile with <em>confidence.</em>
            </h1>
            <p className="home-lead enter enter-2">
              Tell us what you need. We’ll help you understand your options and
              plan your next visit.
            </p>
            <div className="home-actions enter enter-3">
              <a href="#home-booking" className="btn btn-primary">
                Request an appointment <ArrowRight size={18} />
              </a>
              <WhatsAppCTA variant="secondary" label="Chat on WhatsApp" />
            </div>
            <div className="home-hero-meta enter enter-4">
              <Link to="/services/" className="text-link home-explore">
                Explore treatments <ArrowRight size={16} />
              </Link>
              <OpenStatus />
            </div>
          </div>
          <figure className="home-hero-media">
            <img
              className="hero-img-in"
              src={images.clinicRoom}
              srcSet={srcSet(images.clinicRoom)}
              sizes="(min-width: 1200px) 620px, (min-width: 768px) 50vw, 100vw"
              width={1600}
              height={1200}
              fetchPriority="high"
              alt="Illustrative bright dental treatment room; not a photograph of our clinic"
            />
            {showPreviewNotices && (
              <figcaption>
                Concept imagery — to be replaced with clinic photography
              </figcaption>
            )}
            <div className="home-hero-chip glass" aria-hidden>
              <span className="data">{String(services.length).padStart(2, "0")}</span> treatments
              <span className="home-hero-chip-sep" />
              <span className="data">Est. 2023</span>
            </div>
          </figure>
        </div>
      </section>
      <section
        className="home-location"
        aria-label="Clinic location and opening hours"
      >
        <div className="home-shell home-location-grid">
          <div>
            <Pin />
            <p>{address}</p>
          </div>
          <div>
            <Clock />
            <div>
              {clinic.openingHours?.map((h) =>
                h.hours === "Closed" ? (
                  <p key={h.days}>{h.days}: Closed</p>
                ) : (
                  <p key={h.days}>
                    {h.days}
                    <br />
                    <span className="data">{h.hours}</span>
                  </p>
                ),
              )}
              <OpenStatus className="home-location-status" />
            </div>
          </div>
          <div>
            <Directions />
          </div>
        </div>
      </section>
      <section
        className="home-section home-treatments"
        aria-labelledby="treatments-title"
      >
        <div className="home-shell">
          <div className="home-section-heading">
            <div>
              <Index n="01">Our treatments</Index>
              <h2 id="treatments-title">Find the right care for your smile.</h2><p className="home-section-intro">A considered range of dental care.</p>
            </div>
            <Link to="/services/" className="text-link">
              Explore all {services.length} treatments <ArrowRight size={16} />
            </Link>
          </div>
          <Reveal bare className="home-treatment-grid stagger">
            {featured.map((s) => (
              <article key={s.slug} className="home-treatment-card spotlight lift">
                {s.image && (
                  <div className="home-treatment-media">
                    <img
                      src={s.image}
                      srcSet={srcSet(s.image)}
                      sizes="(min-width: 1200px) 380px, (min-width: 640px) 45vw, 1px"
                      alt="Illustrative dental care environment"
                      width={s.imageWidth || 1200}
                      height={s.imageHeight || 900}
                      loading="lazy"
                    />
                    {showPreviewNotices && <span>Illustrative image</span>}
                  </div>
                )}
                <div className="home-treatment-copy">
                  <span className="home-icon">
                    <Tooth size={26} />
                  </span>
                  <div>
                    <h3>
                      <Link to={`/services/${s.slug}/`}>{s.name}</Link>
                    </h3>
                    <p>{s.summary}</p>
                    <div className="home-treatment-foot">
                      <Link
                        to={`/services/${s.slug}/`}
                        className="text-link"
                        aria-label={`View treatment: ${s.name}`}
                      >
                        View treatment <ArrowRight size={16} />
                      </Link>
                      {s.fee.amount !== null && <span className="data home-treatment-fee">{formatFee(s.fee)}</span>}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </Reveal>
          {remaining.length > 0 && (
            <div className="home-more-treatments">
              <h3>More ways to care for your smile</h3>
              <div>
                {remaining.map((s) => (
                  <article key={s.slug} className="home-more-item">
                    <Tooth size={22} />
                    <div>
                      <h4>
                        <Link to={`/services/${s.slug}/`} className="text-link">
                          {s.name} <ArrowRight size={16} />
                        </Link>
                      </h4>
                      <p>{s.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
          <Link to="/services/" className="text-link home-all-treatments">
            View all treatments and fees <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      {summary && featuredReviews.length > 0 && (
        <section className="home-section home-reviews" aria-labelledby="reviews-title">
          <div className="home-shell home-reviews-grid">
            <Reveal className="home-reviews-intro">
              <p className="eyebrow">Patient reviews</p>
              <h2 id="reviews-title">
                Rated <em>{summary.score.toFixed(1)}</em> out of 5 by our patients on Google.
              </h2>
              <div className="home-score">
                <span className="home-score-num data">{summary.score.toFixed(1)}</span>
                <div>
                  <Stars n={Math.round(summary.score)} size={20} />
                  <p>
                    From <strong>{summary.count}</strong> {summary.source} reviews
                    <span className="home-score-date"> · as of {summary.checked}</span>
                  </p>
                </div>
              </div>
              <p>
                Every review on this site is copied word for word from our
                Google profile.
              </p>
              <div className="home-reviews-actions">
                <Link to="/results/#reviews" className="btn btn-primary">
                  Read all reviews <ArrowRight size={18} />
                </Link>
                <a
                  href={summary.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  See them on Google <ArrowRight size={16} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </Reveal>
            <Reveal as="ul" bare className="home-review-cards stagger">
              {featuredReviews.slice(0, 4).map((r) => (
                <li key={r.author}>
                  <figure>
                    {r.rating ? <Stars n={r.rating} size={14} /> : null}
                    <blockquote>{r.text}</blockquote>
                    <figcaption>
                      <span className="home-review-avatar" aria-hidden>
                        {r.author.trim().charAt(0).toUpperCase()}
                      </span>
                      <span>
                        <strong>{r.author}</strong>
                        <span className="data">{r.source} · {r.date}</span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}
      {team.length > 0 && (
        <section
          className="home-section home-team"
          aria-labelledby="team-title"
        >
          <div className="home-shell">
            <div className="home-section-heading">
              <div>
                <Index n="02">Our team</Index>
                <h2 id="team-title">Meet the people behind your care.</h2>
              </div>
              <Link to="/team/" className="text-link">
                Meet our team <ArrowRight size={16} />
              </Link>
            </div>
            <Reveal bare className="home-team-grid stagger">
              {team.map((c) => (
                <article key={c.id} className="home-team-card spotlight lift">
                  {c.portrait && (
                    <img
                      {...portraitImage(c.portrait.src, '(max-width: 767px) 72px, (max-width: 1199px) 30vw, 400px')}
                      alt={c.portraitAlt || c.name || ""}
                      width={c.portrait.width}
                      height={c.portrait.height}
                      loading="lazy"
                    />
                  )}
                  <div>
                    <h3>
                      <Link to={`/team/#${c.slug}`}>{c.name}</Link>
                    </h3>
                    {c.role && <p className="home-team-role">{c.role}</p>}
                    <p className="home-team-focus">
                      {c.clinicalFocus[0]}
                    </p>
                    <Link
                      to={`/team/#${c.slug}`}
                      className="text-link"
                      aria-label={`View profile: ${c.name}`}
                    >
                      View profile <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </Reveal>
          </div>
        </section>
      )}
      <section
        className="home-international"
        aria-labelledby="international-title"
      >
        <div className="home-shell home-international-grid">
          <div>
            <Index n="03">International clients</Index>
            <h2 id="international-title">
              Visiting Pakistan?
              <br />
              Plan your dental care before you travel.
            </h2>
            <p>
              Contact our Lahore clinic to discuss your dental needs and
              preferred dates before planning your visit.
            </p>
            <div className="home-actions">
              <WhatsAppCTA variant="light" label="Discuss your visit" />
              <Link to="/contact/" className="btn home-outline-light">
                Plan a visit <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="home-globe" aria-hidden="true">
            <svg viewBox="0 0 440 340" fill="none">
              <circle cx="245" cy="190" r="142" />
              <ellipse cx="245" cy="190" rx="68" ry="142" />
              <ellipse cx="245" cy="190" rx="117" ry="142" />
              <ellipse cx="245" cy="190" rx="142" ry="52" />
              <ellipse cx="245" cy="190" rx="142" ry="105" />
              <path d="M103 190h284M245 48v284" />
              <path
                className="home-flight-path"
                d="M35 104C150-55 370 20 294 170"
              />
              <circle className="home-globe-dot" cx="294" cy="170" r="6" />
              <text x="307" y="175">
                LAHORE
              </text>
              <path
                className="home-plane"
                d="m41 102-23-6 4-5 15 1 9-15 5 1-4 17 11 7-1 4-14-3-8 6-4-2z"
              />
            </svg>
          </div>
        </div>
      </section>
      <section className="home-section home-care" aria-labelledby="care-title">
        <div className="home-shell">
          <div className="home-care-intro">
            <Index n="04">Clinic overview & care philosophy</Index>
            <h2 id="care-title">Care that puts you at ease.</h2>
            <p data-geo-answer="true">
              Dr Ali Dental Centre provides modern dentistry with gentle care
              across preventive, restorative, and cosmetic oral care in Lahore.
              Located at Galaxy Mall on Airport Road, we offer transparent fee
              estimates, unhurried consultations, and patient-first treatment.
            </p>
          </div>
          <Reveal as="ul" bare className="home-reassurance stagger">
            {reassurance.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <span className="home-reassurance-icon"><Icon size={26} /></span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      <section
        className="home-section home-booking-section"
        aria-label="Plan and request your appointment"
      >
        <div className="home-shell home-booking-grid">
          <div className="home-steps">
            <Index n="05">How to book</Index>
            <h2>A clearer path to your next appointment.</h2>
            <p className="home-section-intro">
              From your first message to your visit, we keep things simple and
              supportive.
            </p>
            <ol>
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="data">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <WhatsAppCTA label="Send a request on WhatsApp" />
          </div>
          <div className="home-faq">
            <p className="eyebrow">Before you book</p>
            <h2>Common questions.</h2>
            <FAQAccordion items={faqs} />
          </div>
          <section className="home-visit" aria-labelledby="visit-title">
            <p className="eyebrow">Plan your visit</p>
            <h2 id="visit-title">Practical details, in one place.</h2>
            <p>
              Visit our Lahore clinic at Galaxy Mall, Airport Road, or get in
              touch on WhatsApp.
            </p>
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
                    <OpenStatus className="mt-1" />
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
              <div>
                <Pin />
                <Directions />
              </div>
            </dl>
          </section>
          <div id="home-booking" className="home-form" tabIndex={-1}>
            <AppointmentForm />
          </div>
        </div>
      </section>
      {consentedCases.length > 0 && (
        <section className="home-section" aria-labelledby="stories-title">
          <div className="home-shell">
            <p className="eyebrow">Patient stories</p>
            <h2 id="stories-title">
              Real results, shared with permission.
            </h2>
            <p>
              We only publish cases with documented patient consent.
            </p>
            <div className="home-stories-grid">
              {consentedCases.map((c) => (
                <article key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.clinician}</p>
                  <BeforeAfter
                    label={c.title}
                    before={{
                      src: c.before,
                      alt: `${c.title}: before treatment`,
                    }}
                    after={{ src: c.after, alt: `${c.title}: after treatment` }}
                  />
                  <p>
                    Results vary.{" "}
                    <Link to="/results/" className="text-link">
                      View cases <ArrowRight size={16} />
                    </Link>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {articles.length > 0 && (
        <section
          className="home-section home-journal"
          aria-labelledby="journal-title"
        >
          <div className="home-shell">
            <div className="home-section-heading">
              <div>
                <Index n="06">Oral-care journal</Index>
                <h2 id="journal-title">
                  A little knowledge, a healthier smile.
                </h2>
              </div>
              <Link to="/blog/" className="text-link">
                Browse all articles <ArrowRight size={16} />
              </Link>
            </div>
            <Reveal bare className="home-article-grid stagger">
              {/* Three per row on desktop: show the latest three so no card sits alone. */}
              {articles.slice(0, 3).map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </Reveal>
          </div>
        </section>
      )}
      <section className="home-final-cta bg-grid" aria-label="Book a visit">
        <div className="home-shell">
          <div>
            <h2>Ready to take the next step?</h2>
            <p>
              Send us a message on WhatsApp to request a visit or ask a
              question. We’re here to help.
            </p>
          </div>
          <div className="home-actions">
            <a href="#home-booking" className="btn btn-primary">
              Request an appointment <ArrowRight size={18} />
            </a>
            <WhatsAppCTA variant="secondary" label="Chat on WhatsApp" />
          </div>
        </div>
      </section>
    </div>
  )
}
