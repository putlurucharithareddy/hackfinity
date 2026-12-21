import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RegisterForm } from '@/components/register-form'
import {
  getCurrentUserProfile,
  getEventBySlug,
  getMyRegistrationForEvent,
  getProblemStatements,
  getSectors,
} from '@/lib/data'
import { formatDateTime, isDeadlinePassed } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

const STATUS_LABELS = {
  pending: 'Awaiting admin review',
  published: 'Published',
  rejected: 'Not approved',
} as const

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  if (!event || event.status !== 'published') {
    return { title: 'Event not found', robots: { index: false, follow: false } }
  }
  const pageUrl = `/events/${event.slug}`
  const imageUrl = `https://www.hackfinity.infinitycoders-ai.cv/events/${event.slug}/og`
  const description = event.description.slice(0, 160)
  return {
    title: event.title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: 'article',
      siteName: 'HACKFINITY',
      title: event.title,
      description,
      url: pageUrl,
      images: [
        { url: imageUrl, width: 1200, height: 630, alt: `${event.title} — HACKFINITY event` },
        ...(event.banner_url ? [{ url: event.banner_url, width: 1200, height: 630, alt: `${event.title} banner` }] : []),
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: event.title,
      description,
      images: [imageUrl],
    },
  }
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  )
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  if (!event) notFound()

  const session = await getCurrentUserProfile()
  const userId = session?.user.id
  const isOrganizer = userId === event.organizer_id
  const registrationClosed = isDeadlinePassed(event.registration_deadline)
  const canRegister = event.status === 'published' && !registrationClosed && !isOrganizer

  const [existingRegistration, sectors, sectorStatements] = await Promise.all([
    userId ? getMyRegistrationForEvent(event.id, userId) : Promise.resolve(null),
    getSectors(),
    event.sector_slug ? getProblemStatements({ sector: event.sector_slug }) : Promise.resolve([]),
  ])

  const sectorName = sectors.find((sector) => sector.slug === event.sector_slug)?.name
  const eventUrl = `https://www.hackfinity.infinitycoders-ai.cv/events/${event.slug}`
  const eventSchema = event.status === 'published'
    ? {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: event.title,
        description: event.description,
        startDate: event.event_date,
        endDate: event.event_date,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode:
          event.mode === 'Online'
            ? 'https://schema.org/OnlineEventAttendanceMode'
            : event.mode === 'Hybrid'
              ? 'https://schema.org/MixedEventAttendanceMode'
              : 'https://schema.org/OfflineEventAttendanceMode',
        url: eventUrl,
        image: event.banner_url ?? `https://www.hackfinity.infinitycoders-ai.cv/events/${event.slug}/og`,
        organizer: { '@type': 'Organization', name: event.organizer_name },
        location:
          event.mode === 'Online'
            ? { '@type': 'VirtualLocation', url: eventUrl }
            : { '@type': 'Place', name: event.mode },
      }
    : null

  return (
    <article className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-12 sm:px-6">
      {eventSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema).replace(/</g, '\\u003c') }}
        />
      )}
      <Link href="/events" className="text-sm text-muted-foreground hover:text-foreground">
        Back to events
      </Link>

      {event.status !== 'published' && (isOrganizer || session?.profile?.role === 'super_admin') && (
        <p role="status" className="rounded-xl border border-accent/40 bg-accent/10 px-5 py-4 text-sm">
          This event is {STATUS_LABELS[event.status].toLowerCase()}. Only you and HACKFINITY admins can see it until it is
          published.
        </p>
      )}

      <header className="flex flex-col gap-4 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-primary/15 px-2.5 py-1 text-primary">{event.event_type}</span>
          <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{event.mode}</span>
          <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{event.difficulty}</span>
          {sectorName && <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{sectorName}</span>}
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight text-balance">{event.title}</h1>
        <p className="text-muted-foreground">Organized by {event.organizer_name}</p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <h2 className="font-display text-xl font-semibold">About this event</h2>
            <p className="leading-relaxed whitespace-pre-line text-muted-foreground">{event.description}</p>
          </section>
          {event.eligibility && (
            <section className="flex flex-col gap-3">
              <h2 className="font-display text-xl font-semibold">Eligibility</h2>
              <p className="leading-relaxed whitespace-pre-line text-muted-foreground">{event.eligibility}</p>
            </section>
          )}
        </div>

        <aside className="flex flex-col gap-8">
          <dl className="grid gap-5 rounded-2xl border border-border bg-card p-6">
            <Fact label="Event date" value={formatDateTime(event.event_date)} />
            <Fact
              label="Registration deadline"
              value={`${formatDateTime(event.registration_deadline)}${registrationClosed ? ' (closed)' : ''}`}
            />
            <Fact label="Team size" value={`Up to ${event.team_size_max}`} />
            {event.prize_pool && <Fact label="Prize pool" value={event.prize_pool} />}
          </dl>

          <section aria-labelledby="register-heading" className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
            <h2 id="register-heading" className="font-display text-xl font-semibold">
              Register
            </h2>
            {existingRegistration ? (
              <p role="status" className="text-sm leading-relaxed text-muted-foreground">
                You are registered
                {existingRegistration.team_name ? ` as team ${existingRegistration.team_name}` : ''}.
                {existingRegistration.problem_statement_code
                  ? ` Problem statement: ${existingRegistration.problem_statement_code}.`
                  : ''}
              </p>
            ) : isOrganizer ? (
              <p className="text-sm text-muted-foreground">You organize this event, so you cannot register for it.</p>
            ) : !userId ? (
              <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                <p>Log in to register for this event.</p>
                <Link href="/login" className="w-fit font-medium text-accent underline underline-offset-4">
                  Log in
                </Link>
              </div>
            ) : !canRegister ? (
              <p className="text-sm text-muted-foreground">
                {registrationClosed ? 'Registration is closed for this event.' : 'Registration opens once this event is published.'}
              </p>
            ) : (
              <RegisterForm
                eventId={event.id}
                eventSlug={event.slug}
                teamSizeMax={event.team_size_max}
                problemStatements={sectorStatements}
                prefill={{
                  fullName: session?.profile?.full_name ?? '',
                  mobile: session?.profile?.mobile ?? '',
                  email: session?.user.email ?? '',
                  teamName: session?.profile?.team_name ?? '',
                }}
              />
            )}
          </section>

          {sectorStatements.length > 0 && (
            <Link href={`/problem-statements?sector=${event.sector_slug}`} className="text-sm font-medium text-accent underline underline-offset-4">
              Browse {sectorName ?? 'sector'} problem statements
            </Link>
          )}
        </aside>
      </div>
    </article>
  )
}
