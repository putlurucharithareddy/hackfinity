import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { EmptyState } from '@/components/empty-state'
import { primarySubmitClass } from '@/components/form-controls'
import { getCurrentUserProfile, getOrganizerEvents, getUserRegistrations } from '@/lib/data'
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

  const [registrations, organizerEvents] = await Promise.all([
    getUserRegistrations(user.id),
    isOrganizer ? getOrganizerEvents(user.id) : Promise.resolve([]),
  ])

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-12 sm:px-6">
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
        </div>
      </header>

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

      <section aria-labelledby="registrations-heading" className="flex flex-col gap-6">
        <h2 id="registrations-heading" className="font-display text-2xl font-semibold">
          Your registrations
        </h2>
        {registrations.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {registrations.map((registration) => (
              <li key={registration.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
                {registration.events ? (
                  <>
                    <Link href={`/events/${registration.events.slug}`} className="font-display text-lg font-semibold hover:underline underline-offset-4">
                      {registration.events.title}
                    </Link>
                    <p className="text-sm text-muted-foreground">{formatDateTime(registration.events.event_date)}</p>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">This event is no longer available.</p>
                )}
                <dl className="mt-auto grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Team</dt>
                    <dd className="font-medium">{registration.team_name ?? 'Solo'}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Problem statement</dt>
                    <dd className="font-medium">{registration.problem_statement_code ?? 'Not chosen'}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title="No registrations yet"
            description="Find an event you like and register with your team or solo."
            actionHref="/events"
            actionLabel="Browse events"
          />
        )}
      </section>
    </div>
  )
}
