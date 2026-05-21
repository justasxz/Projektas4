import { Link } from 'react-router-dom'
import { Compass, Sparkles, Trophy } from 'lucide-react'
import { questProjects } from '../data/projects'
import { Badge } from '../components/Badge'
import { ProgressBar } from '../components/ProgressBar'
import { computeOverallPercent } from '../lib/progressStats'
import { useUserProgress } from '../hooks/useUserProgress'
import type { UserProgress } from '../types'

function badgeRows(progress: UserProgress) {
  const completed = progress.completedProjectIds.length
  const started = progress.startedProjectIds.length
  const prompts = progress.savedPrompts.length
  const finishedIdeaLab = progress.completedProjectIds.includes('idea-lab')

  return [
    {
      key: 'first',
      title: 'Pirmas questas',
      description: 'Užbaik bent vieną projektą.',
      unlocked: completed >= 1,
    },
    {
      key: 'prompts',
      title: 'Promptų kolekcionierius',
      description: 'Išsaugok bent 3 promptus.',
      unlocked: prompts >= 3,
    },
    {
      key: 'product',
      title: 'Produkto kūrėjas',
      description:
        'Užbaik „Produkto idėjų laboratoriją“ arba užversk 3 projektus.',
      unlocked: finishedIdeaLab || completed >= 3,
    },
    {
      key: 'explorer',
      title: 'Cursor tyrinėtojas',
      description: 'Pradėk bent 5 skirtingus projektus.',
      unlocked: started >= 5,
    },
  ]
}

export function ProgressPage() {
  const { progress, loading } = useUserProgress()

  if (loading || !progress) {
    return (
      <div className="rounded-3xl border border-lab-line bg-white px-6 py-16 text-center text-sm text-lab-muted">
        Skaičiuojamas tavo kelias…
      </div>
    )
  }

  const pct = computeOverallPercent(progress)
  const rows = badgeRows(progress)

  const startedList = questProjects.filter((p) =>
    progress.startedProjectIds.includes(p.id),
  )
  const active = startedList.filter(
    (p) => !progress.completedProjectIds.includes(p.id),
  )
  const doneList = questProjects.filter((p) =>
    progress.completedProjectIds.includes(p.id),
  )

  return (
    <div className="space-y-10">
      <header className="lab-page-header">
        <div className="relative">
          <p className="lab-kicker">Tavo kelionė</p>
          <h1 className="mt-2 font-display text-3xl text-lab-ink md:text-4xl">
            Tavo quest žemėlapis
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-lab-muted">
            Čia matomas lokalias misijas – viskas saugoma tik šiame naršyklės
            profilyje.
          </p>
          <div className="mt-6 max-w-md">
            <ProgressBar value={pct} label="Bendras progresas visuose projektuose" />
          </div>
        </div>
      </header>

      <section className="lab-card p-6">
        <div className="flex items-center gap-2 font-display text-xl text-lab-ink">
          <Trophy className="h-6 w-6 text-lab-primary" aria-hidden />
          Badge kolekcija
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {rows.map((b) => (
            <Badge
              key={b.key}
              icon={Sparkles}
              title={b.title}
              description={b.description}
              muted={!b.unlocked}
            />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="lab-card p-6">
          <h2 className="lab-section-title">Pradėti questai</h2>
          <p className="mt-1 text-sm text-lab-muted">
            Projektai, kuriuose jau palikai pėdsaką.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {active.length === 0 ? (
              <li className="text-lab-muted">
                Kol kas tuščia – pasirink projektą galerijoje.
              </li>
            ) : (
              active.map((p) => (
                <li key={p.id}>
                  <Link
                    className="font-semibold text-lab-primary underline"
                    to={`/projects/${p.id}`}
                  >
                    {p.title}
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="lab-card p-6">
          <h2 className="lab-section-title">Užbaigti questai</h2>
          <p className="mt-1 text-sm text-lab-muted">
            Čia saugoma tai, ką oficialiai uždarėte kaip misiją.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {doneList.length === 0 ? (
              <li className="text-lab-muted">Dar nėra užbaigtų – pirmyn į darbą.</li>
            ) : (
              doneList.map((p) => (
                <li key={p.id}>
                  <Link
                    className="font-semibold text-lab-primary underline"
                    to={`/projects/${p.id}`}
                  >
                    {p.title}
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>
      </section>

      <div className="flex justify-center">
        <Link
          to="/projects"
          className="lab-btn-primary rounded-2xl px-5 py-3"
        >
          <Compass className="h-4 w-4" aria-hidden />
          Naršyti visus projektus
        </Link>
      </div>
    </div>
  )
}
