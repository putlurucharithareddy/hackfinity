import type { Metadata } from 'next'
import { signOut } from '@/app/auth/actions'
import { EventReviewQueue } from '@/components/super-admin/event-review-queue'
import { OrganizerReviewQueue } from '@/components/super-admin/organizer-review-queue'
import { getAdminQueues } from '@/lib/data'
import { requireSuperAdmin } from '@/lib/super-admin'

export const metadata: Metadata = {
  title: 'Super admin dashboard',
  robots: { index: false, follow: false },
}

export default async function SuperAdminDashboardPage() {
  const session = await requireSuperAdmin()
  const { organizers, events } = await getAdminQueues()

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-12 sm:px-6">
      <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Super admin</p>
          <h1 className="font-display text-4xl font-bold tracking-tight">Review queue</h1>
          <p className="text-muted-foreground">
            Signed in as {session.user.email}. {organizers.length} organizer{organizers.length === 1 ? '' : 's'} and{' '}
            {events.length} event{events.length === 1 ? '' : 's'} waiting for review.
          </p>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="inline-flex h-9 items-center rounded-full border border-border px-4 text-sm font-medium transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Sign out
          </button>
        </form>
      </header>

      <OrganizerReviewQueue organizers={organizers} />
      <EventReviewQueue events={events} />
    </div>
  )
}
