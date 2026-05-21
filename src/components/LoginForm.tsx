import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Sparkles } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import * as storage from '../lib/storage'

const schema = z.object({
  email: z.string().email('Įveskite galiojantį el. paštą'),
  password: z.string().min(1, 'Slaptažodis privalomas'),
})

type FormValues = z.infer<typeof schema>

export function LoginForm() {
  const navigate = useNavigate()
  const location = useLocation()
  const { refresh, profile, user } = useAuth()
  const [demoBusy, setDemoBusy] = useState(false)

  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname ?? '/dashboard'

  useEffect(() => {
    if (user && profile?.completedOnboarding) {
      navigate('/dashboard', { replace: true })
    } else if (user && !profile?.completedOnboarding) {
      navigate('/onboarding', { replace: true })
    }
  }, [user, profile?.completedOnboarding, navigate])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    clearErrors,
    setError,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  const busy = isSubmitting || demoBusy

  async function onSubmit(values: FormValues) {
    try {
      await storage.loginUser(values.email, values.password)
      await refresh()
      const p = await storage.getUserProfile()
      if (p?.completedOnboarding) {
        navigate(from, { replace: true })
      } else {
        navigate('/onboarding', { replace: true })
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Nepavyko prisijungti.'
      setError('root', { message: msg })
    }
  }

  async function onDemoLogin() {
    try {
      setDemoBusy(true)
      clearErrors('root')
      await storage.loginOrSeedDemoUser()
      await refresh()
      navigate(from, { replace: true })
    } catch (e) {
      const msg =
        e instanceof Error ? e.message : 'Nepavyko įeiti su demo paskyra.'
      setError('root', { message: msg })
    } finally {
      setDemoBusy(false)
    }
  }

  if (user) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-lab-line bg-white px-6 py-10 text-center text-sm text-lab-muted">
        Nukreipiama…
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="lab-card mx-auto w-full max-w-md space-y-5 p-6 shadow-lg shadow-blue-900/5 sm:p-8"
    >
      <div className="lab-notice">
        <strong>Lokali demo paskyra.</strong> Slaptažodžiai saugomi šioje
        naršyklėje be tikros saugos. Tai skirta tik mokymui.
      </div>

      <div className="lab-notice-accent">
        <p className="font-semibold text-emerald-950">Išbandyti be registracijos</p>
        <p className="mt-1 text-emerald-900/90">
          Vieno mygtuko prisijungimas su fiksuota vieša „Demo studentas“
          paskyra šiame įrenginyje. Pirmą kartą paskyra sukuriama automatiškai ir
          paruošiama laboratorija.
        </p>
        <button
          type="button"
          onClick={() => void onDemoLogin()}
          disabled={busy}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl lab-btn-accent py-3"
        >
          <Sparkles className="h-4 w-4" aria-hidden />
          {demoBusy ? 'Kuriama / jungiama…' : 'Įeiti su demo paskyra'}
        </button>
      </div>

      <div className="lab-divider" aria-hidden>
        arba
      </div>

      <div>
        <label className="text-sm font-semibold text-lab-ink" htmlFor="email">
          El. paštas
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="lab-input mt-1.5"
          {...register('email')}
        />
        {errors.email ? (
          <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
        ) : null}
      </div>

      <div>
        <label
          className="text-sm font-semibold text-lab-ink"
          htmlFor="password"
        >
          Slaptažodis
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          className="lab-input mt-1.5"
          {...register('password')}
        />
        {errors.password ? (
          <p className="mt-1 text-xs text-red-600">
            {errors.password.message}
          </p>
        ) : null}
      </div>

      {errors.root?.message ? (
        <p className="text-sm text-red-600">{errors.root.message}</p>
      ) : null}

      <button
        type="submit"
        disabled={busy}
        className="lab-btn-primary w-full py-3"
      >
        {isSubmitting ? 'Jungiama…' : 'Prisijungti'}
      </button>

      <p className="text-center text-sm text-lab-muted">
        Neturi paskyros?{' '}
        <Link className="font-semibold text-lab-primary underline" to="/register">
          Registruokis
        </Link>
      </p>
    </form>
  )
}
