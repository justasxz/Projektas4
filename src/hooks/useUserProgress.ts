import { useCallback, useEffect, useState } from 'react'
import type { UserProgress } from '../types'
import * as storage from '../lib/storage'
import { useAuth } from './useAuth'

export function useUserProgress() {
  const { user } = useAuth()
  const [progress, setProgress] = useState<UserProgress | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    ;(async () => {
      if (!user) {
        if (!cancelled) {
          setProgress(null)
          setLoading(false)
        }
        return
      }

      if (!cancelled) setLoading(true)
      const p = await storage.getProgress()
      if (!cancelled) {
        setProgress(p)
        setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [user])

  const reload = useCallback(async () => {
    if (!user) {
      setProgress(null)
      setLoading(false)
      return
    }
    setLoading(true)
    const p = await storage.getProgress()
    setProgress(p)
    setLoading(false)
  }, [user])

  return { progress, loading, reload }
}
