import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

import { SITE_TAGLINE } from './site'

// Shared social card (Open Graph + Twitter) for every page under (client).
// Studio Reel look: light wash, Geist Italic headline, action-blue detail.
export const alt = 'eLearnify360: custom eLearning development agency, Toronto'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const dir = join(process.cwd(), 'src/app/(client)')
  const [italic, medium, logo] = await Promise.all([
    readFile(join(dir, 'fonts/og/Geist-Italic.ttf')),
    readFile(join(dir, 'fonts/og/Geist-Medium.ttf')),
    readFile(join(process.cwd(), 'public/logo/logo-dark.png')),
  ])
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background:
          'linear-gradient(135deg, #ffffff 0%, #eef2ff 55%, #ede9fe 100%)',
        fontFamily: 'Geist',
      }}
    >
      <img src={logoSrc} alt="" height={56} style={{ objectFit: 'contain' }} />

      <div
        style={{
          display: 'flex',
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: 84,
          lineHeight: 1.02,
          letterSpacing: '-0.03em',
          color: '#0f172a',
          maxWidth: 960,
        }}
      >
        {SITE_TAGLINE}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontSize: 30,
          fontWeight: 500,
          color: '#475569',
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 9999,
            background: '#2563eb',
          }}
        />
        Custom eLearning Development Agency · Toronto
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Geist', data: italic, style: 'italic', weight: 400 },
        { name: 'Geist', data: medium, style: 'normal', weight: 500 },
      ],
    }
  )
}
