'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

type CodingProgressValue = {
  solvedIds: ReadonlySet<string>
  markSolved: (id: string) => void
}

const CodingProgressContext = createContext<CodingProgressValue | null>(null)

export function CodingProgressProvider({ children }: { children: ReactNode }) {
  const [solvedIds, setSolvedIds] = useState<ReadonlySet<string>>(() => new Set())

  const markSolved = useCallback((id: string) => {
    setSolvedIds((previous) => {
      if (previous.has(id)) return previous
      const next = new Set(previous)
      next.add(id)
      return next
    })
  }, [])

  const value = useMemo(() => ({ solvedIds, markSolved }), [solvedIds, markSolved])

  return <CodingProgressContext.Provider value={value}>{children}</CodingProgressContext.Provider>
}

export function useCodingProgress() {
  const context = useContext(CodingProgressContext)
  if (!context) throw new Error('useCodingProgress must be used inside CodingProgressProvider')
  return context
}
