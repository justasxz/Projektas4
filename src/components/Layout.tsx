import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'

export function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden
      >
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-blue-100/35 blur-3xl" />
        <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-emerald-100/20 blur-3xl" />
      </div>

      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-6 md:py-12">
        <Outlet />
      </main>
      <footer className="border-t border-lab-line/60 bg-white/60 py-8 text-center backdrop-blur-md">
        <p className="text-xs text-lab-muted">
          <span className="font-display text-sm text-lab-ink">Cursor Quest Lab</span>
          {' · '}
          edukacinis demo · © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  )
}
