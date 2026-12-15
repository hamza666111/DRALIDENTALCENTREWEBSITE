import { clinic, pricing, type Fee } from '../config/site'

/** Builds https://wa.me/NUMBER?text=MESSAGE, or null if no verified number is configured. */
export function buildWhatsAppUrl(message: string): string | null {
  let digits = clinic.whatsapp?.replace(/\D/g, '')
  if (!digits) return null
  if (digits.startsWith('03') && digits.length === 11) {
    digits = '92' + digits.slice(1)
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

/** A request, never a confirmation. */
export function appointmentMessage(treatment?: string) {
  const about = treatment ? ` about ${treatment}` : ''
  return `Hello ${clinic.name}, I would like to request an appointment${about}. Could you let me know which times may be available? Thank you.`
}

/** Short booking request for a treatment chosen from a patient concern. A request, never a confirmation. */
export function bookingMessage(treatment: string, concern?: string) {
  const why = concern ? ` My concern: ${concern.replace(/\.$/, '')}.` : ''
  return `Hello ${clinic.name}, I would like to book an appointment for ${treatment}.${why} Could you let me know which times are available? Thank you.`
}

/** Request (never a confirmation) to see a named clinician. */
export function clinicianMessage(name: string) {
  return `Hello ${clinic.name}, I would like to request an appointment with ${name}. Please let me know their availability.`
}

/** e.g. "PKR 12,000". Written out rather than locale-formatted so it always matches the clinic's price list. */
export function formatPrice(amount: number): string {
  return `${pricing.currency ?? ''} ${amount.toLocaleString('en-US')}`.trim()
}

/** "PKR 3,500 – 7,000", "From PKR 10,000", "PKR 12,000", or "Fee to be confirmed". */
export function formatFee(fee: Fee): string {
  if (fee.amount === null || !pricing.currency) return 'Fee to be confirmed'
  const low = formatPrice(fee.amount)
  if (fee.max && fee.max > fee.amount) return `${low} – ${fee.max.toLocaleString('en-US')}`
  return fee.from ? `From ${low}` : low
}

/** Fee with its unit, e.g. "PKR 12,000 per tooth". */
export function formatFeeWithBasis(fee: Fee): string {
  const value = formatFee(fee)
  return fee.amount !== null && fee.basis ? `${value} ${fee.basis.toLowerCase()}` : value
}
