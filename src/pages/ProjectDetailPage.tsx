import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Box,
  Cpu,
  ListOrdered,
  Sparkles,
  Target,
} from 'lucide-react'
import { getProjectById, PRODUCT_TYPE_LABELS } from '../data/projects'
import { CopyButton } from '../components/CopyButton'
import { StepChecklist } from '../components/StepChecklist'
import { ProgressBar } from '../components/ProgressBar'
import * as storage from '../lib/storage'
import { useUserProgress } from '../hooks/useUserProgress'

export function ProjectDetailPage() {
  const { id } = useParams()
  const project = id ? getProjectById(id) : undefined
  const { progress, reload, loading } = useUserProgress()

  const completedSet = useMemo(() => {
    if (!project || !progress) return new Set<string>()
    return new Set(progress.completedStepsByProjectId[project.id] ?? [])
  }, [project, progress])

  if (loading) {
    return (
      <div className="rounded-3xl border border-lab-line bg-white px-6 py-16 text-center text-sm text-lab-muted">
        Krauname projektą…
      </div>
    )
  }

  if (!project) {
    return (
      <div className="rounded-3xl border border-lab-line bg-white p-10 text-center text-sm text-lab-muted">
        Projektas nerastas.
        <div className="mt-4">
          <Link className="font-semibold text-lab-primary underline" to="/projects">
            Grįžti į galeriją
          </Link>
        </div>
      </div>
    )
  }

  if (!progress) {
    return null
  }

  const quest = project
  const userProgress = progress

  const total = quest.steps.length
  const doneCount = quest.steps.filter((_, i) =>
    completedSet.has(String(i)),
  ).length
  const stepPercent = total ? Math.round((doneCount / total) * 100) : 0

  async function toggleStep(idx: number) {
    await storage.toggleProjectStep(quest.id, idx)
    await reload()
  }

  async function start() {
    await storage.markProjectStarted(quest.id)
    await reload()
  }

  async function complete() {
    await storage.markProjectCompleted(quest.id)
    await reload()
  }

  async function savePrompt() {
    await storage.savePrompt({
      projectId: quest.id,
      projectTitle: quest.title,
      promptText: quest.cursorPrompt,
    })
    await reload()
  }

  async function toggleBookmark() {
    const saved = userProgress.savedProjectIds.includes(quest.id)
    if (saved) await storage.unsaveProject(quest.id)
    else await storage.saveProject(quest.id)
    await reload()
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-lab-muted">
            {PRODUCT_TYPE_LABELS[quest.productType]} · {quest.difficulty} ·{' '}
            {quest.duration}
          </p>
          <h1 className="mt-2 font-display text-3xl text-lab-ink">
            {quest.title}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={quest.cursorPrompt} label="Kopijuoti promptą" />
          <button
            type="button"
            onClick={savePrompt}
            className="lab-btn-secondary shadow-sm"
          >
            Išsaugoti promptą
          </button>
          <button
            type="button"
            onClick={toggleBookmark}
            className="lab-btn-secondary shadow-sm"
          >
            {userProgress.savedProjectIds.includes(quest.id)
              ? 'Pašalinti iš išsaugotų'
              : 'Išsaugoti projektą'}
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="lab-card bg-gradient-to-br from-lab-card to-blue-50/20 p-5 lg:col-span-2">
          <div className="flex items-center gap-2 font-display text-lg text-lab-ink">
            <Target className="h-5 w-5 text-lab-primary" aria-hidden />
            Produktinė idėja
          </div>
          <p className="mt-3 text-sm leading-relaxed text-lab-muted">
            {quest.shortDescription}
          </p>
        </section>
        <section className="lab-card p-5">
          <div className="flex items-center gap-2 font-display text-lg text-lab-ink">
            <Sparkles className="h-5 w-5 text-lab-accent" aria-hidden />
            Galutinis rezultatas
          </div>
          <p className="mt-3 text-sm text-lab-muted">{quest.finalOutcome}</p>
          <ProgressBar className="mt-4" value={stepPercent} label="Žingsniai" />
        </section>
      </div>

      <section className="lab-card p-6">
        <div className="flex items-center gap-2 font-display text-xl text-lab-ink">
          <Box className="h-5 w-5 text-lab-primary" aria-hidden />
          Funkcijos
        </div>
        <ul className="mt-4 grid gap-2 md:grid-cols-2">
          {quest.features.map((f) => (
            <li
              key={f}
              className="rounded-xl border border-lab-line bg-lab-paper px-3 py-2 text-sm text-lab-ink"
            >
              {f}
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="lab-card p-6">
          <div className="flex items-center gap-2 font-display text-xl text-lab-ink">
            <Cpu className="h-5 w-5 text-blue-600" aria-hidden />
            Siūlomas tech stack
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {quest.suggestedStack.map((s) => (
              <li key={s} className="flex gap-2 text-lab-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lab-accent" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-3xl border border-blue-900/20 bg-gradient-to-br from-blue-950 via-blue-900 to-emerald-950 p-6 text-white shadow-xl shadow-blue-900/20">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-display text-xl">
              <ListOrdered className="h-5 w-5 text-emerald-300" aria-hidden />
              Cursor Plan Mode promptas
            </div>
            <CopyButton
              text={quest.cursorPrompt}
              label="Kopijuoti"
              className="border-white/10 bg-white/10 text-white hover:bg-white/20"
            />
          </div>
          <pre className="mt-4 max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl bg-black/30 p-4 text-xs leading-relaxed text-emerald-100/95">
            {quest.cursorPrompt}
          </pre>
        </div>
      </section>

      <section className="lab-card p-6">
        <h2 className="font-display text-xl text-lab-ink">
          Quest žingsniai ir progresas
        </h2>
        <p className="mt-1 text-sm text-lab-muted">
          Pažymėk atliktus žingsnius – taip matysi savo kelionę per produkto
          kūrimą.
        </p>
        <div className="mt-4">
          <StepChecklist
            steps={quest.steps}
            completedIndexes={completedSet}
            onToggle={toggleStep}
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={start}
            className="lab-btn-secondary"
          >
            Pažymėti kaip pradėtą
          </button>
          <button
            type="button"
            onClick={complete}
            className="lab-btn-accent"
          >
            Pažymėti kaip baigtą
          </button>
        </div>
      </section>
    </div>
  )
}
