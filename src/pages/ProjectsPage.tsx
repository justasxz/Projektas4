import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  type ProjectFilters,
  FilterBar,
} from '../components/FilterBar'
import { QuestCard } from '../components/QuestCard'
import { EmptyState } from '../components/EmptyState'
import { SearchX } from 'lucide-react'
import { questProjects } from '../data/projects'
import * as storage from '../lib/storage'
import { useUserProgress } from '../hooks/useUserProgress'

const initialFilters: ProjectFilters = {
  difficulty: 'visi',
  productType: 'visi',
  duration: 'visi',
}

export function ProjectsPage() {
  const navigate = useNavigate()
  const { progress, reload, loading } = useUserProgress()
  const [filters, setFilters] = useState<ProjectFilters>(initialFilters)

  const filtered = useMemo(() => {
    return questProjects.filter((p) => {
      if (filters.difficulty !== 'visi' && p.difficulty !== filters.difficulty) {
        return false
      }
      if (
        filters.productType !== 'visi' &&
        p.productType !== filters.productType
      ) {
        return false
      }
      if (filters.duration !== 'visi' && p.duration !== filters.duration) {
        return false
      }
      return true
    })
  }, [filters])

  async function toggleSave(id: string, saved: boolean) {
    if (saved) await storage.unsaveProject(id)
    else await storage.saveProject(id)
    await reload()
  }

  if (loading || !progress) {
    return (
      <div className="lab-card px-6 py-16 text-center text-sm text-lab-muted">
        Kraunama galerija…
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <header className="lab-page-header">
        <div className="relative">
          <p className="lab-kicker">Projektų biblioteka</p>
          <h1 className="mt-2 font-display text-3xl text-lab-ink md:text-4xl">
            Projektų galerija
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-lab-muted">
            Rinkis produktą, kuris atrodo kaip tikras startup ar vidaus įrankis –
            ne tik pamoka iš vadovėlio.
          </p>
        </div>
      </header>

      <FilterBar value={filters} onChange={setFilters} />

      {filtered.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="Nėra projektų pagal filtrus"
          description="Pabandyk pakeisti sudėtingumą, tipą ar trukmę."
          action={
            <button
              type="button"
              className="lab-btn-primary"
              onClick={() => setFilters(initialFilters)}
            >
              Atstatyti filtrus
            </button>
          }
        />
      ) : (
        <>
          <p className="text-sm text-lab-muted">
            Rasta <strong className="text-lab-ink">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'projektas' : 'projektai'}
          </p>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((p) => (
              <QuestCard
                key={p.id}
                project={p}
                saved={progress.savedProjectIds.includes(p.id)}
                started={progress.startedProjectIds.includes(p.id)}
                completed={progress.completedProjectIds.includes(p.id)}
                onOpen={() => navigate(`/projects/${p.id}`)}
                onToggleSave={async () =>
                  toggleSave(p.id, progress.savedProjectIds.includes(p.id))
                }
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
