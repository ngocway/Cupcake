import {
  ADVENTURE_PHONICS_PACKS,
  type AdventureGameId,
  type AdventureLevelId,
  type AdventurePhonicsPack,
} from './phonics-adventure';

export interface PhonicsGameSeoMeta {
  id: AdventureGameId;
  slug: string;
  emoji: string;
  titleEn: string;
  titleVi: string;
  shortTagEn: string;
  shortTagVi: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  accentFrom: string;
  accentTo: string;
}

export const PHONICS_GAME_SEO_LIST: PhonicsGameSeoMeta[] = [
  {
    id: 'birds',
    slug: 'bird-wire-blending',
    emoji: '🐦',
    titleEn: 'Bird Wire Blending',
    titleVi: 'Đàn Chim Ghép Vần',
    shortTagEn: 'Audio Blending',
    shortTagVi: 'Ghép âm đánh vần',
    seoTitle: 'Bird Wire Blending – Đàn Chim Ghép Vần Phonics | Dolcake',
    seoDescription:
      'Play Bird Wire Blending free! Kids watch 3D birds sing each sound & blend 635 English words. Game Đàn Chim Ghép Vần học Phonics miễn phí cho bé 4–8 tuổi.',
    keywords: [
      'bird wire blending',
      'phonics blending game',
      'cvc blending for kids',
      'learn to read phonics',
      'học ghép vần tiếng anh cho bé',
      'trò chơi đánh vần phonics',
      'đàn chim ghép vần',
      'dolcake phonics',
    ],
    accentFrom: '#0ea5e9',
    accentTo: '#2563eb',
  },
  {
    id: 'hammer',
    slug: 'gold-hammer-smash',
    emoji: '🔨',
    titleEn: 'Gold Hammer Smash',
    titleVi: 'Búa Vàng Đập Đá',
    shortTagEn: 'Rock Smash',
    shortTagVi: 'Đập đá đoán từ',
    seoTitle: 'Gold Hammer Smash – Búa Vàng Đập Đá Phonics | Dolcake',
    seoDescription:
      'Tap rocks with a 3D toy hammer to crack open hidden pictures & hear English sounds! Play Gold Hammer Smash (Búa Vàng Đập Đá) free for ages 4–8 at Dolcake.',
    keywords: [
      'gold hammer smash phonics',
      'interactive phonics game',
      'tap and read phonics',
      'kindergarten reading game',
      'búa vàng đập đá phonics',
      'trò chơi học phát âm tiếng anh cho bé 5 tuổi',
      'dolcake phonics',
    ],
    accentFrom: '#f59e0b',
    accentTo: '#ea580c',
  },
  {
    id: 'car',
    slug: 'letter-race-car',
    emoji: '🏎️',
    titleEn: 'Letter Race Car',
    titleVi: 'Xe Đua Chữ Cái',
    shortTagEn: 'Track Tracing',
    shortTagVi: 'Vẽ đường đua chữ cái',
    seoTitle: 'Letter Race Car – Xe Đua Chữ Cái Phonics | Dolcake',
    seoDescription:
      'Draw the racing path connecting English phonics letters to zoom to the finish line! Play Letter Race Car (Xe Đua Chữ Cái) free for ages 4–8 at Dolcake.',
    keywords: [
      'letter race car phonics',
      'phonics tracing game',
      'cvc spelling game for kids',
      'preschool literacy game',
      'xe đua chữ cái tiếng anh',
      'game tập đánh vần cho trẻ mẫu giáo',
      'dolcake phonics',
    ],
    accentFrom: '#10b981',
    accentTo: '#059669',
  },
  {
    id: 'monster',
    slug: 'hungry-momo-monster',
    emoji: '👾',
    titleEn: 'Hungry Momo',
    titleVi: 'Quái Vật Momo',
    shortTagEn: 'Feed the Cookie',
    shortTagVi: 'Đút bánh quy chữ',
    seoTitle: 'Hungry Momo – Quái Vật Momo Phonics Game | Dolcake',
    seoDescription:
      'Listen to native English words and feed the matching cookie to cute 3D Momo Monster! Play Hungry Momo (Quái Vật Momo) free for ages 4–8 at Dolcake.',
    keywords: [
      'hungry momo phonics game',
      'feed the monster phonics',
      'english word recognition game kids',
      'phonics listening game',
      'quái vật momo học phonics',
      'game nghe chọn từ tiếng anh cho bé',
      'dolcake phonics',
    ],
    accentFrom: '#8b5cf6',
    accentTo: '#7c3aed',
  },
  {
    id: 'bubbles',
    slug: 'crystal-sound-bubbles',
    emoji: '🫧',
    titleEn: 'Crystal Bubbles',
    titleVi: 'Bong Bóng Ghép Âm',
    shortTagEn: 'Sound Bubbles',
    shortTagVi: 'Chạm bong bóng ghép âm',
    seoTitle: 'Crystal Bubbles – Bong Bóng Ghép Âm Phonics | Dolcake',
    seoDescription:
      'Pop glowing 3D crystal sound bubbles to hear every English phoneme & blend words step by step! Free interactive Phonics Lab for ages 4–8 at Dolcake.',
    keywords: [
      'crystal bubbles phonics',
      'phonics sound bubbles',
      'phonemic awareness game',
      'interactive phoneme blending',
      'bong bóng ghép âm phonics',
      'học phát âm tiếng anh trẻ em miễn phí',
      'dolcake phonics',
    ],
    accentFrom: '#06b6d4',
    accentTo: '#0284c7',
  },
  {
    id: 'reflex',
    slug: 'lightning-treasure-hunt',
    emoji: '⚡',
    titleEn: 'Lightning Hunt',
    titleVi: 'Kho Báu Phản Xạ',
    shortTagEn: 'Speed Reflex',
    shortTagVi: 'Nghe nhanh chọn hình',
    seoTitle: 'Lightning Hunt – Kho Báu Phản Xạ Phonics | Dolcake',
    seoDescription:
      'Hear native English phonics audio and race to tap the matching 3D picture treasure! Play Lightning Hunt (Kho Báu Phản Xạ) free for ages 4–8.',
    keywords: [
      'lightning hunt phonics',
      'phonics listening reflex game',
      'english vocabulary listening kids',
      'kindergarten phonics quiz game',
      'kho báu phản xạ tiếng anh',
      'luyện nghe từ vựng tiếng anh cho bé 5 tuổi',
      'dolcake phonics',
    ],
    accentFrom: '#f43f5e',
    accentTo: '#e11d48',
  },
];

export const PHONICS_GAME_BY_ID: Record<AdventureGameId, PhonicsGameSeoMeta> = Object.fromEntries(
  PHONICS_GAME_SEO_LIST.map((g) => [g.id, g])
) as Record<AdventureGameId, PhonicsGameSeoMeta>;

export const PHONICS_GAME_BY_SLUG: Record<string, PhonicsGameSeoMeta> = Object.fromEntries(
  PHONICS_GAME_SEO_LIST.map((g) => [g.slug, g])
);

export function getPackSeoSlug(pack: AdventurePhonicsPack): string {
  if (pack.id === 'mix:aeiou') return 'mix-all-vowels';
  if (pack.id === 'mix:stars') return 'mix-all-stars';
  if (pack.level === 'level1') {
    return `short-${pack.vowel}-${pack.rime}`;
  }
  if (pack.level === 'level2') {
    return `${pack.rime}-sound`;
  }
  if (pack.category === 'magic-e') {
    return `magic-e-${pack.rime}`;
  }
  if (pack.category === 'teams') {
    return `vowel-team-${pack.rime}`;
  }
  if (pack.category === 'bossy-r') {
    return `bossy-r-${pack.rime}`;
  }
  return `${pack.level}-${pack.rime}`;
}

export interface PhonicsPackSeoEntry {
  slug: string;
  pack: AdventurePhonicsPack;
  levelTitleEn: string;
  levelTitleVi: string;
}

const LEVEL_NAMES: Record<AdventureLevelId, { en: string; vi: string }> = {
  level1: { en: 'Short Vowels', vi: 'Nguyên âm ngắn' },
  level2: { en: 'Digraphs & Blends', vi: 'Âm ghép & Cụm phụ âm' },
  level3: { en: 'Magic E, Vowel Teams & Bossy R', vi: 'Nguyên âm dài Magic E & Nguyên âm đôi' },
};

export const PHONICS_PACK_SEO_ENTRIES: PhonicsPackSeoEntry[] = ADVENTURE_PHONICS_PACKS.map(
  (pack) => ({
    slug: getPackSeoSlug(pack),
    pack,
    levelTitleEn: LEVEL_NAMES[pack.level].en,
    levelTitleVi: LEVEL_NAMES[pack.level].vi,
  })
);

export const PHONICS_PACK_BY_SLUG: Record<string, PhonicsPackSeoEntry> = Object.fromEntries(
  PHONICS_PACK_SEO_ENTRIES.map((e) => [e.slug, e])
);

export const PHONICS_SLUG_BY_PACK_ID: Record<string, string> = Object.fromEntries(
  PHONICS_PACK_SEO_ENTRIES.map((e) => [e.pack.id, e.slug])
);

export function getPackHref(gameId: AdventureGameId, pack: AdventurePhonicsPack): string {
  const gameSlug = PHONICS_GAME_BY_ID[gameId].slug;
  const packSlug = PHONICS_SLUG_BY_PACK_ID[pack.id] || getPackSeoSlug(pack);
  return `/phonics/${gameSlug}/${packSlug}`;
}

export function getGameHref(gameId: AdventureGameId): string {
  return `/phonics/${PHONICS_GAME_BY_ID[gameId].slug}`;
}

export function buildPackSeoMetadata(
  game: PhonicsGameSeoMeta,
  entry: PhonicsPackSeoEntry
): {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
} {
  const { pack, levelTitleEn, slug } = entry;
  const allWords = pack.words.map((w) => w.word);

  // Keep <title> within Google SERP sweet spot (~65 chars max)
  let title = `${pack.label} Phonics – ${game.titleEn} | Dolcake`;
  for (const count of [3, 2]) {
    const sample = allWords.slice(0, count).join(', ');
    const candidate = `${pack.label} Phonics (${sample}) – ${game.titleEn} | Dolcake`;
    if (candidate.length <= 65) {
      title = candidate;
      break;
    }
  }

  // Fit up to 6 example words in meta description while staying <= 160 chars
  let description = `Practice ${pack.label} in ${game.titleEn}. Luyện đánh vần ${pack.label} miễn phí qua game ${game.titleVi} cho bé 4–8 tuổi.`;
  for (let count = Math.min(6, allWords.length); count >= 2; count--) {
    const sample = allWords.slice(0, count).join(', ');
    const candidate = `Practice ${pack.label} (${sample}) in ${game.titleEn}. Luyện đánh vần ${pack.label} miễn phí qua game ${game.titleVi} cho bé 4–8 tuổi.`;
    if (candidate.length <= 160) {
      description = candidate;
      break;
    }
  }

  const keywords = [
    `${pack.label} phonics`,
    `${pack.label} words for kids`,
    ...allWords.map((w) => `${w} phonics`),
    `${game.titleEn.toLowerCase()} phonics`,
    levelTitleEn.toLowerCase(),
    `học vần ${pack.label} tiếng anh`,
    `${game.titleVi.toLowerCase()} cho bé`,
    'dolcake phonics',
  ];
  return {
    title,
    description,
    keywords,
    canonical: `https://dolcake.com/phonics/${game.slug}/${slug}`,
  };
}
