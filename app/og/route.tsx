import { ImageResponse } from 'next/og';
import { avatarDataUri } from './avatar';

const clamp = (value: string | null, max: number) => {
  const text = (value ?? '').trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
};

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clamp(searchParams.get('title'), 120) || 'Kye Gomez';
  const subtitle = clamp(searchParams.get('subtitle'), 150);
  const kicker = clamp(searchParams.get('kicker'), 40);
  const titleSize = title.length > 80 ? 50 : title.length > 48 ? 60 : 74;

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          padding: '64px 72px',
          color: '#f2f2f2',
          backgroundColor: '#050505',
          backgroundImage: 'linear-gradient(180deg, #000000 0%, #0a0a0a 45%, #1a1a1a 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img
            src={avatarDataUri}
            width={84}
            height={84}
            alt=""
            style={{ borderRadius: 42, border: '2px solid #2a2a2a' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 22 }}>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.5 }}>Kye Gomez</div>
            <div style={{ fontSize: 22, color: '#8a8a8a', marginTop: 2 }}>Founder &amp; CEO of Swarms</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {kicker ? (
            <div
              style={{
                fontSize: 22,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: '#8a8a8a',
                marginBottom: 18,
              }}
            >
              {kicker}
            </div>
          ) : null}
          <div style={{ fontSize: titleSize, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>{title}</div>
          {subtitle ? (
            <div style={{ fontSize: 28, lineHeight: 1.35, color: '#b0b0b0', marginTop: 22 }}>{subtitle}</div>
          ) : null}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid #2a2a2a',
            paddingTop: 22,
            fontSize: 22,
            color: '#8a8a8a',
          }}
        >
          <div>kyegomez.com</div>
          <div>Multi-agent AI · Research · Open source</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
