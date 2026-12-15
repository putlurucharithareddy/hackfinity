'use client'

import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export function DashboardMenuTrigger() {
  const pathname = usePathname()
  const isDashboard = pathname === '/dashboard' || pathname.startsWith('/dashboard/')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleStateChange = (event: Event) => {
      setIsOpen((event as CustomEvent<boolean>).detail)
    }

    window.addEventListener('dashboard-menu-state', handleStateChange)
    return () => window.removeEventListener('dashboard-menu-state', handleStateChange)
  }, [])

  if (!isDashboard) return null

  return (
    <button
      type="button"
      aria-label={isOpen ? 'Close dashboard navigation' : 'Open dashboard navigation'}
      aria-controls="dashboard-navigation"
      aria-expanded={isOpen}
      onClick={() => window.dispatchEvent(new CustomEvent('dashboard-menu-toggle', { detail: !isOpen }))}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {isOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
    </button>
  )
}
