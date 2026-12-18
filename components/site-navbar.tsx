import Image from 'next/image'
import Link from 'next/link'
import { LogOut } from 'lucide-react'
import type { ReactNode } from 'react'
import { signOut } from '@/app/auth/actions'
import { MobileNav } from '@/components/mobile-nav'
import { PRIMARY_NAV_LINKS } from '@/lib/constants'
import { getCurrentUserProfile } from '@/lib/data'

const linkClass = 'transition-colors hover:text-foreground focus-visible:text-foreground'
const ghostButtonClass =
  'inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary'
const primaryButtonClass =
  'inline-flex h-10 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90'

export async function SiteNavbar() {
  const session = await getCurrentUserProfile()
  const isSuperAdmin = session?.profile?.role === 'super_admin'

  const authActions: ReactNode = session ? (
    <>
      <Link href={isSuperAdmin ? '/super-admin/dashboard' : '/dashboard'} className={ghostButtonClass}>
        Dashboard
      </Link>
      {isSuperAdmin && (
        <Link href="/super-admin/dashboard" className={ghostButtonClass}>
          Admin
        </Link>
      )}
      <form action={signOut}>
        <button type="submit" className={primaryButtonClass}>
          Sign out
        </button>
      </form>
    </>
  ) : (
    <>
      <Link href="/login" className={ghostButtonClass}>
        Log in
      </Link>
      <Link href="/sign-up" className={primaryButtonClass}>
        Sign up
      </Link>
    </>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="HACKFINITY home">
            <Image
              src="/images/team-logo.jpeg"
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-full"
            />
            <span className="font-display text-lg font-bold tracking-tight">HACKFINITY</span>
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-muted-foreground lg:flex">
          {PRIMARY_NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">{authActions}</div>

        <MobileNav
          signedIn={Boolean(session)}
          displayName={session?.profile?.full_name || session?.user.email || 'Account'}
          email={session?.user.email ?? ''}
          role={session?.profile?.role ?? 'student'}
          organizerStatus={session?.profile?.organizer_status ?? null}
          avatarUrl={session?.profile?.avatar_url ?? null}
          dashboardHref={isSuperAdmin ? '/super-admin/dashboard' : '/dashboard'}
          signOutAction={
            <form action={signOut}>
              <button
                type="submit"
                className="flex min-h-12 w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <LogOut aria-hidden="true" className="size-5 shrink-0" />
                Sign out
              </button>
            </form>
          }
          loginActions={authActions}
        />
      </div>
    </header>
  )
}
