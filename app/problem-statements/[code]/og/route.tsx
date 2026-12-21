import { ImageResponse } from 'next/og'
import { getProblemStatement, getSectors } from '@/lib/data'
import { HackfinityOgCard, OG_IMAGE_SIZE } from '@/lib/og-image'

export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  const [statement, sectors] = await Promise.all([getProblemStatement(code), getSectors()])

  if (!statement) {
    return new ImageResponse(
      <HackfinityOgCard eyebrow="Problem statement" title="Explore real-world challenges" description="View and register on HACKFINITY." />,
      OG_IMAGE_SIZE,
    )
  }

  const sector = sectors.find((item) => item.slug === statement.sector_slug)?.name ?? statement.sector_slug
  const details = [
    `Problem ID · ${statement.code}`,
    `Sector · ${sector}`,
    `Difficulty · ${statement.difficulty}`,
  ].map((value) => (
    <span
      key={value}
      style={{ border: '1px solid #593881', borderRadius: 999, padding: '10px 16px', color: '#ddc7ff', fontSize: 20 }}
    >
      {value}
    </span>
  ))

  return new ImageResponse(
    <HackfinityOgCard
      eyebrow="Problem statement"
      title={statement.title}
      description="View & Register on HACKFINITY."
      details={details}
    />,
    OG_IMAGE_SIZE,
  )
}
