import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 38,
        background: '#100b20',
        color: '#d5b9ff',
        fontFamily: 'Arial, sans-serif',
        fontSize: 142,
        fontWeight: 700,
        lineHeight: 1,
      }}
    >
      ∞
    </div>,
    size,
  )
}
