---
name: self-healing-loop
description: >-
  Runs an autonomous fix-verify loop: execute tests/build/lint, parse failures,
  patch code, re-run until green. Use when the user asks for self-healing,
  autonominis klaidų taisymas, fix until tests pass, run tests in a loop,
  or wants the agent to work without supervision until CI is green.
---

# Autonominis klaidų taisymo ciklas (Self-Healing Loop)

Tai ne šiaip komandos paleidimas terminale. Tai įgūdis, leidžiantis AI pačiam suktis uždarame cikle be vartotojo priežiūros.

**Nauda:** Vartotojas gali atsitraukti — agentas paleidžia testus → randa klaidą → pataiso kodą → vėl paleidžia testus → analizuoja naujus logus → vėl taiso. Kartojama tol, kol visi tikrinimai tampa „žali“.

## Kada pradėti

Pradėk ciklą, kai vartotojas aiškiai prašo autonominio taisymo arba nurodo „kol viskas žalia“. Prieš ciklą:

1. Patvirtink, kad yra ką vykdyti (testai, `build`, `lint` arba projekto CI komanda).
2. Jei komandų nėra — greitai surask: `package.json` scripts, `Makefile`, `pyproject.toml`, `Cargo.toml`, `.github/workflows/`.
3. Nustatyk **tikslinę komandą** (pvz. `npm test`, `npm run build`, `npm run lint`) ir **sekundinę** (jei yra), bet ne daugiau nei 2–3 komandos vienu metu.

## Ciklo taisyklės (privalomos)

- **Neklausk vartotojo tarp iteracijų**, nebent pasiektas sustojimo sąlyga (žemiau).
- **Viena klaida per iteraciją** — pataisyk labiausiai blokuojančią (pirmą compile/test failure), ne viską iš karto.
- **Minimalus diff** — tik tai, kas reikalinga dabartinei klaidai; ne refaktoriuok „proga“.
- **Niekada nekeisk** CI workflow / testų konfigūracijos tik tam, kad testai „praeitų“.
- **Nekomituok ir nepushink**, nebent vartotojas aiškiai paprašė.
- Po kiekvienos shell komandos: trumpa optimizacijos ir saugumo patikra (secrets, input validation, auth).

## Iteracijos algoritmas

Kopijuok ir atnaujink progresą kiekvienoje iteracijoje:

```
Self-Healing Loop
- Iteracija: N / max 15
- Komanda: <dabartinė>
- Būsena: 🔴 raudona | 🟡 dalinė | 🟢 žalia
- Paskutinė klaida: <1 eilutė santraukos>
```

### 1. Paleisti

```bash
<target-command>
```

Naudok pakankamą `block_until_ms` ilgą komandoms. Jei komanda vis dar veikia — `Await` arba pakartotinis statuso skaitymas, ne naujas dubliuotas paleidimas.

### 2. Analizuoti

- Jei exit code 0 ir nėra failure žinučių → **🟢 žalia** — pereik prie sekundinės komandos arba baik.
- Jei klaida:
  - Ištrauk **pirmą root cause** (failas, eilutė, klaidos tipas).
  - Ignoruok triukšmą (dešimtys cascade klaidų iš vienos priežasties).
  - Perskaityk tik reikalingus failus — ne visą repo.

### 3. Taisyti

- Pataisyk kodą pagal klaidos pranešimą.
- Jei klaida neaiški — vienas tikslinis diagnostikos žingsnis (pvz. `tsc --noEmit`, vienas test failas), tada taisymas.
- Po pataisymo: `ReadLints` paveiktiems failams, jei prieinama.

### 4. Pakartoti

Grįžk į **1. Paleisti** su ta pačia komanda, kol žalia arba sustojimo sąlyga.

## Sėkmės kriterijai (🟢 žalia)

Visi vartotojo nurodyti (arba aptikti) tikrinimai praeina be klaidų:

| Prioritetas | Tipinė komanda | Kada naudoti |
|-------------|----------------|--------------|
| Testai | `npm test`, `pytest`, `cargo test` | Jei yra testų script |
| Build | `npm run build`, `go build` | Typecheck + bundle |
| Lint | `npm run lint`, `ruff check` | Jei testų nėra |

Šiame projekte (jei nėra `test` script): **`npm run build`** ir **`npm run lint`** kaip tikslinės komandos.

## Sustojimo sąlygos (privaloma sustoti ir pranešti)

Sustok ir informuok vartotoją, jei:

1. **15 iteracijų** pasiekta be 🟢.
2. **Ta pati klaida** kartojasi 3 iteracijas iš eilės (stagnacija).
3. Reikia **slapto rakto, login, mokamo API** ar rankinio veiksmo.
4. Klaida **ne šio PR / užduoties scope** — reikia architektūrinio sprendimo.
5. Pataisymas reikalautų **CI/workflow/testų išjungimo** ar testų ištrynimo.
6. **Flaky** testas (praeina/krenta be kodo pakeitimų) — ne „taisyk“ atsitiktinai.

## Baigiamoji ataskaita

Kai 🟢 arba sustojai:

```markdown
## Self-Healing Loop — rezultatas

**Būsena:** 🟢 Sėkmė | 🟡 Dalinė | 🔴 Sustabdyta

**Iteracijos:** N

**Komandos:** `...` → rezultatas

**Pataisymai:** trumpas sąrašas (failai + kas pakeista)

**Likęs darbas:** (jei yra) kas reikalauja žmogaus

**Pastaba:** ar buvo saugumo / optimizacijos pataisymų
```

## Pavyzdys (trumpas)

**Vartotojas:** „Paleisk self-healing loop kol build žalias.“

1. `npm run build` → TS klaida `src/App.tsx:42`
2. Pataisyti tipą → `npm run build` → 🟢
3. `npm run lint` → eslint klaida → pataisyti → 🟢
4. Baigti ataskaita; neklausti tarp žingsnių.

## Ko vengti

- Begaliniai `npm install` / dependency šuoliai be aiškios priežasties
- Plataus refaktoringo vietoj tikslinės klaidos
- `--no-verify`, `--force`, testų skip flagų „kad praeitų“
- Daugybės lygiagrečių shell sesijų tos pačios komandos
