import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProblemStatement, getSectors } from '@/lib/data'

type Props = { params: Promise<{ code: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params
  const statement = await getProblemStatement(code)
  if (!statement) return { title: 'Problem statement not found', robots: { index: false, follow: false } }
  const pageUrl = `/problem-statements/${statement.code}`
  const imageUrl = `https://www.hackfinity.infinitycoders-ai.cv/problem-statements/${encodeURIComponent(statement.code)}/og`
  const description = statement.description.slice(0, 160)
  return {
    title: `${statement.code}: ${statement.title}`,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: 'website',
      siteName: 'HACKFINITY',
      title: `${statement.code}: ${statement.title}`,
      description,
      url: pageUrl,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `${statement.code}: ${statement.title}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${statement.code}: ${statement.title}`,
      description,
      images: [imageUrl],
    },
  }
}

function BulletList({ items, label }: { items: string[]; label: string }) {
  if (items.length === 0) return <p className="leading-relaxed text-muted-foreground">Not provided yet.</p>
  return (
    <ul aria-label={label} className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-muted-foreground marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default async function ProblemStatementDetailPage({ params }: Props) {
  const { code } = await params
  const [statement, sectors] = await Promise.all([getProblemStatement(code), getSectors()])
  if (!statement) notFound()

  const sector = sectors.find((item) => item.slug === statement.sector_slug)

  return (
    <article className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-12 sm:px-6">
      <Link href="/problem-statements" className="text-sm text-muted-foreground hover:text-foreground">
        Back to problem statements
      </Link>

      <header className="flex flex-col gap-4 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
          <span className="font-mono text-muted-foreground">Problem ID: {statement.code}</span>
          {sector && <span className="rounded-full bg-primary/15 px-2.5 py-1 text-primary">{sector.name}</span>}
          <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{statement.difficulty}</span>
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight text-balance">{statement.title}</h1>
        {statement.description ? (
          <p className="text-lg leading-relaxed text-muted-foreground">{statement.description}</p>
        ) : (
          <p className="text-lg leading-relaxed text-muted-foreground">The organizer has not added a description yet.</p>
        )}
        {sector && (
          <Link
            href={`/events?sector=${sector.slug}`}
            className="w-fit text-sm font-medium text-accent underline underline-offset-4 hover:text-accent/80"
          >
            Find {sector.name} events
          </Link>
        )}
      </header>

      <section aria-labelledby="register-heading" className="flex flex-col gap-4 rounded-lg border border-border p-6">
        <div className="flex flex-col gap-2">
          <h2 id="register-heading" className="font-display text-xl font-semibold">
            Join a Hackathon or Competition
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Register for this challenge as an individual or with your team. Your problem statement is pre-selected.
          </p>
        </div>
        <Link
          href={`/problem-statements/${statement.code}/register`}
          className="inline-flex h-11 w-fit items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Register for this Problem Statement
        </Link>
      </section>

      <div className="grid gap-8 md:grid-cols-2">
        <DetailSection title="Problem ID">
          <p className="font-mono leading-relaxed text-muted-foreground">{statement.code}</p>
        </DetailSection>
        <DetailSection title="Title">
          <p className="leading-relaxed text-muted-foreground">{statement.title}</p>
        </DetailSection>
        <DetailSection title="Sector">
          <p className="leading-relaxed text-muted-foreground">{sector?.name ?? statement.sector_slug}</p>
        </DetailSection>
        <DetailSection title="Detailed Description">
          <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
            {statement.description || 'Not provided yet.'}
          </p>
        </DetailSection>
        <DetailSection title="Objectives">
          <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
            {statement.objectives || 'Not provided yet.'}
          </p>
        </DetailSection>
        <DetailSection title="Expected Solution">
          <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
            {statement.expected_solution || 'Not provided yet.'}
          </p>
        </DetailSection>
        <DetailSection title="Key Features">
          <BulletList items={statement.key_features} label="Key features" />
        </DetailSection>
        <DetailSection title="Required Skills">
          <BulletList items={statement.required_skills} label="Required skills" />
        </DetailSection>
        <DetailSection title="Suggested Technologies">
          {statement.suggested_technologies.length > 0 ? (
            <ul aria-label="Suggested technologies" className="flex flex-wrap gap-2">
              {statement.suggested_technologies.map((technology) => (
                <li key={technology} className="rounded-md bg-secondary px-2.5 py-1.5 text-sm text-secondary-foreground">
                  {technology}
                </li>
              ))}
            </ul>
          ) : (
            <p className="leading-relaxed text-muted-foreground">Not provided yet.</p>
          )}
        </DetailSection>
        <DetailSection title="Difficulty Level">
          <p className="leading-relaxed text-muted-foreground">{statement.difficulty}</p>
        </DetailSection>
        <DetailSection title="Expected Outcome">
          <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
            {statement.expected_outcome || 'Not provided yet.'}
          </p>
        </DetailSection>
        <DetailSection title="Deliverables">
          <BulletList items={statement.deliverables} label="Deliverables" />
        </DetailSection>
        <DetailSection title="Submission Guidelines">
          <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
            {statement.submission_guidelines || 'Not provided yet.'}
          </p>
        </DetailSection>
        {statement.technical_requirements && (
          <DetailSection title="Technical Requirements">
            <p className="whitespace-pre-line leading-relaxed text-muted-foreground">{statement.technical_requirements}</p>
          </DetailSection>
        )}
        {statement.evaluation_criteria && (
          <DetailSection title="Evaluation Criteria">
            <p className="whitespace-pre-line leading-relaxed text-muted-foreground">{statement.evaluation_criteria}</p>
          </DetailSection>
        )}
      </div>
    </article>
  )
}
