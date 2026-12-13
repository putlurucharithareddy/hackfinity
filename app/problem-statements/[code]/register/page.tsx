import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProblemRegistrationForm } from '@/components/problem-registration-form'
import { RegisterForm } from '@/components/register-form'
import { getCurrentUserProfile, getProblemStatement, getPublishedEvents } from '@/lib/data'
import { formatDateTime } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Register for a problem statement',
}

type Props = { params: Promise<{ code: string }> }

export default async function ProblemRegistrationPage({ params }: Props) {
  const { code } = await params
  const statement = await getProblemStatement(code)
  if (!statement) notFound()

  const [events, session] = await Promise.all([
    getPublishedEvents({ sector: statement.sector_slug }),
    getCurrentUserProfile(),
  ])
  const user = session?.user
  const prefill = {
    fullName: session?.profile?.full_name ?? '',
    mobile: session?.profile?.mobile ?? '',
    email: user?.email ?? '',
    teamName: session?.profile?.team_name ?? '',
  }

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-12 sm:px-6">
      <Link href={`/problem-statements/${statement.code}`} className="text-sm text-muted-foreground hover:text-foreground">
        Back to problem details
      </Link>
      <header className="flex flex-col gap-3">
        <p className="font-mono text-sm text-muted-foreground">{statement.code}</p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-balance">Register for {statement.title}</h1>
        <p className="leading-relaxed text-muted-foreground">
          Choose a published hackathon or competition in this sector. This problem statement will be pre-selected for your registration.
        </p>
      </header>

      {!user && (
        <p className="rounded-xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
          <Link href="/login" className="font-medium text-accent underline underline-offset-4">Sign in</Link>{' '}
          to submit your registration. You can still review the available events below.
        </p>
      )}

      {events.length > 0 ? (
        <section aria-labelledby="events-heading" className="flex flex-col gap-5">
          <h2 id="events-heading" className="font-display text-xl font-semibold">Available events</h2>
          <ul className="flex flex-col gap-5">
            {events.map((event) => (
              <li key={event.id}>
                <article className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-lg font-semibold">{event.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {event.event_type} · {event.mode} · {formatDateTime(event.event_date)}
                    </p>
                  </div>
                  {user ? (
                    <div className="w-full max-w-md">
                      <RegisterForm
                        eventId={event.id}
                        eventSlug={event.slug}
                        teamSizeMax={event.team_size_max}
                        problemStatements={[{ code: statement.code, title: statement.title }]}
                        preselectedProblemCode={statement.code}
                        prefill={prefill}
                      />
                    </div>
                  ) : (
                    <Link href="/login" className="inline-flex h-11 w-fit shrink-0 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground">
                      Sign in to register
                    </Link>
                  )}
                </article>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl font-semibold">No matching published events yet</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            You can still register your interest in this problem statement and browse other events while organizers publish a matching competition.
          </p>
          {!user ? (
            <Link href="/login" className="inline-flex h-11 w-fit items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground">
              Sign in to register
            </Link>
          ) : (
            <ProblemRegistrationForm code={statement.code} prefill={prefill} />
          )}
          <Link href="/events" className="w-fit text-sm font-medium text-accent underline underline-offset-4">
            Browse all events
          </Link>
        </section>
      )}
    </section>
  )
}
