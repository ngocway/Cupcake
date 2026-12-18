import { ImageResponse } from 'next/og';
import { PHONICS_GAME_BY_SLUG, PHONICS_GAME_SEO_LIST } from '@/lib/phonics-seo';

export const alt = 'Dolcake Phonics Island Game';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: Promise<{ game: string }>;
}) {
  const { game } = await params;
  const meta = PHONICS_GAME_BY_SLUG[game] || PHONICS_GAME_SEO_LIST[0];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: `linear-gradient(135deg, ${meta.accentFrom} 0%, ${meta.accentTo} 100%)`,
          padding: '56px 72px',
          fontFamily: 'system-ui, sans-serif',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: 'rgba(255,255,255,0.2)',
              borderRadius: 999,
              padding: '10px 24px',
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            <span>🏝️</span>
            <span>DOLCAKE PHONICS ISLAND</span>
          </div>
          <div
            style={{
              display: 'flex',
              background: '#fbbf24',
              color: '#0f172a',
              borderRadius: 999,
              padding: '10px 24px',
              fontSize: 24,
              fontWeight: 900,
            }}
          >
            FREE · AGES 4–8
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          <div
            style={{
              width: 170,
              height: 170,
              borderRadius: 42,
              background: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 96,
              boxShadow: '0 20px 45px rgba(15,23,42,0.28)',
            }}
          >
            {meta.emoji}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 820 }}>
            <div style={{ display: 'flex', fontSize: 64, fontWeight: 900, lineHeight: 1.08 }}>
              {meta.titleEn}
            </div>
            <div style={{ display: 'flex', fontSize: 34, fontWeight: 800, color: '#fef08a' }}>
              {`${meta.titleVi} · ${meta.shortTagEn}`}
            </div>
            <div style={{ display: 'flex', fontSize: 24, color: 'rgba(255,255,255,0.92)', lineHeight: 1.35 }}>
              82 Phonics Sounds · 362 Words · Short Vowels, Digraphs, Magic E & Vowel Teams
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          {['Level 1: A·E·I·O·U', 'Level 2: sh·ch·th·Blends', 'Level 3: Magic E & Teams'].map(
            (badge) => (
              <div
                key={badge}
                style={{
                  display: 'flex',
                  background: 'rgba(255,255,255,0.18)',
                  border: '2px solid rgba(255,255,255,0.45)',
                  borderRadius: 20,
                  padding: '12px 22px',
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                {badge}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
