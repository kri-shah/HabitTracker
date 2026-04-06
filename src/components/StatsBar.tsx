type StatsBarProps = {
  selectedLabel: string
  dayCount: number
  streak: number
  total: number
}

export function StatsBar({ selectedLabel, dayCount, streak, total }: StatsBarProps) {
  return (
    <div className="animate-stagger grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl border border-sand/80 bg-rice/90 p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm transition-zen hover:shadow-[var(--shadow-lift)]">
        <p className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-stone">
          {selectedLabel}
        </p>
        <p className="mt-3 font-display text-3xl font-semibold tabular-nums tracking-tight text-ink">
          {dayCount}{' '}
          <span className="font-sans text-lg font-normal text-ink-muted">
            {dayCount === 1 ? 'problem' : 'problems'}
          </span>
        </p>
      </div>
      <div className="rounded-2xl border border-sand/80 bg-rice/90 p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm transition-zen hover:shadow-[var(--shadow-lift)]">
        <p className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-stone">
          Current streak
        </p>
        <p className="mt-3 font-display text-3xl font-semibold tabular-nums tracking-tight text-ink">
          {streak}{' '}
          <span className="font-sans text-lg font-normal text-ink-muted">
            {streak === 1 ? 'day' : 'days'}
          </span>
        </p>
      </div>
      <div className="rounded-2xl border border-sand/80 bg-rice/90 p-5 shadow-[var(--shadow-soft)] backdrop-blur-sm transition-zen hover:shadow-[var(--shadow-lift)]">
        <p className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-stone">
          Total solved
        </p>
        <p className="mt-3 font-display text-3xl font-semibold tabular-nums tracking-tight text-ink">
          {total}
        </p>
      </div>
    </div>
  )
}
