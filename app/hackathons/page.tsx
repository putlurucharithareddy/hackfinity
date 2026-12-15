import type { Metadata } from 'next'
import { EmptyState } from '@/components/empty-state'
import { EventCard } from '@/components/event-card'
import { getPublishedEvents, getSectorsWithEventCounts } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Hackathons',
  description: 'Explore hackathons and their problem statements from verified organizers.',
}

export default async function HackathonsPage() {
  const [events, sectors] = await Promise.all([
    getPublishedEvents({ type: 'Hackathon' }),
    getSectorsWithEventCounts(),
  ])
  const sectorNames = new Map(sectors.map((sector) => [sector.slug, sector.name]))

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6">
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-4xl font-bold tracking-tight">Hackathons</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Explore hackathons and problem statements from organizers the HACKFINITY team has reviewed.
        </p>
      </header>

      {events.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              sectorName={event.sector_slug ? sectorNames.get(event.sector_slug) : undefined}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No hackathons available yet"
          description="Check back after an organizer submits a hackathon and it is approved."
          actionHref="/events"
          actionLabel="Browse all events"
        />
      )}
    </main>
  )
}
