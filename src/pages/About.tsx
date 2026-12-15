import BookingPanel from '../components/BookingPanel'
import { ArrowRight, Chat, Heart, Tooth } from '../components/Icons'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import WhatsAppCTA from '../components/WhatsAppCTA'
import { images, services, showPreviewNotices } from '../config/site'
import { formatFee } from '../lib/whatsapp'
import { portraitImage } from '../lib/images'
import { visibleArticles } from '../lib/articles'
import { visibleClinicians } from '../lib/clinicians'
import { displayName, PortraitPlaceholder } from '../components/ClinicianProfile'
import { Link } from '../lib/router'

const chapters = [
  { icon: Chat, title: 'Listen', body: 'We take time to understand your needs, concerns and goals before suggesting anything.' },
  { icon: Tooth, title: 'Explain', body: 'We set out your options clearly, including what is involved, so you never feel rushed.' },
  { icon: Heart, title: 'Care', body: 'We provide gentle, careful treatment with your long-term oral health in mind.' },
]

export default function About() {
  const team = visibleClinicians()
  const first = visibleArticles().find((a) => a.slug === 'first-dental-visit')
  return (
    <>
      <PageIntro
        eyebrow="A modern dental clinic"
        title={<>Precise dentistry. <em className="gradient-text">Personal care.</em></>}
        intro="Gentle, considered dental care for healthier smiles and brighter days."
        directAnswer="Dr Ali Dental Centre is dedicated to compassionate, relationship-driven oral health care. Founded by Dr. Ali Azhar, our experienced clinicians deliver personalized treatments with clear communication, modern technology, and unhurried appointments."
        actions={<WhatsAppCTA arrow />}
        media={
          <figure className="group relative">
            <div className="arch-tl overflow-hidden bg-pale">
              <img
                src={images.clinicRoom}
                alt="Illustrative bright, modern dental treatment room"
                width={1600}
                height={1200}
                loading="lazy"
                className="zoom-img hero-img-in aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="glass absolute bottom-3 left-3 flex items-center gap-2 rounded-[10px] border border-white/70 px-3 py-1.5 text-[0.8rem] font-semibold text-ink shadow-[0_10px_30px_-16px_rgba(10,34,48,0.45)]" aria-hidden>
              <span className="data text-action">Est. 2023</span> · Lahore
            </div>
            {showPreviewNotices && (
              <figcaption className="absolute bottom-3 right-3 rounded-[6px] bg-surface/90 px-2.5 py-1 text-[0.75rem] font-medium text-muted">
                Concept imagery — to be replaced with clinic photos
              </figcaption>
            )}
          </figure>
        }
      />

      <section className="py-16 md:py-24" aria-labelledby="story-title">
        <div className="shell grid-layout items-center gap-y-10">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="eyebrow mb-4">Our story</p>
            <h2 id="story-title" className="h2 text-ink">From a single chair to a modern, multi-chair clinic.</h2>
            <p className="mt-5 text-muted">Established in 2023, Dr Ali Dental Centre began as a single-chair dental setup with a vision to provide quality dental care in a comfortable, hygienic, and patient-friendly environment. Through dedication, hard work, and the trust of our patients, it has grown into a modern, multi-chair dental facility.</p>
            <p className="mt-4 text-muted">Dr. Ali Azhar founded the centre to make dental care accessible, comfortable, and stress-free. Combining clinical precision with gentle techniques, our team takes time to understand your goals and craft treatment plans that feel right for you.</p>
            <p className="mt-4 text-muted">Joined by Dr. Maria Khan, whose clinical focus is braces and clear aligners, the practice delivers patient-centered cosmetic, restorative, and alignment care in the heart of Lahore.</p>
          </Reveal>
          <Reveal className="group col-span-4 overflow-hidden rounded-[12px] md:col-span-4 lg:col-span-3 lg:col-start-7">
            <img
              src={images.waiting}
              alt="Illustrative calm patient waiting lounge"
              width={1000}
              height={1333}
              loading="lazy"
              className="zoom-img aspect-[3/4] w-full object-cover"
            />
          </Reveal>
          <Reveal className="col-span-4 text-muted md:col-span-4 lg:col-span-3">
            <p>From routine care to restorative treatment, our focus is the same: clear communication, thoughtful care and long-term oral health.</p>
            <Link to="/services/" className="text-link mt-3">Explore our treatments <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 md:py-24" aria-labelledby="principles-title">
        <div className="shell">
          <p className="eyebrow mb-4">Our principles</p>
          <h2 id="principles-title" className="sr-only">Our principles</h2>
          <Reveal as="ol" bare className="stagger grid gap-12 md:grid-cols-3 md:gap-8">
            {chapters.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="principle relative pt-4">
                <svg aria-hidden viewBox="0 0 300 80" className="absolute left-0 top-0 h-16 w-full" fill="none" preserveAspectRatio="none"><path d="M2 78C60 10 240 10 298 78" stroke="#D6E0E3" vectorEffect="non-scaling-stroke" /></svg>
                <span className="principle-num font-serif text-6xl leading-none">{String(i + 1).padStart(2, '0')}</span>
                <Icon size={26} className="mt-6 text-brand" />
                <h3 className="h2 mt-3 text-ink">{title}</h3>
                <p className="mt-3 max-w-[32ch] text-muted">{body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="care-title">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="Our services" id="care-title" title="Dental care for every smile." aside={<Link to="/services/" className="text-link">View all treatments and fees <ArrowRight size={16} /></Link>} /></Reveal>
          <Reveal as="ul" className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-line bg-line lg:grid-cols-7">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}/`} className="about-service group spotlight flex h-full min-h-[140px] flex-col justify-between gap-4 bg-surface p-5 transition-colors hover:bg-[#f6fbfd] focus-visible:bg-pale">
                  <span className="flex items-start justify-between"><Tooth size={24} className="text-brand transition-transform duration-300 group-hover:-translate-y-1" /><ArrowRight size={16} className="arrow-move text-action opacity-0 transition-opacity group-hover:opacity-100" /></span>
                  <span>
                    <span className="block font-semibold text-ink">{s.name}</span>
                    {s.fee.amount !== null && <span className="data mt-1 block text-[0.75rem] text-muted">{formatFee(s.fee)}</span>}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/services/" className="group flex h-full min-h-[140px] flex-col justify-between gap-4 bg-pale p-5 transition-colors hover:bg-[#dcf0f7]">
                <ArrowRight size={22} className="arrow-move text-action" />
                <span className="font-semibold text-action">All treatments and fees</span>
              </Link>
            </li>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 md:py-24" aria-labelledby="team-title">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Our team"
              id="team-title"
              title="Meet your care team."
              intro="Full profiles, with qualifications and areas of clinical focus, are on our Team page."
              aside={<Link to="/team/" className="text-link">Meet your dentist <ArrowRight size={16} /></Link>}
            />
          </Reveal>
          {team.length > 0 ? (
            <Reveal as="ul" bare className="stagger mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {team.slice(0, 4).map((c, i) => (
                <li key={c.id}>
                  <Link to={`/team/#${c.slug}`} className="group block">
                    <div className="arch-top relative aspect-[4/5] overflow-hidden bg-pale">
                      {c.portrait ? (
                        <img
                          {...portraitImage(c.portrait.src, '(min-width: 1024px) 22vw, 45vw')}
                          width={c.portrait.width}
                          height={c.portrait.height}
                          alt={c.portraitAlt ?? `${displayName(c, i)} - ${c.role || 'Dentist'} at Dr Ali Dental Centre`}
                          loading="lazy"
                          className="zoom-img h-full w-full object-cover"
                        />
                      ) : (
                        <PortraitPlaceholder label={c.placeholder ? 'Placeholder' : 'Portrait to be supplied'} />
                      )}
                    </div>
                    <span className="mt-4 block font-semibold text-ink group-hover:text-action">{displayName(c, i)}</span>
                    {c.role && <span className="block text-sm text-muted">{c.role}</span>}
                  </Link>
                </li>
              ))}
            </Reveal>
          ) : (
            <p className="mt-10 text-muted">Team profiles will be added once they have been approved.</p>
          )}
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="space-title">
        <div className="shell">
          <Reveal><SectionHeading eyebrow="Our clinic" id="space-title" title="A calm, modern space for your comfort." intro={showPreviewNotices ? 'Photographs of the clinic will replace these concept images once supplied.' : undefined} /></Reveal>
          <Reveal bare className="stagger mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[images.clinicRoom, images.waiting, images.clinicRoom2, images.clinicRoom].map((src, i) => (
              <div key={i} className={`group overflow-hidden rounded-[12px] bg-pale ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <img
                  src={src}
                  alt={`Illustrative modern dental clinic interior, view ${i + 1}`}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="zoom-img h-full min-h-[160px] w-full object-cover"
                />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 md:py-24" aria-labelledby="first-title">
        <div className="shell grid-layout gap-y-8">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="eyebrow mb-4">Your first visit</p>
            <h2 id="first-title" className="h2 text-ink">New to DADC?</h2>
          </Reveal>
          <Reveal className="col-span-4 text-muted md:col-span-8 lg:col-span-6 lg:col-start-7">
            <p>Your first appointment is a chance to talk about your oral health and goals. We examine your teeth and gums, explain what we find and discuss options — there is no pressure to decide on the day.</p>
            {first && <Link to={`/blog/${first.slug}/`} className="text-link mt-3">Read: what to expect at your first visit <ArrowRight size={16} /></Link>}
          </Reveal>
        </div>
      </section>

      <BookingPanel
        eyebrow="Book an appointment"
        title="Ready for a healthier, brighter smile?"
        body="Get in touch on WhatsApp for a friendly, no-obligation chat."
        image={images.waiting}
        imageAlt="Illustrative calm patient reception area"
        imageWidth={1000}
        imageHeight={750}
      />
    </>
  )
}
