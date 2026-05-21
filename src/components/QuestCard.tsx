import { ArrowRight, Bookmark, Clock, Layers } from 'lucide-react'
import type { QuestProject } from '../types'
import { PRODUCT_TYPE_LABELS } from '../data/projects'

type Props = {
  project: QuestProject
  saved: boolean
  started: boolean
  completed: boolean
  onOpen: () => void
  onToggleSave: () => void
}

const diffStyles: Record<
  QuestProject['difficulty'],
  { badge: string; bar: string }
> = {
  lengvas: {
    badge: 'bg-emerald-50 text-emerald-800 ring-emerald-200/70',
    bar: 'from-emerald-400 to-emerald-500',
  },
  vidutinis: {
    badge: 'bg-blue-50 text-blue-800 ring-blue-200/80',
    bar: 'from-blue-400 to-blue-500',
  },
  sunkus: {
    badge: 'bg-blue-100 text-blue-950 ring-blue-300/80',
    bar: 'from-blue-600 to-blue-800',
  },
}

export function QuestCard({
  project,
  saved,
  started,
  completed,
  onOpen,
  onToggleSave,
}: Props) {
  const diff = diffStyles[project.difficulty]

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-lab-line/80 bg-lab-card shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-lab-primary/30 hover:shadow-xl hover:shadow-blue-900/5">
      <div className={`h-1 bg-gradient-to-r ${diff.bar}`} aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(37,99,235,0.06),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="lab-kicker">{PRODUCT_TYPE_LABELS[project.productType]}</p>
            <h3 className="mt-2 font-display text-xl leading-tight text-lab-ink">
              {project.title}
            </h3>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${diff.badge}`}
          >
            {project.difficulty}
          </span>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-lab-muted">
          {project.shortDescription}
        </p>

        <ul className="mt-4 space-y-2 text-sm">
          <li className="flex items-center gap-2 text-lab-muted">
            <Clock className="h-4 w-4 text-lab-primary" aria-hidden />
            {project.duration}
          </li>
          <li className="flex items-center gap-2 text-lab-muted">
            <Layers className="h-4 w-4 text-blue-600" aria-hidden />
            {project.steps.length} quest žingsniai
          </li>
        </ul>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {started ? (
            <span className="rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-blue-800 ring-1 ring-blue-100">
              Pradėta
            </span>
          ) : null}
          {completed ? (
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800 ring-1 ring-emerald-100">
              Užbaigta
            </span>
          ) : null}
          {saved ? (
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-900 ring-1 ring-emerald-100">
              Išsaugota
            </span>
          ) : null}
        </div>

        <div className="mt-auto flex gap-2 pt-5">
          <button type="button" onClick={onOpen} className="lab-btn-primary flex-1">
            Atidaryti questą
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </button>
          <button
            type="button"
            onClick={onToggleSave}
            aria-pressed={saved}
            className={`inline-flex items-center justify-center rounded-xl border px-3 py-2.5 text-sm font-semibold transition active:scale-[0.98] ${
              saved
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900 shadow-sm'
                : 'border-lab-line bg-white text-lab-ink hover:border-emerald-200 hover:bg-emerald-50/50'
            }`}
            title={saved ? 'Pašalinti iš išsaugotų' : 'Išsaugoti projektą'}
          >
            <Bookmark
              className={`h-4 w-4 ${saved ? 'fill-current' : ''}`}
              aria-hidden
            />
          </button>
        </div>
      </div>
    </article>
  )
}
