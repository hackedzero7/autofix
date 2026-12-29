import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt =
  'vehiclebatteriesreplacementautoacrepairs Abu Dhabi - 24/7 Roadside Car Battery Replacement & Auto AC Repairs';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 80px',
          fontFamily: 'sans-serif',
          color: '#ffffff',
          position: 'relative',
        }}
      >
        {/* Decorative background glow */}
        <div
          style={{
            position: 'absolute',
            top: '-80px',
            right: '-80px',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'rgba(245, 158, 11, 0.15)',
            filter: 'blur(80px)',
          }}
        />

        {/* Top Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <div
              style={{
                background: '#f59e0b',
                color: '#064e3b',
                padding: '10px 16px',
                borderRadius: '12px',
                fontSize: 28,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ⚡
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  color: '#ffffff',
                }}
              >
                vehiclebatteries
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: '#f59e0b',
                }}
              >
                replacementautoacrepairs
              </span>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(245, 158, 11, 0.2)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              color: '#f59e0b',
              padding: '8px 20px',
              borderRadius: '999px',
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
            }}
          >
            Abu Dhabi • 24/7 Roadside
          </div>
        </div>

        {/* Center Main Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            maxWidth: '950px',
          }}
        >
          <h1
            style={{
              fontSize: 54,
              fontWeight: 900,
              lineHeight: 1.15,
              color: '#ffffff',
              margin: 0,
              letterSpacing: '-1px',
            }}
          >
            24/7 Car Battery Replacement & Auto AC Repairs
          </h1>
          <p
            style={{
              fontSize: 24,
              color: '#d1fae5',
              margin: 0,
              lineHeight: 1.4,
              fontWeight: 500,
            }}
          >
            Fast mobile roadside assistance arriving in 15–20 minutes across Abu Dhabi with 1–3 year warranty on authentic brands.
          </p>
        </div>

        {/* Bottom Feature Badges */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
            paddingTop: '30px',
          }}
        >
          <div style={{ display: 'flex', gap: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 18, fontWeight: 700, color: '#f59e0b' }}>
              <span>✓</span>
              <span style={{ color: '#ffffff' }}>15–20 Min Arrival</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 18, fontWeight: 700, color: '#f59e0b' }}>
              <span>✓</span>
              <span style={{ color: '#ffffff' }}>1-3 Year Warranty</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 18, fontWeight: 700, color: '#f59e0b' }}>
              <span>★</span>
              <span style={{ color: '#ffffff' }}>4.9/5 Google Rating</span>
            </div>
          </div>

          <div
            style={{
              background: '#f59e0b',
              color: '#064e3b',
              padding: '12px 28px',
              borderRadius: '12px',
              fontSize: 20,
              fontWeight: 900,
              letterSpacing: '0.5px',
            }}
          >
            Call: 0558436326
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

