import type { Metadata } from 'next'
import Link from 'next/link'
import { EmptyState } from '@/components/empty-state'
import { EventCard } from '@/components/event-card'
import { ProblemStatementGroups } from '@/components/problem-statement-groups'
import { inputClass, primarySubmitClass } from '@/components/form-controls'
import { DIFFICULTIES } from '@/lib/constants'
import {
  getProblemStatements,
  getPublishedEvents,
  getSectorsWithCounts,
  resolveSectorSlug,
} from '@/lib/data'
import { firstParam } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Hackathons',
  description: 'Explore approved hackathons and browse 51 problem statements across 17 sectors.',
  alternates: { canonical: '/hackathons' },
  openGraph: {
    type: 'website',
    title: 'Hackathons on HACKFINITY',
    description: 'Explore approved hackathons and browse 51 problem statements across 17 sectors.',
    url: '/hackathons',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'Hackathons on HACKFINITY' }],
  },
}

type SearchParams = {
  q?: string | string[]
  sector?: string | string[]
  difficulty?: string | string[]
  code?: string | string[]
  technology?: string | string[]
}

function sectorChipClass(active: boolean) {
  return `inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
    active
      ? 'border-primary bg-primary text-primary-foreground'
      : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
  }`
}

export default async function HackathonsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams
  const query = firstParam(params.q) ?? ''
  const rawSector = firstParam(params.sector) ?? ''
  const rawDifficulty = firstParam(params.difficulty) ?? ''
  const problemId = firstParam(params.code) ?? ''
  const technology = firstParam(params.technology) ?? ''
  const difficulty = (DIFFICULTIES as readonly string[]).includes(rawDifficulty) ? rawDifficulty : ''

  const [events, sectors, statements, allStatements] = await Promise.all([
    getPublishedEvents({ type: 'Hackathon' }),
    getSectorsWithCounts(),
    getProblemStatements({ query, sector: rawSector, difficulty, code: problemId, technology }),
    getProblemStatements({}),
  ])
  const selectedSector = rawSector ? resolveSectorSlug(rawSector, sectors) ?? '' : ''
  const technologies = [...new Set(allStatements.flatMap((statement) => statement.suggested_technologies))].sort()
  const hasFilters = Boolean(query || selectedSector || difficulty || problemId || technology)

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-4xl font-bold tracking-tight">Hackathons</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Explore hackathons and problem statements from organizers the HACKFINITY team has reviewed.
        </p>
      </header>

      <section aria-labelledby="hackathons-heading" className="flex flex-col gap-6">
        <h2 id="hackathons-heading" className="font-display text-2xl font-semibold">
          Approved hackathons
        </h2>
        {events.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                sectorName={event.sector_slug ? sectors.find((sector) => sector.slug === event.sector_slug)?.name : undefined}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No hackathons available yet"
            description="Check back after an organizer submits a hackathon and it is approved."
            actionHref="/events"
            actionLabel="Browse all events"
          />
        )}
      </section>

      <section aria-labelledby="statements-heading" className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h2 id="statements-heading" className="font-display text-3xl font-semibold text-balance">
            {sectors.length} Sectors &amp; {allStatements.length} Problem Statements
          </h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Browse the full challenge catalog and find a problem statement to register for, whether or not a hackathon is live.
          </p>
        </header>

        <nav aria-label="Filter problem statements by sector">
          <ul className="flex flex-wrap gap-2">
            <li>
              <Link href="/hackathons" aria-current={!selectedSector ? 'page' : undefined} className={sectorChipClass(!selectedSector)}>
                All Sectors ({sectors.reduce((sum, sector) => sum + sector.count, 0)})
              </Link>
            </li>
            {sectors.map((sector) => (
              <li key={sector.slug}>
                <Link
                  href={`/hackathons?sector=${encodeURIComponent(sector.slug)}`}
                  aria-current={selectedSector === sector.slug ? 'page' : undefined}
                  className={sectorChipClass(selectedSector === sector.slug)}
                >
                  {sector.name} <span className="text-xs opacity-80">({sector.count})</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <form
          key={`${query}|${selectedSector}|${difficulty}|${technology}|${problemId}`}
          role="search"
          aria-label="Filter problem statements"
          action="/hackathons"
          className="grid gap-4 rounded-2xl border border-border bg-card p-5 md:grid-cols-2 xl:grid-cols-6 xl:items-end"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="q" className="text-sm font-medium">Keyword search</label>
            <input id="q" name="q" defaultValue={query} placeholder="Title, description or technology" className={inputClass} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="sector" className="text-sm font-medium">Sector</label>
            <select id="sector" name="sector" defaultValue={selectedSector} className={inputClass}>
              <option value="">All sectors</option>
              {sectors.map((sector) => <option key={sector.slug} value={sector.slug}>{sector.name}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="difficulty" className="text-sm font-medium">Difficulty</label>
            <select id="difficulty" name="difficulty" defaultValue={difficulty} className={inputClass}>
              <option value="">Any level</option>
              {DIFFICULTIES.map((level) => <option key={level} value={level}>{level}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="technology" className="text-sm font-medium">Technology</label>
            <select id="technology" name="technology" defaultValue={technology} className={inputClass}>
              <option value="">Any technology</option>
              {technologies.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="code" className="text-sm font-medium">Problem ID</label>
            <input id="code" name="code" defaultValue={problemId} placeholder="PS-AI-01" className={inputClass} />
          </div>
          <div className="flex items-center gap-3">
            <button type="submit" className={primarySubmitClass}>Apply filters</button>
            {hasFilters && (
              <Link href="/hackathons" className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
                Reset
              </Link>
            )}
          </div>
        </form>

        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing {statements.length} {statements.length === 1 ? 'problem statement' : 'problem statements'}
        </p>
        {statements.length > 0 ? (
          <ProblemStatementGroups sectors={sectors} statements={statements} />
        ) : (
          <EmptyState
            title="No problem statements match these filters"
            description="Try another sector, keyword, difficulty, problem ID, or technology."
            actionHref="/hackathons"
            actionLabel="Clear filters"
          />
        )}
      </section>
    </main>
  )
}
