import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #13111c 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Indigo accent bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            background: 'linear-gradient(90deg, #6d28d9, #818cf8)',
          }}
        />

        {/* Monogram */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 80,
            height: 80,
            borderRadius: 16,
            background: 'rgba(109, 40, 217, 0.15)',
            border: '1px solid rgba(109, 40, 217, 0.4)',
            marginBottom: 32,
          }}
        >
          <span style={{ color: '#818cf8', fontSize: 32, fontWeight: 700, letterSpacing: '-1px' }}>
            HR
          </span>
        </div>

        <h1
          style={{
            color: '#f9fafb',
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: '-2px',
            margin: 0,
          }}
        >
          Himanshu Ramavat
        </h1>

        <p
          style={{
            color: '#818cf8',
            fontSize: 26,
            fontWeight: 500,
            letterSpacing: 2,
            textTransform: 'uppercase',
            margin: '12px 0 0',
          }}
        >
          TYPO3 &amp; PHP Developer
        </p>

        <div
          style={{
            display: 'flex',
            gap: 12,
            marginTop: 40,
          }}
        >
          {['PHP', 'TYPO3 CMS', 'MySQL', 'React', 'Docker'].map((tag) => (
            <span
              key={tag}
              style={{
                padding: '6px 16px',
                borderRadius: 999,
                background: 'rgba(109, 40, 217, 0.15)',
                border: '1px solid rgba(109, 40, 217, 0.3)',
                color: '#a5b4fc',
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <p style={{ color: '#6b7280', fontSize: 18, marginTop: 48 }}>
          himanshuramavat.in
        </p>
      </div>
    ),
    { ...size },
  )
}
