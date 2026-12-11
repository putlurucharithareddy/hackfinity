import Link from 'next/link'
import type { ProblemStatement } from '@/lib/data'

export function ProblemCard({ statement }: { statement: ProblemStatement }) {
  return (
    <article className="relative flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
      <div className="flex items-center justify-between gap-3 text-xs font-medium">
        <span className="font-mono text-muted-foreground">{statement.code}</span>
        <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{statement.difficulty}</span>
      </div>
      <h3 className="font-display text-xl font-semibold leading-snug text-balance">
        <Link
          href={`/problem-statements/${statement.code}`}
          className="underline-offset-4 after:absolute after:inset-0 hover:underline"
        >
          {statement.title}
        </Link>
      </h3>
      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{statement.description}</p>
      <ul className="flex flex-wrap gap-2" aria-label="Suggested technologies">
        {statement.suggested_technologies.slice(0, 4).map((technology) => (
          <li key={technology} className="rounded-md bg-secondary px-2 py-1 text-xs text-secondary-foreground">
            {technology}
          </li>
        ))}
      </ul>
      <span className="mt-auto w-fit rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">
        View Details
      </span>
    </article>
  )
}
