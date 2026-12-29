import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { EmptyState } from '@/components/empty-state'
import { EventCard } from '@/components/event-card'
import { inputClass, primarySubmitClass } from '@/components/form-controls'
import { ProblemCard } from '@/components/problem-card'
import { SectorCard } from '@/components/sector-card'
import { HOME_QUICK_FILTERS } from '@/lib/constants'
import { getProblemStatements, getPublishedEvents, getSectorsWithEventCounts } from '@/lib/data'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    images: [{ url: 'https://www.hackfinity.infinitycoders-ai.cv/og', width: 1200, height: 630, alt: 'HACKFINITY — Hack Beyond Limits. Create Beyond Imagination.' }],
  },
}

const FEATURED_STATEMENT_CODES = ['PS-AI-01', 'PS-CY-02', 'PS-FT-03']

export default async function HomePage() {
  const [sectors, events, statements] = await Promise.all([
    getSectorsWithEventCounts(),
    getPublishedEvents({}),
    getProblemStatements({}),
  ])

  const upcomingEvents = events.slice(0, 3)
  const sectorNames = new Map(sectors.map((sector) => [sector.slug, sector.name]))
  const featuredStatements = FEATURED_STATEMENT_CODES.flatMap((code) => {
    const statement = statements.find((item) => item.code === code)
    return statement ? [statement] : []
  })

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'INFINITY CODERS',
    url: 'https://www.hackfinity.infinitycoders-ai.cv/',
    logo: 'https://www.hackfinity.infinitycoders-ai.cv/infinity-mark.svg',
    brand: {
      '@type': 'Brand',
      name: 'HACKFINITY',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c') }}
      />
      <section aria-labelledby="hero-heading" className="border-b border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
          <div className="flex flex-col gap-6">
            <h1
              id="hero-heading"
              className="font-display text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              Build something that matters, then ship it.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Find events across AI, cybersecurity, fintech, healthtech and more, and start from problem statements
              that real organizers care about.
            </p>
            <form action="/events" role="search" className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="hero-search" className="sr-only">
                Search events
              </label>
              <input
                id="hero-search"
                name="q"
                type="search"
                placeholder="Search hackathons or organizers"
                className={`${inputClass} sm:flex-1`}
              />
              <button type="submit" className={primarySubmitClass}>
                Search events
              </button>
            </form>
            <ul className="flex flex-wrap gap-2" aria-label="Browse by event type">
              {HOME_QUICK_FILTERS.map((filter) => (
                <li key={filter.label}>
                  <Link
                    href={filter.href}
                    className="inline-flex rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                  >
                    {filter.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-border bg-card">
            <Image
              src="/images/hero-energy.png"
              alt="Glowing violet and cyan energy lines sweeping across a dark background"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="sectors-heading" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 id="sectors-heading" className="font-display text-3xl font-bold tracking-tight">
              Explore by sector
            </h2>
            <p className="max-w-2xl text-muted-foreground">
              Pick a sector to see every published event in it.
            </p>
          </div>
          <Link href="/problem-statements" className="text-sm font-medium text-accent hover:text-accent/80">
            View all problem statements
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sectors.map((sector) => (
            <SectorCard key={sector.slug} sector={sector} />
          ))}
        </div>
      </section>

      <section aria-labelledby="events-heading" className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="events-heading" className="font-display text-3xl font-bold tracking-tight">
            Upcoming events
          </h2>
          <Link href="/events" className="text-sm font-medium text-accent hover:text-accent/80">
            Browse all events
          </Link>
        </div>
        {upcomingEvents.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {upcomingEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                sectorName={event.sector_slug ? sectorNames.get(event.sector_slug) : undefined}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No published events yet"
            description="Organizer submissions appear here once an admin reviews and approves them."
            actionHref="/sign-up?type=organizer"
            actionLabel="Apply as an organizer"
          />
        )}
      </section>

      <section aria-labelledby="featured-heading" className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="featured-heading" className="font-display text-3xl font-bold tracking-tight">
            Start from a problem statement
          </h2>
          <Link href="/problem-statements" className="text-sm font-medium text-accent hover:text-accent/80">
            See all {statements.length} statements
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredStatements.map((statement) => (
            <ProblemCard
              key={statement.code}
              statement={statement}
              sectorName={sectorNames.get(statement.sector_slug)}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="organizer-heading" className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6">
        <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 id="organizer-heading" className="font-display text-2xl font-bold tracking-tight">
              Host a hackathon or challenge
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Organizers apply once, get reviewed by the HACKFINITY team, and then publish events to students across
              the platform.
            </p>
          </div>
          <Link href="/sign-up?type=organizer" className={`${primarySubmitClass} shrink-0`}>
            Apply as an organizer
          </Link>
        </div>
      </section>
    </>
  )
}
