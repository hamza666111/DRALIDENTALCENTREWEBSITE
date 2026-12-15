import type { ReactNode } from 'react'
import ArticleCard from '../components/ArticleCard'
import Breadcrumbs from '../components/Breadcrumbs'
import FAQAccordion from '../components/FAQAccordion'
import { ArrowRight, Check, Minus } from '../components/Icons'
import Reveal from '../components/Reveal'
import ToothIllustration from '../components/ToothIllustration'
import WhatsAppCTA from '../components/WhatsAppCTA'
import ArchLine from '../components/ArchLine'
import { clinicPromise, getService, pricing, showPreviewNotices, type ContentSection, type Service } from '../config/site'
import { Link } from '../lib/router'
import { findVisibleArticle } from '../lib/articles'
import { cliniciansForService } from '../lib/clinicians'
import { formatFee, formatFeeWithBasis, formatPrice } from '../lib/whatsapp'
import { BookingBand } from './Home'
import NotFound from './NotFound'

/** Lower-case a treatment name for use mid-sentence, keeping acronyms such as RCT. */
export const lowerName = (name: string) => name.split(' ').map((w) => (/^\(?[A-Z]{2,}\)?$/.test(w) ? w : w.toLowerCase())).join(' ')
const isPlural = (name: string) => /s$/i.test(name)

/** Short labels for the in-page navigation. */
const navLabels: Record<string, string> = {
  myths: 'Myths & facts',
  reasons: 'Reasons',
  procedure: 'How it’s done',
  'when-needed': 'When it’s needed',
  benefits: 'Benefits',
  'why-needed': 'Why it’s needed',
  'which-crown': 'Choosing a crown',
  surgeon: 'Specialist care',
  'how-it-works': 'How it works',
  'treatment-plan': 'Payment plans',
  causes: 'Causes of stains',
  'stain-removal': 'Removing stains',
  'vs-ceramic': 'Composite vs ceramic',
  'why-choose': 'Why choose it',
}

function pageSections(s: Service) {
  return [
    ...(s.overview.length ? [{ id: 'overview', label: 'Overview' }] : []),
    ...s.sections.map((x) => ({ id: x.id, label: navLabels[x.id] ?? x.title })),
    ...(s.suitability ? [{ id: 'suitability', label: 'Suitability' }] : []),
    ...(s.journey.length ? [{ id: 'journey', label: 'Treatment journey' }] : []),
    { id: 'fees', label: 'Fees' },
    ...(s.aftercare.length ? [{ id: 'aftercare', label: 'Aftercare' }] : []),
    ...(s.faqs.length ? [{ id: 'faqs', label: 'FAQs' }] : []),
  ]
}

function SectionBody({ section: x }: { section: ContentSection }) {
  const items = x.items ?? []
  return (
    <>
      {x.paragraphs?.length ? <div className="max-w-[62ch] space-y-4 text-muted">{x.paragraphs.map((p) => <p key={p}>{p}</p>)}</div> : null}
      {items.length > 0 && x.style === 'myths' && (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((it) => (
            <li key={it.body} className="rounded-[12px] border border-line bg-surface p-5">
              <p className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-[#9a3b2e]">Myth</p>
              <p className="mt-1 font-serif text-xl leading-snug text-ink">{it.title}</p>
              <p className="mt-4 text-[0.8rem] font-bold uppercase tracking-[0.12em] text-action">Fact</p>
              <p className="mt-1 text-[0.95rem] text-muted">{it.body}</p>
            </li>
          ))}
        </ul>
      )}
      {items.length > 0 && x.style === 'numbered' && (
        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {items.map((it, i) => (
            <li key={it.body} className="flex gap-4 rounded-[12px] border border-line bg-surface p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pale font-semibold text-action">{i + 1}</span>
              <span>
                {it.title && <span className="block font-semibold text-ink">{it.title}</span>}
                <span className="mt-1 block text-[0.95rem] text-muted">{it.body}</span>
              </span>
            </li>
          ))}
        </ol>
      )}
      {items.length > 0 && (x.style === 'list' || x.style === 'checks' || !x.style) && (
        <ul className="mt-6 max-w-[62ch] space-y-3">
          {items.map((it) => (
            <li key={it.body} className="flex gap-3 text-muted">
              {x.style === 'checks'
                ? <Check size={20} className="mt-0.5 shrink-0 text-action" />
                : <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />}
              <span>{it.title && <strong className="font-semibold text-ink">{it.title}: </strong>}{it.body}</span>
            </li>
          ))}
        </ul>
      )}
      {x.note && <p role="note" className="mt-8 max-w-[62ch] rounded-[10px] border-l-4 border-action bg-pale/70 px-5 py-4 text-[0.95rem] text-ink">{x.note}</p>}
      {x.outro && <p className="mt-6 max-w-[62ch] text-muted">{x.outro}</p>}
    </>
  )
}

function FeeSummary({ s }: { s: Service }) {
  return (
    <div className="rounded-[12px] border border-line bg-surface p-6 shadow-[0_20px_40px_-30px_rgba(17,23,25,0.35)]">
      <p className="font-serif text-2xl text-ink">Your treatment estimate</p>
      <dl className="mt-4 space-y-3 border-t border-line pt-4 text-[0.95rem]">
        <div><dt className="text-muted">Fee</dt><dd className="text-lg font-semibold text-action">{formatFeeWithBasis(s.fee)}</dd></div>
        {s.priceOptions?.length ? (
          <div>
            <dt className="text-muted">Options</dt>
            <dd><ul className="mt-1 space-y-1">{s.priceOptions.map((o) => <li key={o.name} className="flex justify-between gap-3"><span className="text-ink">{o.name}</span><span className="shrink-0 font-medium text-ink">{formatPrice(o.amount)}</span></li>)}</ul></dd>
          </div>
        ) : null}
        {s.fee.amount === null && <div><dt className="text-muted">Pricing basis</dt><dd className="font-medium text-ink">{s.fee.basis ?? 'To be confirmed'}</dd></div>}
      </dl>
      <p className="mt-4 text-sm text-muted">Your exact fee is confirmed after a clinical assessment, before any treatment begins.</p>
      <div className="mt-5"><WhatsAppCTA full label="Discuss on WhatsApp" treatment={s.name} /></div>
    </div>
  )
}

function ClinicPromise() {
  return (
    <div className="rounded-[12px] bg-pale p-6">
      <p className="font-serif text-2xl text-ink">{clinicPromise.title}</p>
      <ul className="mt-4 space-y-2 text-[0.95rem] text-ink">
        {clinicPromise.points.map((p) => <li key={p} className="flex gap-3"><Check size={20} className="shrink-0 text-action" />{p}</li>)}
      </ul>
    </div>
  )
}

function Block({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <Reveal as="section" id={id} className="scroll-mt-32 border-t border-line py-14 first:border-t-0 first:pt-0">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="h2 max-w-[20ch] text-ink">{title}</h2>
      <div className="mt-6">{children}</div>
    </Reveal>
  )
}

export default function ServiceDetail({ slug }: { slug: string }) {
  const s = getService(slug)
  if (!s) return <NotFound />
  const related = s.related.map(getService).filter(Boolean) as Service[]
  const sections = pageSections(s)
  const name = lowerName(s.name)
  const reading = s.articles.map(findVisibleArticle).filter((a) => !!a)

  return (
    <>
      <header className="relative overflow-hidden bg-gradient-to-b from-surface to-canvas">
        <ArchLine className="absolute -left-1/4 top-10 h-[420px] w-[150%] opacity-70" />
        <div className="shell relative">
          <div className="pt-4">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services/' }, { label: s.name }]} />
          </div>
          <div className="grid-layout items-center gap-y-8 pb-12 pt-6 lg:pb-16">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <p className="eyebrow enter mb-3">{s.name}</p>
              <h1 className="display enter enter-2 max-w-[15ch] text-ink">{s.headline}</h1>
              {s.geoDirectAnswer && (
                <div
                  data-geo-answer="true"
                  className="enter enter-3 mt-5 rounded-[12px] border border-accent/20 bg-accent/5 p-4 text-[0.92rem] leading-relaxed text-ink/90 sm:p-5"
                >
                  <div className="mb-1.5 flex items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-wider text-accent">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    In short
                  </div>
                  <p className="max-w-[46ch] text-muted">{s.geoDirectAnswer}</p>
                </div>
              )}
              <p className="enter enter-3 mt-5 max-w-[44ch] text-muted">{s.intro}</p>
              <div className="enter enter-4 mt-8"><WhatsAppCTA label="Book a WhatsApp consultation" treatment={s.name} arrow /></div>
            </div>
            <div className="enter enter-3 col-span-4 flex flex-col items-center justify-center gap-4 md:col-span-8 lg:col-span-6">
              {s.image ? (
                <figure className="group relative w-full overflow-hidden rounded-[16px] border border-line bg-pale">
                  <div className="arch-tl overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.imageAlt || `Clinical treatment operatory and technology for ${s.name} at DADC`}
                      width={s.imageWidth || 1200}
                      height={s.imageHeight || 900}
                      loading="lazy"
                      className="zoom-img aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-[8px] bg-surface/90 px-3 py-1.5 backdrop-blur-sm">
                    <ToothIllustration variant={s.slug === 'dental-implants' ? 'implant' : s.category} className="h-6 w-6 text-brand" />
                    <span className="text-[0.75rem] font-medium text-ink">{s.name}</span>
                  </div>
                </figure>
              ) : (
                <ToothIllustration variant={s.slug === 'dental-implants' ? 'implant' : s.category} className="h-52 w-52 md:h-64 md:w-64" />
              )}
            </div>
            <div className="enter enter-4 col-span-4 md:col-span-4 lg:hidden">
              <FeeSummary s={s} />
            </div>
          </div>
        </div>
        <nav aria-label="On this page" className="relative border-y border-line bg-surface">
          <ul className="shell flex gap-1 overflow-x-auto text-[0.9rem] font-medium [scrollbar-width:none]">
            {sections.map((x) => (
              <li key={x.id} className="shrink-0"><a href={`#${x.id}`} className="inline-flex min-h-[48px] items-center px-3 text-muted hover:text-action">{x.label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="shell py-16">
        {showPreviewNotices && !s.confirmed && <div role="note" className="mb-12 rounded-[10px] border border-[#ecd9b4] bg-[#fdf6e9] px-5 py-4 text-[0.92rem] text-[#5c4a26]">
          <strong className="font-semibold">Draft — clinician review required.</strong> This information is general, not clinical advice, and has not yet been approved by the clinic.
          <span className="mt-1 block">Reviewed by: {s.review.reviewer ?? 'To be confirmed'} · Review date: {s.review.date ?? 'To be confirmed'}</span>
        </div>}

        <div className="grid-layout gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            {s.overview.length > 0 && (
              <Block id="overview" eyebrow="Overview" title={`What ${isPlural(s.name) ? 'are' : 'is'} ${name}?`}>
                <div className="max-w-[62ch] space-y-4 text-muted">{s.overview.map((p) => <p key={p}>{p}</p>)}</div>
                {s.highlights.length > 0 && (
                  <ul className="mt-10 grid gap-6 sm:grid-cols-2">
                    {s.highlights.map((h) => (
                      <li key={h.title} className="border-l-2 border-pale pl-5">
                        <h3 className="font-serif text-2xl text-ink">{h.title}</h3>
                        <p className="mt-1 text-[0.95rem] text-muted">{h.body}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </Block>
            )}

            {s.sections.map((x) => (
              <Block key={x.id} id={x.id} eyebrow={navLabels[x.id] ?? s.name} title={x.title}>
                <SectionBody section={x} />
              </Block>
            ))}

            {s.suitability && (
              <Block id="suitability" eyebrow="Is it right for you?" title={`Who is suitable for ${name}?`}>
                <p className="max-w-[62ch] text-muted">{s.suitability}</p>
              </Block>
            )}

            {s.journey.length > 0 && (
              <Block id="journey" eyebrow="The process" title={`What are the steps in the ${name} treatment process?`}>
                <p className="max-w-[60ch] text-muted">Every plan is tailored. The stages below are typical; timings vary between individuals and are discussed at your consultation.</p>
                <ol className="relative mt-10 grid gap-8 md:grid-cols-3">
                  <span aria-hidden className="absolute left-0 right-0 top-[21px] hidden h-px bg-line md:block" />
                  {s.journey.map((j, i) => (
                    <li key={j.title} className="relative">
                      <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-action font-semibold text-white">{i + 1}</span>
                      <h3 className="h3 mt-4 text-ink">{j.title}</h3>
                      <p className="mt-2 text-[0.95rem] text-muted">{j.body}</p>
                    </li>
                  ))}
                </ol>
              </Block>
            )}

            <Block id="fees" eyebrow="Fees & costs" title={`How much ${isPlural(s.name) ? 'do' : 'does'} ${name} cost?`}>
              <p className="max-w-[60ch] text-muted">
                {s.fee.amount !== null
                  ? <>Our charges for {name}: <strong className="text-action">{formatFeeWithBasis(s.fee)}</strong>.</>
                  : <>Fee: <strong className="text-action">{formatFee(s.fee)}</strong>{s.fee.basis ? ` · ${s.fee.basis}` : ''}.</>}
              </p>
              {s.priceOptions?.length ? (
                <ul className="mt-8 grid gap-4 md:grid-cols-3">
                  {s.priceOptions.map((o) => (
                    <li key={o.name} className="flex flex-col rounded-[12px] border border-line bg-surface p-5">
                      <h3 className="font-semibold text-ink">{o.name}</h3>
                      <p className="mt-2 font-serif text-3xl text-action">{formatPrice(o.amount)}</p>
                      <p className="text-sm text-muted">{o.basis.toLowerCase()}</p>
                      <p className="mt-3 text-[0.92rem] text-muted">{o.description}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
              {s.costFactors?.length ? (
                <div className="mt-8 rounded-[12px] border border-line bg-pale/60 p-6">
                  <h3 className="font-semibold text-ink">Your final fee depends on</h3>
                  <ul className="mt-4 space-y-3 text-[0.95rem]">{s.costFactors.map((x) => <li key={x} className="flex gap-3"><Check size={20} className="shrink-0 text-action" />{x}</li>)}</ul>
                </div>
              ) : null}
              {s.feeNotes?.map((n) => <p key={n} className="mt-6 max-w-[62ch] text-muted">{n}</p>)}
              {(s.included.length > 0 || s.additional.length > 0) && (
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                  <div className="rounded-[12px] border border-line bg-pale/60 p-6">
                    <h3 className="font-semibold text-ink">Typically included</h3>
                    <ul className="mt-4 space-y-3 text-[0.95rem]">{s.included.map((x) => <li key={x} className="flex gap-3"><Check size={20} className="shrink-0 text-action" />{x}</li>)}</ul>
                  </div>
                  <div className="rounded-[12px] border border-line bg-surface p-6">
                    <h3 className="font-semibold text-ink">Additional charges may apply</h3>
                    <ul className="mt-4 space-y-3 text-[0.95rem]">{s.additional.map((x) => <li key={x} className="flex gap-3"><Minus size={20} className="shrink-0 text-muted" />{x}</li>)}</ul>
                  </div>
                </div>
              )}
              <p className="mt-6 max-w-[62ch] text-[0.92rem] text-muted">{pricing.note}</p>
            </Block>

            {s.aftercare.length > 0 && (
              <Block id="aftercare" eyebrow="Aftercare" title={`What aftercare is recommended following ${name}?`}>
                <ul className="max-w-[62ch] space-y-3 text-muted">{s.aftercare.map((a) => <li key={a} className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{a}</li>)}</ul>
              </Block>
            )}

            {s.faqs.length > 0 && (
              <Block id="faqs" eyebrow="FAQs" title={`Frequently asked questions about ${name}`}>
                <FAQAccordion items={s.faqs} />
              </Block>
            )}

            <div className="mt-4 lg:hidden"><ClinicPromise /></div>
          </div>

          <aside className="col-span-4 hidden lg:col-span-4 lg:block" aria-label="Fee summary">
            <div className="sticky top-28 space-y-6">
              <FeeSummary s={s} />
              <ClinicPromise />
            </div>
          </aside>
        </div>

        <Reveal as="section" className="mt-10 border-t border-line pt-10" aria-labelledby="who-title">
          <h2 id="who-title" className="h3 text-ink">Who you’ll see</h2>
          <p className="mt-2 max-w-[60ch] text-muted">
            {(() => {
              const people = cliniciansForService(s.slug)
              return people.length ? `Clinicians who focus on ${name}: ${people.map((c) => c.name).join(', ')}.` : 'Learn about our clinicians, their qualifications and areas of clinical focus.'
            })()}
          </p>
          <Link to="/team/" className="text-link mt-1">Meet your dentist <ArrowRight size={16} /></Link>
        </Reveal>

        {related.length > 0 && (
          <Reveal as="section" className="mt-10 border-t border-line pt-14" aria-labelledby="related-title">
            <p className="eyebrow mb-3">Related treatments</p>
            <h2 id="related-title" className="h2 text-ink">You may also be interested in</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link to={`/services/${r.slug}/`} className="group flex h-full items-center gap-4 rounded-[12px] border border-line bg-surface p-4 transition-colors hover:bg-pale">
                    <ToothIllustration variant={r.slug === 'dental-implants' ? 'implant' : r.category} className="h-16 w-16 shrink-0" />
                    <span className="flex-1">
                      <span className="block font-semibold text-ink">{r.name}</span>
                      <span className="block text-sm text-muted">{r.summary}</span>
                    </span>
                    <ArrowRight size={18} className="arrow-move shrink-0 text-action" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {reading.length > 0 && (
          <Reveal as="section" className="mt-16" aria-labelledby="reading-title">
            <h2 id="reading-title" className="h3 text-ink">Relevant reading</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">{reading.map((a) => <ArticleCard key={a!.slug} article={a!} compact />)}</div>
          </Reveal>
        )}
      </div>
      <BookingBand title={s.ctaTitle ?? `Questions about ${name}?`} treatment={s.name} />
    </>
  )
}
