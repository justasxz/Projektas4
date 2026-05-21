import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../hooks/useAuth'
import * as storage from '../lib/storage'

const schema = z
  .object({
    name: z.string().min(1, 'Vardas privalomas'),
    email: z.string().email('Įveskite galiojantį el. paštą'),
    password: z.string().min(6, 'Slaptažodis turi būti bent 6 simbolių'),
    passwordRepeat: z.string().min(1, 'Patvirtinkite slaptažodį'),
  })
  .refine((data) => data.password === data.passwordRepeat, {
    message: 'Slaptažodžiai turi sutapti',
    path: ['passwordRepeat'],
  })

type FormValues = z.infer<typeof schema>

export function RegisterForm() {
  const navigate = useNavigate()
  const { refresh, profile, user } = useAuth()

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
    setError,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      passwordRepeat: '',
    },
  })

  async function onSubmit(values: FormValues) {
    try {
      await storage.registerUser(values.name, values.email, values.password)
      await refresh()
      navigate('/onboarding', { replace: true })
    } catch (e) {
      const msg =
        e instanceof Error ? e.message : 'Registracija nepavyko. Bandyk dar kartą.'
      setError('root', { message: msg })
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
      className="lab-card mx-auto max-w-md space-y-4 p-8 shadow-lg shadow-blue-900/5"
    >
      <div className="lab-notice">
        <strong>Lokali demo paskyra.</strong> Čia nėra tikros autentifikacijos –
        duomenys lieka tik tavo naršyklėje.
      </div>

      <div>
        <label className="text-sm font-semibold text-lab-ink" htmlFor="name">
          Vardas
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          className="lab-input mt-1.5"
          {...register('name')}
        />
        {errors.name ? (
          <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
        ) : null}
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
          autoComplete="new-password"
          className="lab-input mt-1.5"
          {...register('password')}
        />
        {errors.password ? (
          <p className="mt-1 text-xs text-red-600">
            {errors.password.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          className="text-sm font-semibold text-lab-ink"
          htmlFor="passwordRepeat"
        >
          Pakartoti slaptažodį
        </label>
        <input
          id="passwordRepeat"
          type="password"
          autoComplete="new-password"
          className="lab-input mt-1.5"
          {...register('passwordRepeat')}
        />
        {errors.passwordRepeat ? (
          <p className="mt-1 text-xs text-red-600">
            {errors.passwordRepeat.message}
          </p>
        ) : null}
      </div>

      {errors.root ? (
        <p className="text-sm text-red-600">{errors.root.message}</p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="lab-btn-primary w-full py-3"
      >
        {isSubmitting ? 'Kuriama paskyra…' : 'Sukurti paskyrą'}
      </button>

      <p className="text-center text-sm text-lab-muted">
        Jau turi paskyrą?{' '}
        <Link className="font-semibold text-lab-primary underline" to="/login">
          Prisijunk
        </Link>
      </p>
    </form>
  )
}
