'use client'

import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { useDashboardMenu } from '@/components/dashboard/dashboard-menu-context'

export function DashboardMenuTrigger() {
  const pathname = usePathname()
  const isDashboard = pathname === '/dashboard' || pathname.startsWith('/dashboard/')
  const { isOpen, setIsOpen, toggleMenu } = useDashboardMenu()

  useEffect(() => {
    if (!isDashboard) setIsOpen(false)
  }, [isDashboard, setIsOpen])

  if (!isDashboard) return null

  return (
    <button
      type="button"
      aria-label={isOpen ? 'Close dashboard navigation' : 'Open dashboard navigation'}
      aria-controls="dashboard-navigation"
      aria-expanded={isOpen}
      onClick={toggleMenu}
      className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {isOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
    </button>
  )
}
