import type { Metadata } from 'next'
import Link from 'next/link'
import { EmptyState } from '@/components/empty-state'
import { inputClass, primarySubmitClass } from '@/components/form-controls'
import { ProblemCard } from '@/components/problem-card'
import { DIFFICULTIES } from '@/lib/constants'
import { getProblemStatements, getSectors } from '@/lib/data'
import { firstParam } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Problem statements',
  description: 'Curated problem statements across AI, cybersecurity, fintech, healthtech, smart cities and more.',
}

type SearchParams = { q?: string | string[]; sector?: string | string[]; difficulty?: string | string[] }

export default async function ProblemStatementsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams
  const query = firstParam(params.q) ?? ''
  const sector = firstParam(params.sector) ?? ''
  const difficulty = firstParam(params.difficulty) ?? ''

  const [sectors, statements] = await Promise.all([
    getSectors(),
    getProblemStatements({ query, sector, difficulty: DIFFICULTIES.includes(difficulty as never) ? difficulty : '' }),
  ])

  const hasFilters = Boolean(query || sector || difficulty)

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-4xl font-bold tracking-tight">Problem statements</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Start from a real challenge, pick the stack you know, and build something an organizer can evaluate.
        </p>
      </header>

      <form
        role="search"
        aria-label="Filter problem statements"
        className="grid gap-4 rounded-2xl border border-border bg-card p-5 md:grid-cols-[2fr_1.2fr_1fr_auto] md:items-end"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="q" className="text-sm font-medium">
            Keyword
          </label>
          <input
            id="q"
            name="q"
            defaultValue={query}
            placeholder="Title, technology or skill"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="sector" className="text-sm font-medium">
            Sector
          </label>
          <select id="sector" name="sector" defaultValue={sector} className={inputClass}>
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
            {DIFFICULTIES.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <button type="submit" className={primarySubmitClass}>
            Apply
          </button>
          {hasFilters && (
            <Link href="/problem-statements" className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground">
              Reset
            </Link>
          )}
        </div>
      </form>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing {statements.length} {statements.length === 1 ? 'statement' : 'statements'}
      </p>

      {statements.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {statements.map((statement) => (
            <ProblemCard key={statement.code} statement={statement} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No statements match these filters"
          description="Try a broader keyword or reset the sector and difficulty filters."
          actionHref="/problem-statements"
          actionLabel="Show all statements"
        />
      )}
    </div>
  )
}
