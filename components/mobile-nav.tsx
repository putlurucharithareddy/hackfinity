'use client'

import {
  Brain,
  CalendarDays,
  Code2,
  House,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Trophy,
  UserRound,
  X,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { createPortal } from 'react-dom'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

const menuLinks = [
  { href: '/', label: 'Home', icon: House },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, authenticated: true },
  { href: '/events', label: 'Events', icon: CalendarDays },
  { href: '/hackathons', label: 'Hackathons', icon: Trophy },
  { href: '/aptitude-test', label: 'Aptitude Test', icon: Brain },
  { href: '/coding-challenges', label: 'Code Practice', icon: Code2 },
  { href: '/dashboard/profile', label: 'Profile', icon: UserRound, authenticated: true },
]

export function MobileNav({
  signedIn,
  displayName,
  email,
  role,
  organizerStatus,
  avatarUrl,
  dashboardHref,
  signOutAction,
  loginActions,
}: {
  signedIn: boolean
  displayName: string
  email: string
  role: string
  organizerStatus: string | null
  avatarUrl: string | null
  dashboardHref: string
  signOutAction: ReactNode
  loginActions: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const menuId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
  const roleLabel = role === 'super_admin'
    ? 'Super Admin'
    : role === 'organizer'
      ? 'Organizer'
      : 'Student'
  const statusLabel = role === 'organizer' && organizerStatus
    ? organizerStatus === 'approved'
      ? 'Active'
      : organizerStatus.charAt(0).toUpperCase() + organizerStatus.slice(1)
    : 'Active'

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      triggerRef.current?.focus()
    }
  }, [open])

  function closeMenu() {
    setOpen(false)
  }

  return (
    <div className="flex shrink-0 items-center gap-2">
      {signedIn && (
        <Link
          href="/dashboard/profile"
          aria-label={`View profile for ${displayName}`}
          className="hidden size-10 place-items-center overflow-hidden rounded-full border border-primary/30 bg-primary/15 text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:grid"
        >
          {avatarUrl ? (
            <img src={avatarUrl} alt="" className="size-full object-cover" />
          ) : (
            <span aria-hidden="true">{initials || 'U'}</span>
          )}
        </Link>
      )}
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setOpen((value) => !value)}
        className={`size-10 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
          signedIn ? 'grid' : 'grid lg:hidden'
        }`}
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      {mounted && createPortal(
        <div
          aria-hidden={!open}
          inert={!open}
          className={`fixed inset-0 z-[60] transition-opacity duration-300 motion-reduce:transition-none ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
        >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className="absolute inset-0 cursor-default bg-background/75 backdrop-blur-sm"
        />

        <aside
          id={menuId}
          role="dialog"
          aria-modal="true"
          aria-label="HACKFINITY navigation"
          className={`absolute inset-y-0 right-0 z-10 flex h-dvh w-full max-w-md flex-col border-l border-border bg-background text-foreground shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <header className="flex h-20 shrink-0 items-center justify-between border-b border-border px-5 sm:px-7">
            <Link href="/" onClick={closeMenu} className="flex min-w-0 items-center gap-3" aria-label="HACKFINITY home">
              <Image
                src="/images/team-logo.jpeg"
                alt=""
                width={40}
                height={40}
                className="size-10 rounded-full"
              />
              <span className="flex min-w-0 flex-col">
                <span className="font-display text-lg font-bold tracking-tight">HACKFINITY</span>
                <span className="text-[10px] font-medium tracking-[0.18em] text-muted-foreground">INFINITY CODERS</span>
              </span>
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
              className="grid size-10 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </header>

          <nav aria-label="Main menu" className="flex flex-1 flex-col gap-2 overflow-y-auto px-4 py-6 sm:px-6">
            {menuLinks
              .filter((link) => signedIn || !('authenticated' in link))
              .map((link) => {
                const href = link.href === '/dashboard' ? dashboardHref : link.href
                const isActive = href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
                const Icon = link.icon

                return (
                  <Link
                    key={link.href}
                    href={href}
                    onClick={closeMenu}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-12 items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${isActive ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                )
              })}

          </nav>

          <footer className="shrink-0 border-t border-border bg-card/70 px-4 py-5 sm:px-6 sm:py-6">
            {signedIn ? (
              <>
                <div className="flex items-center gap-3">
                <Link
                  href="/dashboard/profile"
                  onClick={closeMenu}
                  aria-label={`View profile for ${displayName}`}
                  className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-primary/30 bg-primary/15 text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="" className="size-full object-cover" />
                  ) : (
                    <span aria-hidden="true">{initials || 'U'}</span>
                  )}
                </Link>
                <Link
                  href="/dashboard/profile"
                  onClick={closeMenu}
                  className="flex min-w-0 flex-1 flex-col gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="truncate text-sm font-semibold text-foreground">{displayName}</span>
                  <span className="truncate text-xs text-muted-foreground">{email}</span>
                  <span className="truncate text-xs font-medium text-primary">{roleLabel} · {statusLabel}</span>
                </Link>
                <Link
                  href="/dashboard/settings"
                  onClick={closeMenu}
                  aria-label="Settings"
                  className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Settings aria-hidden="true" className="size-5" />
                </Link>
              </div>
                <div className="mt-4" onClick={closeMenu}>
                  {signOutAction}
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-2" onClick={closeMenu}>
                {loginActions}
              </div>
            )}
          </footer>
        </aside>
        </div>,
        document.body,
      )}
    </div>
  )
}
