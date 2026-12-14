import type { Metadata } from 'next'
import Link from 'next/link'
import { EmptyState } from '@/components/empty-state'
import { EventCard } from '@/components/event-card'
import { ProblemCard } from '@/components/problem-card'
import { inputClass, primarySubmitClass } from '@/components/form-controls'
import { EVENT_FILTER_TYPES, EVENT_MODES, EVENT_TYPES } from '@/lib/constants'
import { getProblemStatements, getPublishedEvents, getSectorsWithEventCounts, resolveSectorSlug } from '@/lib/data'
import { firstParam } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Hackathons, competitions, challenges and workshops from verified organizers.',
}

type SearchParams = {
  q?: string | string[]
  type?: string | string[]
  mode?: string | string[]
  sector?: string | string[]
}

function sectorChipClass(active: boolean) {
  return `inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
    active
      ? 'border-primary bg-primary text-primary-foreground'
      : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
  }`
}

export default async function EventsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams
  const query = firstParam(params.q) ?? ''
  const rawType = firstParam(params.type) ?? ''
  const rawMode = firstParam(params.mode) ?? ''
  const sector = firstParam(params.sector) ?? ''

  const type = (EVENT_TYPES as readonly string[]).includes(rawType) ? rawType : ''
  const mode = (EVENT_MODES as readonly string[]).includes(rawMode) ? rawMode : ''

  const [sectors, events, statements] = await Promise.all([
    getSectorsWithEventCounts(),
    getPublishedEvents({ query, type, mode, sector }),
    getProblemStatements({ query, sector }),
  ])
  const selectedSector = sector ? resolveSectorSlug(sector, sectors) ?? '' : ''
  const hasFilters = Boolean(query || type || mode || sector)
  const statementCount = sectors.reduce((sum, item) => sum + item.statementCount, 0)
  const sectorNames = new Map(sectors.map((item) => [item.slug, item.name]))

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-4xl font-bold tracking-tight">Events</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Hackathons, competitions and workshops from organizers the HACKFINITY team has reviewed.
        </p>
      </header>

      <nav aria-label="Browse events by sector">
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link href="/events" aria-current={selectedSector ? undefined : 'page'} className={sectorChipClass(!selectedSector)}>
              All Sectors ({statementCount})
            </Link>
          </li>
          {sectors.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/events?sector=${encodeURIComponent(item.slug)}`}
                aria-current={selectedSector === item.slug ? 'page' : undefined}
                className={sectorChipClass(selectedSector === item.slug)}
              >
                {item.name}
                <span className="text-xs opacity-80">({item.statementCount})</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <form
        role="search"
        aria-label="Filter events"
        className="grid gap-4 rounded-2xl border border-border bg-card p-5 md:grid-cols-[2fr_1fr_1fr_1.2fr_auto] md:items-end"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="q" className="text-sm font-medium">
            Search
          </label>
          <input id="q" name="q" defaultValue={query} placeholder="Event or organizer" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="type" className="text-sm font-medium">
            Type
          </label>
          <select id="type" name="type" defaultValue={type} className={inputClass}>
            <option value="">All types</option>
            {EVENT_FILTER_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="mode" className="text-sm font-medium">
            Mode
          </label>
          <select id="mode" name="mode" defaultValue={mode} className={inputClass}>
            <option value="">Any mode</option>
            {EVENT_MODES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="sector" className="text-sm font-medium">
            Sector
          </label>
          <select id="sector" name="sector" defaultValue={selectedSector} className={inputClass}>
            <option value="">All sectors</option>
            {sectors.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <button type="submit" className={primarySubmitClass}>
            Apply
          </button>
          {hasFilters && (
            <Link href="/events" className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
              Reset
            </Link>
          )}
        </div>
      </form>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing {events.length} {events.length === 1 ? 'event' : 'events'}
      </p>

      {events.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              sectorName={event.sector_slug ? sectorNames.get(event.sector_slug) : undefined}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No events match these filters"
          description="Try a different type or sector, or check back after the next organizer submission is approved."
          actionHref="/events"
          actionLabel="Clear filters"
        />
      )}

      <section aria-labelledby="problem-statements-heading" className="flex flex-col gap-6 border-t border-border pt-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 id="problem-statements-heading" className="font-display text-2xl font-bold tracking-tight">
              Problem statements{selectedSector ? ` in ${sectorNames.get(selectedSector) ?? 'this sector'}` : ''}
            </h2>
            <p className="text-sm text-muted-foreground">
              {statements.length} {statements.length === 1 ? 'challenge' : 'challenges'} to build against
            </p>
          </div>
          <Link href={`/problem-statements${selectedSector ? `?sector=${encodeURIComponent(selectedSector)}` : ''}`} className="text-sm font-medium text-accent underline underline-offset-4">
            Browse all problem statements
          </Link>
        </header>
        {statements.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {statements.map((statement) => (
              <ProblemCard
                key={statement.code}
                statement={statement}
                sectorName={sectorNames.get(statement.sector_slug)}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No problem statements match this search.</p>
        )}
      </section>
    </div>
  )
}
