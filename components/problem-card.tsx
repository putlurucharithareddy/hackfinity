import Link from 'next/link'
import type { ProblemStatement } from '@/lib/data'

export function ProblemCard({
  statement,
  sectorName,
}: {
  statement: ProblemStatement
  sectorName?: string
}) {
  return (
    <article className="group relative flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
      <div className="flex items-center justify-between gap-3 text-xs font-medium">
        <span className="font-mono text-muted-foreground">{statement.code}</span>
        <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{statement.difficulty}</span>
      </div>
      {sectorName && (
        <span className="w-fit rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
          {sectorName}
        </span>
      )}
      <h3 className="font-display text-xl font-semibold leading-snug text-balance">
        <Link
          href={`/problem-statements/${statement.code}`}
          className="underline-offset-4 after:absolute after:inset-0 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {statement.title}
        </Link>
      </h3>
      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {statement.description || 'Detailed challenge brief coming soon.'}
      </p>
      <ul className="flex flex-wrap gap-2" aria-label="Suggested technologies">
        {statement.suggested_technologies.slice(0, 4).map((technology) => (
          <li key={technology} className="rounded-md bg-secondary px-2 py-1 text-xs text-secondary-foreground">
            {technology}
          </li>
        ))}
      </ul>
      <div className="relative z-10 mt-auto flex items-center gap-3">
        <Link
          href={`/problem-statements/${statement.code}`}
          className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          View Details
        </Link>
        <Link
          href={`/problem-statements/${statement.code}/register`}
          className="inline-flex h-10 items-center justify-center rounded-full border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          Register
        </Link>
      </div>
    </article>
  )
}
