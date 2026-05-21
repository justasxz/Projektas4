import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { User, UserProfile } from '../types'
import * as storage from '../lib/storage'
import { AuthContext, type AuthContextValue, type AuthStatus } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>('loading')
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)

  const refresh = useCallback(async () => {
    const u = await storage.getCurrentUser()
    const p = await storage.getUserProfile()
    setUser(u)
    setProfile(p)
  }, [])

  useEffect(() => {
    void (async () => {
      await refresh()
      setStatus('ready')
    })()
  }, [refresh])

  const setSession = useCallback(
    (nextUser: User, nextProfile: UserProfile | null) => {
      setUser(nextUser)
      setProfile(nextProfile)
    },
    [],
  )

  const value = useMemo<AuthContextValue>(
    () => ({ status, user, profile, refresh, setSession }),
    [status, user, profile, refresh, setSession],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
