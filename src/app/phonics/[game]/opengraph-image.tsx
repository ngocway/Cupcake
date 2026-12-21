import { ImageResponse } from 'next/og';
import type { AdventureGameId } from '@/lib/phonics-adventure';
import { PHONICS_GAME_BY_SLUG, PHONICS_GAME_SEO_LIST } from '@/lib/phonics-seo';

export const alt = 'Dolcake Phonics Island Game';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

function renderGameVectorIcon(id: AdventureGameId, accentFrom: string, accentTo: string) {
  switch (id) {
    case 'birds':
      return (
        <svg width="96" height="96" viewBox="0 0 64 64" fill="none">
          <ellipse cx="32" cy="36" rx="18" ry="15" fill={accentFrom} />
          <ellipse cx="36" cy="40" rx="10" ry="9" fill="#e0f2fe" />
          <circle cx="40" cy="27" r="3.5" fill="#0f172a" />
          <polygon points="48,31 58,34 48,38" fill="#fbbf24" />
          <path d="M14 35 C8 25, 16 18, 25 27 Z" fill={accentTo} />
        </svg>
      );
    case 'hammer':
      return (
        <svg width="96" height="96" viewBox="0 0 64 64" fill="none">
          <rect x="28" y="26" width="8" height="28" rx="4" fill="#b45309" />
          <rect x="14" y="12" width="36" height="16" rx="6" fill="#f59e0b" />
          <rect x="18" y="15" width="28" height="5" rx="2.5" fill="#fde68a" />
        </svg>
      );
    case 'car':
      return (
        <svg width="96" height="96" viewBox="0 0 64 64" fill="none">
          <path d="M12 36 L18 24 L42 24 L52 36 L52 45 L12 45 Z" fill={accentFrom} />
          <rect x="21" y="27" width="18" height="8" rx="3" fill="#ecfdf5" />
          <circle cx="21" cy="46" r="7" fill="#0f172a" />
          <circle cx="43" cy="46" r="7" fill="#0f172a" />
          <circle cx="21" cy="46" r="3" fill="#cbd5e1" />
          <circle cx="43" cy="46" r="3" fill="#cbd5e1" />
        </svg>
      );
    case 'monster':
      return (
        <svg width="96" height="96" viewBox="0 0 64 64" fill="none">
          <rect x="14" y="14" width="36" height="38" rx="18" fill={accentFrom} />
          <circle cx="25" cy="28" r="5" fill="#ffffff" />
          <circle cx="39" cy="28" r="5" fill="#ffffff" />
          <circle cx="26" cy="28" r="2.5" fill="#0f172a" />
          <circle cx="38" cy="28" r="2.5" fill="#0f172a" />
          <path d="M22 40 Q32 48 42 40" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'bubbles':
      return (
        <svg width="96" height="96" viewBox="0 0 64 64" fill="none">
          <circle cx="26" cy="36" r="15" fill={accentFrom} />
          <circle cx="21" cy="31" r="4" fill="#ffffff" />
          <circle cx="45" cy="22" r="9" fill="#38bdf8" />
          <circle cx="44" cy="44" r="6" fill="#7dd3fc" />
        </svg>
      );
    case 'reflex':
      return (
        <svg width="96" height="96" viewBox="0 0 64 64" fill="none">
          <polygon points="36,8 16,36 30,36 26,56 48,28 34,28" fill={accentFrom} />
        </svg>
      );
  }
}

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
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#fde047">
              <polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9" />
            </svg>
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
            {renderGameVectorIcon(meta.id, meta.accentFrom, meta.accentTo)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 820 }}>
            <div style={{ display: 'flex', fontSize: 64, fontWeight: 900, lineHeight: 1.08 }}>
              {meta.titleEn}
            </div>
            <div style={{ display: 'flex', fontSize: 34, fontWeight: 800, color: '#fef08a' }}>
              {`${meta.titleVi} · ${meta.shortTagEn}`}
            </div>
            <div style={{ display: 'flex', fontSize: 24, color: 'rgba(255,255,255,0.92)', lineHeight: 1.35 }}>
              82 Phonics Sounds · 635 Words · Short Vowels, Digraphs, Magic E & Vowel Teams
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
