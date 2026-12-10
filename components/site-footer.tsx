import Image from 'next/image'
import Link from 'next/link'
import { PRIMARY_NAV_LINKS } from '@/lib/constants'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-sm flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <Image src="/images/team-logo.jpeg" alt="" width={40} height={40} className="size-10 rounded-full" />
            <p className="font-display text-lg font-bold tracking-tight">HACKFINITY</p>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Hackathons, competitions and curated problem statements for students and organizers.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
          {PRIMARY_NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-foreground">
              {link.label}
            </Link>
          ))}
          <Link href="/sign-up?type=organizer" className="hover:text-foreground">
            Host an event
          </Link>
          <Link href="/super-admin/login" className="hover:text-foreground">
            Super admin
          </Link>
        </nav>
      </div>
    </footer>
  )
}
