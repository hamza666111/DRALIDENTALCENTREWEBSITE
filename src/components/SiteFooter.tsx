import { useEffect, useRef, type ReactNode } from 'react'
import { clinic, navItems, services } from '../config/site'
import { Link } from '../lib/router'
import { buildWhatsAppUrl } from '../lib/whatsapp'
import ArchLine from './ArchLine'
import { Clock, Facebook, Instagram, Mail, Phone, Pin, WhatsApp } from './Icons'
import Logo from './Logo'
import OpenStatus from './OpenStatus'
import { phoneHref, phoneIntl, phoneLocal } from '../lib/phone'

const pending = <span className="text-[#8a9aa1]">To be confirmed</span>

function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const sync = () => { if (ref.current) ref.current.open = mq.matches }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return <details ref={ref} className="footer-group" open><summary>{title}</summary>{children}</details>
}

export default function SiteFooter() {
  const address = [clinic.address, clinic.city, clinic.postcode].filter(Boolean).join(', ')
  const linkCls = 'footer-link inline-flex min-h-[44px] items-center text-[#c9d4d8] hover:text-white'
  return (
    <footer className="site-footer relative overflow-hidden bg-night text-[0.92rem] text-[#c9d4d8]">
      <ArchLine className="absolute -right-1/4 -top-10 h-72 w-[90%] opacity-20" stroke="#5f7d88" />
      <div className="shell relative pb-36 pt-16">
        <div className="grid-layout gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-3">
            <Link to="/" aria-label={`${clinic.name} home`} className="inline-flex min-h-[44px] items-center"><Logo inverted /></Link>
            <p className="mt-4 max-w-[30ch]">{clinic.tagline}</p>
            <div className="mt-6">
              <p className="text-[0.75rem] font-semibold uppercase tracking-wider text-white/70">Connect with us</p>
              <div className="mt-3 flex items-center gap-3">
                <a
                  href={clinic.social?.facebook || 'https://facebook.com/dr.alidentalcentre'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Dr Ali Dental Centre on Facebook (@dr.alidentalcentre)"
                  title="Facebook: @dr.alidentalcentre"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors duration-150 hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href={clinic.social?.instagram || 'https://instagram.com/dr.alidentalcentre'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Dr Ali Dental Centre on Instagram (@dr.alidentalcentre)"
                  title="Instagram: @dr.alidentalcentre"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors duration-150 hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href={buildWhatsAppUrl('Hello Dr Ali Dental Centre, I would like to connect.') || 'https://wa.me/923282333999'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message Dr Ali Dental Centre on WhatsApp"
                  title={`WhatsApp: ${phoneLocal() ?? ''}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#25D366]/40 bg-[#25D366]/20 text-[#25D366] transition-colors duration-150 hover:bg-[#25D366]/30 hover:text-white"
                >
                  <WhatsApp size={18} />
                </a>
              </div>
              <p className="mt-2 text-[0.75rem] text-white/60">@dr.alidentalcentre</p>
            </div>
          </div>
          <FooterGroup title="Treatments"><nav aria-label="Treatments">

            <ul>
              {services.map((s) => <li key={s.slug}><Link className={linkCls} to={`/services/${s.slug}/`}>{s.name}</Link></li>)}
              <li><Link className={linkCls} to="/services/">All treatments and fees</Link></li>
            </ul>
          </nav></FooterGroup>
          <FooterGroup title="Clinic"><nav aria-label="Clinic">

            <ul>
              {navItems.slice(2).map((n) => <li key={n.to}><Link className={linkCls} to={n.to}>{n.label}</Link></li>)}
            </ul>
          </nav></FooterGroup>
          <FooterGroup title="Visit us"><div>

            <ul className="space-y-3">
              <li className="flex gap-3">
                <Pin size={18} className="mt-1 shrink-0 text-white/80" />
                {address ? (
                  <a
                    href={clinic.mapUrl || 'https://maps.app.goo.gl/kkKaiHisnZZbzoZ7A'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-line transition-colors duration-150 hover:text-white hover:decoration-white"
                  >
                    {address} ↗
                  </a>
                ) : (
                  <span>Address: {pending}</span>
                )}
              </li>
              <li className="flex items-center gap-3"><Phone size={18} className="shrink-0" />{clinic.phone ? <a className="inline-flex min-h-[44px] items-center hover:text-white" href={phoneHref()!}>{phoneLocal()}<span className="sr-only">, or {phoneIntl()} from abroad</span></a> : <span>Phone: {pending}</span>}</li>
              <li className="flex items-center gap-3"><Mail size={18} className="shrink-0 text-white/80" />{clinic.email ? <a className="inline-flex min-h-[44px] items-center break-all underline decoration-line hover:text-white hover:decoration-white transition-colors duration-150" href={`mailto:${clinic.email}`}>{clinic.email}</a> : <span>Email: {pending}</span>}</li>
              <li className="flex gap-3"><Clock size={18} className="mt-1 shrink-0" />
                {clinic.openingHours ? (
                  <div>
                    <ul className="data text-[0.85rem]">{clinic.openingHours.map((h) => <li key={h.days}>{h.days}: {h.hours}</li>)}</ul>
                    <OpenStatus className="footer-status mt-2" />
                  </div>
                ) : <span>Opening hours: {pending}</span>}
              </li>
            </ul>
          </div></FooterGroup>
        </div>
        <p className="footer-wordmark" aria-hidden>{clinic.name}</p>
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.82rem] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {clinic.name}. All rights reserved.</p>
          <ul className="flex gap-6 min-[1200px]:pr-20">
            <li><Link className={linkCls} to="/privacy/">Privacy policy</Link></li>
            <li><Link className={linkCls} to="/accessibility/">Accessibility statement</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
