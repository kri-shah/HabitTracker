import { useCallback, useEffect, useMemo, useState } from 'react'
import { todayYmd } from '../lib/dates'
import { currentStreak, totalSolved } from '../lib/streak'

const STORAGE_KEY = 'leetcode-tracker:v1'

const YMD = /^\d{4}-\d{2}-\d{2}$/

function loadFromStorage(): Record<string, number> {
  if (typeof localStorage === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return {}
    const out: Record<string, number> = {}
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (YMD.test(k) && typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        out[k] = Math.floor(v)
      }
    }
    return out
  } catch {
    return {}
  }
}

function saveToStorage(log: Record<string, number>) {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(log))
  } catch {
    // ignore quota / private mode
  }
}

export function useProblemLog() {
  const [log, setLog] = useState<Record<string, number>>(loadFromStorage)

  useEffect(() => {
    saveToStorage(log)
  }, [log])

  const setCount = useCallback((ymd: string, value: number) => {
    const n = Math.max(0, Math.floor(value))
    setLog((prev) => {
      if (n === 0) {
        const next = { ...prev }
        delete next[ymd]
        return next
      }
      return { ...prev, [ymd]: n }
    })
  }, [])

  const add = useCallback((ymd: string, delta: number) => {
    setLog((prev) => {
      const cur = prev[ymd] ?? 0
      const nextVal = Math.max(0, cur + delta)
      if (nextVal === 0) {
        const next = { ...prev }
        delete next[ymd]
        return next
      }
      return { ...prev, [ymd]: nextVal }
    })
  }, [])

  const total = useMemo(() => totalSolved(log), [log])
  const streak = useMemo(() => currentStreak(log, todayYmd()), [log])

  return {
    log,
    setCount,
    add,
    total,
    streak,
  }
}
