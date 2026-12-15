'use client'

import { Home, Settings2, UserRound } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

const links = [
  { href: '/dashboard', label: 'Home', icon: Home, exact: true },
  { href: '/dashboard/profile', label: 'Profile', icon: UserRound, exact: false },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings2, exact: false },
] as const

function DashboardLinks({ pathname, mobile = false }: { pathname: string; mobile?: boolean }) {
  return (
    <nav aria-label="Dashboard" className={mobile ? 'flex min-w-max gap-2' : 'flex flex-col gap-1'}>
      {links.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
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
  )
}

export function DashboardNavigation({ children, role }: { children: ReactNode; role: string }) {
  const pathname = usePathname()
  const roleLabel = role.replaceAll('_', ' ')

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-5 px-4 py-6 sm:px-6 md:flex-row md:gap-8 md:py-8">
      <aside className="hidden w-60 shrink-0 md:block">
        <div className="sticky top-24 flex flex-col gap-5 rounded-2xl border border-border bg-card p-4">
          <div className="flex flex-col gap-1 px-3 py-2">
            <p className="font-display text-lg font-semibold">Your space</p>
            <p className="text-xs capitalize text-muted-foreground">{roleLabel} account</p>
          </div>
          <DashboardLinks pathname={pathname} />
          <Link
            href="/"
            className="mt-2 rounded-xl border border-border px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            Back to website home
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <div className="overflow-x-auto rounded-2xl border border-border bg-card p-2 md:hidden">
          <DashboardLinks pathname={pathname} mobile />
        </div>
        <section aria-label="Dashboard content" className="min-w-0 flex-1">{children}</section>
      </div>
    </div>
  )
}
