import { RegisterForm } from '../components/RegisterForm'

export function RegisterPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-display text-3xl text-lab-ink">Sukurk demo paskyrą</h1>
        <p className="mt-2 text-sm text-lab-muted">
          Registracija sukuria lokalią paskyrą šiame įrenginyje.
        </p>
      </div>
      <RegisterForm />
    </div>
  )
}
