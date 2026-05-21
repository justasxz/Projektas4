import { Link } from 'react-router-dom'
import { ClipboardX } from 'lucide-react'
import { CopyButton } from '../components/CopyButton'
import { EmptyState } from '../components/EmptyState'
import * as storage from '../lib/storage'
import { useUserProgress } from '../hooks/useUserProgress'

export function SavedPage() {
  const { progress, loading, reload } = useUserProgress()

  async function remove(id: string) {
    await storage.removeSavedPrompt(id)
    await reload()
  }

  if (loading || !progress) {
    return (
      <div className="rounded-3xl border border-lab-line bg-white px-6 py-16 text-center text-sm text-lab-muted">
        Kraunama kolekcija…
      </div>
    )
  }

  if (!progress.savedPrompts.length) {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="font-display text-3xl text-lab-ink">
            Išsaugoti promptai
          </h1>
          <p className="mt-2 text-sm text-lab-muted">
            Čia iškils tavo paruošti Plan Mode tekstai iš projektų kortelių.
          </p>
        </header>
        <EmptyState
          icon={ClipboardX}
          title="Dar nieko neišsaugojai"
          description="Projekto puslapyje spausk „Išsaugoti promptą“ ir grįžk čia – viskas liks lokaliai."
          action={
            <Link
              to="/projects"
              className="lab-btn-primary"
            >
              Į projektų galeriją
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl text-lab-ink">Išsaugoti promptai</h1>
        <p className="mt-2 text-sm text-lab-muted">
          Kopijuok vienu paspaudimu ir kelk į Cursor Plan Mode – jokie serveriai
          čia nedalyvauja.
        </p>
      </header>

      <div className="space-y-4">
        {progress.savedPrompts.map((item) => (
          <article
            key={item.id}
            className="rounded-3xl border border-lab-line bg-lab-card p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-lab-muted">
                  {new Date(item.savedAt).toLocaleString('lt-LT')}
                </p>
                <h2 className="mt-1 font-display text-xl text-lab-ink">
                  {item.projectTitle}
                </h2>
                <Link
                  className="text-sm font-semibold text-lab-primary underline"
                  to={`/projects/${item.projectId}`}
                >
                  Atidaryti projektą
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                <CopyButton text={item.promptText} label="Kopijuoti" />
                <button
                  type="button"
                  onClick={() => void remove(item.id)}
                  className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-800"
                >
                  Pašalinti
                </button>
              </div>
            </div>
            <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap rounded-2xl border border-lab-line bg-white p-4 text-xs text-lab-ink">
              {item.promptText}
            </pre>
          </article>
        ))}
      </div>
    </div>
  )
}
