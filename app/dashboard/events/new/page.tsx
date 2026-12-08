import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { EmptyState } from '@/components/empty-state'
import { EventForm } from '@/components/event-form'
import { getCurrentUserProfile, getSectors } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Create event',
}

export default async function NewEventPage() {
  const session = await getCurrentUserProfile()
  if (!session) redirect('/login')

  const isApprovedOrganizer =
    session.profile?.role === 'organizer' && session.profile.organizer_status === 'approved'

  if (!isApprovedOrganizer) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
        <EmptyState
          title="Organizer approval required"
          description="Only approved organizers can submit events. Your account status is shown on your dashboard."
          actionHref="/dashboard"
          actionLabel="Back to dashboard"
        />
      </div>
    )
  }

  const sectors = await getSectors()

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-12 sm:px-6">
      <header className="flex flex-col gap-3">
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
          Back to dashboard
        </Link>
        <h1 className="font-display text-3xl font-bold tracking-tight">Submit an event</h1>
        <p className="leading-relaxed text-muted-foreground">
          Events are reviewed before they appear publicly. Registration deadlines must fall before the event date.
        </p>
      </header>
      <EventForm sectors={sectors} />
    </div>
  )
}
