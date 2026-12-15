import { clinic } from '../config/site'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** "3:00 PM" -> minutes after midnight. */
function toMinutes(t: string): number | null {
  const m = t.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i)
  if (!m) return null
  let h = Number(m[1]) % 12
  if (m[3].toUpperCase() === 'PM') h += 12
  return h * 60 + Number(m[2] ?? 0)
}

/** "Monday – Saturday" or "Sunday" -> day numbers (0 = Sunday). */
function toDays(label: string): number[] {
  const parts = label.split(/[–-]/).map((p) => DAYS.indexOf(p.trim()))
  if (parts.some((d) => d < 0)) return []
  if (parts.length === 1) return parts
  const out: number[] = []
  for (let d = parts[0]; ; d = (d + 1) % 7) { out.push(d); if (d === parts[1]) break }
  return out
}

/** Opening times per weekday, from clinic.openingHours. */
function schedule() {
  const week: ({ open: number; close: number } | null)[] = Array(7).fill(null)
  for (const h of clinic.openingHours ?? []) {
    const [a, b] = h.hours.split(/[–-]/)
    const open = a ? toMinutes(a) : null
    const close = b ? toMinutes(b) : null
    for (const d of toDays(h.days)) week[d] = open !== null && close !== null ? { open, close } : null
  }
  return week
}

const short = (min: number) => {
  const h = Math.floor(min / 60)
  const m = min % 60
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`
}

/** Current day and time in Lahore, whatever the visitor's own time zone. */
function lahoreNow(now: Date) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  return { day: DAYS.indexOf(get('weekday')), minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

/** e.g. { open: true, label: 'Open now · until 10 PM' }, or null when hours are unknown. */
export function openStatus(now = new Date()): { open: boolean; label: string } | null {
  const week = schedule()
  if (week.every((d) => !d)) return null
  const { day, minutes } = lahoreNow(now)
  const today = week[day]
  if (today && minutes >= today.open && minutes < today.close) return { open: true, label: `Open now · until ${short(today.close)}` }
  if (today && minutes < today.open) return { open: false, label: `Closed · opens today at ${short(today.open)}` }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    const next = week[d]
    if (next) return { open: false, label: `Closed · opens ${i === 1 ? 'tomorrow' : DAYS[d]} at ${short(next.open)}` }
  }
  return null
}

/**
 * The clinic's regular hours shown in the visitor's own time zone, e.g. for someone in London:
 * { days: 'Monday – Saturday', lahore: '3:00 PM – 10:00 PM', local: '10:00 AM – 5:00 PM GMT' }.
 * null when the visitor is already on Pakistan time or hours are unknown.
 * Pakistan Standard Time is UTC+5 all year (no daylight saving).
 */
export function hoursInVisitorZone(now = new Date()) {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
  if (!zone || zone === 'Asia/Karachi') return null
  const entry = (clinic.openingHours ?? []).find((h) => h.hours.toLowerCase() !== 'closed')
  if (!entry) return null
  const [a, b] = entry.hours.split(/[–-]/)
  const open = a ? toMinutes(a) : null
  const close = b ? toMinutes(b) : null
  if (open === null || close === null) return null
  const at = (min: number) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, min - 300))
  const time = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' })
  const zoneName = new Intl.DateTimeFormat(undefined, { timeZoneName: 'short' }).formatToParts(at(open)).find((p) => p.type === 'timeZoneName')?.value ?? ''
  return {
    days: entry.days,
    lahore: entry.hours,
    local: `${time.format(at(open))} – ${time.format(at(close))}`,
    zone: zoneName,
  }
}

/** Current time in Lahore and for the visitor, e.g. { lahore: '3:12 PM', local: '10:12 AM' }. */
export function clocks(now = new Date()) {
  const fmt = (tz?: string) => new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', timeZone: tz }).format(now)
  return { lahore: fmt('Asia/Karachi'), local: fmt() }
}
