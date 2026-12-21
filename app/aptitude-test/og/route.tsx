import { ImageResponse } from 'next/og'
import { HackfinityOgCard, OG_IMAGE_SIZE } from '@/lib/og-image'

export async function GET() {
  return new ImageResponse(
    <HackfinityOgCard
      eyebrow="Skills arena"
      title="Practice one skill at a time."
      description="Choose from five independent aptitude tests, including a complete 100-question assessment."
      details={['Quantitative · 25 questions', 'Logical · 25 questions', 'Verbal · 25 questions', 'Technical · 25 questions'].map((value) => (
        <span key={value} style={{ border: '1px solid #593881', borderRadius: 999, padding: '10px 16px', color: '#ddc7ff', fontSize: 19 }}>{value}</span>
      ))}
    />,
    OG_IMAGE_SIZE,
  )
}
