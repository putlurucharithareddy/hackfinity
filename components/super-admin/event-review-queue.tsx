import Link from 'next/link'
import { updateEventStatus } from '@/app/super-admin/actions'
import { EmptyState } from '@/components/empty-state'
import { approveButtonClass, rejectButtonClass } from '@/components/super-admin/review-action-classes'
import type { getAdminQueues } from '@/lib/data'
import { formatDateTime } from '@/lib/format'

type SubmittedEvent = Awaited<ReturnType<typeof getAdminQueues>>['events'][number]

export function EventReviewQueue({ events }: { events: SubmittedEvent[] }) {
  return (
    <section aria-labelledby="events-heading" className="flex flex-col gap-5">
      <h2 id="events-heading" className="font-display text-2xl font-semibold">
        Submitted events
      </h2>
      {events.length > 0 ? (
        <ul className="flex flex-col gap-4">
          {events.map((event) => (
            <li
              key={event.id}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex flex-col gap-1">
                <Link href={`/events/${event.slug}`} className="font-medium underline-offset-4 hover:underline">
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
                  <button type="submit" className={approveButtonClass}>
                    Publish
                  </button>
                </form>
                <form action={updateEventStatus}>
                  <input type="hidden" name="eventId" value={event.id} />
                  <input type="hidden" name="status" value="rejected" />
                  <button type="submit" className={rejectButtonClass}>
                    Reject
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No events awaiting review"
          description="Submitted events will appear here until they are published or rejected."
        />
      )}
    </section>
  )
}
