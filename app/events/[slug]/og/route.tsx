import { ImageResponse } from 'next/og'
import { getEventBySlug, getSectors } from '@/lib/data'
import { HackfinityOgCard, OG_IMAGE_SIZE } from '@/lib/og-image'

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [event, sectors] = await Promise.all([getEventBySlug(slug), getSectors()])

  if (!event || event.status !== 'published') {
    return new ImageResponse(
      <HackfinityOgCard eyebrow="HACKFINITY event" title="Discover your next challenge" description="Hackathons, competitions, and more." />,
      OG_IMAGE_SIZE,
    )
  }

  const sector = sectors.find((item) => item.slug === event.sector_slug)?.name ?? 'Open sector'
  const eventDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(event.event_date))
  const details = [
    `Organizer · ${event.organizer_name}`,
    `Sector · ${sector}`,
    `${eventDate} · ${event.mode}`,
    event.prize_pool ? `Prize pool · ${event.prize_pool}` : null,
  ]
    .filter((value): value is string => Boolean(value))
    .map((value) => (
      <span
        key={value}
        style={{ border: '1px solid #593881', borderRadius: 999, padding: '10px 16px', color: '#ddc7ff', fontSize: 19 }}
      >
        {value}
      </span>
    ))

  return new ImageResponse(
    <HackfinityOgCard
      eyebrow={event.event_type}
      title={event.title}
      description="Discover the event and register on HACKFINITY."
      details={details}
    />,
    OG_IMAGE_SIZE,
  )
}
