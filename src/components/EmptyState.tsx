import type { LucideIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

type Props = {
  icon: LucideIcon
  title: string
  description?: string
  action?: ReactNode
} & Pick<ComponentProps<'div'>, 'className'>

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: Props) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300/80 bg-gradient-to-b from-white/90 to-lab-paper/80 px-6 py-16 text-center backdrop-blur-sm ${className ?? ''}`}
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-stone-100 to-stone-50 text-stone-400 shadow-inner ring-1 ring-stone-200/60">
        <Icon className="h-8 w-8" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-xl text-lab-ink">{title}</h3>
      {description ? (
        <p className="mt-2 max-w-md text-sm leading-relaxed text-lab-muted">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  )
}
