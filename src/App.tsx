import { useMemo, useState } from 'react'
import { Calendar } from './components/Calendar'
import { StatsBar } from './components/StatsBar'
import { useProblemLog } from './hooks/useProblemLog'
import { formatYmdAmerican, parseYmd, todayYmd } from './lib/dates'

export default function App() {
  const now = new Date()
  const [view, setView] = useState(() => ({
    year: now.getFullYear(),
    monthIndex: now.getMonth(),
  }))
  const [selectedYmd, setSelectedYmd] = useState(todayYmd)

  const { log, add, setCount, total, streak } = useProblemLog()

  const selectedCount = log[selectedYmd] ?? 0

  const dateAmerican = formatYmdAmerican(selectedYmd)
  const isSelectedToday = selectedYmd === todayYmd()

  const selectedLabel = useMemo(() => {
    if (selectedYmd === todayYmd()) return 'Today'
    return parseYmd(selectedYmd).toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }, [selectedYmd])

  function goPrevMonth() {
    setView((v) =>
      v.monthIndex === 0
        ? { year: v.year - 1, monthIndex: 11 }
        : { ...v, monthIndex: v.monthIndex - 1 },
    )
  }

  function goNextMonth() {
    setView((v) =>
      v.monthIndex === 11
        ? { year: v.year + 1, monthIndex: 0 }
        : { ...v, monthIndex: v.monthIndex + 1 },
    )
  }

  return (
    <div className="min-h-svh bg-paper text-ink">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <header className="animate-fade-rise mb-10 text-center">
          <p className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.28em] text-stone">
            Practice log
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            LeetCode / NeetCode Daily Problem Tracker
          </h1>
        </header>

        <StatsBar
          selectedLabel={selectedLabel}
          dayCount={selectedCount}
          streak={streak}
          total={total}
        />

        <section
          className="animate-fade-in mt-10 space-y-5 rounded-2xl border border-sand/90 bg-rice/80 p-6 shadow-[var(--shadow-soft)] backdrop-blur-sm"
          style={{ animationDelay: '140ms' }}
          aria-label="Log problems for selected day"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-sans text-sm font-medium text-ink">
                Selected date:{' '}
                <span className="rounded-md bg-paper-deep/90 px-2 py-0.5 font-mono text-xs text-ink-muted tabular-nums">
                  {dateAmerican}
                </span>
                {isSelectedToday && (
                  <span className="ml-1.5 font-mono text-xs font-medium text-moss">[Today]</span>
                )}
              </p>
              <p className="mt-2 font-sans text-xs text-stone">
                Tap the calendar to choose another day.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => add(selectedYmd, -1)}
                disabled={selectedCount <= 0}
                className="rounded-xl border border-sand bg-paper-deep/90 px-5 py-2.5 font-sans text-sm font-medium text-ink shadow-sm transition-zen hover:bg-paper disabled:cursor-not-allowed disabled:opacity-35 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-moss/45 focus-visible:ring-offset-2 focus-visible:ring-offset-rice"
              >
                −1
              </button>
              <button
                type="button"
                onClick={() => add(selectedYmd, 1)}
                className="rounded-xl bg-moss px-5 py-2.5 font-sans text-sm font-semibold text-rice shadow-[var(--shadow-soft)] transition-zen hover:bg-bamboo hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-moss-light/60 focus-visible:ring-offset-2 focus-visible:ring-offset-rice"
              >
                +1
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-sand/80 pt-5">
            <label htmlFor="count-input" className="font-sans text-sm text-ink-muted">
              Set count
            </label>
            <input
              id="count-input"
              type="number"
              min={0}
              step={1}
              value={selectedCount}
              onChange={(e) => {
                const v = e.target.valueAsNumber
                if (Number.isNaN(v)) return
                setCount(selectedYmd, v)
              }}
              className="w-28 rounded-xl border border-sand bg-rice px-3 py-2 font-sans text-sm tabular-nums text-ink shadow-inner transition-zen focus:border-moss/50 focus:outline-none focus:ring-2 focus:ring-moss/20"
            />
          </div>
        </section>

        <div className="mt-8">
          <Calendar
            year={view.year}
            monthIndex={view.monthIndex}
            log={log}
            selectedYmd={selectedYmd}
            onPrevMonth={goPrevMonth}
            onNextMonth={goNextMonth}
            onSelectDay={setSelectedYmd}
          />
        </div>
      </div>
    </div>
  )
}
