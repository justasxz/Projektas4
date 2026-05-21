type Props = {
  steps: string[]
  completedIndexes: Set<string>
  onToggle: (index: number) => void
}

export function StepChecklist({ steps, completedIndexes, onToggle }: Props) {
  return (
    <ol className="space-y-3">
      {steps.map((step, idx) => {
        const key = String(idx)
        const done = completedIndexes.has(key)
        return (
          <li key={key}>
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-lab-line bg-white px-4 py-3 text-sm shadow-sm transition hover:border-lab-primary/40">
              <input
                type="checkbox"
                checked={done}
                onChange={() => onToggle(idx)}
                className="mt-1 h-4 w-4 rounded border-blue-200 text-lab-accent focus:ring-lab-accent"
              />
              <span className={done ? 'text-lab-muted line-through' : 'text-lab-ink'}>
                <span className="font-semibold text-lab-ink/80">
                  #{idx + 1}
                </span>{' '}
                {step}
              </span>
            </label>
          </li>
        )
      })}
    </ol>
  )
}
