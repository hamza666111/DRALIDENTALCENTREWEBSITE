import ArchLine from '../components/ArchLine'
import ArticleCard from '../components/ArticleCard'
import { ArrowRight, Chat, Clock, Heart, Leaf, Phone, Pin, Tooth } from '../components/Icons'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import TreatmentRow from '../components/TreatmentRow'
import WhatsAppCTA from '../components/WhatsAppCTA'
import { cases, clinic, images, reviews, services } from '../config/site'
import { Link } from '../lib/router'
import { visibleArticles } from '../lib/articles'
import { srcSet } from '../lib/images'

const reassurance = [
  { icon: Heart, title: 'A calm, welcoming visit', body: 'Time to settle in, ask questions and go at a pace that suits you.' },
  { icon: Tooth, title: 'Care that fits you', body: 'Options explained clearly, so decisions about treatment stay yours.' },
  { icon: Leaf, title: 'Focused on the long term', body: 'Preventive, restorative and cosmetic care with lasting oral health in mind.' },
]

const steps = [
  { title: 'Send a request', body: 'Message us on WhatsApp with what you need and times that may suit you.' },
  { title: 'Discuss your needs', body: 'Our team replies to understand your concern and suggest the right type of visit.' },
  { title: 'Confirm your appointment', body: 'Once a time is agreed, the clinic confirms your appointment with you directly.' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-surface to-canvas" aria-labelledby="hero-title">
        <ArchLine className="absolute -left-40 top-24 h-[520px] w-[1100px] opacity-80" />
        <div className="shell relative grid-layout items-center gap-y-10 pb-16 pt-10 md:pt-14 lg:min-h-[640px] lg:pb-20">
          <div className="col-span-4 md:col-span-7 lg:col-span-6 lg:pr-6">
            <p className="eyebrow enter mb-5">Modern Dentistry With Gentle Care</p>
            <h1 id="hero-title" className="display enter enter-2 text-ink">
              Feel at ease.<br />Smile with confidence.
            </h1>
            <div
              data-geo-answer="true"
              className="enter enter-3 mt-5 rounded-[12px] border border-accent/20 bg-accent/5 p-4 text-[0.92rem] leading-relaxed text-ink/90 sm:p-5"
            >
              <div className="mb-1.5 flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-wider text-accent">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Clinic Overview & Care Philosophy
              </div>
              <p className="text-muted">
                Dr Ali Dental Centre provides modern dentistry with gentle care across preventive, restorative, and cosmetic oral care in Lahore. Located at Galaxy Mall on Airport Road, we offer transparent fee estimates, unhurried consultations, and patient-first treatment.
              </p>
            </div>
            <p className="enter enter-3 mt-4 max-w-[42ch] text-[1.05rem] text-muted">
              Tell us what you need. We’ll help you understand your options and plan your next visit.
            </p>
            <div className="enter enter-4 mt-8 flex flex-wrap gap-3">
              <WhatsAppCTA arrow />
              <Link to="/services/" className="btn btn-secondary">Explore treatments</Link>
            </div>
          </div>
          <figure className="enter enter-3 group relative col-span-4 md:col-span-8 lg:col-span-6">
            <div className="arch-tl overflow-hidden bg-pale">
              <img
                src={images.clinicRoom}
                srcSet={srcSet(images.clinicRoom)}
                sizes="(min-width: 1024px) 50vw, 100vw"
                width={1600}
                height={1200}
                fetchPriority="high"
                alt="A bright, modern dental treatment room at DADC Dental Clinic"
                className="zoom-img aspect-[4/3] w-full object-cover lg:aspect-[5/4]"
              />
            </div>
            <figcaption className="absolute bottom-3 right-3 rounded-[6px] bg-surface/90 px-2.5 py-1 text-[0.72rem] font-medium text-muted">
              Concept imagery — to be replaced with clinic photography
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Reassurance */}
      <section aria-label="What to expect from our care" className="border-y border-line bg-surface">
        <Reveal as="ul" className="shell grid gap-8 py-10 md:grid-cols-3 md:gap-0 md:py-12">
          {reassurance.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className={`flex gap-4 md:px-8 ${i > 0 ? 'md:border-l md:border-line' : 'md:pl-0'}`}>
              <Icon size={28} className="mt-1 shrink-0 text-brand" />
              <div>
                <h3 className="font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-[0.95rem] text-muted">{body}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </section>

      {/* Treatment index */}
      <section className="py-20 md:py-28" aria-labelledby="treatments-title">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Our treatments"
              id="treatments-title"
              title="A considered range of dental care."
              aside={<Link to="/services/" className="text-link">View all treatments and fees <ArrowRight size={16} /></Link>}
            />
          </Reveal>
          <Reveal as="ol" className="mt-12">
            {services.map((s, i) => (
              <TreatmentRow key={s.slug} index={i + 1} title={s.name} summary={s.summary} to={`/services/${s.slug}/`} linkLabel={`${s.name}: read about this treatment`} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* Steps */}
      <section className="relative overflow-hidden bg-night py-20 text-white md:py-28" aria-labelledby="steps-title">
        <ArchLine className="absolute -right-40 -top-20 h-96 w-[900px] opacity-25" stroke="#5f7d88" />
        <div className="shell relative">
          <Reveal>
            <SectionHeading inverted eyebrow="Booking a visit" id="steps-title" title="A clearer path to your next appointment." intro="From your first message to your visit, we keep things simple and supportive." />
          </Reveal>
          <Reveal as="ol" className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0">
            {steps.map((s, i) => (
              <li key={s.title} className={`md:px-8 ${i > 0 ? 'md:border-l md:border-white/15' : 'md:pl-0'}`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8fd3ec]/60 font-serif text-xl text-[#8fd3ec]">{i + 1}</span>
                <h3 className="h3 mt-5">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] text-[#b9c7cc]">{s.body}</p>
              </li>
            ))}
          </Reveal>
          <div className="mt-14"><WhatsAppCTA variant="light" label="Send a request on WhatsApp" /></div>
        </div>
      </section>

      {/* Reviews & cases */}
      <section className="py-20 md:py-28" aria-labelledby="stories-title">
        <div className="shell">
          <Reveal>
            <SectionHeading eyebrow="Patient stories" id="stories-title" title="Real experiences, shared with permission." intro="We only publish genuine reviews and cases with documented patient consent." />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-[12px] border border-dashed border-[#b8cbd1] bg-pale/60 p-8 md:p-10">
              <Chat size={30} className="text-brand" />
              <h3 className="h3 mt-5 text-ink">Verified reviews will appear here</h3>
              <p className="mt-2 text-muted">{reviews.length === 0 ? 'No reviews have been added yet. This space is reserved for genuine, attributable patient feedback.' : `${reviews.length} reviews available.`}</p>
              <Link to="/reviews/" className="text-link mt-4">About our reviews <ArrowRight size={16} /></Link>
            </Reveal>
            <Reveal className="rounded-[12px] border border-dashed border-[#b8cbd1] bg-surface p-8 md:p-10">
              <Tooth size={30} className="text-brand" />
              <h3 className="h3 mt-5 text-ink">Consented cases will appear here</h3>
              <p className="mt-2 text-muted">{cases.length === 0 ? 'No treatment cases are shown yet. Results vary, and cases will only be published with patient consent.' : `${cases.length} cases available.`}</p>
              <Link to="/work/" className="text-link mt-4">See how cases will be presented <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="border-t border-line bg-surface py-20 md:py-28" aria-labelledby="journal-title">
        <div className="shell">
          <Reveal>
            <SectionHeading eyebrow="Oral-care journal" id="journal-title" title="A little knowledge, a healthier smile." aside={<Link to="/blog/" className="text-link">Browse all articles <ArrowRight size={16} /></Link>} />
          </Reveal>
          <Reveal className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {visibleArticles().slice(0, 3).map((a) => <ArticleCard key={a.slug} article={a} />)}
          </Reveal>
        </div>
      </section>

      {/* Visit info */}
      <section className="py-20 md:py-28" aria-labelledby="visit-title">
        <div className="shell grid-layout gap-y-10">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="eyebrow mb-4">Plan your visit</p>
            <h2 id="visit-title" className="h2 text-ink">Practical details, in one place.</h2>
            <p className="mt-5 text-muted">Visit our Lahore clinic at Galaxy Mall, Airport Road, or get in touch on WhatsApp.</p>
          </Reveal>
          <Reveal as="dl" className="col-span-4 grid gap-px overflow-hidden rounded-[12px] border border-line bg-line md:col-span-8 md:grid-cols-3 lg:col-span-7">
            {[
              {
                icon: Pin,
                label: 'Address',
                value: [clinic.address, clinic.city].filter(Boolean).join(', ') || null,
                href: clinic.mapUrl || 'https://maps.app.goo.gl/kkKaiHisnZZbzoZ7A',
                external: true,
              },
              { icon: Clock, label: 'Opening hours', value: clinic.openingHours?.map((h) => `${h.days}: ${h.hours}`).join(' · ') ?? null },
              { icon: Phone, label: 'Phone', value: clinic.phone, href: clinic.phone ? `tel:${clinic.phone.replace(/\s/g, '')}` : undefined },
            ].map(({ icon: Icon, label, value, href, external }) => (
              <div key={label} className="bg-surface p-6">
                <Icon size={22} className="text-brand" />
                <dt className="mt-4 text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-muted">{label}</dt>
                <dd className="mt-1 font-semibold text-ink">
                  {href ? (
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group/link inline-flex items-center gap-1.5 underline decoration-line transition-colors duration-150 hover:text-action hover:decoration-action"
                    >
                      <span>{value ?? 'To be confirmed'}</span>
                      {external && <span className="text-muted transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:text-action">↗</span>}
                    </a>
                  ) : (
                    value ?? 'To be confirmed'
                  )}
                </dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <BookingBand />
    </>
  )
}

export function BookingBand({ title = 'Ready to take the next step?', treatment }: { title?: string; treatment?: string }) {
  return (
    <section className="relative overflow-hidden bg-brand text-white" aria-label="Book a visit">
      <ArchLine className="absolute left-1/3 top-0 h-full w-[900px] opacity-30" stroke="#ffffff" />
      <div className="shell relative flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <h2 className="h2 max-w-[18ch]">{title}</h2>
        <div className="max-w-md">
          <p className="mb-5 text-white/85">Send us a message on WhatsApp to request a visit or ask a question. We’re here to help.</p>
          <WhatsAppCTA variant="light" treatment={treatment} arrow />
        </div>
      </div>
    </section>
  )
}
