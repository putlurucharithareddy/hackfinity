import { ImageResponse } from 'next/og'
import { notFound } from 'next/navigation'
import { HackfinityOgCard, OG_IMAGE_SIZE } from '@/lib/og-image'

const tests = {
  quantitative: { title: 'Quantitative Aptitude', detail: '25 questions · 25 minutes' },
  logical: { title: 'Logical Reasoning', detail: '25 questions · 25 minutes' },
  verbal: { title: 'Verbal Ability', detail: '25 questions · 25 minutes' },
  technical: { title: 'Technical Aptitude', detail: '25 questions · 25 minutes' },
  full: { title: 'Full 4-Section Aptitude Test', detail: '100 questions · 90 minutes' },
} as const

export async function GET(_request: Request, { params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const test = tests[section as keyof typeof tests]
  if (!test) notFound()

  return new ImageResponse(
    <HackfinityOgCard
      eyebrow="Skills arena"
      title={test.title}
      description={test.detail}
      details={[
        <span key="test" style={{ border: '1px solid #593881', borderRadius: 999, padding: '10px 16px', color: '#ddc7ff', fontSize: 20 }}>Take the test on HACKFINITY</span>,
      ]}
    />,
    OG_IMAGE_SIZE,
  )
}
