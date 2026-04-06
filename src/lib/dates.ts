/** Local calendar date as YYYY-MM-DD (avoids UTC shift). */
export function formatYmd(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function todayYmd(): string {
  return formatYmd(new Date())
}

/** YYYY-MM-DD → MM-DD-YYYY (US) */
export function formatYmdAmerican(ymd: string): string {
  const parts = ymd.split('-')
  if (parts.length !== 3) return ymd
  const [y, m, d] = parts
  return `${m}-${d}-${y}`
}

export function parseYmd(ymd: string): Date {
  const [y, m, d] = ymd.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDaysYmd(ymd: string, delta: number): string {
  const d = parseYmd(ymd)
  d.setDate(d.getDate() + delta)
  return formatYmd(d)
}

export function startOfMonth(year: number, monthIndex: number): Date {
  return new Date(year, monthIndex, 1)
}

export function daysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate()
}

/** Weekday of first day: 0 = Sunday … 6 = Saturday */
export function firstWeekdayOfMonth(year: number, monthIndex: number): number {
  return startOfMonth(year, monthIndex).getDay()
}

export const WEEKDAY_LABELS_SUN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
