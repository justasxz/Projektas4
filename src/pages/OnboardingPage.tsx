import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as storage from '../lib/storage'
import { useAuth } from '../hooks/useAuth'
import type { ExperienceLevel, InterestId, UserProfile } from '../types'
import {
  EXPERIENCE_LABELS,
  INTEREST_LABELS,
} from '../data/projects'

const levels: ExperienceLevel[] = ['beginner', 'intermediate', 'advanced']

const interests: InterestId[] = [
  'frontend',
  'design',
  'products',
  'games',
  'data',
  'automation',
]

export function OnboardingPage() {
  const navigate = useNavigate()
  const { user, profile, refresh } = useAuth()
  const [level, setLevel] = useState<ExperienceLevel>(
    () => profile?.experienceLevel ?? 'beginner',
  )
  const [picked, setPicked] = useState<InterestId[]>(
    () => profile?.interests ?? [],
  )

  useEffect(() => {
    if (!user) navigate('/login', { replace: true })
  }, [user, navigate])

  function toggleInterest(id: InterestId) {
    setPicked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  async function handleFinish() {
    const next: UserProfile = {
      experienceLevel: level,
      interests: picked,
      completedOnboarding: true,
    }
    await storage.saveUserProfile(next)
    await refresh()
    navigate('/dashboard', { replace: true })
  }

  if (!user) return null

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <header className="lab-page-header">
        <div className="relative">
          <p className="lab-kicker">Žingsnis 1 / 1</p>
          <h1 className="mt-2 font-display text-3xl text-lab-ink md:text-4xl">
            Susipažinkime su tavo laboratorijos profiliu
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-lab-muted">
            Pasirinkimai saugomi tik šioje naršyklėje ir padeda parinkti labiausiai
            dominančius projektus.
          </p>
        </div>
      </header>

      <section className="lab-card p-6">
        <h2 className="font-display text-xl text-lab-ink">Patirties lygis</h2>
        <p className="mt-1 text-sm text-lab-muted">
          Net jei jau pažengęs, demo režime gali pasirinkti ir pradedančiojo
          lygį – tai padeda pamatyti visą kelią.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {levels.map((l) => (
            <button
              type="button"
              key={l}
              onClick={() => setLevel(l)}
              className={`rounded-2xl border px-3 py-3 text-left text-sm font-semibold transition ${
                level === l
                  ? 'border-lab-accent bg-lab-sage text-emerald-950 ring-1 ring-emerald-200'
                  : 'border-lab-line bg-white text-lab-ink hover:border-blue-200'
              }`}
            >
              {EXPERIENCE_LABELS[l]}
            </button>
          ))}
        </div>
      </section>

      <section className="lab-card p-6">
        <h2 className="lab-section-title">Interesai</h2>
        <p className="mt-1 text-sm text-lab-muted">
          Pažymėk kelias sritis – pagal tai pasiūlysime projektus.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {interests.map((id) => {
            const active = picked.includes(id)
            return (
              <button
                type="button"
                key={id}
                onClick={() => toggleInterest(id)}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold ring-1 transition active:scale-[0.98] ${
                  active
                    ? 'bg-lab-primary text-white shadow-md ring-lab-primary'
                    : 'bg-white text-lab-ink ring-lab-line hover:ring-blue-200 hover:shadow-sm'
                }`}
              >
                {INTEREST_LABELS[id]}
              </button>
            )
          })}
        </div>
      </section>

      <button
        type="button"
        onClick={handleFinish}
        className="lab-btn-primary w-full rounded-2xl py-3.5 shadow-lg"
      >
        Tęsti į laboratoriją
      </button>
    </div>
  )
}
