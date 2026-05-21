type Props = {
  value: number
  label?: string
  className?: string
}

export function ProgressBar({ value, label, className = '' }: Props) {
  const v = Math.min(100, Math.max(0, value))

  return (
    <div className={className}>
      {label ? (
        <div className="mb-2 flex items-center justify-between text-xs text-lab-muted">
          <span>{label}</span>
          <span className="font-display text-sm font-semibold text-lab-ink">
            {v}%
          </span>
        </div>
      ) : null}
      <div className="h-3 w-full overflow-hidden rounded-full bg-blue-100/80 ring-1 ring-blue-200/50">
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-lab-primary to-lab-accent transition-[width] duration-700 ease-out"
          style={{ width: `${v}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent" />
        </div>
      </div>
    </div>
  )
}
