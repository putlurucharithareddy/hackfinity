'use client'

import { Home, LogOut, Settings2, UserRound } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { signOut } from '@/app/auth/actions'

const links = [
  { href: '/dashboard', label: 'Home', icon: Home, exact: true },
  { href: '/dashboard/profile', label: 'Profile', icon: UserRound, exact: false },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings2, exact: false },
] as const

function DashboardLinks({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <>
      <nav aria-label="Dashboard" className="flex flex-col gap-1">
        {links.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              onClick={onNavigate}
              className={`inline-flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                active ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>
      <form action={signOut}>
        <button
          type="submit"
          className="inline-flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <LogOut aria-hidden="true" className="size-4 shrink-0" />
          Logout
        </button>
      </form>
    </>
  )
}

export function DashboardNavigation({ children, role }: { children: ReactNode; role: string }) {
  const pathname = usePathname()
  const roleLabel = role.replaceAll('_', ' ')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleToggle = (event: Event) => {
      setIsOpen((event as CustomEvent<boolean>).detail)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('dashboard-menu-toggle', handleToggle)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('dashboard-menu-toggle', handleToggle)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    setIsOpen(false)
    window.dispatchEvent(new CustomEvent('dashboard-menu-state', { detail: false }))
  }, [pathname])

  function closeMenu() {
    setIsOpen(false)
    window.dispatchEvent(new CustomEvent('dashboard-menu-state', { detail: false }))
  }

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-5 px-4 py-6 sm:px-6 md:flex-row md:gap-8 md:py-8">
      <button
        type="button"
        aria-label="Close dashboard navigation"
        tabIndex={isOpen ? 0 : -1}
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-background/75 backdrop-blur-sm transition-opacity duration-300 md:hidden ${isOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
      />
      <aside
        id="dashboard-navigation"
        aria-label="Dashboard navigation drawer"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-y-16 left-0 z-50 flex w-72 flex-col gap-5 overflow-y-auto border-r border-border bg-card p-5 shadow-2xl shadow-primary/10 transition-transform duration-300 ease-out md:sticky md:top-24 md:inset-y-auto md:z-auto md:h-fit md:max-h-[calc(100dvh-7rem)] md:shrink-0 md:rounded-2xl md:border md:shadow-lg ${
          isOpen ? 'translate-x-0 md:w-60 md:translate-x-0' : '-translate-x-full md:w-0 md:-translate-x-full md:overflow-hidden md:border-transparent md:p-0 md:opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-3 py-2">
          <p className="font-display text-lg font-semibold">Your space</p>
          <p className="text-xs capitalize text-muted-foreground">{roleLabel} account</p>
        </div>
        <DashboardLinks pathname={pathname} onNavigate={closeMenu} />
        <Link
          href="/"
          onClick={closeMenu}
          className="mt-auto rounded-xl border border-border px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          Back to website home
        </Link>
      </aside>

      <section aria-label="Dashboard content" className="min-w-0 flex-1">{children}</section>
    </div>
  )
}
