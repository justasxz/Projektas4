import type { LucideIcon } from 'lucide-react'

type Props = {
  icon?: LucideIcon
  title: string
  description?: string
  muted?: boolean
  small?: boolean
}

export function Badge({
  icon: Icon,
  title,
  description,
  muted,
  small,
}: Props) {
  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border px-4 py-4 transition ${
        muted
          ? 'border-dashed border-stone-300/80 bg-white/50 text-lab-muted opacity-75'
          : 'border-lab-line/80 bg-gradient-to-br from-lab-card to-emerald-50/30 shadow-sm'
      }`}
    >
      {Icon ? (
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${
            muted
              ? 'bg-stone-100 text-stone-400 ring-stone-200/60'
              : 'bg-emerald-100 text-emerald-700 ring-emerald-200/60'
          }`}
        >
          <Icon className={small ? 'h-4 w-4' : 'h-5 w-5'} aria-hidden />
        </span>
      ) : null}
      <div>
        <p className="font-semibold text-lab-ink">{title}</p>
        {description ? (
          <p className="mt-1 text-sm leading-relaxed text-lab-muted">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}
