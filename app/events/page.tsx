import type { Metadata } from 'next'
import Link from 'next/link'
import { EmptyState } from '@/components/empty-state'
import { EventCard } from '@/components/event-card'
import { ProblemStatementGroups } from '@/components/problem-statement-groups'
import { inputClass, primarySubmitClass } from '@/components/form-controls'
import { DIFFICULTIES, EVENT_MODES, EVENT_TYPES } from '@/lib/constants'
import { getProblemStatements, getPublishedEvents, getSectorsWithCounts, resolveSectorSlug } from '@/lib/data'
import { firstParam } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Browse published events and curated problem statements across all 17 HACKFINITY sectors.',
  alternates: { canonical: '/events' },
  openGraph: {
    type: 'website',
    title: 'Events on HACKFINITY',
    description: 'Browse published events and curated problem statements across all 17 HACKFINITY sectors.',
    url: '/events',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'Events on HACKFINITY' }],
  },
}

type SearchParams = {
  q?: string | string[]
  type?: string | string[]
  mode?: string | string[]
  sector?: string | string[]
  difficulty?: string | string[]
  code?: string | string[]
  technology?: string | string[]
  sort?: string | string[]
}

const EVENT_SORT_OPTIONS = ['soonest', 'latest', 'title'] as const

type EventSortOption = (typeof EVENT_SORT_OPTIONS)[number]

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
  const rawDifficulty = firstParam(params.difficulty) ?? ''
  const problemId = firstParam(params.code) ?? ''
  const technology = firstParam(params.technology) ?? ''
  const rawSort = firstParam(params.sort) ?? ''

  const type = (EVENT_TYPES as readonly string[]).includes(rawType) ? rawType : ''
  const mode = (EVENT_MODES as readonly string[]).includes(rawMode) ? rawMode : ''
  const difficulty = (DIFFICULTIES as readonly string[]).includes(rawDifficulty) ? rawDifficulty : ''
  const sort: EventSortOption = EVENT_SORT_OPTIONS.includes(rawSort as EventSortOption) ? (rawSort as EventSortOption) : 'soonest'

  const [sectors, matchingEvents, statements, allStatements] = await Promise.all([
    getSectorsWithCounts(),
    getPublishedEvents({ query, type, mode, sector, difficulty }),
    getProblemStatements({ query, sector, difficulty, code: problemId, technology }),
    getProblemStatements({}),
  ])
  const technologies = [...new Set(allStatements.flatMap((statement) => statement.suggested_technologies))].sort()
  const events = [...matchingEvents]
  if (sort === 'latest') events.reverse()
  if (sort === 'title') events.sort((first, second) => first.title.localeCompare(second.title))

  const selectedSector = sector ? resolveSectorSlug(sector, sectors) ?? '' : ''
  const hasFilters = Boolean(query || type || mode || sector || difficulty || problemId || technology || sort !== 'soonest')

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-4xl font-bold tracking-tight">Events</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Hackathons, competitions, workshops and more from organizers the HACKFINITY team has reviewed.
        </p>
      </header>

      <nav aria-label="Browse events by sector">
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link href="/events" aria-current={selectedSector ? undefined : 'page'} className={sectorChipClass(!selectedSector)}>
              All Sectors ({sectors.reduce((sum, item) => sum + item.count, 0)})
            </Link>
          </li>
          {sectors.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/events?sector=${encodeURIComponent(item.slug)}`}
                aria-current={selectedSector === item.slug ? 'page' : undefined}
                className={sectorChipClass(selectedSector === item.slug)}
              >
                {item.name} <span className="text-xs opacity-80">({item.count})</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <form
        role="search"
        aria-label="Filter events"
        className="grid gap-4 rounded-2xl border border-border bg-card p-5 md:grid-cols-2 xl:grid-cols-4 xl:items-end"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="q" className="text-sm font-medium">
            Keyword search
          </label>
          <input id="q" name="q" defaultValue={query} placeholder="Event, organizer, title, skill" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="type" className="text-sm font-medium">
            Type
          </label>
          <select id="type" name="type" defaultValue={type} className={inputClass}>
            <option value="">All types</option>
            {EVENT_TYPES.map((item) => (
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
        <div className="flex flex-col gap-2">
          <label htmlFor="difficulty" className="text-sm font-medium">
            Difficulty
          </label>
          <select id="difficulty" name="difficulty" defaultValue={difficulty} className={inputClass}>
            <option value="">Any level</option>
            {DIFFICULTIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="code" className="text-sm font-medium">
            Problem ID
          </label>
          <input id="code" name="code" defaultValue={problemId} placeholder="PS-AI-01" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="technology" className="text-sm font-medium">
            Technology
          </label>
          <select id="technology" name="technology" defaultValue={technology} className={inputClass}>
            <option value="">Any technology</option>
            {technologies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="sort" className="text-sm font-medium">
            Sort
          </label>
          <select id="sort" name="sort" defaultValue={sort} className={inputClass}>
            <option value="soonest">Soonest first</option>
            <option value="latest">Latest first</option>
            <option value="title">Title A–Z</option>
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

      <section aria-labelledby="statements-heading" className="flex flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="statements-heading" className="font-display text-2xl font-semibold">
            Problem statements
          </h2>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing {statements.length} {statements.length === 1 ? 'statement' : 'statements'}
          </p>
        </header>
        {statements.length > 0 ? (
          <ProblemStatementGroups sectors={sectors} statements={statements} />
        ) : (
          <EmptyState
            title="No problem statements match these filters"
            description="Try another sector, keyword, difficulty, problem ID, or technology."
            actionHref="/events"
            actionLabel="Clear filters"
          />
        )}
      </section>

      <section aria-labelledby="events-heading" className="flex flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="events-heading" className="font-display text-2xl font-semibold">
            Published events
          </h2>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Showing {events.length} {events.length === 1 ? 'event' : 'events'}
          </p>
        </header>
        {events.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                sectorName={event.sector_slug ? sectors.find((item) => item.slug === event.sector_slug)?.name : undefined}
              />
            ))}
          </div>
        ) : !hasFilters ? (
          <EmptyState
            title="No published events yet"
            description="Check back after an organizer submits an event and it is approved."
          />
        ) : (
          <EmptyState
            title="No events match these filters"
            description="Try a different search or reset the event filters."
            actionHref="/events"
            actionLabel="Clear event filters"
          />
        )}
      </section>
    </div>
  )
}
