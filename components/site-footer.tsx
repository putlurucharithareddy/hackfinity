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
            Hackathons, competitions and opportunities for students and organizers.
          </p>
          <section aria-label="Team credit" className="flex flex-col gap-3 border-t border-border pt-4">
            <p className="text-sm font-medium text-foreground">
              Created by <span className="font-semibold text-accent">INFINITY CODERS</span>
            </p>
            <div className="flex flex-col gap-2">
              <h2 className="text-sm font-semibold text-foreground">Administrators:</h2>
              <ul className="flex flex-col gap-1 text-sm leading-relaxed text-muted-foreground">
                <li>PUTLURU CHARITHA REDDY</li>
                <li>MEDA NAGA JASHWANTH</li>
                <li>GOLLA PRABHANJAN</li>
              </ul>
            </div>
          </section>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <nav aria-label="Company" className="flex flex-col gap-3 text-sm text-muted-foreground">
            <h2 className="text-sm font-semibold text-foreground">Company</h2>
            <Link href="/about" className="hover:text-foreground">About Us</Link>
            <Link href="/contact" className="hover:text-foreground">Contact &amp; Support</Link>
            <Link href="/faq" className="hover:text-foreground">FAQ</Link>
          </nav>
          <nav aria-label="Legal" className="flex flex-col gap-3 text-sm text-muted-foreground">
            <h2 className="text-sm font-semibold text-foreground">Legal</h2>
            <Link href="/privacy-policy" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms &amp; Conditions</Link>
          </nav>
          <nav aria-label="Explore HACKFINITY" className="flex flex-col gap-3 text-sm text-muted-foreground">
            <h2 className="text-sm font-semibold text-foreground">Explore</h2>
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
      </div>
    </footer>
  )
}
