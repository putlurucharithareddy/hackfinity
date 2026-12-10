import { updateOrganizerStatus } from '@/app/super-admin/actions'
import { EmptyState } from '@/components/empty-state'
import { approveButtonClass, rejectButtonClass } from '@/components/super-admin/review-action-classes'
import type { getAdminQueues } from '@/lib/data'

type PendingOrganizer = Awaited<ReturnType<typeof getAdminQueues>>['organizers'][number]

export function OrganizerReviewQueue({ organizers }: { organizers: PendingOrganizer[] }) {
  return (
    <section aria-labelledby="organizers-heading" className="flex flex-col gap-5">
      <h2 id="organizers-heading" className="font-display text-2xl font-semibold">
        Organizer applications
      </h2>
      {organizers.length > 0 ? (
        <ul className="flex flex-col gap-4">
          {organizers.map((organizer) => (
            <li
              key={organizer.id}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-start md:justify-between"
            >
              <div className="flex max-w-2xl flex-col gap-2">
                <p className="font-medium">
                  {organizer.full_name}
                  {organizer.organization ? `, ${organizer.organization}` : ''}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {organizer.description ?? 'No description provided.'}
                </p>
                <p className="text-xs text-muted-foreground">Mobile: {organizer.mobile ?? 'Not provided'}</p>
              </div>
              <div className="flex shrink-0 gap-3">
                <form action={updateOrganizerStatus}>
                  <input type="hidden" name="profileId" value={organizer.id} />
                  <input type="hidden" name="status" value="approved" />
                  <button type="submit" className={approveButtonClass}>
                    Approve
                  </button>
                </form>
                <form action={updateOrganizerStatus}>
                  <input type="hidden" name="profileId" value={organizer.id} />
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
        <EmptyState title="No pending organizers" description="New organizer applications will appear here." />
      )}
    </section>
  )
}
