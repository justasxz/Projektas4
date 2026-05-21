import { NavLink } from 'react-router-dom'
import {
  BookOpen,
  ClipboardList,
  Compass,
  Home,
  LayoutGrid,
  LogIn,
  LogOut,
  Sparkles,
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import * as storage from '../lib/storage'

const linkBase =
  'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition duration-200'

const active =
  'bg-lab-primary text-white shadow-md shadow-blue-900/15'
const idle =
  'text-lab-ink hover:bg-blue-50 hover:text-lab-primary'

export function Navbar() {
  const { user, profile, refresh } = useAuth()
  const authed = Boolean(user && profile?.completedOnboarding)

  async function handleLogout() {
    await storage.logoutUser()
    await refresh()
  }

  return (
    <header className="sticky top-0 z-50 border-b border-lab-line/70 bg-white/85 shadow-sm shadow-blue-900/5 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-3.5 md:flex-row md:items-center md:justify-between md:px-6">
        <NavLink to={authed ? '/dashboard' : '/'} className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 text-lab-primary shadow-inner ring-1 ring-blue-200/60 transition group-hover:scale-105">
            <Sparkles className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <p className="font-display text-lg leading-none text-lab-ink">
              Cursor Quest Lab
            </p>
            <p className="mt-1 text-xs text-lab-muted">
              Interaktyvus quest demo pažengusiems studentams
            </p>
          </div>
        </NavLink>

        <nav className="flex flex-wrap items-center gap-1.5">
          {authed ? (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? active : idle}`
                }
              >
                <Home className="h-4 w-4" aria-hidden />
                Pagrindinis
              </NavLink>
              <NavLink
                to="/projects"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? active : idle}`
                }
              >
                <LayoutGrid className="h-4 w-4" aria-hidden />
                Projektai
              </NavLink>
              <NavLink
                to="/progress"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? active : idle}`
                }
              >
                <Compass className="h-4 w-4" aria-hidden />
                Progresas
              </NavLink>
              <NavLink
                to="/saved"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? active : idle}`
                }
              >
                <ClipboardList className="h-4 w-4" aria-hidden />
                Išsaugota
              </NavLink>
            </>
          ) : null}

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? active : idle}`
            }
          >
            <BookOpen className="h-4 w-4" aria-hidden />
            Apie Cursor
          </NavLink>

          {!authed ? (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? active : idle}`
              }
            >
              <LogIn className="h-4 w-4" aria-hidden />
              Prisijungimas
            </NavLink>
          ) : (
            <div className="ml-1 flex items-center gap-2 border-l border-lab-line/80 pl-3">
              <span className="hidden max-w-[120px] truncate text-xs font-medium text-lab-muted md:inline">
                {user?.name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className={`${linkBase} border border-lab-line bg-white text-lab-ink hover:border-red-200 hover:bg-red-50 hover:text-red-900`}
              >
                <LogOut className="h-4 w-4" aria-hidden />
                Atsijungti
              </button>
            </div>
          )}
        </nav>
      </div>
      {authed ? (
        <div className="border-t border-blue-200/50 bg-gradient-to-r from-blue-50/90 via-blue-50/70 to-emerald-50/40">
          <p className="mx-auto max-w-6xl px-4 py-2 text-xl leading-5 opacity-50 text-blue-950 md:px-6">
            <strong>Demo režimas:</strong> paskyra ir duomenys saugomi tik šiame
            naršyklėje. Tai nėra tikra saugi autentifikacija ir netinka
            slaptoms paskyroms.
          </p>
        </div>
      ) : null}
    </header>
  )
}
