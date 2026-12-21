import { PHONICS_45_DAYS_MAP } from './phonics-45-days-curriculum';
import {
  ADVANCED_DAY_SPECS,
  type AdventureLevelId,
} from './phonics-advanced-curriculum';
import type { PhonicsDayData, PhonicsWordItem } from './phonics-45-days-units';

export type { AdventureLevelId };

export type AdventureVowelId = 'a' | 'e' | 'i' | 'o' | 'u' | 'mix';

export interface AdventureLevelDef {
  id: AdventureLevelId;
  emoji: string;
  label: string;
  subtitle: string;
}

export const ADVENTURE_LEVELS: AdventureLevelDef[] = [
  { id: 'level1', emoji: '🌱', label: 'Level 1', subtitle: 'Short Vowels' },
  { id: 'level2', emoji: '🧩', label: 'Level 2', subtitle: 'Digraphs & Blends' },
  { id: 'level3', emoji: '✨', label: 'Level 3', subtitle: 'Magic E & Teams' },
];

export type AdventureGameId =
  | 'birds'
  | 'hammer'
  | 'car'
  | 'monster'
  | 'bubbles'
  | 'reflex';

export interface AdventureVowelLand {
  id: AdventureVowelId;
  emoji: string;
  letter: string;
  titleVi: string;
  titleEn: string;
  subtitleVi: string;
  subtitleEn: string;
  gradient: string;
  pillBg: string;
  pillText: string;
  border: string;
}

export interface AdventurePhonicsPack {
  id: string;
  level: AdventureLevelId;
  category?: string;
  emoji?: string;
  vowel: AdventureVowelId;
  rime: string;
  label: string;
  words: PhonicsWordItem[];
  dayData: PhonicsDayData;
}

export interface PhonicsAdventureCompletedRime {
  completedAt: string;
  starsEarned: number;
}

export interface PhonicsAdventureProgress {
  stars: number;
  completedRimes: Record<string, PhonicsAdventureCompletedRime>;
  unlockedWords: string[];
}

export const EMPTY_ADVENTURE_PROGRESS: PhonicsAdventureProgress = {
  stars: 0,
  completedRimes: {},
  unlockedWords: [],
};

export const ADVENTURE_VOWEL_LANDS: AdventureVowelLand[] = [
  {
    id: 'a',
    emoji: '🍎',
    letter: 'A',
    titleVi: 'Đảo Âm A',
    titleEn: 'Short A Island',
    subtitleVi: 'Vần -at, -an, -ap, -am...',
    subtitleEn: '-at, -an, -ap, -am families',
    gradient: 'from-rose-400 via-orange-400 to-amber-400',
    pillBg: 'bg-rose-100',
    pillText: 'text-rose-700',
    border: 'border-rose-300',
  },
  {
    id: 'e',
    emoji: '🥚',
    letter: 'E',
    titleVi: 'Thung Lũng E',
    titleEn: 'Short E Valley',
    subtitleVi: 'Vần -et, -en, -ed, -ell...',
    subtitleEn: '-et, -en, -ed, -ell families',
    gradient: 'from-emerald-400 via-teal-400 to-cyan-400',
    pillBg: 'bg-emerald-100',
    pillText: 'text-emerald-700',
    border: 'border-emerald-300',
  },
  {
    id: 'i',
    emoji: '🐷',
    letter: 'I',
    titleVi: 'Hồ Nước I',
    titleEn: 'Short I Lagoon',
    subtitleVi: 'Vần -it, -in, -ip, -ig...',
    subtitleEn: '-it, -in, -ip, -ig families',
    gradient: 'from-sky-400 via-cyan-400 to-indigo-400',
    pillBg: 'bg-sky-100',
    pillText: 'text-sky-700',
    border: 'border-sky-300',
  },
  {
    id: 'o',
    emoji: '🐶',
    letter: 'O',
    titleVi: 'Khu Rừng O',
    titleEn: 'Short O Forest',
    subtitleVi: 'Vần -ot, -op, -og, -ox...',
    subtitleEn: '-ot, -op, -og, -ox families',
    gradient: 'from-violet-400 via-purple-400 to-fuchsia-400',
    pillBg: 'bg-violet-100',
    pillText: 'text-violet-700',
    border: 'border-violet-300',
  },
  {
    id: 'u',
    emoji: '☀️',
    letter: 'U',
    titleVi: 'Đỉnh Núi U',
    titleEn: 'Short U Peak',
    subtitleVi: 'Vần -ug, -un, -ut, -ub...',
    subtitleEn: '-ug, -un, -ut, -ub families',
    gradient: 'from-amber-400 via-yellow-400 to-orange-400',
    pillBg: 'bg-amber-100',
    pillText: 'text-amber-800',
    border: 'border-amber-300',
  },
  {
    id: 'mix',
    emoji: '🎲',
    letter: '★',
    titleVi: 'Trộn Ngẫu Nhiên',
    titleEn: 'All-Star Mix',
    subtitleVi: 'Trộn tất cả vần A·E·I·O·U',
    subtitleEn: 'Shuffle all vowels A·E·I·O·U',
    gradient: 'from-pink-500 via-rose-500 to-amber-500',
    pillBg: 'bg-pink-100',
    pillText: 'text-pink-700',
    border: 'border-pink-300',
  },
];

// Review days in curriculum whose rime repeats an earlier pack; their words feed the Mix pools
const REVIEW_MIX_DAYS = new Set([10, 18, 27, 35, 44, 45]);
const ADVANCED_SPEC_BY_DAY = new Map(ADVANCED_DAY_SPECS.map((s) => [s.day, s]));

function buildAdventurePacks(): {
  packs: AdventurePhonicsPack[];
  allWords: PhonicsWordItem[];
  wordLookup: Record<string, PhonicsWordItem>;
} {
  const packs: AdventurePhonicsPack[] = [];
  const seenPackKeys = new Set<string>();
  const wordLookup: Record<string, PhonicsWordItem> = {};
  const mixStarWords: PhonicsWordItem[] = [];

  const allDays = Object.values(PHONICS_45_DAYS_MAP).sort((a, b) => a.day - b.day);

  for (const dayEntry of allDays) {
    for (const w of dayEntry.words) {
      const lower = w.word.toLowerCase();
      if (!wordLookup[lower]) {
        wordLookup[lower] = w;
      }
    }

    if (REVIEW_MIX_DAYS.has(dayEntry.day)) {
      if (dayEntry.day >= 44) {
        mixStarWords.push(...dayEntry.words);
      }
      continue;
    }

    const advSpec = ADVANCED_SPEC_BY_DAY.get(dayEntry.day);
    const level: AdventureLevelId = advSpec?.adventureLevel || 'level1';
    const rimeClean = dayEntry.rime.toLowerCase().trim();
    const packKey = advSpec
      ? `${level}:${rimeClean}`
      : `${dayEntry.vowel}:${rimeClean}`;
    if (seenPackKeys.has(packKey)) continue;
    seenPackKeys.add(packKey);

    const previewWords = dayEntry.words.slice(0, 3).map((w) => w.word).join(', ');
    packs.push({
      id: packKey,
      level,
      category: advSpec?.adventureCategory,
      emoji: advSpec?.adventureEmoji,
      vowel: dayEntry.vowel,
      rime: rimeClean,
      label: advSpec ? advSpec.overviewRime : `-${rimeClean}`,
      words: dayEntry.words,
      dayData: {
        ...dayEntry,
        stageTitle: advSpec ? `Phonics ${advSpec.overviewRime}` : `Phonics -${rimeClean}`,
        title: `${advSpec ? advSpec.overviewRime : `-${rimeClean}`} (${previewWords})`,
      },
    });
  }

  const allWords = Object.values(wordLookup);

  // Add curated 5-Vowel All-Star Mix pack + Champion Mix pack under "mix"
  const classicFive: PhonicsWordItem[] = [
    'cat',
    'bed',
    'pig',
    'dog',
    'sun',
    'hat',
    'map',
    'pen',
    'fish',
    'fox',
  ]
    .map((key) => wordLookup[key])
    .filter((w): w is PhonicsWordItem => Boolean(w));

  const fallbackFirst = packs[0]?.dayData;
  if (fallbackFirst) {
    packs.push({
      id: 'mix:aeiou',
      level: 'level1',
      vowel: 'mix',
      rime: 'aeiou',
      label: 'A·E·I·O·U',
      words: classicFive.length > 0 ? classicFive : allWords.slice(0, 6),
      dayData: {
        ...fallbackFirst,
        day: 99,
        vowel: 'a',
        rime: 'at',
        stageTitle: 'All-Star Mix',
        title: 'A·E·I·O·U Mix',
        words: classicFive.length > 0 ? classicFive : allWords.slice(0, 6),
      },
    });

    if (mixStarWords.length > 0) {
      const uniqueStar = Array.from(
        new Map(mixStarWords.map((w) => [w.word.toLowerCase(), w])).values()
      ).slice(0, 10);
      packs.push({
        id: 'mix:stars',
        level: 'level1',
        vowel: 'mix',
        rime: 'stars',
        label: 'All-Stars',
        words: uniqueStar,
        dayData: {
          ...fallbackFirst,
          day: 100,
          vowel: 'u',
          rime: 'un',
          stageTitle: 'All-Star Mix',
          title: 'Phonics All-Stars',
          words: uniqueStar,
        },
      });
    }
  }

  return { packs, allWords, wordLookup };
}

const BUILT = buildAdventurePacks();

export const ADVENTURE_PHONICS_PACKS = BUILT.packs;
export const ALL_ADVENTURE_WORDS = BUILT.allWords;
export const ADVENTURE_WORD_LOOKUP = BUILT.wordLookup;

export function getPacksForVowel(vowel: AdventureVowelId): AdventurePhonicsPack[] {
  return ADVENTURE_PHONICS_PACKS.filter((p) => p.level === 'level1' && p.vowel === vowel);
}

export function getPacksForLevel(level: AdventureLevelId): AdventurePhonicsPack[] {
  return ADVENTURE_PHONICS_PACKS.filter((p) => p.level === level && p.vowel !== 'mix');
}

export function buildRandomMixPackForLevel(level: AdventureLevelId): AdventurePhonicsPack {
  const pool =
    level === 'level1'
      ? ADVENTURE_PHONICS_PACKS.filter((p) => p.level === 'level1').flatMap((p) => p.words)
      : getPacksForLevel(level).flatMap((p) => p.words);

  const unique = Array.from(new Map(pool.map((w) => [w.word.toLowerCase(), w])).values());
  const shuffled = [...unique];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const picked = shuffled.slice(0, 6);
  const baseTemplate = ADVENTURE_PHONICS_PACKS[0].dayData;
  const levelLabel = level === 'level1' ? 'Level 1' : level === 'level2' ? 'Level 2' : 'Level 3';

  return {
    id: `mix:random-${level}`,
    level,
    vowel: 'mix',
    rime: picked[0]?.rime || 'at',
    label: `🎲 ${levelLabel} Mix`,
    words: picked,
    dayData: {
      ...baseTemplate,
      day: 102,
      vowel: picked[0]?.word ? baseTemplate.vowel : 'a',
      rime: picked[0]?.rime || 'at',
      stageTitle: `${levelLabel} Random Mix`,
      title: `${levelLabel} Shuffle Mix`,
      words: picked,
    },
  };
}

/**
 * Builds a fresh shuffled 6-word DayData pack across all vowels (or one specific vowel)
 * so kids can replay endless random phonics rounds inside any game.
 */
export function buildRandomMixPack(vowel: AdventureVowelId = 'mix'): AdventurePhonicsPack {
  const pool =
    vowel === 'mix'
      ? ALL_ADVENTURE_WORDS
      : getPacksForVowel(vowel).flatMap((p) => p.words);

  const unique = Array.from(new Map(pool.map((w) => [w.word.toLowerCase(), w])).values());
  const shuffled = [...unique];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const picked = shuffled.slice(0, 6);
  const baseTemplate = ADVENTURE_PHONICS_PACKS[0].dayData;
  const firstVowel = vowel === 'mix' ? 'a' : vowel;

  return {
    id: `mix:random-${vowel}`,
    level: 'level1',
    vowel,
    rime: picked[0]?.rime || 'at',
    label: vowel === 'mix' ? '🎲 Mix' : `🎲 ${vowel.toUpperCase()} Mix`,
    words: picked,
    dayData: {
      ...baseTemplate,
      day: 101,
      vowel: firstVowel,
      rime: picked[0]?.rime || 'at',
      stageTitle: 'Phonics Random Mix',
      title: vowel === 'mix' ? 'Random Mix (A·E·I·O·U)' : `Random Mix (${vowel.toUpperCase()})`,
      words: picked,
    },
  };
}

