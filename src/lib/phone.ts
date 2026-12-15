import { clinic } from '../config/site'

/** Pakistani mobile in local form (03XXXXXXXXX) → international digits (923XXXXXXXXX). */
function intlDigits(raw: string): string {
  const d = raw.replace(/\D/g, '')
  if (d.startsWith('0') && d.length === 11) return `92${d.slice(1)}`
  return d
}

/** tel: link that works from inside and outside Pakistan, e.g. tel:+923282333999. */
export function phoneHref(raw: string | null = clinic.phone): string | null {
  return raw ? `tel:+${intlDigits(raw)}` : null
}

/** Familiar local format, e.g. 0328 2333999. */
export function phoneLocal(raw: string | null = clinic.phone): string | null {
  if (!raw) return null
  const d = raw.replace(/\D/g, '')
  return d.startsWith('0') && d.length === 11 ? `${d.slice(0, 4)} ${d.slice(4)}` : raw
}

/** International format for overseas visitors, e.g. +92 328 2333999. */
export function phoneIntl(raw: string | null = clinic.phone): string | null {
  if (!raw) return null
  const d = intlDigits(raw)
  return d.startsWith('92') && d.length === 12 ? `+92 ${d.slice(2, 5)} ${d.slice(5)}` : `+${d}`
}
