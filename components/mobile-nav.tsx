'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useId, useState, type ReactNode } from 'react'
import type { NavLink } from '@/lib/constants'

export function MobileNav({ links, authActions }: { links: NavLink[]; authActions: ReactNode }) {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((value) => !value)}
        className="grid size-10 place-items-center rounded-full border border-border text-foreground"
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-16 border-b border-border bg-background px-4 py-6 shadow-lg sm:px-6"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-wrap gap-3" onClick={() => setOpen(false)}>{authActions}</div>
        </div>
      )}
    </div>
  )
}
