import { Link, useNavigate } from 'react-router-dom'
import { Bookmark, CheckCircle2, Flame, ListChecks, Percent } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { questProjects } from '../data/projects'
import { QuestCard } from '../components/QuestCard'
import { StatCard } from '../components/StatCard'
import { CopyButton } from '../components/CopyButton'
import { computeOverallPercent } from '../lib/progressStats'
import {
  recommendedProjects,
  todaysChallengeProject,
} from '../lib/recommendations'
import * as storage from '../lib/storage'
import { useUserProgress } from '../hooks/useUserProgress'

export function DashboardPage() {
  const navigate = useNavigate()
  const { user, profile } = useAuth()
  const { progress, reload, loading } = useUserProgress()

  if (loading) {
    return (
      <div className="rounded-3xl border border-lab-line bg-white px-6 py-16 text-center text-sm text-lab-muted">
        Kraunami tavo quest duomenys…
      </div>
    )
  }

  if (!user || !profile || !progress) return null

  const pct = computeOverallPercent(progress)
  const picks = recommendedProjects(profile.interests, 3)
  const challenge = todaysChallengeProject()

  async function toggleSave(id: string, saved: boolean) {
    if (saved) await storage.unsaveProject(id)
    else await storage.saveProject(id)
    await reload()
  }

  return (
    <div className="space-y-10">
      <header className="lab-page-header">
        <div className="relative">
          <p className="lab-kicker">Laboratorijos suvestinė</p>
          <h1 className="mt-2 font-display text-3xl text-lab-ink md:text-4xl">
            Sveiki sugrįžę, {user.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-lab-muted">
            Čia prasideda tavo quest linija: pasirink produkto tipo projektą,
            nukopijuok Cursor Plan Mode užuominą ir iteruok kaip tikras kūrėjas.
          </p>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Flame}
          title="Pradėti questai"
          value={progress.startedProjectIds.length}
          hint="Projektai, kuriuos jau atvėrei"
          accent="blue-dark"
        />
        <StatCard
          icon={CheckCircle2}
          title="Užbaigti questai"
          value={progress.completedProjectIds.length}
          hint="Uždarytos misijos"
          accent="green"
        />
        <StatCard
          icon={Bookmark}
          title="Išsaugoti promptai"
          value={progress.savedPrompts.length}
          hint="Paruoštos užduotys Plan Mode’ui"
          accent="blue-light"
        />
        <StatCard
          icon={Percent}
          title="Bendras progresas"
          value={`${pct}%`}
          hint="Pagal visų projektų žingsnius"
          accent="blue"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="lab-card lab-card-hover p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="lab-section-title">
                Šiandienos Cursor iššūkis
              </h2>
              <p className="mt-1 text-sm text-lab-muted">
                Kiekvieną dieną siūlome kitą realistinį produktą – pabandyk
                bent pagrindinį MVP kontūrą.
              </p>
            </div>
            <span className="rounded-full bg-gradient-to-r from-blue-100 to-blue-50 px-3 py-1 text-xs font-semibold text-blue-900 ring-1 ring-blue-200/60">
              Dienos misija
            </span>
          </div>
          <div className="mt-4 rounded-2xl border border-dashed border-blue-200/60 bg-gradient-to-br from-blue-50/50 to-lab-paper px-4 py-4">
            <p className="font-semibold text-lab-ink">{challenge.title}</p>
            <p className="mt-2 text-sm text-lab-muted">
              {challenge.shortDescription}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to={`/projects/${challenge.id}`} className="lab-btn-primary">
                Eiti į questą
              </Link>
              <CopyButton text={challenge.cursorPrompt} label="Kopijuoti promptą" />
            </div>
          </div>
        </div>

        <div className="lab-card p-6">
          <h2 className="lab-section-title">
            Kaip dirbti su Cursor čia
          </h2>
          <ol className="mt-4 space-y-3 text-sm text-lab-ink">
            <li className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
                1
              </span>
              <span>
                Atidaryk <strong>Plan Mode</strong> Cursor ir įklijuok paruoštą
                promptą – pirmiausia susitark dėl architektūros ir ekranų.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
                2
              </span>
              <span>
                Naudok <strong>Kopijuoti promptą</strong> mygtuką – taip išvengsi
                klaidų kopijuojant tekstą iš užduočių lapo.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
                3
              </span>
              <span>
                Kai turėsi pirmą versiją, prašyk Cursor{' '}
                <strong>iteruoti dizainą ir taisyti klaidas</strong> mažais
                žingsniais – taip išlaikysi kontrolę.
              </span>
            </li>
          </ol>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="lab-section-title">
              Rekomenduojami projektai
            </h2>
            <p className="text-sm text-lab-muted">
              Parinkta pagal tavo interesus laboratorijos profilyje.
            </p>
          </div>
          <Link
            to="/projects"
            className="lab-btn-secondary text-sm text-lab-primary ring-0 hover:text-blue-700"
          >
            Visi projektai
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {picks.map((p) => (
            <QuestCard
              key={p.id}
              project={p}
              saved={progress.savedProjectIds.includes(p.id)}
              started={progress.startedProjectIds.includes(p.id)}
              completed={progress.completedProjectIds.includes(p.id)}
              onOpen={() => navigate(`/projects/${p.id}`)}
              onToggleSave={async () => {
                await toggleSave(p.id, progress.savedProjectIds.includes(p.id))
              }}
            />
          ))}
        </div>
      </section>

      <section className="lab-card border-dashed bg-gradient-to-br from-lab-card to-blue-50/20 p-6 text-sm text-lab-ink">
        <h2 className="lab-section-title">Greita orientacija</h2>
        <ul className="mt-3 grid gap-2 md:grid-cols-2">
          <li className="flex gap-2 text-lab-muted">
            <ListChecks className="h-4 w-4 text-lab-accent" aria-hidden />
            Iš viso paruošta {questProjects.length} produktinių questų.
          </li>
          <li className="flex gap-2 text-lab-muted">
            <ListChecks className="h-4 w-4 text-lab-accent" aria-hidden />
            Visa istorija lieka lokaliai šiame įrenginyje.
          </li>
        </ul>
      </section>
    </div>
  )
}
