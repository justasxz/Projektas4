import type { ReactNode } from 'react'
import { BookOpen, Bug, Layers, Palette, RefreshCw } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const sections: {
  icon: LucideIcon
  title: string
  accent: string
  content: ReactNode
}[] = [
  {
    icon: BookOpen,
    title: 'Kas yra Plan Mode?',
    accent: 'from-blue-50 to-white',
    content: (
      <p>
        Plan Mode – tai Cursor režimas, kuriame agentas pirmiausia{' '}
        <strong>sutaria planą</strong>: kokius failus keis, kokius klausimus
        užduos, kokia tvarka atliks darbą. Tai kaip architekto eskizas prieš
        statybas – sumažina „šūvių į tamsą“ kiekį.
      </p>
    ),
  },
  {
    icon: Layers,
    title: 'Kodėl verta pradėti nuo plano?',
    accent: 'from-emerald-50 to-white',
    content: (
      <p>
        Nes mokymuisi svarbu matyti struktūrą. Kai prašai plano, matai{' '}
        <strong>sprendimų seką</strong>, gali sustoti ir paklausti „kodėl taip?“,
        o ne tik kopijuoti gautą kodą. Taip greičiau supranti, kaip kuriamos
        realios sistemos.
      </p>
    ),
  },
  {
    icon: Palette,
    title: 'Kaip prašyti keisti dizainą?',
    accent: 'from-sky-50 to-white',
    content: (
      <p>
        Būk konkretus kaip produkto dizaineris: nurodyk{' '}
        <strong>vizualinį direction</strong> (spalvos tipas, tipografijos
        jausmas, tankis), pateik 2–3 nuorodas ar pavyzdžius, paprašyk
        patikrinti <strong>kontrastą ir mobilius iškraipymus</strong>. Venk
        bendro „padaryk gražiau“ – geriau „padaryk daugiau oro tarp skyirsnių,
        mažesnius užrašus ant antraščių“.
      </p>
    ),
  },
  {
    icon: Bug,
    title: 'Kaip prašyti taisyti klaidas?',
    accent: 'from-blue-100/40 to-white',
    content: (
      <p>
        Įklijuok <strong>tikslų klaidos tekstą</strong> arba terminalo iškraipą,
        parašyk, ką bandei, ir koks buvo tikėtinas rezultatas. Jei klaida
        kartojasi – paprašyk <strong>minimalaus pavyzdžio</strong> (mažas
        kodas, kur problema vis dar matoma).
      </p>
    ),
  },
  {
    icon: RefreshCw,
    title: 'Kaip iteruoti su projektu?',
    accent: 'from-blue-50 to-white',
    content: (
      <p>
        Dirbk „bangomis“: 1) mažas funkcionalumas, 2) rankinis testas, 3)
        refaktorius, 4) kitas mažas žingsnis. Po kiekvienos bangos palik sau
        pastabą (net tekstiniame faile): kas išmokta, kas dar neaišku. Cursor
        geriausiai padeda, kai turi <strong>aiškią užduotį vienam žingsniui</strong>, o
        ne viską iš karto.
      </p>
    ),
  },
]

export function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="lab-page-header">
        <div className="relative">
          <p className="lab-kicker">Edukacinis gidas</p>
          <h1 className="mt-2 font-display text-3xl text-lab-ink md:text-4xl">
            Kaip naudoti Cursor mokymuisi
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-lab-muted">
            Trumpas, praktiškas vedlys studentams – be marketingo triukšmo.
          </p>
        </div>
      </header>

      <div className="space-y-4">
        {sections.map(({ icon: Icon, title, accent, content }) => (
          <section
            key={title}
            className={`lab-card lab-card-hover bg-gradient-to-br ${accent} p-6`}
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-lab-primary shadow-sm ring-1 ring-blue-100">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-display text-xl text-lab-ink">{title}</h2>
                <div className="mt-3 text-sm leading-relaxed text-lab-ink">
                  {content}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </article>
  )
}
