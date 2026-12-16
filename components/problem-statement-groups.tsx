import type { ProblemStatement, Sector } from '@/lib/data'
import { resolveSectorSlug } from '@/lib/data'
import { ProblemCard } from '@/components/problem-card'

export function ProblemStatementGroups({
  sectors,
  statements,
}: {
  sectors: Sector[]
  statements: ProblemStatement[]
}) {
  const groups = sectors
    .map((sector) => ({
      sector,
      statements: statements.filter((statement) => resolveSectorSlug(statement.sector_slug, sectors) === sector.slug),
    }))
    .filter((group) => group.statements.length > 0)

  return (
    <div className="flex flex-col gap-10">
      {groups.map(({ sector, statements: sectorStatements }) => (
        <section key={sector.slug} aria-labelledby={`sector-${sector.slug}`} className="flex flex-col gap-5">
          <header className="flex flex-wrap items-end justify-between gap-3">
            <h3 id={`sector-${sector.slug}`} className="font-display text-2xl font-semibold text-balance">
              {sector.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {sectorStatements.length} {sectorStatements.length === 1 ? 'problem statement' : 'problem statements'}
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {sectorStatements.map((statement) => (
              <ProblemCard key={statement.code} statement={statement} sectorName={sector.name} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
