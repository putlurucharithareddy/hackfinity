import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { DeleteProblemStatementForm } from '@/components/delete-problem-statement-form'
import { ProblemStatementEditor } from '@/components/problem-statement-editor'
import { inputClass, primarySubmitClass } from '@/components/form-controls'
import { getCurrentUserProfile, getManageableProblemStatements, getSectors } from '@/lib/data'
import { setProblemStatementPublished } from '@/app/dashboard/problem-statements/actions'
import { firstParam } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Manage problem statements',
}

type SearchParams = {
  q?: string | string[]
  sector?: string | string[]
  status?: string | string[]
  edit?: string | string[]
  new?: string | string[]
  saved?: string | string[]
  deleted?: string | string[]
  error?: string | string[]
}

const ERROR_COPY: Record<string, string> = {
  forbidden: 'You are not authorized to manage problem statements.',
  invalid: 'The selected problem statement is invalid.',
  update: 'The publication status could not be updated.',
  registered: 'This statement has registrations and cannot be deleted. Unpublish it instead.',
  delete: 'The problem statement could not be deleted.',
}

export default async function ManageProblemStatementsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const session = await getCurrentUserProfile()
  if (!session) redirect('/login')
  const allowed = session.profile?.role === 'super_admin' ||
    (session.profile?.role === 'organizer' && session.profile.organizer_status === 'approved')
  if (!allowed) redirect('/dashboard?error=forbidden')

  const params = await searchParams
  const [allStatements, sectors] = await Promise.all([
    getManageableProblemStatements(),
    getSectors(),
  ])
  const query = (firstParam(params.q) ?? '').trim().toLocaleLowerCase()
  const selectedSector = firstParam(params.sector) ?? ''
  const status = firstParam(params.status) ?? 'all'
  const editCode = firstParam(params.edit) ?? ''
  const showNew = firstParam(params.new) === '1'
  const selectedStatement = editCode ? allStatements.find((item) => item.code === editCode) ?? null : null
  const statements = allStatements.filter((statement) => {
    const matchesQuery = !query || statement.code.toLocaleLowerCase().includes(query) || statement.title.toLocaleLowerCase().includes(query)
    const matchesSector = !selectedSector || statement.sector_slug === selectedSector
    const matchesStatus = status === 'published' ? statement.is_published : status === 'draft' ? !statement.is_published : true
    return matchesQuery && matchesSector && matchesStatus
  })
  const publishedCount = allStatements.filter((statement) => statement.is_published).length
  const totalCount = allStatements.length
  const error = firstParam(params.error) ?? ''

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-5">
        <div className="flex flex-col gap-2">
          <Link href="/dashboard" className="w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">Back to dashboard</Link>
          <h1 className="font-display text-4xl font-bold tracking-tight text-balance">Problem statements</h1>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">Manage the catalog using the existing sectors. Detailed fields remain blank until an organizer adds approved content.</p>
        </div>
        <Link href="/dashboard/problem-statements?new=1" className={primarySubmitClass}>Add statement</Link>
      </header>

      {firstParam(params.saved) === '1' && <p role="status" className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm">Problem statement saved.</p>}
      {firstParam(params.deleted) === '1' && <p role="status" className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm">Problem statement deleted.</p>}
      {error && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">{ERROR_COPY[error] ?? 'The requested change could not be completed.'}</p>}

      <section aria-label="Problem statement totals" className="flex flex-wrap gap-3 text-sm">
        <p className="rounded-full border border-border px-4 py-2"><span className="font-semibold">{totalCount}</span> total statements</p>
        <p className="rounded-full border border-border px-4 py-2"><span className="font-semibold">{publishedCount}</span> published</p>
      </section>

      {(showNew || selectedStatement) && (
        <ProblemStatementEditor statement={selectedStatement} sectors={sectors} />
      )}
      {editCode && !selectedStatement && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">That problem statement was not found.</p>}

      <form role="search" aria-label="Filter problem statements" className="grid gap-4 rounded-2xl border border-border bg-card p-5 md:grid-cols-[2fr_1fr_1fr_auto] md:items-end">
        <div className="flex flex-col gap-2">
          <label htmlFor="q" className="text-sm font-medium">Search by title or ID</label>
          <input id="q" name="q" defaultValue={firstParam(params.q) ?? ''} className={inputClass} placeholder="PS-AI-01 or assistant" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="sector" className="text-sm font-medium">Existing sector</label>
          <select id="sector" name="sector" defaultValue={selectedSector} className={inputClass}>
            <option value="">All sectors</option>
            {sectors.map((sector) => <option key={sector.slug} value={sector.slug}>{sector.name}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="status" className="text-sm font-medium">Publication</label>
          <select id="status" name="status" defaultValue={status} className={inputClass}>
            <option value="all">All statements</option>
            <option value="published">Published</option>
            <option value="draft">Unpublished</option>
          </select>
        </div>
        <button type="submit" className={primarySubmitClass}>Apply filters</button>
      </form>

      <p className="text-sm text-muted-foreground" aria-live="polite">Showing {statements.length} of {totalCount} statements</p>
      {statements.length ? (
        <ul className="flex flex-col divide-y divide-border rounded-2xl border border-border bg-card px-5">
          {statements.map((statement) => {
            const sectorName = sectors.find((sector) => sector.slug === statement.sector_slug)?.name ?? statement.sector_slug
            return (
              <li key={statement.code} className="flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
                <div className="flex min-w-0 flex-col gap-1.5">
                  <p className="font-mono text-xs text-muted-foreground">{statement.code} <span aria-hidden="true">·</span> {sectorName}</p>
                  <h2 className="font-display text-lg font-semibold leading-snug">{statement.title}</h2>
                  <span className={`w-fit rounded-full border px-2.5 py-1 text-xs ${statement.is_published ? 'border-primary/30 bg-primary/10 text-primary' : 'border-border text-muted-foreground'}`}>
                    {statement.is_published ? 'Published' : 'Unpublished'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/dashboard/problem-statements?edit=${encodeURIComponent(statement.code)}`} className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium hover:bg-secondary">Edit</Link>
                  <form action={setProblemStatementPublished}>
                    <input type="hidden" name="code" value={statement.code} />
                    <input type="hidden" name="published" value={String(!statement.is_published)} />
                    <button type="submit" className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium hover:bg-secondary">
                      {statement.is_published ? 'Unpublish' : 'Publish'}
                    </button>
                  </form>
                  <DeleteProblemStatementForm code={statement.code} />
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">No problem statements match these filters.</p>
      )}
    </main>
  )
}
