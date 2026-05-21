# Cursor Quest Lab

Interaktyvi, quest stiliaus **vietinė** žiniatinklio aplikacija, parodanti pažengusiems studentams, kokius „tikro produkto“ tipo projektus galima kurti naudojant **Cursor**. Visi duomenys saugomi tik naršyklėje (IndexedDB per `localForage`) – serverio ar duomenų bazės nėra.

## Idėja

Studentas prisijungia prie laboratorijos, naršo projektų galeriją, atidaro konkrečią misiją, kopijuoja paruoštą **Cursor Plan Mode** užuominą, žymi žingsnius ir renka simbolinį progresą bei ženkliukus. Dizainas – šiltas „mokymosi akademijos“ stilius, ne klasikinis AI SaaS.

## Įdiegimas

```bash
npm install
```

## Paleidimas

```bash
npm run dev
```

Vite parodys lokalinį adresą (paprastai `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Puslapiai

| Kelias | Aprašymas |
|--------|-----------|
| `/login` | Prisijungimas (lokali demo paskyra) |
| `/register` | Registracija → automatinis peradresavimas į onboarding |
| `/onboarding` | Patirties lygis ir interesai (saugoma lokaliai) |
| `/dashboard` | Suvestinė, statistika, rekomendacijos, dienos iššūkis |
| `/projects` | Projektų galerija su filtrais |
| `/projects/:id` | Projekto detalės, promptas, žingsniai |
| `/progress` | Quest istorija ir ženkliukai |
| `/saved` | Išsaugoti promptai |
| `/about` | Trumpas gidas apie Cursor naudojimą mokymuisi |

Pagrindiniai maršrutai (dashboard, projektai, progresas, išsaugota, onboarding) prieinami tik prisijungus. Neprisijungus vartotojas nukreipiamas į `/login`.

## Technologijos

- React 19 + TypeScript + Vite  
- React Router  
- Tailwind CSS v4 (`@tailwindcss/vite`)  
- localForage  
- React Hook Form + Zod  
- lucide-react  
- nanoid  

## Svarbi pastaba apie autentifikaciją

**Tai nėra tikra saugi autentifikacija.** Prisijungimo duomenys laikomi lokaliai, demonstraciniais tikslais. Nenaudokite tikrų slaptažodžių ir nesitikėkite, kad paskyra „egzistuoja“ už šio naršyklės profilio ribų.

## Struktūra

- `src/components/` – UI ir maketai  
- `src/pages/` – puslapiai  
- `src/lib/` – saugojimas (`storage.ts`) ir skaičiavimai  
- `src/data/` – quest projektų turinys  
- `src/types/` – TypeScript tipai  
- `src/hooks/` – `useAuth`, `useUserProgress`  

---

Projektas sukurtas edukaciniais tikslais kaip „Cursor Quest Lab“ demo.
