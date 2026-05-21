import type { LucideIcon } from 'lucide-react'

type Accent = 'blue' | 'blue-light' | 'green' | 'blue-dark'

type Props = {
  icon: LucideIcon
  title: string
  value: string | number
  hint?: string
  accent?: Accent
}

const accentStyles: Record<Accent, { icon: string; glow: string }> = {
  blue: {
    icon: 'bg-blue-100 text-blue-700 ring-blue-200/60',
    glow: 'from-blue-50/80',
  },
  'blue-light': {
    icon: 'bg-sky-100 text-sky-700 ring-sky-200/60',
    glow: 'from-sky-50/80',
  },
  green: {
    icon: 'bg-emerald-100 text-emerald-700 ring-emerald-200/60',
    glow: 'from-emerald-50/80',
  },
  'blue-dark': {
    icon: 'bg-blue-200 text-blue-900 ring-blue-300/60',
    glow: 'from-blue-100/80',
  },
}

export function StatCard({
  icon: Icon,
  title,
  value,
  hint,
  accent = 'blue',
}: Props) {
  const styles = accentStyles[accent]

  return (
    <div
      className={`lab-card lab-card-hover relative overflow-hidden bg-gradient-to-br ${styles.glow} to-lab-card p-5`}
    >
      <div className="flex items-center gap-4">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ${styles.icon}`}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="lab-kicker">{title}</p>
          <p className="mt-0.5 font-display text-3xl leading-none text-lab-ink">
            {value}
          </p>
          {hint ? (
            <p className="mt-1.5 truncate text-xs text-lab-muted">{hint}</p>
          ) : null}
        </div>
      </div>
    </div>
  )
}
