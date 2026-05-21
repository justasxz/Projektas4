import { useMemo, type ReactNode } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function ProtectedRoute({ children }: { children?: ReactNode }) {
  const { status, user, profile } = useAuth()
  const location = useLocation()

  const element = useMemo(() => {
    if (status === 'loading') {
      return (
        <div className="flex min-h-[50vh] items-center justify-center text-lab-muted">
          Kraunama laboratorija…
        </div>
      )
    }

    if (!user) {
      return <Navigate to="/login" replace state={{ from: location }} />
    }

    const done = profile?.completedOnboarding
    const onOnboarding = location.pathname === '/onboarding'

    if (!done && !onOnboarding) {
      return <Navigate to="/onboarding" replace />
    }

    if (done && onOnboarding) {
      return <Navigate to="/dashboard" replace />
    }

    return children ? <>{children}</> : <Outlet />
  }, [status, user, profile?.completedOnboarding, location, children])

  return element
}
