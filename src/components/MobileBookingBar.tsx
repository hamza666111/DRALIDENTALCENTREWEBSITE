import WhatsAppCTA from './WhatsAppCTA'
import { clinic } from '../config/site'
import { useRouter } from '../lib/router'
import { appointmentMessage, buildWhatsAppUrl } from '../lib/whatsapp'
import { Phone, WhatsApp } from './Icons'
import { phoneHref } from '../lib/phone'

/** Fixed booking bar for small screens. body reserves matching bottom padding in index.css. */
export default function MobileBookingBar({ treatment }: { treatment?: string }) {
  const { path } = useRouter()
  const whatsapp = buildWhatsAppUrl(appointmentMessage(treatment))
  if (path === '/' || (path === '/services/' && whatsapp)) return <nav aria-label="Quick appointment actions" className="booking-bar home-mobile-actions fixed inset-x-0 bottom-0 z-30">
    {clinic.phone && <a href={phoneHref()!}><Phone size={22} />Call</a>}
    {whatsapp && <a href={whatsapp} className="mobile-whatsapp" target="_blank" rel="noopener noreferrer"><WhatsApp size={22} />WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>}
    <a href={path === '/' ? '#home-booking' : whatsapp!} target={path === '/services/' ? '_blank' : undefined} rel={path === '/services/' ? 'noopener noreferrer' : undefined}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 2v6m10-6v6M3 11h18m-14 4h3m4 0h3m-10 3h3" /></svg>Book visit{path === '/services/' && <span className="sr-only"> (opens WhatsApp in a new tab)</span>}</a>
  </nav>
  return (
    <div className="booking-bar fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-sm min-[1200px]:hidden">
      <WhatsAppCTA full noteAbove treatment={treatment} />
    </div>
  )
}
