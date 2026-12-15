import ArchLine from './ArchLine'
import WhatsAppCTA from './WhatsAppCTA'

/** Blue closing band with a WhatsApp request button, used at the end of several pages. */
export default function BookingBand({ title = 'Ready to take the next step?', treatment }: { title?: string; treatment?: string }) {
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
