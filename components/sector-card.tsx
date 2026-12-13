import Link from 'next/link'
import { getSectorIcon } from '@/lib/sector-icons'
import type { SectorWithEventCount } from '@/lib/data'

export function SectorCard({ sector }: { sector: SectorWithEventCount }) {
  const Icon = getSectorIcon(sector.icon)

  return (
    <Link
      href={`/events?sector=${encodeURIComponent(sector.slug)}`}
      className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/60 focus-visible:border-accent focus-visible:outline-none"
    >
      <div className="flex items-center justify-between">
        <span className="grid size-10 place-items-center rounded-lg bg-secondary text-accent">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <span className="text-right text-xs font-medium text-muted-foreground">
          <span className="block">{sector.statementCount} {sector.statementCount === 1 ? 'Problem Statement' : 'Problem Statements'}</span>
          <span className="block">{sector.eventCount} {sector.eventCount === 1 ? 'event' : 'events'}</span>
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="font-display text-base font-semibold leading-snug">{sector.name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{sector.description}</p>
      </div>
    </Link>
  )
}
