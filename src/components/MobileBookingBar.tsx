import WhatsAppCTA from './WhatsAppCTA'

/** Fixed booking bar for small screens. body reserves matching bottom padding in index.css. */
export default function MobileBookingBar({ treatment }: { treatment?: string }) {
  return (
    <div className="booking-bar fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-sm min-[1200px]:hidden">
      <WhatsAppCTA full noteAbove treatment={treatment} />
    </div>
  )
}
