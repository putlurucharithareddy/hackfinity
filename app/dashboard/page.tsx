import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { EmptyState } from '@/components/empty-state'
import { primarySubmitClass } from '@/components/form-controls'
import { SummaryCardDialogs } from '@/components/dashboard/summary-card-dialogs'
import { getCurrentUserProfile, getOrganizerEvents, getUserAptitudeAttempts, getUserAptitudeSectionSummaries, getUserProblemRegistrations, getUserRegistrations } from '@/lib/data'
import { formatDateTime } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Dashboard',
}

const EVENT_STATUS_LABELS = {
  pending: 'Awaiting review',
  published: 'Live',
  rejected: 'Not approved',
} as const

const ORGANIZER_STATUS_COPY = {
  pending: 'Your organizer account is awaiting admin approval. You can create events once it is approved.',
  approved: 'Your organizer account is approved. Submit events for admin review.',
  rejected: 'Your organizer application was not approved.',
} as const

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ submitted?: string }> }) {
  const session = await getCurrentUserProfile()
  if (!session) redirect('/login')

  const { user, profile } = session
  const role = profile?.role ?? 'student'
  const isOrganizer = role === 'organizer'
  const isAdmin = role === 'super_admin'
  const { submitted } = await searchParams

  const [registrations, problemRegistrations, organizerEvents, aptitudeAttempts, aptitudeSectionSummaries] = await Promise.all([
    getUserRegistrations(user.id),
    getUserProblemRegistrations(user.id),
    isOrganizer ? getOrganizerEvents(user.id) : Promise.resolve([]),
    getUserAptitudeAttempts(user.id),
    role === 'student' ? getUserAptitudeSectionSummaries() : Promise.resolve([]),
  ])
  const notifications = [
    ...registrations.map((registration) => ({
      id: `event-${registration.id}`,
      title: registration.events?.title ?? 'Event registration',
      team: registration.team_name ?? 'No team name provided',
      status: registration.registration_status,
      date: registration.created_at,
      href: registration.events ? `/events/${registration.events.slug}` : '/events',
    })),
    ...problemRegistrations.map((registration) => ({
      id: `problem-${registration.id}`,
      title: registration.problem_statement?.title ?? registration.problem_statement_code ?? 'Problem statement registration',
      team: registration.team_name ?? 'No team name provided',
      status: registration.registration_status,
      date: registration.created_at,
      href: registration.problem_statement ? `/problem-statements/${registration.problem_statement.code}` : '/problem-statements',
    })),
    ...(isOrganizer ? organizerEvents.filter((event) => event.status === 'rejected').map((event) => ({
      id: `organizer-event-${event.id}`,
      title: `${event.title} was not approved`,
      team: 'Organizer account',
      status: 'rejected',
      date: event.event_date,
      href: `/events/${event.slug}`,
    })) : []),
  ]

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
      <header className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-accent">{isAdmin ? 'Super admin' : isOrganizer ? 'Organizer' : 'Student'}</p>
          <h1 className="font-display text-4xl font-bold tracking-tight">
            {profile?.full_name ? `Welcome, ${profile.full_name}` : 'Your dashboard'}
          </h1>
          <p className="text-muted-foreground">{user.email}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/events" className="inline-flex h-11 items-center rounded-full border border-border px-5 text-sm font-medium hover:bg-secondary">
            Browse events
          </Link>
          {isAdmin && (
            <Link href="/super-admin/dashboard" className={primarySubmitClass}>
              Review queue
            </Link>
          )}
          {(isAdmin || (isOrganizer && profile?.organizer_status === 'approved')) && (
            <Link href="/dashboard/problem-statements" className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-medium hover:bg-secondary">
              Manage problem statements
            </Link>
          )}
        </div>
      </header>

      <SummaryCardDialogs
        registrations={registrations}
        problemRegistrations={problemRegistrations}
        aptitudeAttempts={aptitudeAttempts}
        aptitudeSectionSummaries={aptitudeSectionSummaries}
        notifications={notifications}
      />

      <section aria-labelledby="quick-links-heading" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 id="quick-links-heading" className="font-display text-xl font-semibold">Quick links</h2>
          <p className="text-sm text-muted-foreground">Pick up where you left off.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { href: '/events', title: 'Explore events', description: 'Find your next competition or workshop.' },
            { href: '/hackathons', title: 'Hackathons', description: 'Explore hackathons and problem statements.' },
            { href: '/aptitude-test', title: 'Aptitude tests', description: 'Practice and review your scores.' },
            { href: '/', title: 'Back to website home', description: 'Return to the HACKFINITY homepage.' },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="flex min-h-32 flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <span className="flex flex-col gap-2">
                <span className="font-display text-base font-semibold">{item.title}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{item.description}</span>
              </span>
              <span className="text-sm font-medium text-primary">Open <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </section>

      {submitted && (
        <p role="status" className="rounded-xl border border-accent/40 bg-accent/10 px-5 py-4 text-sm">
          Your event was submitted. It stays private until an admin publishes it.
        </p>
      )}

      {isOrganizer && (
        <section aria-labelledby="organizer-heading" className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 id="organizer-heading" className="font-display text-xl font-semibold">
                Organizer events
              </h2>
              <p className="text-sm text-muted-foreground">
                {ORGANIZER_STATUS_COPY[profile?.organizer_status ?? 'pending']}
              </p>
            </div>
            {profile?.organizer_status === 'approved' && (
              <Link href="/dashboard/events/new" className={primarySubmitClass}>
                Create event
              </Link>
            )}
          </div>

          {organizerEvents.length > 0 ? (
            <ul className="divide-y divide-border">
              {organizerEvents.map((event) => (
                <li key={event.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="flex flex-col gap-1">
                    <Link href={`/events/${event.slug}`} className="font-medium hover:underline underline-offset-4">
                      {event.title}
                    </Link>
                    <span className="text-sm text-muted-foreground">{formatDateTime(event.event_date)}</span>
                  </div>
                  <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                    {EVENT_STATUS_LABELS[event.status]}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">You have not submitted any events yet.</p>
          )}
        </section>
      )}

      {role === 'student' && (
        <section aria-labelledby="aptitude-scores-heading" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-2">
              <h2 id="aptitude-scores-heading" className="font-display text-2xl font-semibold">Aptitude Test Scores</h2>
              <p className="text-sm text-muted-foreground">Your recent individual section tests and full assessments.</p>
            </div>
            <Link href="/aptitude-test" className="text-sm font-medium text-primary underline-offset-4 hover:underline">Take a test</Link>
          </div>
          {aptitudeAttempts.length > 0 ? (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {aptitudeAttempts.map((attempt) => (
                <li key={attempt.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <p className="font-display font-semibold">{{ quantitative: 'Quantitative Aptitude', logical: 'Logical Reasoning', verbal: 'Verbal Ability', technical: 'Technical Aptitude', full: 'Full 4-Section Aptitude Test' }[attempt.test_type]}</p>
                      <p className="text-xs text-muted-foreground">{formatDateTime(attempt.submitted_at ?? attempt.created_at)}</p>
                    </div>
                    <span className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">{attempt.status === 'submitted' ? 'Completed' : 'In progress'}</span>
                  </div>
                  {attempt.status === 'submitted' ? (
                    <p className="font-mono text-sm"><strong className="text-xl text-primary">{attempt.score} / {attempt.total_questions}</strong><span className="ml-2 text-muted-foreground">· {Number(attempt.accuracy ?? 0).toFixed(0)}% accuracy</span></p>
                  ) : <p className="text-sm text-muted-foreground">Progress saved · {attempt.total_questions} questions</p>}
                  <Link href={attempt.status === 'submitted' ? `/aptitude-test/${attempt.test_type}/results/${attempt.id}` : `/aptitude-test/${attempt.test_type}`} className="w-fit text-sm font-medium text-primary underline-offset-4 hover:underline">{attempt.status === 'submitted' ? 'View results' : 'Resume test'}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">No test attempts yet. Your results will appear here after your first test.</p>
          )}
        </section>
      )}

      <section aria-labelledby="registrations-heading" className="flex flex-col gap-6">
        <h2 id="registrations-heading" className="font-display text-2xl font-semibold">
          Your registrations
        </h2>
        {registrations.length > 0 && (
          <section aria-labelledby="event-registrations-heading" className="flex flex-col gap-4">
            <h3 id="event-registrations-heading" className="font-display text-lg font-semibold">Registered Events & My Teams</h3>
            <ul className="grid gap-4 md:grid-cols-2">
              {registrations.map((registration) => (
                <li key={registration.id} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      {registration.events ? (
                        <Link href={`/events/${registration.events.slug}`} className="font-display text-lg font-semibold hover:underline underline-offset-4">
                          {registration.events.title}
                        </Link>
                      ) : (
                        <p className="font-display text-lg font-semibold">Event registration</p>
                      )}
                      {registration.events && <p className="text-sm text-muted-foreground">{formatDateTime(registration.events.event_date)}</p>}
                    </div>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {registration.registration_status}
                    </span>
                  </div>
                  <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                    <div><dt className="text-muted-foreground">Problem statement</dt><dd className="font-medium">{registration.problem_statement_code ?? 'Not chosen'}</dd></div>
                    <div><dt className="text-muted-foreground">Team Name</dt><dd className="font-medium">{registration.team_name ?? 'Not provided'}</dd></div>
                    <div><dt className="text-muted-foreground">Full Name</dt><dd className="font-medium">{registration.full_name ?? 'Not provided'}</dd></div>
                    <div><dt className="text-muted-foreground">Team Leader</dt><dd className="font-medium">{registration.team_leader_name ?? 'Not provided'}</dd></div>
                    <div><dt className="text-muted-foreground">Mobile</dt><dd className="break-all font-medium">{registration.mobile ?? 'Not provided'}</dd></div>
                    <div><dt className="text-muted-foreground">Email</dt><dd className="break-all font-medium">{registration.email ?? 'Not provided'}</dd></div>
                  </dl>
                  {registration.team_members.length > 0 && (
                    <div className="flex flex-col gap-2 border-t border-border pt-4">
                      <h4 className="text-sm font-medium">Team Members ({registration.team_members.length})</h4>
                      <ul className="flex flex-col gap-2">
                        {registration.team_members.map((member, index) => (
                          <li key={`${registration.id}-${index}`} className="rounded-lg bg-background p-3 text-sm">
                            <p className="font-medium">{member.fullName}</p>
                            <p className="break-all text-muted-foreground">{member.email} · {member.mobile}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {problemRegistrations.length > 0 && (
          <section aria-labelledby="problem-registrations-heading" className="flex flex-col gap-4">
            <h3 id="problem-registrations-heading" className="font-display text-lg font-semibold">Problem Statement Registrations</h3>
            <ul className="grid gap-4 md:grid-cols-2">
              {problemRegistrations.map((registration) => (
                <li key={registration.id} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <p className="font-mono text-sm text-primary">{registration.problem_statement_code}</p>
                      {registration.problem_statement ? (
                        <Link href={`/problem-statements/${registration.problem_statement.code}`} className="font-display text-lg font-semibold hover:underline underline-offset-4">
                          {registration.problem_statement.title}
                        </Link>
                      ) : <p className="font-display text-lg font-semibold">Problem statement details unavailable</p>}
                      {registration.sector_name && <p className="text-sm text-muted-foreground">{registration.sector_name}</p>}
                    </div>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {registration.registration_status}
                    </span>
                  </div>
                  <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                    <div><dt className="text-muted-foreground">Team Name</dt><dd className="font-medium">{registration.team_name ?? 'Not provided'}</dd></div>
                    <div><dt className="text-muted-foreground">Full Name</dt><dd className="font-medium">{registration.full_name ?? 'Not provided'}</dd></div>
                    <div><dt className="text-muted-foreground">Team Leader</dt><dd className="font-medium">{registration.team_leader_name ?? 'Not provided'}</dd></div>
                    <div><dt className="text-muted-foreground">Mobile</dt><dd className="break-all font-medium">{registration.mobile ?? 'Not provided'}</dd></div>
                    <div><dt className="text-muted-foreground">Email</dt><dd className="break-all font-medium">{registration.email ?? 'Not provided'}</dd></div>
                  </dl>
                  {registration.team_members.length > 0 && (
                    <div className="flex flex-col gap-2 border-t border-border pt-4">
                      <h4 className="text-sm font-medium">Team Members ({registration.team_members.length})</h4>
                      <ul className="flex flex-col gap-2">
                        {registration.team_members.map((member, index) => (
                          <li key={`${registration.id}-${index}`} className="rounded-lg bg-background p-3 text-sm">
                            <p className="font-medium">{member.fullName}</p>
                            <p className="break-all text-muted-foreground">{member.email} · {member.mobile}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {registrations.length === 0 && problemRegistrations.length === 0 && (
          <EmptyState
            title="No registrations yet"
            description="Find an event or problem statement and register with your team."
            actionHref="/events"
            actionLabel="Browse events"
          />
        )}
      </section>
    </div>
  )
}
