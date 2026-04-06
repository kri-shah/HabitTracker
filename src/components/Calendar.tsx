import {
  daysInMonth,
  firstWeekdayOfMonth,
  formatYmd,
  WEEKDAY_LABELS_SUN,
} from '../lib/dates'

type CalendarProps = {
  year: number
  monthIndex: number
  log: Record<string, number>
  selectedYmd: string
  onPrevMonth: () => void
  onNextMonth: () => void
  onSelectDay: (ymd: string) => void
}

function intensityClass(n: number): string {
  if (n <= 0) return 'bg-paper-deep/60 text-ink'
  if (n === 1) return 'bg-moss/15 text-ink'
  if (n <= 3) return 'bg-moss/28 text-ink'
  if (n <= 6) return 'bg-moss/42 text-ink'
  return 'bg-moss/58 text-rice'
}

export function Calendar({
  year,
  monthIndex,
  log,
  selectedYmd,
  onPrevMonth,
  onNextMonth,
  onSelectDay,
}: CalendarProps) {
  const dim = daysInMonth(year, monthIndex)
  const lead = firstWeekdayOfMonth(year, monthIndex)
  const cells: ({ kind: 'empty' } | { kind: 'day'; ymd: string; day: number })[] = []
  for (let i = 0; i < lead; i++) cells.push({ kind: 'empty' })
  for (let day = 1; day <= dim; day++) {
    const d = new Date(year, monthIndex, day)
    cells.push({ kind: 'day', ymd: formatYmd(d), day })
  }
  while (cells.length % 7 !== 0) cells.push({ kind: 'empty' })

  const title = new Date(year, monthIndex, 1).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  })

  let dayIndex = 0

  return (
    <div className="animate-fade-in rounded-2xl border border-sand/90 bg-rice/95 p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm">
      <div className="mb-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrevMonth}
          className="rounded-xl border border-sand bg-paper-deep/80 px-4 py-2.5 font-sans text-sm font-medium text-ink shadow-sm transition-zen hover:-translate-y-0.5 hover:border-stone/40 hover:bg-paper hover:shadow-[var(--shadow-soft)] active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-moss/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          ←
        </button>
        <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {title}
        </h2>
        <button
          type="button"
          onClick={onNextMonth}
          className="rounded-xl border border-sand bg-paper-deep/80 px-4 py-2.5 font-sans text-sm font-medium text-ink shadow-sm transition-zen hover:-translate-y-0.5 hover:border-stone/40 hover:bg-paper hover:shadow-[var(--shadow-soft)] active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-moss/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          →
        </button>
      </div>

      <div className="mb-2 grid grid-cols-7 gap-1.5 text-center font-sans text-[0.65rem] font-medium uppercase tracking-[0.18em] text-stone">
        {WEEKDAY_LABELS_SUN.map((w) => (
          <div key={w} className="py-2">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((cell, i) => {
          if (cell.kind === 'empty') {
            return <div key={`e-${year}-${monthIndex}-${i}`} className="aspect-square min-h-[2.75rem]" />
          }
          const n = log[cell.ymd] ?? 0
          const isSelected = cell.ymd === selectedYmd
          const today = formatYmd(new Date())
          const isToday = cell.ymd === today
          const stagger = dayIndex * 22
          dayIndex += 1
          return (
            <button
              key={cell.ymd}
              type="button"
              style={{ animationDelay: `${stagger}ms` }}
              onClick={() => onSelectDay(cell.ymd)}
              className={[
                'animate-fade-rise flex aspect-square min-h-[2.75rem] flex-col items-center justify-center rounded-xl border text-sm transition-zen [animation-fill-mode:backwards]',
                intensityClass(n),
                isSelected
                  ? 'z-10 border-terracotta/90 shadow-[var(--shadow-soft)] ring-2 ring-terracotta/35 ring-offset-2 ring-offset-rice'
                  : 'border-transparent hover:-translate-y-0.5 hover:shadow-sm',
                isToday && !isSelected
                  ? 'ring-1 ring-moss/45 ring-offset-1 ring-offset-rice'
                  : '',
              ].join(' ')}
            >
              <span className="font-sans font-medium">{cell.day}</span>
              {n > 0 && (
                <span
                  className={[
                    'mt-0.5 font-sans text-[10px] font-semibold tabular-nums',
                    n > 6 ? 'text-rice/95' : 'text-moss',
                  ].join(' ')}
                >
                  {n}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <p className="mt-4 font-sans text-xs leading-relaxed text-ink-muted">
        Deeper moss tones mean more problems that day. A soft ring marks today; terracotta marks the
        selected day.
      </p>
    </div>
  )
}
