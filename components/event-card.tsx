import Link from 'next/link'
import { formatDateTime, isDeadlinePassed } from '@/lib/format'
import type { EventListItem } from '@/lib/data'

export function EventCard({ event, sectorName }: { event: EventListItem; sectorName?: string | null }) {
  const registrationClosed = isDeadlinePassed(event.registration_deadline)

  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
        {sectorName ? <span className="rounded-full bg-secondary px-2.5 py-1 text-foreground">{sectorName}</span> : null}
        <span className="rounded-full bg-primary/15 px-2.5 py-1 text-primary">{event.event_type}</span>
        <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{event.mode}</span>
        <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{event.difficulty}</span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold leading-snug text-balance">
          <Link href={`/events/${event.slug}`} className="hover:underline underline-offset-4">
            {event.title}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground">by {event.organizer_name}</p>
      </div>
      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{event.description}</p>
      <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
        <div className="flex flex-col gap-1">
          <dt className="text-muted-foreground">Event date</dt>
          <dd className="font-medium">{formatDateTime(event.event_date)}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-muted-foreground">Registration</dt>
          <dd className={`font-medium ${registrationClosed ? 'text-muted-foreground' : 'text-accent'}`}>
            {registrationClosed ? 'Closed' : `Until ${formatDateTime(event.registration_deadline)}`}
          </dd>
        </div>
      </dl>
    </article>
  )
}
