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
    seoTitle: 'Bird Wire Blending – 3D Phonics Blending Game for Kids | Đàn Chim Ghép Vần | Dolcake',
    seoDescription:
      'Play Bird Wire Blending free! Watch 3D clay birds perch and sing each English letter sound, then blend CVC, digraphs, Magic E & vowel teams. Game Đàn Chim Ghép Vần học Phonics cho bé 5–6 tuổi.',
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
    seoTitle: 'Gold Hammer Smash – Interactive Phonics Rock Smash Game | Búa Vàng Đập Đá | Dolcake',
    seoDescription:
      'Tap rocks with a 3D toy hammer to crack open hidden phonics pictures & hear native sounds! Play Gold Hammer Smash (Búa Vàng Đập Đá) free for ages 5–6 at Dolcake.',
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
    seoTitle: 'Letter Race Car – Phonics Path Tracing Game for Kids | Xe Đua Chữ Cái | Dolcake',
    seoDescription:
      'Draw the racing track connecting phonics letters in order to zoom to the finish line! Play Letter Race Car (Xe Đua Chữ Cái) free to master English spelling for ages 5–7.',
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
    seoTitle: 'Hungry Momo – Feed the Phonics Cookie Monster Game | Quái Vật Momo | Dolcake',
    seoDescription:
      'Listen to English phonics words and feed the matching cookie to cute 3D Momo Monster! Play Hungry Momo (Quái Vật Momo) free to practice word recognition for kids.',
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
    seoTitle: 'Crystal Bubbles – Touch & Blend Phonics Bubbles Game | Bong Bóng Ghép Âm | Dolcake',
    seoDescription:
      'Pop glowing 3D crystal sound bubbles to hear every English phoneme and blend words step by step! Free interactive Phonics Lab (Bong Bóng Ghép Âm) for young readers.',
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
    seoTitle: 'Lightning Hunt – Fast Phonics Listening & Reflex Game | Kho Báu Phản Xạ | Dolcake',
    seoDescription:
      'Hear native English phonics audio and race to tap the matching 3D picture treasure! Play Lightning Hunt (Kho Báu Phản Xạ) free to boost kids listening speed.',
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
  const { pack, levelTitleEn, levelTitleVi, slug } = entry;
  const wordList = pack.words.map((w) => w.word).join(', ');
  const title = `${pack.label} Phonics (${wordList}) – ${game.titleEn} | Luyện ${pack.label} ${game.titleVi} | Dolcake`;
  const description = `Practice ${pack.label} (${levelTitleEn}: ${wordList}) with native audio & 3D illustrations in ${game.titleEn}. Luyện đọc đánh vần vần ${pack.label} (${levelTitleVi}) miễn phí qua game ${game.titleVi} cho bé 5–8 tuổi.`;
  const keywords = [
    `${pack.label} phonics`,
    `${pack.label} words for kids`,
    ...pack.words.map((w) => `${w.word} phonics`),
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
