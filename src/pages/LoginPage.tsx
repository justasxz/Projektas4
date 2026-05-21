import { LoginForm } from '../components/LoginForm'
import { Sparkles, Target, Wand2 } from 'lucide-react'

export function LoginPage() {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center lg:gap-12">
      <div className="hidden lg:block">
        <div className="lab-page-header sticky top-28">
          <div className="relative space-y-6">
            <p className="lab-kicker">Pradėk questą</p>
            <h1 className="font-display text-4xl leading-tight text-lab-ink">
              Interaktyvi laboratorija Cursor studentams
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-lab-muted">
              Pasiekiamos misijos, produktiniai projektai ir lokaliai saugomas
              progresas – viskas paruošta mokymuisi su Plan Mode.
            </p>
            <ul className="space-y-4 pt-2">
              {[
                {
                  icon: Target,
                  title: 'Realūs produktai',
                  text: 'Questai paremti startup ir vidaus įrankių idėjomis.',
                },
                {
                  icon: Wand2,
                  title: 'Paruošti promptai',
                  text: 'Kopijuok Plan Mode užuominas vienu paspaudimu.',
                },
                {
                  icon: Sparkles,
                  title: 'Demo be registracijos',
                  text: 'Išbandyk su vienu mygtuku – paskyra sukuriama automatiškai.',
                },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lab-primary ring-1 ring-blue-200/60">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-lab-ink">{title}</p>
                    <p className="mt-0.5 text-sm text-lab-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-6 lg:space-y-0">
        <div className="text-center lg:hidden">
          <h1 className="font-display text-3xl text-lab-ink">
            Prisijunk prie questų
          </h1>
          <p className="mt-2 text-sm text-lab-muted">
            Pasiekiamos misijos, projektai ir lokaliai saugomas progresas.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
