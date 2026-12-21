import { ImageResponse } from 'next/og'
import { HackfinityOgCard, OG_IMAGE_SIZE } from '@/lib/og-image'

export async function GET() {
  return new ImageResponse(
    <HackfinityOgCard
      eyebrow="Hackathons · Challenges · Aptitude"
      title="Hack Beyond Limits. Create Beyond Imagination."
      description="Discover hackathons, 17 sectors, 51 problem statements, coding challenges, and aptitude tests."
    />,
    OG_IMAGE_SIZE,
  )
}
