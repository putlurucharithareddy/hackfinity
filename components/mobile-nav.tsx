'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

const menuLinks = [
  { href: '/', label: 'Home' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/dashboard/profile', label: 'Profile' },
  { href: '/dashboard/settings', label: 'Settings' },
  { href: '/events', label: 'Events' },
  { href: '/hackathons', label: 'Hackathons' },
  { href: '/aptitude-test', label: 'Aptitude Test' },
]

export function MobileNav({
  signedIn,
  displayName,
  email,
  role,
  dashboardHref,
  signOutAction,
  loginActions,
}: {
  signedIn: boolean
  displayName: string
  email: string
  role: string
  dashboardHref: string
  signOutAction: ReactNode
  loginActions: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setOpen(false)
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? 'Close menu' : 'Open navigation menu'}
        onClick={() => setOpen((value) => !value)}
        className="grid size-10 place-items-center rounded-full border border-border bg-card text-foreground transition-all hover:border-primary/50 hover:bg-secondary hover:shadow-[0_0_16px_var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      {open && (
        <div
          id={menuId}
          className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl"
        >
          {signedIn && (
            <div className="flex flex-col gap-1 border-b border-border bg-card px-5 py-4">
              <span className="truncate font-medium">{displayName}</span>
              <span className="truncate text-sm text-muted-foreground">{email}</span>
              <span className="mt-2 w-fit rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium capitalize text-primary">
                {role.replaceAll('_', ' ')}
              </span>
            </div>
          )}

          <nav aria-label="Menu" className="flex flex-col gap-1 p-2">
            {menuLinks.map((link) => {
              const href = !signedIn && ['/dashboard', '/dashboard/profile', '/dashboard/settings'].includes(link.href)
                ? '/login'
                : link.href === '/dashboard'
                  ? dashboardHref
                  : link.href

              return (
                <Link
                  key={link.label}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:bg-secondary focus-visible:text-foreground focus-visible:outline-none"
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex flex-col gap-2 border-t border-border p-4">
            {signedIn ? (
              <div onClick={() => setOpen(false)}>{signOutAction}</div>
            ) : (
              <div className="flex gap-2" onClick={() => setOpen(false)}>{loginActions}</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
