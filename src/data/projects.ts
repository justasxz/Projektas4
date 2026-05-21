import type { QuestProject } from '../types'

export const PRODUCT_TYPE_LABELS: Record<
  QuestProject['productType'],
  string
> = {
  education: 'Mokymasis',
  business: 'Verslas',
  creative: 'Kūryba / portfolio',
  products: 'Produkto idėjos',
  game: 'Žaidimas',
  analytics: 'Duomenys',
  commerce: 'E‑komercija',
  teamwork: 'Komandos įrankis',
}

export const EXPERIENCE_LABELS = {
  beginner: 'Visiškai pradedantysis',
  intermediate: 'Šiek tiek pažengęs',
  advanced: 'Pažengęs studentas',
} as const

export const INTEREST_LABELS: Record<string, string> = {
  frontend: 'Frontend',
  design: 'Dizainas',
  products: 'Produktai',
  games: 'Žaidimai',
  data: 'Duomenys',
  automation: 'Automatizacija',
}

export const questProjects: QuestProject[] = [
  {
    id: 'ai-study-coach',
    title: 'Asmeninis AI mokymosi treneris',
    shortDescription:
      'Asmeninis įrankis, padedantis planuoti mokymąsi, sekti tikslus ir reflektuoti.',
    productType: 'education',
    difficulty: 'vidutinis',
    duration: '1–3 savaitės',
    learningGoals: [
      'Suprasti, kaip struktūruoti dienos ir savaitės planą studentui',
      'Sujungti užduočių sąrašą su progreso metrikomis',
      'Sukurti refleksijos dienoraštį ir priminimus',
    ],
    finalOutcome:
      'Veikianti lokali arba paprastai prieglobsta valdoma aplikacija su tikslų, plano ir refleksijų moduliais.',
    features: [
      'Tikslai (semestro / savaitės)',
      'Savaitės planas ir „šiandienos fokusas“',
      'Trumpa kasdienė refleksija',
      'Progreso sekimas ir tendencijos',
    ],
    suggestedStack: [
      'React arba Next.js',
      'TypeScript',
      'Vite (jei SPA)',
      'Lokalus duomenų sluoksnis (IndexedDB arba localStorage)',
      'Paprasta autentifikacija tik demo režimui',
    ],
    cursorPrompt: `Tu esi produkto architektas ir pagrindinis programuotojas. Sukurk web aplikaciją „Asmeninis mokymosi treneris“.

KONTEKSTAS: studentas nori planuoti mokymąsi be painių įrankių. Produktas turi būti suprantamas per 30 sekundžių ir naudingas kasdien.

REZULTATAS:
1) Vartotojas gali sukurti tikslus (pvz. „išmokti TypeScript“) ir suskirstyti juos į savaitės užduotis.
2) Yra savaitės vaizdas su „šiandienos fokusu“.
3) Po dienos – trumpa refleksija (tekstas + nuotaika 1–5).
4) Progreso santrauka: užbaigtos užduotys, streak, paprasta diagrama arba juosta.

TECH:Naudok React + TypeScript. Duomenys saugomi naršyklėje. Nenaudok realaus backend’o – tai demonstracinis produktas.

PLAN MODE UŽDUOTIS:
A) Paruošk informacinę architektūrą ir ekranų sąrašą.
B) Aprašyk duomenų modelį (tipai) ir saugojimo strategiją.
C) Pasiūlyk komponentų struktūrą ir būsenos valdymą.
D) Pateik žingsnių planą MVP (5–8 žingsniai).

Visada prašyk grįžtamojo ryšio: ką patobulinti dizaine ir UX.`,
    steps: [
      'Apibrėžk persona ir 3 pagrindinius scenarijus (rytas, planas, refleksija).',
      'Sukurk duomenų modelį: Goal, Task, Reflection, ProgressSnapshot.',
      'Padaryk wireframe: pagrindinis, savaitė, diena, refleksija.',
      'Įgyvendink MVP: tikslai + dienos užduotys + refleksijos įrašas.',
      'Pridėk vizualinę progreso santrauką (juosta arba mini grafikas).',
      'Iteruok: sutrumpink kelius iki 2 paspaudimų svarbiausiems veiksmams.',
    ],
  },
  {
    id: 'mini-freelance-crm',
    title: 'Mini freelancerių CRM',
    shortDescription:
      'Švarus mini CRM su klientais, projektais, primintimais ir pajamų santrauka.',
    productType: 'business',
    difficulty: 'lengvas',
    duration: 'iki savaitės',
    learningGoals: [
      'Sujungti CRUD su aiškiais statusais',
      'Suprasti paprastą „pipeline“ valdymą freelanceriui',
      'Sukurti suvestines, kurios veikia be backend’o (demo)',
    ],
    finalOutcome:
      'CRM skydelis su klientų kortelėmis, projektais ir sąskaitų / pajamų suvestine (viena valiuta, demo duomenys).',
    features: [
      'Klientai su kontaktais ir pastabomis',
      'Projektai ir statusai (pasiūlymas, vykdoma, atlikta)',
      'Priminimai (lokaliai)',
      'Pajamų santrauka pagal mėnesį',
    ],
    suggestedStack: [
      'React + TypeScript',
      'React Router',
      'Lokalus JSON eksportas / importas (backup)',
      'lucide-react ikonoms',
    ],
    cursorPrompt: `Sukurk „Mini freelancer CRM“ web aplikaciją freelanceriui.

TIKSLAS: per vieną ekraną matyti klientus, aktyvius projektus ir pinigų srautą (supaprastinta).

FUNCIONALUMAI (MVP):
- Klientai: vardas, el. paštas, tag’ai, pastabos.
- Projektai: pavadinimas, klientas, statusas, biudžetas, terminas.
- Priminimai: datomis pagrįsti įrašai (lokaliai).
- Santrauka: pajamos pagal mėnesį (iš užbaigtų projektų).

TECH: React + TypeScript, be serverio. Duomenys IndexedDB arba localStorage.

PLAN MODE:
1) Apibrėžk statusų modelį ir kaip keisis projekto būsena.
2) Pateik ekranų struktūrą: sąrašas, detalė, naujas įrašas.
3) Aprašyk kaip apskaičiuosi santrauką ir filtrus.
4) Sudaryk MVP žingsnius ir rizikų sąrašą (per sudėtinga – supaprastink).

Būtinai pridėk gerą tuščią būseną („dar nėra klientų“) ir greitus veiksmus.`,
    steps: [
      'Surašyk duomenų laukus ir validacijos taisykles.',
      'Padaryk sąrašo ir detalės išdėstymą su kortelėmis.',
      'Įgyvendink CRUD ir filtravimą pagal statusą.',
      'Pridėk pajamų santrauką su filtru pagal mėnesį.',
      'Įdėk eksportą į JSON kaip atsarginę kopiją.',
      'Poliruok mikrocopy lietuvių kalba.',
    ],
  },
  {
    id: 'portfolio-generator',
    title: 'Interaktyvus portfolio generatorius',
    shortDescription:
      'Įvesk projektus ir įgūdžius – gauk švarų portfolio išdėstymą ir eksportuojamą tekstą.',
    productType: 'creative',
    difficulty: 'vidutinis',
    duration: '1–3 savaitės',
    learningGoals: [
      'Sukurti turinio vedamą UI (ne tik placeholder’ius)',
      'Išmokti eksportuoti turinį (Markdown/HTML tekstas)',
      'Derinti tipografiją ir „brand“ jausmą be dizaino sistemos milžinės',
    ],
    finalOutcome:
      'Vieno puslapio portfolio su sekcijomis ir perjungiamais šablonais, plius eksportas.',
    features: [
      'Projektų kortelės su nuorodomis',
      'Įgūdžių žymos',
      'Kontaktų blokas',
      'Eksportas į tekstą / paprastą HTML ruošinį',
    ],
    suggestedStack: [
      'React',
      'CSS (Tailwind arba CSS moduliai)',
      'React Hook Form',
      'ZIP net nereikia – plain copy',
    ],
    cursorPrompt: `Sukurk „Portfolio generatorių“ studentams.

IDĖJA: vartotojas užpildo formą ir mato gyvą peržiūrą. Turi būti 2 vizualiniai šablonai („švarus“ ir „ryškus“).

SEKCIJOS:
- Hero su vardu ir trumpu positioning sakiniu
- Projektai (pavadinimas, aprašymas, nuorodos)
- Įgūdžiai su žymomis
- Kontaktai

FUNKCIJOS:
- Perjungimas tarp šablonų
- Eksportas: Markdown santrauka + paprastas HTML „snippet“ kopijavimui
- Lokalus saugojimas

Plan Mode prašau:
A) Apibrėžti informacijos hierarchiją.
B) Pasiūlyti komponentų skaidymą.
C) Sudaryti žingsnius šablonų stiliams ir eksportui.

Tonas: profesionalus, bet studentiškas – be corporatinių klichi.`,
    steps: [
      'Aprašyk turinio laukus ir validaciją.',
      'Sukurk preview komponentą su gyvu atnaujinimu.',
      'Įgyvendink du šablonus kaip atskirus CSS rinkinius.',
      'Pridėk kopijuoti į clipboard Markdown ir HTML.',
      'Patestuok ant ilgo teksto ir mobilaus išdėstymo.',
    ],
  },
  {
    id: 'code-review-game',
    title: 'Kodo peržiūros žaidimas',
    shortDescription:
      'Rink taškus radęs klaidas ir spręsdamas mini užduotis su paaiškinimais.',
    productType: 'game',
    difficulty: 'sunkus',
    duration: 'ilgiau',
    learningGoals: [
      'Sukurti užduočių variklį su atsakymais ir paaiškinimais',
      'Projektuoti progresiją (lengviau → sunkiau)',
      'Išmokti UX žaidimui: aiškios taisyklės, greitas grįžtamasis ryšys',
    ],
    finalOutcome:
      'Žaidimas su lygiais, taškų sistema ir „hint’ais“, veikiantis visiškai lokaliai.',
    features: [
      'Užduočių rinkiniai pagal temą (async, tipai, React state…)',
      'Teisingas / neteisingas atsakymas su paaiškinimu',
      'Taškai ir lygių atrakinimas',
      'Santrauka po sesijos',
    ],
    suggestedStack: [
      'React + TypeScript',
      'Zod (užduočių schemos)',
      'JSON užduočių bankas',
      'Vitest (jei norėsi testų)',
    ],
    cursorPrompt: `Sukurk „Kodo peržiūros žaidimą“ – edukacinį produktą, kuris moko pastebėti klaidas kode.

FORMATAS:
- Lygiai su 5–10 užduočių
- Kiekviena užduotis: kodo blokas, 3–4 pasirinkimai „kur klaida“, hint po 1 bandymo
- Taškai + streak

Turinys:
- Paruošk 3 temų paketus: TypeScript tipai, React state, asinchroninis kodas.
- Klaidos turi būti realistiškos, ne dirbtinės.

Techninis reikalavimas: užduotys saugomos kaip JSON duomenys, kad vėliau būtų lengva pridėti naujų.

Plan Mode:
1) Užduoties duomenų modelis
2) Variklio (engine) logika
3) Progresijos taisyklės
4) UI eigos: pradžia, žaidimas, pabaiga

Pridėk aiškų MVP ir „v2“ idėjas.`,
    steps: [
      'Sukurk užduoties tipą ir validatorių.',
      'Padaryk žaidimo ciklą: pasirinkimas → paaiškinimas → kitas.',
      'Implementuok taškus, streak ir atrakinamus paketus.',
      'Sukurk bent 12 realių užduočių JSON faile.',
      'Pridėk sesijos santrauką ir „pakartoti“ mygtuką.',
    ],
  },
  {
    id: 'idea-lab',
    title: 'Produkto idėjų laboratorija',
    shortDescription:
      'Idėjų lentyna su vertinimu, kategorijomis ir prioritetų matrica.',
    productType: 'products',
    difficulty: 'vidutinis',
    duration: '1–3 savaitės',
    learningGoals: [
      'Praktikuoti „from idea to criteria“ mąstymą',
      'Sukurti paprastą prioritization UX',
      'Išbandyti lentelių/filtrų dizainą be DB',
    ],
    finalOutcome:
      'Įrankis su idėjų kortelėmis, balais, kategorijomis ir prioritetų rūšiavimu.',
    features: [
      'Idėjos su pavadinimu, problema, sprendimu',
      'Balai (impact / effort arba pasirinktas modelis)',
      'Kategorijos ir žymos',
      'Prioritetų sąrašas pagal balą',
    ],
    suggestedStack: [
      'React',
      'dnd-kit arba paprastas rankinis rikiavimas (MVP)',
      'Zod schemos',
    ],
    cursorPrompt: `Sukurk „Produkto idėjų laboratoriją“.

JAUSMAS: kaip mažas „product discovery“ stalas studentams.

MVP:
- Kurti / redaguoti / trinti idėjas
- Įvertinimas: Impact (1–5) ir Effort (1–5)
- Auto skaičius: prioritetas = impact - effort (arba sava formulė, paaiškink UI)
- Filtrai pagal kategoriją
- Paieška

Duomenys lokaliai.

Plan Mode:
- Pateik PRD santrauką (1 puslapis)
- Duomenų modelį
- 8–10 UI komponentų sąrašą
- Iteracijų planą: MVP → drag&drop

Tekstai lietuviškai.`,
    steps: [
      'Nuspręsk vertinimo formulę ir ją paaiškink vartotojui.',
      'Sukurk idėjų korteles ir detalės skydelį.',
      'Pridėk filtrus ir rikiavimą.',
      'Sukurk eksportą į paprastą lentelę (CSV tekstas).',
      'Iteruok UX: mažiau laukų, daugiau aiškumo.',
    ],
  },
  {
    id: 'student-progress-map',
    title: 'Studento progreso žemėlapis',
    shortDescription:
      'Quest linija su moduliais, badge’ais ir unlock sistema – tavo mokymosi „žemėlapis“.',
    productType: 'education',
    difficulty: 'vidutinis',
    duration: '1–3 savaitės',
    learningGoals: [
      'Sukurti vizualiai aiškų kelią (path / nodes)',
      'Implementuoti unlock taisykles',
      'Sujungti progresą su „micro-rewards“',
    ],
    finalOutcome:
      'Interaktyvus žemėlapis su mazgais, užbaigimo būsenomis ir badge kolekcija.',
    features: [
      'Moduliai kaip mazgai',
      'Badge’ai už etapus',
      'Unlock seka (užbaikus A atrakini B)',
      'Progreso kortelės su aprašymais',
    ],
    suggestedStack: [
      'React',
      'SVG arba CSS grid žemėlapio išdėstymui',
      'Lokalus progreso modelis',
    ],
    cursorPrompt: `Sukurk „Studento progreso žemėlapį“ kaip edukacinį produktą.

Konceptas: mokymosi kelias kaip žaidimo žemėlapis. Vartotojas mato modulius kaip taškus su linijomis.

Reikalavimai:
- Bent 12 mazgų, sugrupuotų į 3 zonas (pvz. „Pagrindai“, „Įgyvendinimas“, „Patobulinimas“)
- Unlock: negali pradėti modulio, kol neužbaigtas prieš tai einantis (strict MVP)
- Kiekvienas mazgas turi trumpą aprašą ir 2–5 „micro tasks“
- Badge sistema: 6 badge’ai už skirtingas kombinacijas

Be backend’o.

Plan Mode prašau parengti:
1) Mazgų grafą (žingsniai kaip duomenys)
2) Unlock algoritmą
3) UI states: užrakinta, aktyvi, užbaigta
4) Test scenarijus

Pabrėžk, kad tai turi būti suprantama per 20 sekundžių.`,
    steps: [
      'Sukurk duomenų struktūrą ModuleNode ir Edge.',
      'Implementuok unlock logiką ir būsenų saugojimą.',
      'Nubraižyk žemėlapį su SVG/CSS (responsive).',
      'Pridėk badge skaičiavimus ir kolekcijos vaizdą.',
      'Poliruok animacijas (subtiliai, profesionaliai).',
    ],
  },
  {
    id: 'mini-ecom-dashboard',
    title: 'Mini e‑commerce dashboard',
    shortDescription:
      'Admin skydelis su užsakymais, prekėmis ir pardavimų statistika – kaip tikras produktas, tik demo duomenys.',
    productType: 'commerce',
    difficulty: 'sunkus',
    duration: 'ilgiau',
    learningGoals: [
      'Sukurti dashboard kompoziciją (KPI + lentelės + filtrai)',
      'Suprasti e‑com domeno objektus',
      'Įgyvendinti „seed“ duomenis ir jų filtravimą be API',
    ],
    finalOutcome:
      'Dashboard su KPI kortelėmis, užsakymų lentele, prekių kortelėmis ir filtrais.',
    features: [
      'Užsakymai su būsena ir suma',
      'Prekės su atsargomis',
      'Pardavimų statistika pagal periodą',
      'Filtrai ir paieška',
    ],
    suggestedStack: [
      'React',
      'Recharts arba paprasta custom juosta',
      'date-fns (arba paprastas Date)',
    ],
    cursorPrompt: `Sukurk „Mini e‑commerce dashboard“ parduotuvės savininkui (demo).

SEKCIJOS:
- KPI: pajamos, užsakymai, vid. čekas, grąžinimai (demo skaičiai)
- Lentelė: užsakymai (id, data, klientas, suma, statusas)
- Prekės: sąrašas su atsargomis ir „mažai atsargų“ indikatoriumi
- Mini grafikas: pardavimai per 14 dienų

Duomenys: generuok seed JSON lokaliai (100–300 įrašų pakanka demo).

Filtrai: statusas, data, paieška pagal užsakymo id.

Plan Mode:
- Apibrėžk domeno objektus
- Pasiūlyk dashboard išdėstymą
- Aprašyk KPI skaičiavimus
- Sudaryk planą lentelės našumui (virtualizacija tik jei reikia)

Tikslas – atrodyti kaip tikras administracinis produktas.`,
    steps: [
      'Sukurk seed generatorių ir tipus Order, Product, Customer (minimaliai).',
      'Padaryk KPI korteles ir pagrindinį grid išdėstymą.',
      'Implementuok užsakymų lentelę su rūšiavimu.',
      'Pridėk paprastą grafiką ir periodo filtrą.',
      'Sulygiuok mikrocopy: būsenos, tuščios lentelės, klaidos.',
    ],
  },
  {
    id: 'hackathon-team-hub',
    title: 'Hackathon komandų valdymas',
    shortDescription:
      'Komandos lenta su nariais, užduotimis, terminais ir idėjų balsavimu renginio dienai.',
    productType: 'teamwork',
    difficulty: 'vidutinis',
    duration: '1–3 savaitės',
    learningGoals: [
      'Sukurti komandos workflow realiu laiku (lokaliai)',
      'Įgyvendinti balsavimo mechaniką',
      'Valdyti laiką ir „deadline“ stresą UX būdu',
    ],
    finalOutcome:
      'Komandos hub su užduočių lenta, rolėmis, check‑in ir idėjų TOP.',
    features: [
      'Narių rolės ir kontaktai',
      'Užduotys su terminais',
      'Idėjos ir balsavimas (upvote)',
      '„Sprint“ timer / šriftinis režimas (MVP: countdown)',
    ],
    suggestedStack: [
      'React',
      'Zustand arba useReducer',
      'LocalStorage sinchronizacija tarp tab’ų (optional Stretch)',
    ],
    cursorPrompt: `Sukurk „Hackathon komandų hub“ produktą.

KONTEKSTAS: komanda 3–6 žmonės, reikia vienos vietos planui ir idėjoms.

MVP FUNKCIJOS:
- Komanda: nariai su rolėmis (dev, design, pm)
- Užduotys: board su TODO / Doing / Done
- Idėjos: kortelės su balsais (vienas balsas žmogui vienai idėjai)
- Terminai: užduočių due date ir countdown bendram „pitch“ momentui

Duomenys lokaliai. Jei multi-user realus neįmanoma be serverio – aiškiai laikyk „vieno kompiuterio“ demo ir parašyk tai UI.

Plan Mode:
1) User flows: planavimas, vykdymas, idėjų finalas
2) Duomenų modelis
3) Board komponentų struktūra
4) Rizikos (per daug funkcijų) ir kaip supaprastinsi

Tonas: energingas, bet aiškus.`,
    steps: [
      'Apibrėžk minimalius laukus ir taisykles (balsai, drag optional).',
      'Sukurk kanban išdėstymą su 3 stulpeliais.',
      'Pridėk idėjų modulį su balsų skaičiavimu.',
      'Įdėk countdown ir „focus mode“ (išjungia distrakcijas – optional).',
      'Paruošk demonstracinį scenarijų: 1 komanda, 8 užduotys, 5 idėjos.',
    ],
  },
]

export function getProjectById(id: string): QuestProject | undefined {
  return questProjects.find((p) => p.id === id)
}
