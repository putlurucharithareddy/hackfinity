import type { Metadata } from 'next'
import Link from 'next/link'
import { EmptyState } from '@/components/empty-state'
import { inputClass, primarySubmitClass } from '@/components/form-controls'
import { ProblemStatementGroups } from '@/components/problem-statement-groups'
import { DIFFICULTIES } from '@/lib/constants'
import { getProblemStatements, getSectorsWithCounts } from '@/lib/data'
import { firstParam } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Problem statements',
  description: 'Curated problem statements across AI, cybersecurity, fintech, healthtech, smart cities and more.',
  alternates: { canonical: '/problem-statements' },
  openGraph: {
    type: 'website',
    title: 'Problem statements on HACKFINITY',
    description: 'Curated problem statements across AI, cybersecurity, fintech, healthtech, smart cities and more.',
    url: '/problem-statements',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'Problem statements on HACKFINITY' }],
  },
}

type SearchParams = {
  q?: string | string[]
  sector?: string | string[]
  difficulty?: string | string[]
  code?: string | string[]
  technology?: string | string[]
}

export default async function ProblemStatementsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams
  const query = firstParam(params.q) ?? ''
  const sector = firstParam(params.sector) ?? ''
  const difficulty = firstParam(params.difficulty) ?? ''
  const problemId = firstParam(params.code) ?? ''
  const technology = firstParam(params.technology) ?? ''

  const [sectors, statements, allStatements] = await Promise.all([
    getSectorsWithCounts(),
    getProblemStatements({
      query,
      sector,
      code: problemId,
      technology,
      difficulty: DIFFICULTIES.includes(difficulty as never) ? difficulty : '',
    }),
    getProblemStatements({}),
  ])
  const technologies = [...new Set(allStatements.flatMap((statement) => statement.suggested_technologies))].sort()

  const hasFilters = Boolean(query || sector || difficulty || problemId || technology)

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-4xl font-bold tracking-tight">Problem statements</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Start from a real challenge, pick the stack you know, and build something an organizer can evaluate.
        </p>
      </header>

      <nav aria-label="Filter problem statements by sector">
        <ul className="flex flex-wrap gap-2">
          <li>
            <Link
              href="/problem-statements"
              aria-current={!sector ? 'page' : undefined}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${!sector ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'}`}
            >
              All Sectors ({sectors.reduce((sum, item) => sum + item.count, 0)})
            </Link>
          </li>
          {sectors.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/problem-statements?sector=${encodeURIComponent(item.slug)}`}
                aria-current={sector === item.slug ? 'page' : undefined}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${sector === item.slug ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'}`}
              >
                {item.name} <span className="text-xs opacity-80">({item.count})</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <form
        role="search"
        aria-label="Filter problem statements"
        className="grid gap-4 rounded-2xl border border-border bg-card p-5 md:grid-cols-2 xl:grid-cols-6 xl:items-end"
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
        <ProblemStatementGroups sectors={sectors} statements={statements} />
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
