import { useMemo, useState } from 'react'
import FAQAccordion from '../components/FAQAccordion'
import { ArrowRight } from '../components/Icons'
import PageIntro from '../components/PageIntro'
import PriceTable from '../components/PriceTable'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ToothIllustration from '../components/ToothIllustration'
import WhatsAppCTA from '../components/WhatsAppCTA'
import { categories, images, pricing, services, type Category } from '../config/site'
import { Link } from '../lib/router'
import { formatFee } from '../lib/whatsapp'

const faqs = [
  { question: 'How do I know which treatment I need?', answer: 'You do not need to know in advance. Describe your concern when you get in touch and the team will suggest an appropriate first appointment.' },
  { question: 'Why are fees shown as “to be confirmed”?', answer: 'The clinic has not yet published approved fees. Once confirmed they will be listed here, and your personal estimate is always explained before treatment.' },
  { question: 'Can I ask a question before booking?', answer: 'Yes. You are welcome to send a question on WhatsApp without committing to an appointment.' },
]

export default function Services() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const shown = useMemo(() => (filter === 'all' ? services : services.filter((s) => s.category === filter)), [filter])
  const activeLabel = categories.find((c) => c.id === filter)?.label

  return (
    <>
      <PageIntro
        eyebrow="Care for every stage of life"
        title="Find the care your smile needs."
        intro="From prevention to restorative treatment, we’re here to help you understand your options and feel confident in your next step."
        directAnswer="Dr Ali Dental Centre provides modern dentistry with gentle care across preventive, restorative, and cosmetic disciplines—including scaling & polishing, extractions, composite fillings, crowns & bridges, removable dentures, veneers, dental implants, clear aligners, braces, RCT (root canal treatment), and teeth whitening. Every treatment begins with a thorough examination and transparent fee disclosure."
        actions={<WhatsAppCTA arrow />}
        media={
          <figure className="group relative">
            <div className="arch-tl overflow-hidden bg-pale">
              <img
                src={images.clinicRoom2}
                alt="A bright, modern dental treatment chair and operatory room at DADC Dental Clinic"
                width={1200}
                height={900}
                loading="lazy"
                className="zoom-img aspect-[4/3] w-full object-cover"
              />
            </div>
            <figcaption className="absolute bottom-3 right-3 rounded-[6px] bg-surface/90 px-2.5 py-1 text-[0.72rem] font-medium text-muted">Concept imagery</figcaption>
          </figure>
        }
      />

      <section className="py-20 md:py-24" aria-labelledby="list-title">
        <div className="shell">
          <SectionHeading
            eyebrow="Our dental services"
            id="list-title"
            title="What dental treatments and services are offered at DADC?"
            intro="Explore our complete range of preventive, restorative, and aesthetic dental treatments designed for long-term oral health."
          />

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line pb-5">
            <div role="group" aria-label="Filter treatments by category" className="flex flex-wrap gap-2">
              {categories.map((c) => {
                const on = filter === c.id
                return (
                  <button key={c.id} type="button" aria-pressed={on} onClick={() => setFilter(c.id)} className={`min-h-[44px] rounded-[8px] border px-4 text-[0.92rem] font-semibold transition-colors duration-150 active:scale-[0.98] ${on ? 'border-action bg-action text-white' : 'border-line bg-surface text-ink hover:border-action hover:text-action'}`}>
                    {c.label}
                  </button>
                )
              })}
            </div>
            {filter !== 'all' && (
              <button type="button" onClick={() => setFilter('all')} className="text-link underline-offset-4 hover:underline">Clear filter</button>
            )}
            <p className="w-full text-sm text-muted md:ml-auto md:w-auto" aria-live="polite">
              Showing {shown.length} {shown.length === 1 ? 'treatment' : 'treatments'}{filter !== 'all' ? ` in ${activeLabel}` : ''}
            </p>
          </div>

          <ul className="grid md:grid-cols-2 md:gap-x-12">
            {shown.map((s) => (
              <li key={s.slug} className="group grid grid-cols-[72px_1fr] gap-5 border-b border-line py-8 sm:grid-cols-[88px_1fr_auto]">
                <ToothIllustration variant={s.slug === 'dental-implants' ? 'implant' : s.category} className="h-[72px] w-[72px] sm:h-[88px] sm:w-[88px]" />
                <div>
                  <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-muted">{categories.find((c) => c.id === s.category)?.label}</p>
                  <h3 className="h3 mt-1 text-ink">{s.name}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted">{s.summary}</p>
                  <Link to={`/services/${s.slug}/`} className="text-link mt-1">
                    {s.name}: overview and fees <ArrowRight size={16} />
                  </Link>
                </div>
                <div className="col-start-2 flex flex-col items-start gap-2.5 sm:col-start-3 sm:items-end sm:self-start">
                  <p className="text-[0.85rem] font-semibold text-action sm:text-right">{formatFee(s.fee)}</p>
                  <WhatsAppCTA
                    label="Book appointment"
                    treatment={s.name}
                    showIcon={false}
                    className="!min-h-[38px] !px-4 !py-1.5 !text-[0.84rem] !font-semibold whitespace-nowrap shadow-sm"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-20 md:py-24" aria-labelledby="fees-title">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Fees and transparent pricing"
              id="fees-title"
              title="How much does dental treatment cost at DADC?"
              intro={pricing.note}
            />
          </Reveal>
          <Reveal className="mt-12">
            <PriceTable items={services} caption="Treatment fees, pricing basis and inclusions" />
            <p className="mt-4 text-sm text-muted">Currency: {pricing.currency ?? 'to be confirmed'}. Additional charges for each treatment are listed on its detail page.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-24" aria-labelledby="consult-title">
        <div className="shell grid-layout gap-y-12">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="eyebrow mb-4">Ready to get started?</p>
            <h2 id="consult-title" className="h2 text-ink">How do I book a dental consultation?</h2>
            <p className="mt-5 max-w-[40ch] text-muted">Not sure where to begin? Tell us about your concern and the team will help you choose the right first appointment.</p>
            <div className="mt-8"><WhatsAppCTA label="Request a consultation" arrow /></div>
          </Reveal>
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <h3 className="h3 mb-4 text-ink">Frequently asked questions about dental visits</h3>
            <FAQAccordion items={faqs} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
