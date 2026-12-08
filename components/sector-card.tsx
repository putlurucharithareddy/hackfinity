import Link from 'next/link'
import { getSectorIcon } from '@/lib/sector-icons'
import type { SectorWithCount } from '@/lib/data'

export function SectorCard({ sector }: { sector: SectorWithCount }) {
  const Icon = getSectorIcon(sector.icon)

  return (
    <Link
      href={`/problem-statements?sector=${sector.slug}`}
      className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/60 focus-visible:border-accent focus-visible:outline-none"
    >
      <div className="flex items-center justify-between">
        <span className="grid size-10 place-items-center rounded-lg bg-secondary text-accent">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <span className="text-xs font-medium text-muted-foreground">
          {sector.count} {sector.count === 1 ? 'statement' : 'statements'}
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="font-display text-base font-semibold leading-snug">{sector.name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{sector.description}</p>
      </div>
    </Link>
  )
}
