import { useMemo, useState } from 'react'
import BeforeAfter from '../components/BeforeAfter'
import BookingPanel from '../components/BookingPanel'
import { Clock, Tooth } from '../components/Icons'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { cases, categories, getService, images, showPreviewNotices, type Category } from '../config/site'

const disclaimer = 'Individual outcomes vary; suitability is assessed during consultation.'

export default function Work() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const consented = cases.filter((c) => c.consentConfirmed)
  const categoryOf = (treatment: string) => getService(treatment)?.category
  const shown = useMemo(() => (filter === 'all' ? consented : consented.filter((c) => categoryOf(c.treatment) === filter)), [filter, consented])
  const featured = shown[0]
  const hasReal = consented.length > 0

  return (
    <>
      <PageIntro
        eyebrow="Our work"
        title="Every smile has a story."
        intro="A place to see how we approach thoughtful, personalised dental care — shown only with patient consent."
        directAnswer="Explore DADC Dental Clinic case studies and documented treatment journeys. All clinical photographs and before-and-after results are presented strictly with verified patient consent, accompanied by clinical notes and realistic recovery timelines."
        media={
          <div className="group arch-tl overflow-hidden bg-pale">
            <img
              src={images.clinicRoom2}
              alt="Modern clinical treatment room for restorative dentistry at DADC"
              width={1200}
              height={900}
              loading="lazy"
              className="zoom-img aspect-[4/3] w-full object-cover"
            />
          </div>
        }
      />

      {!hasReal && showPreviewNotices && (
        <div className="border-b border-line bg-pale">
          <div className="shell flex flex-col gap-2 py-6 md:flex-row md:items-center md:justify-between">
            <p className="font-serif text-2xl text-ink md:text-3xl">Layout preview — no patient results shown</p>
            <p className="max-w-md text-[0.95rem] text-muted">The panels below are neutral placeholders that show how consented cases will be presented. No patient images or clinical results are displayed.</p>
          </div>
        </div>
      )}

      <section className="py-16 md:py-24" aria-labelledby="compare-title">
        <div className="shell">
          <h2 id="compare-title" className="sr-only">Before and after comparison</h2>
          <div role="group" aria-label="Filter cases by treatment category" className="mb-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)} className={`min-h-[44px] rounded-[8px] border px-4 text-[0.92rem] font-semibold transition-colors duration-150 active:scale-[0.98] ${filter === c.id ? 'border-action bg-action text-white' : 'border-line bg-surface text-ink hover:border-action hover:text-action'}`}>{c.label}</button>
            ))}
          </div>
          <BeforeAfter
            label={featured ? `${featured.title} — ${disclaimer}` : 'Illustrative layout only — placeholder panels, not patient images.'}
            before={featured ? { src: featured.before, alt: `Before: ${featured.title}` } : { src: null, alt: '' }}
            after={featured ? { src: featured.after, alt: `After: ${featured.title}` } : { src: null, alt: '' }}
          />
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 md:py-24" aria-labelledby="cases-title">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="Case studies" id="cases-title" title="Real stories. Thoughtful care." intro={disclaimer} /></Reveal>
          {hasReal && shown.length === 0 && <p className="mt-10 text-muted">No consented cases in this category yet. <button className="text-link" onClick={() => setFilter('all')}>Show all cases</button></p>}
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {(hasReal ? shown : [null, null]).map((c, i) => (
              <Reveal as="li" key={c?.title ?? i} className="overflow-hidden rounded-[12px] border border-line bg-canvas">
                <div className="grid aspect-[16/7] grid-cols-2">
                  {c ? (
                    <>
                      <img
                        src={c.before}
                        alt={`Before treatment clinical view: ${c.title}`}
                        width={800}
                        height={600}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <img
                        src={c.after}
                        alt={`After treatment clinical outcome: ${c.title}`}
                        width={800}
                        height={600}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-center bg-[#dfe7ea] text-sm text-muted">Before placeholder</div>
                      <div className="flex items-center justify-center bg-[#edf3f5] text-sm text-muted">After placeholder</div>
                    </>
                  )}
                </div>
                <div className="p-6 md:p-8">
                  <p className="eyebrow">Case study {String(i + 1).padStart(2, '0')}{c ? '' : ' · preview'}</p>
                  <h3 className="h3 mt-2 text-ink">{c?.title ?? 'Case title to be supplied'}</h3>
                  <dl className="mt-5 space-y-2 text-[0.95rem]">
                    {[['Treatment', c ? getService(c.treatment)?.name ?? c.treatment : null], ['Clinician', c?.clinician ?? null], ['Timeline', null], ['Context', null]].map(([k, v]) => (
                      <div key={k as string} className="flex gap-4 border-t border-line pt-2"><dt className="w-24 shrink-0 text-muted">{k}</dt><dd className="text-ink">{v ?? 'To be supplied'}</dd></div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted"><Clock size={16} /> Cases are added only with documented patient consent and accurate clinical context. <Tooth size={16} /></p>
        </div>
      </section>

      <BookingPanel
        eyebrow="Ready to start your story?"
        title="Book a consultation"
        body="Have questions or want to discuss your options? Get in touch with our team on WhatsApp."
        image={images.waiting}
        imageAlt="Calm patient reception area at DADC Dental Clinic"
        imageWidth={1000}
        imageHeight={750}
      />
    </>
  )
}
