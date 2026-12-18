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
  avatarUrl,
  mobile,
  college,
  teamName,
  dashboardHref,
  signOutAction,
  loginActions,
}: {
  signedIn: boolean
  displayName: string
  email: string
  role: string
  avatarUrl: string | null
  mobile: string | null
  college: string | null
  teamName: string | null
  dashboardHref: string
  signOutAction: ReactNode
  loginActions: ReactNode
}) {
  const [open, setOpen] = useState(false)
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
  const profileDetails = [
    mobile ? { label: 'Mobile', value: mobile } : null,
    college ? { label: 'College', value: college } : null,
    teamName ? { label: 'Team', value: teamName } : null,
  ].filter((detail): detail is { label: string; value: string } => detail !== null)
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
            <Link
              href="/dashboard/profile"
              onClick={() => setOpen(false)}
              aria-label={`View profile for ${displayName}`}
              className="flex flex-col gap-4 border-b border-border bg-card px-5 py-5 transition-colors hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:flex-row sm:items-center"
            >
              <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full border border-primary/30 bg-primary/15 text-lg font-semibold text-primary">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="" className="size-full object-cover" />
                ) : (
                  <span aria-hidden="true">{initials || 'U'}</span>
                )}
              </span>
              <span className="flex min-w-0 flex-col gap-1.5">
                <span className="truncate font-semibold text-foreground">{displayName}</span>
                <span className="truncate text-sm text-muted-foreground">{email}</span>
                <span className="mt-1 w-fit rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  {roleLabel}
                </span>
                {profileDetails.length > 0 && (
                  <span className="flex flex-col gap-1 pt-1 text-xs text-muted-foreground">
                    {profileDetails.map((detail) => (
                      <span key={detail.label} className="flex min-w-0 gap-1.5">
                        <span className="shrink-0">{detail.label}:</span>
                        <span className="truncate">{detail.value}</span>
                      </span>
                    ))}
                  </span>
                )}
              </span>
            </Link>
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
