import AppointmentForm from '../components/AppointmentForm'
import { ArrowRight, Clock, Mail, Phone, Pin } from '../components/Icons'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import WhatsAppCTA from '../components/WhatsAppCTA'
import { clinic, images, integrations } from '../config/site'
import { phoneHref, phoneIntl, phoneLocal } from '../lib/phone'
import OpenStatus from '../components/OpenStatus'

const steps = [
  { title: 'Send request', body: 'Use the form or WhatsApp to tell us what you need and when suits you.' },
  { title: 'Team confirms availability', body: 'The clinic contacts you to agree a time. Your appointment is only booked once confirmed.' },
  { title: 'Attend appointment', body: 'Come to the clinic at the agreed time. We look forward to welcoming you.' },
]

export default function Contact() {
  const address = [clinic.address, clinic.city, clinic.postcode].filter(Boolean).join(', ')
  const call = clinic.phone ? <a href={phoneHref()!} className="btn btn-secondary"><Phone size={18} />Call the clinic</a> : null
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Let’s plan your visit."
        intro="We’re here to help you take the next step towards a healthier, brighter smile."
        directAnswer="Contact DADC Dental Clinic to inquire about procedures, transparent treatment estimates, or to schedule a priority consultation. Reach our dental care team directly via WhatsApp or telephone for friendly, unhurried guidance."
        actions={<><WhatsAppCTA className="!min-h-[56px] !px-7 !text-base" arrow />{call}</>}
        media={
          <div className="group arch-tl overflow-hidden bg-pale">
            <img
              src={images.waiting}
              alt="Calm reception and consultation area at DADC Dental Clinic"
              width={1000}
              height={750}
              loading="lazy"
              className="zoom-img hero-img-in aspect-[4/3] w-full object-cover"
            />
          </div>
        }
      />

      <section className="py-16 md:py-20">
        <div className="shell grid-layout gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-7"><AppointmentForm /></div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <h2 className="h3 text-ink">Our details</h2>
            <dl className="mt-5 space-y-5">
              {[
                { icon: Clock, k: 'Opening hours', v: clinic.openingHours ? <><ul>{clinic.openingHours.map((h) => <li key={h.days}>{h.days}: <span className="data text-[0.9rem]">{h.hours}</span></li>)}</ul><OpenStatus className="mt-1.5" /></> : null },
                {
                  icon: Pin,
                  k: 'Clinic address',
                  v: address ? (
                    <a
                      href={clinic.mapUrl || integrations.directionsUrl || 'https://maps.app.goo.gl/kkKaiHisnZZbzoZ7A'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-action underline hover:text-ink"
                    >
                      {address} ↗
                    </a>
                  ) : null,
                },
                { icon: Phone, k: 'Phone', v: clinic.phone ? <><a href={phoneHref()!} className="inline-flex min-h-[44px] items-center text-action underline">{phoneLocal()}</a><span className="block text-[0.9rem] text-muted">From abroad: <a href={phoneHref()!} className="text-action underline">{phoneIntl()}</a></span></> : null },
                {
                  icon: Mail,
                  k: 'Email',
                  v: clinic.email ? (
                    <a href={`mailto:${clinic.email}`} className="text-action underline hover:text-ink break-all">
                      {clinic.email}
                    </a>
                  ) : null,
                },
              ].map(({ icon: Icon, k, v }) => (
                <div key={k} className="contact-detail group flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#cfe7f1] bg-gradient-to-br from-white to-pale text-brand transition-transform duration-300 group-hover:scale-110"><Icon size={20} /></span><div><dt className="font-semibold text-ink">{k}</dt><dd className="text-muted">{v ?? 'To be confirmed'}</dd></div></div>
              ))}
            </dl>
            <h3 className="mt-10 font-semibold text-ink">Clinic location</h3>
            {clinic.mapEmbedUrl ? (
              <iframe title={`Map showing ${clinic.name}`} src={clinic.mapEmbedUrl} loading="lazy" className="mt-3 aspect-[4/3] w-full rounded-[16px] border border-line shadow-[0_24px_50px_-36px_rgba(10,34,48,0.45)]" />
            ) : (
              <div className="mt-3 flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-[12px] border border-dashed border-[#b8cbd1] bg-pale text-center text-sm text-muted"><Pin size={28} className="text-brand" />Clinic location to be added once verified</div>
            )}
            {address && (
              <a
                href={clinic.mapUrl || integrations.directionsUrl || 'https://maps.app.goo.gl/kkKaiHisnZZbzoZ7A'}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block font-medium text-ink underline decoration-line hover:text-action hover:decoration-action"
              >
                {address} ↗
              </a>
            )}
            {integrations.directionsUrl && (
              <a href={integrations.directionsUrl} target="_blank" rel="noopener noreferrer" className="text-link mt-1">
                Open destination in Google Maps <ArrowRight size={16} /><span className="sr-only"> (opens in new tab)</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 md:py-24" aria-labelledby="steps-title">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="How it works" id="steps-title" title="Your visit in three simple steps." /></Reveal>
          <Reveal as="ol" bare className="stagger mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
            {steps.map((s, i) => (
              <li key={s.title} className={`md:px-8 ${i ? 'md:border-l md:border-line' : 'md:pl-0'}`}>
                <span className="data flex h-11 w-11 items-center justify-center rounded-full border border-[#9fd4e7] bg-white text-[0.85rem] text-brand shadow-[0_0_0_6px_rgba(18,168,214,0.07)]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 mt-4 text-ink">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{s.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="q-title">
        <Reveal className="shell grid items-center gap-10 md:grid-cols-2">
          <div className="group overflow-hidden rounded-[12px]">
            <img
              src={images.clinicRoom2}
              alt="Modern clinical treatment room and dental equipment at DADC"
              width={1200}
              height={900}
              loading="lazy"
              className="zoom-img aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <h2 id="q-title" className="h2 text-ink">Questions before your visit?</h2>
            <p className="mt-4 text-muted">If you’re unsure about the right treatment or have other questions, feel free to get in touch.</p>
            <div className="mt-8 flex flex-wrap gap-3"><WhatsAppCTA />{call}</div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
