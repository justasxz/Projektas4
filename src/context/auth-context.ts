import { createContext } from 'react'
import type { User, UserProfile } from '../types'

export type AuthStatus = 'loading' | 'ready'

export type AuthContextValue = {
  status: AuthStatus
  user: User | null
  profile: UserProfile | null
  refresh: () => Promise<void>
  setSession: (user: User, profile: UserProfile | null) => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
)
