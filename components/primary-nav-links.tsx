'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PRIMARY_NAV_LINKS } from '@/lib/constants'

const linkClass = 'transition-colors hover:text-foreground focus-visible:text-foreground'

export function PrimaryNavLinks() {
  const pathname = usePathname()

  return PRIMARY_NAV_LINKS.map((link) => {
    const isActive = link.href === '/' ? pathname === '/' : pathname === link.href || pathname.startsWith(`${link.href}/`)

    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={isActive ? 'page' : undefined}
        className={`${linkClass} ${isActive ? 'text-foreground' : ''}`}
      >
        {link.label}
      </Link>
    )
  })
}
