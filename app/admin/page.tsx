import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { updateEventStatus, updateOrganizerStatus } from '@/app/admin/actions'
import { EmptyState } from '@/components/empty-state'
import { getAdminQueues, getCurrentUserProfile } from '@/lib/data'
import { formatDateTime } from '@/lib/format'

export const metadata: Metadata = {
  title: 'Admin review',
}

const actionButtonClass =
  'inline-flex h-9 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export default async function AdminPage() {
  const session = await getCurrentUserProfile()
  if (!session) redirect('/login')
  if (session.profile?.role !== 'super_admin') redirect('/dashboard')

  const { organizers, events } = await getAdminQueues()

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-12 sm:px-6">
      <header className="flex flex-col gap-3">
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
          Back to dashboard
        </Link>
        <h1 className="font-display text-4xl font-bold tracking-tight">Review queue</h1>
        <p className="text-muted-foreground">Approve organizers and publish submitted events.</p>
      </header>

      <section aria-labelledby="organizers-heading" className="flex flex-col gap-5">
        <h2 id="organizers-heading" className="font-display text-2xl font-semibold">
          Organizer applications
        </h2>
        {organizers.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {organizers.map((organizer) => (
              <li key={organizer.id} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-start md:justify-between">
                <div className="flex max-w-2xl flex-col gap-2">
                  <p className="font-medium">
                    {organizer.full_name}
                    {organizer.organization ? `, ${organizer.organization}` : ''}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{organizer.description ?? 'No description provided.'}</p>
                  <p className="text-xs text-muted-foreground">Mobile: {organizer.mobile ?? 'Not provided'}</p>
                </div>
                <div className="flex shrink-0 gap-3">
                  <form action={updateOrganizerStatus}>
                    <input type="hidden" name="profileId" value={organizer.id} />
                    <input type="hidden" name="status" value="approved" />
                    <button type="submit" className={`${actionButtonClass} bg-primary text-primary-foreground hover:bg-primary/90`}>
                      Approve
                    </button>
                  </form>
                  <form action={updateOrganizerStatus}>
                    <input type="hidden" name="profileId" value={organizer.id} />
                    <input type="hidden" name="status" value="rejected" />
                    <button type="submit" className={`${actionButtonClass} border border-border hover:bg-secondary`}>
                      Reject
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No pending organizers" description="New organizer applications will appear here." />
        )}
      </section>

      <section aria-labelledby="events-heading" className="flex flex-col gap-5">
        <h2 id="events-heading" className="font-display text-2xl font-semibold">
          Submitted events
        </h2>
        {events.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {events.map((event) => (
              <li key={event.id} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-1">
                  <Link href={`/events/${event.slug}`} className="font-medium hover:underline underline-offset-4">
                    {event.title}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    {event.event_type} by {event.organizer_name}, {formatDateTime(event.event_date)}
                  </p>
                </div>
                <div className="flex shrink-0 gap-3">
                  <form action={updateEventStatus}>
                    <input type="hidden" name="eventId" value={event.id} />
                    <input type="hidden" name="status" value="published" />
                    <button type="submit" className={`${actionButtonClass} bg-primary text-primary-foreground hover:bg-primary/90`}>
                      Publish
                    </button>
                  </form>
                  <form action={updateEventStatus}>
                    <input type="hidden" name="eventId" value={event.id} />
                    <input type="hidden" name="status" value="rejected" />
                    <button type="submit" className={`${actionButtonClass} border border-border hover:bg-secondary`}>
                      Reject
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No events awaiting review" description="Submitted events will appear here until they are published or rejected." />
        )}
      </section>
    </div>
  )
}
