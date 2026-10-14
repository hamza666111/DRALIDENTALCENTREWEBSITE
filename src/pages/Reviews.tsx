import { useId, useState } from 'react'
import BookingPanel from '../components/BookingPanel'
import { ArrowRight, Chat } from '../components/Icons'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { images, integrations, reviews, type Review } from '../config/site'

function ReviewText({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const long = text.length > 280
  return (
    <div>
      <p id={id} className="text-ink">{long && !open ? `${text.slice(0, 280).trimEnd()}…` : text}</p>
      {long && <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="text-link">{open ? 'Show less' : 'Read more'}</button>}
    </div>
  )
}

function Meta({ r }: { r: Review }) {
  return (
    <p className="mt-4 text-sm text-muted">
      {r.author} · {r.source} · <time>{r.date}</time>
      {r.url && <> · <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-action underline">View original<span className="sr-only"> (opens in new tab)</span></a></>}
    </p>
  )
}

const expect = [
  { title: 'A warm welcome', body: 'Time to settle in and tell us what brought you here.' },
  { title: 'A clear conversation', body: 'We listen, explain your options in plain language and answer your questions.' },
  { title: 'Gentle, considered care', body: 'Treatment is planned with your comfort and long-term health in mind.' },
]

export default function Reviews() {
  const [featured, ...rest] = reviews
  const s = integrations.reviewSummary
  return (
    <>
      <PageIntro
        eyebrow="Patient reviews"
        title="Care worth talking about."
        intro="Gentle, modern dental care in a calm and welcoming environment. We’re here to listen, explain and help you feel at ease."
        directAnswer="Patient reviews and testimonials for DADC Dental Clinic. Discover genuine patient experiences reflecting our commitment to gentle care, transparent treatment estimates, and anxiety-free dental appointments."
        actions={undefined}
        media={
          <div className="group arch-tl overflow-hidden bg-pale">
            <img
              src={images.clinicRoom}
              alt="A calm, comfortable dental treatment suite at DADC Dental Clinic"
              width={1600}
              height={1200}
              loading="lazy"
              className="zoom-img aspect-[4/3] w-full object-cover"
            />
          </div>
        }
      />

      <section className="py-16 md:py-24" aria-labelledby="reviews-title">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="Patient reviews" id="reviews-title" title={featured ? 'What patients say.' : 'Verified patient reviews will appear here'} intro="We only show genuine reviews, with their source and date, linked to the original wherever possible." /></Reveal>
          {s && <p className="mt-6 text-muted">Rated <strong className="text-ink">{s.score}</strong> from {s.count} reviews on <a href={s.url} className="text-action underline" target="_blank" rel="noopener noreferrer">{s.source}</a>.</p>}

          {featured ? (
            <>
              <Reveal as="figure" className="mt-12 grid gap-8 border-y border-line py-12 lg:grid-cols-[auto_1fr]">
                <span aria-hidden className="font-serif text-[7rem] leading-[0.6] text-brand/40">“</span>
                <blockquote className="font-serif text-3xl leading-snug text-ink md:text-4xl"><ReviewText text={featured.text} /><Meta r={featured} /></blockquote>
              </Reveal>
              <ul className="mt-10 grid gap-6 md:grid-cols-3">
                {rest.map((r) => <li key={r.author + r.date} className="rounded-[12px] border border-line bg-surface p-6"><ReviewText text={r.text} /><Meta r={r} /></li>)}
              </ul>
            </>
          ) : (
            <Reveal className="mt-12 grid gap-6 md:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-[12px] border border-dashed border-[#b8cbd1] bg-pale/60 p-6" aria-hidden={i > 0}>
                  <Chat size={24} className="text-brand" />
                  <p className="mt-4 font-semibold text-ink">Review will appear here</p>
                  <dl className="mt-6 space-y-1 border-t border-line pt-4 text-sm text-muted"><div className="flex gap-2"><dt className="font-semibold">Source:</dt><dd>Not yet supplied</dd></div><div className="flex gap-2"><dt className="font-semibold">Date:</dt><dd>Not yet supplied</dd></div></dl>
                </div>
              ))}
            </Reveal>
          )}

          <div className="mt-10">
            {integrations.reviewSubmitUrl ? (
              <a href={integrations.reviewSubmitUrl} target="_blank" rel="noopener noreferrer" className="text-link">Already visited DADC? Leave a genuine review <ArrowRight size={16} /><span className="sr-only"> (opens in new tab)</span></a>
            ) : (
              <p className="text-sm text-muted">A link for leaving a review will be added once the clinic’s verified review profile is configured.</p>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 md:py-24" aria-labelledby="expect-title">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="Your visit" id="expect-title" title="What to expect at your visit." intro="A calm, clear and comfortable experience from the moment you arrive." /></Reveal>
          <Reveal as="ol" className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
            {expect.map((e, i) => (
              <li key={e.title} className={`md:px-8 ${i ? 'md:border-l md:border-line' : 'md:pl-0'}`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brand/40 font-serif text-xl text-brand">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 mt-4 text-ink">{e.title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{e.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <BookingPanel
        title="Ready to book?"
        body="Get in touch with our team. We’re here to help and look forward to welcoming you to DADC."
        image={images.clinicRoom2}
        imageAlt="Bright and modern dental treatment room at DADC Dental Clinic"
        imageWidth={1200}
        imageHeight={900}
      />
    </>
  )
}
