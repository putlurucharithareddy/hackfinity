import type { ReactNode } from 'react'

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const

export function HackfinityOgCard({
  eyebrow,
  title,
  description,
  details,
  footer = 'Created by INFINITY CODERS',
}: {
  eyebrow: string
  title: string
  description: string
  details?: ReactNode
  footer?: string
}) {
  const titleSize = title.length > 70 ? 48 : title.length > 44 ? 60 : 76

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '58px 72px',
        background: 'linear-gradient(135deg, #080611 0%, #100b20 56%, #1b0d35 100%)',
        color: '#f7f4ff',
        fontFamily: 'Arial, sans-serif',
        border: '2px solid #482a77',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <span
          aria-hidden="true"
          style={{ color: '#d5b9ff', fontSize: 54, fontWeight: 700, lineHeight: 1 }}
        >
          ∞
        </span>
        <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: 5 }}>HACKFINITY</span>
        <span
          style={{
            marginLeft: 'auto',
            border: '1px solid #7750a9',
            borderRadius: 999,
            padding: '10px 18px',
            color: '#d5b9ff',
            fontSize: 17,
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          {eyebrow}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 1030 }}>
        <div style={{ fontSize: titleSize, lineHeight: 1.08, fontWeight: 800, letterSpacing: -2 }}>{title}</div>
        <div style={{ fontSize: 27, lineHeight: 1.35, color: '#c9c2d8' }}>{description}</div>
        {details ? <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>{details}</div> : null}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid #392752',
          paddingTop: 20,
          color: '#b9a2dc',
          fontSize: 19,
          letterSpacing: 1,
        }}
      >
        <span>{footer}</span>
        <span>HACK BEYOND LIMITS. CREATE BEYOND IMAGINATION.</span>
      </div>
    </div>
  )
}
