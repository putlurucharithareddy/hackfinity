'use client'

import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

type DashboardMenuContextValue = {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  toggleMenu: () => void
}

const DashboardMenuContext = createContext<DashboardMenuContextValue | null>(null)

export function DashboardMenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <DashboardMenuContext.Provider value={{ isOpen, setIsOpen, toggleMenu: () => setIsOpen((open) => !open) }}>
      {children}
    </DashboardMenuContext.Provider>
  )
}

export function useDashboardMenu() {
  const context = useContext(DashboardMenuContext)
  if (!context) throw new Error('useDashboardMenu must be used within DashboardMenuProvider')
  return context
}
