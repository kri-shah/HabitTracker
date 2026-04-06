import { addDaysYmd } from './dates'

export function totalSolved(log: Record<string, number>): number {
  return Object.values(log).reduce((a, n) => a + (typeof n === 'number' ? n : 0), 0)
}

/** Current streak per plan: anchor today if activity today, else yesterday if activity yesterday; else 0. */
export function currentStreak(log: Record<string, number>, today: string): number {
  const count = (d: string) => log[d] ?? 0
  const yesterday = addDaysYmd(today, -1)
  let anchor: string | null = null
  if (count(today) > 0) anchor = today
  else if (count(yesterday) > 0) anchor = yesterday
  else return 0

  let streak = 0
  let d = anchor
  while (count(d) > 0) {
    streak += 1
    d = addDaysYmd(d, -1)
  }
  return streak
}
