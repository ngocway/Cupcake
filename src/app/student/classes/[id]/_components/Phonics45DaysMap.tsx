'use client';

import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  Trophy,
  Star,
  BookOpen,
  Gamepad2,
  Layers,
  ArrowRight,
  CheckCircle2,
  Maximize,
  Minimize,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  PHONICS_45_DAY_OVERVIEW,
  getPhonicsDayDataByNumber,
} from '@/lib/phonics-45-days-units';
import { ADVANCED_DAY_SPECS } from '@/lib/phonics-advanced-curriculum';
import { PhonicsBlendingLab } from './phonics/PhonicsBlendingLab';
import { PhonicsFlashcardsStation } from './phonics/PhonicsFlashcardsStation';
import { PhonicsDecodableStoryStation } from './phonics/PhonicsDecodableStoryStation';
import { playPopSound } from './phonics/PhonicsAudioEffects';

const PhonicsGameHub = dynamic(
  () => import('./phonics/PhonicsGameHub').then((m) => m.PhonicsGameHub),
  { ssr: false }
);

const PhonicsBirdsBlendingGame = dynamic(
  () =>
    import('./phonics/PhonicsBirdsBlendingGame').then(
      (m) => m.PhonicsBirdsBlendingGame
    ),
  { ssr: false }
);

const PhonicsHammerSmashGame = dynamic(
  () =>
    import('./phonics/PhonicsHammerSmashGame').then(
      (m) => m.PhonicsHammerSmashGame
    ),
  { ssr: false }
);

const PhonicsReflexGame = dynamic(
  () => import('./phonics/PhonicsReflexGame').then((m) => m.PhonicsReflexGame),
  { ssr: false }
);

const PhonicsMonsterGame = dynamic(
  () => import('./phonics/PhonicsMonsterGame').then((m) => m.PhonicsMonsterGame),
  { ssr: false }
);

const PhonicsCarTracingGame = dynamic(
  () => import('./phonics/PhonicsCarTracingGame').then((m) => m.PhonicsCarTracingGame),
  { ssr: false }
);
import { ShineBorder } from '@/components/ui/shine-border';
import { SparklesText } from '@/components/ui/sparkles-text';
import { Particles } from '@/components/ui/particles';
import { NumberTicker } from '@/components/ui/number-ticker';
import { Dock, DockWaveItem } from '@/components/ui/dock';
import { GlareHover } from '@/components/ui/glare-hover';
import { Ripple } from '@/components/ui/ripple';

const SKY_BG_IMAGE =
  'https://media.dolcake.com/assests/Vocab/dolcake_15_islands/background_2to1.jpg';

export type PhonicsStationKey = 'blending' | 'flashcards' | 'game' | 'story';

interface PhonicsStationDef {
  key: PhonicsStationKey;
  order: number;
  badge: string;
  title: string;
  subtitle: string;
  time: string;
  xp: number;
  iconBg: string;
  pillBg: string;
  cardSurface: string;
  cardBorder3D: string;
  btnFront: string;
  btnEdge: string;
  accentText: string;
}

const PHONICS_STATIONS: PhonicsStationDef[] = [
  {
    key: 'blending',
    order: 1,
    badge: '🚩 Trạm 1: Khởi Hành',
    title: 'Máy Ghép Vần',
    subtitle: '3 trò chơi: Đàn chim, Búa đập đá & Bong bóng',
    time: '10p',
    xp: 15,
    iconBg: 'from-rose-500 to-pink-500',
    pillBg: 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xs',
    cardSurface:
      'bg-gradient-to-b from-[#fff7f9] via-[#ffeff3] to-[#ffe4eb] dark:from-slate-800 dark:via-slate-800 dark:to-slate-850',
    cardBorder3D:
      'border-rose-200/90 dark:border-rose-800/70 shadow-[0_6px_0_#fda4af,0_12px_24px_rgba(244,63,94,0.1)] hover:shadow-[0_8px_0_#fda4af,0_16px_28px_rgba(244,63,94,0.18)]',
    btnFront: 'bg-gradient-to-b from-[#ff5c82] via-[#f43f5e] to-[#e11d48] border-[#fecdd3]',
    btnEdge: 'bg-[#9f1239]',
    accentText: 'text-rose-600 dark:text-rose-400',
  },
  {
    key: 'flashcards',
    order: 2,
    badge: '🃏 Trạm 2: Vui Học',
    title: 'Thẻ Từ Vựng',
    subtitle: 'Học từ vựng hoạt hình',
    time: '10p',
    xp: 10,
    iconBg: 'from-emerald-400 to-teal-500',
    pillBg: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xs',
    cardSurface:
      'bg-gradient-to-b from-[#f3fef9] via-[#e6faef] to-[#d4f5e4] dark:from-slate-800 dark:via-slate-800 dark:to-slate-850',
    cardBorder3D:
      'border-emerald-200/90 dark:border-emerald-800/70 shadow-[0_6px_0_#6ee7b7,0_12px_24px_rgba(16,185,129,0.1)] hover:shadow-[0_8px_0_#6ee7b7,0_16px_28px_rgba(16,185,129,0.18)]',
    btnFront: 'bg-gradient-to-b from-[#34d399] via-[#10b981] to-[#059669] border-[#a7f3d0]',
    btnEdge: 'bg-[#065f46]',
    accentText: 'text-emerald-700 dark:text-emerald-400',
  },
  {
    key: 'game',
    order: 3,
    badge: '🎮 Trạm 3: Luyện Tập',
    title: 'Khu Vui Chơi Phonics',
    subtitle: '3 trò chơi: Quái vật, Đua xe & Bong bóng',
    time: '10p',
    xp: 20,
    iconBg: 'from-amber-400 to-orange-500',
    pillBg: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs',
    cardSurface:
      'bg-gradient-to-b from-[#fffdf4] via-[#fef6da] to-[#fdecc2] dark:from-slate-800 dark:via-slate-800 dark:to-slate-850',
    cardBorder3D:
      'border-amber-200/90 dark:border-amber-800/70 shadow-[0_6px_0_#fcd34d,0_12px_24px_rgba(245,158,11,0.1)] hover:shadow-[0_8px_0_#fcd34d,0_16px_28px_rgba(245,158,11,0.18)]',
    btnFront: 'bg-gradient-to-b from-[#fbbf24] via-[#f59e0b] to-[#ea580c] border-[#fde68a]',
    btnEdge: 'bg-[#9a3412]',
    accentText: 'text-amber-700 dark:text-amber-400',
  },
  {
    key: 'story',
    order: 4,
    badge: '📖 Trạm 4: Đích Đến',
    title: '[BÀI ĐỌC] Decodable Story',
    subtitle: 'The Fat Cat on the Mat',
    time: '15p',
    xp: 20,
    iconBg: 'from-sky-400 to-blue-600',
    pillBg: 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-xs',
    cardSurface:
      'bg-gradient-to-b from-[#f4fbff] via-[#e5f4fe] to-[#d2ecfc] dark:from-slate-800 dark:via-slate-800 dark:to-slate-850',
    cardBorder3D:
      'border-sky-200/90 dark:border-sky-800/70 shadow-[0_6px_0_#7dd3fc,0_12px_24px_rgba(14,165,233,0.1)] hover:shadow-[0_8px_0_#7dd3fc,0_16px_28px_rgba(14,165,233,0.18)]',
    btnFront: 'bg-gradient-to-b from-[#38bdf8] via-[#0ea5e9] to-[#2563eb] border-[#bae6fd]',
    btnEdge: 'bg-[#1e40af]',
    accentText: 'text-sky-700 dark:text-sky-400',
  },
];

interface StageConfig {
  stage: number;
  shortLabel: string;
  name: string;
  range: string;
  emoji: string;
  vowel: string;
  skyVeil: string;
  particleColor: string;
  activeTabGradient: string;
  activeTabShadow: string;
  rimeColor: string;
  islandEdge: string;
  islandBorder: string;
  islandBg: string;
  topCanopyGradient: string;
  chipStyle: string;
  roadBorder: string;
  roadStart: string;
  roadMid: string;
  roadEnd: string;
}

const STAGES: StageConfig[] = [
  {
    stage: 1,
    shortLabel: 'Short A',
    name: 'Chặng 1: Short A',
    range: 'Ngày 1 – 10',
    emoji: '🍎',
    vowel: 'A',
    skyVeil: 'from-sky-400/25 via-sky-200/15 to-amber-100/40',
    particleColor: '#f43f5e',
    activeTabGradient: 'from-[#ff5c82] via-[#f43f5e] to-[#e11d48]',
    activeTabShadow: 'shadow-[0_4px_0_#9f1239,0_8px_18px_rgba(244,63,94,0.35)] border-rose-200',
    rimeColor: 'text-[#e11d48]',
    islandEdge: '#be123c',
    islandBorder: 'border-rose-300',
    islandBg: 'from-[#ffffff] via-[#fff7f9] to-[#ffe4eb]',
    topCanopyGradient: 'from-[#ff6b8b] via-[#f43f5e] to-[#e11d48]',
    chipStyle: 'bg-rose-50 text-rose-700 border-rose-200/80',
    roadBorder: '#9f1239',
    roadStart: '#fb7185',
    roadMid: '#f59e0b',
    roadEnd: '#f43f5e',
  },
  {
    stage: 2,
    shortLabel: 'Short E',
    name: 'Chặng 2: Short E',
    range: 'Ngày 11 – 18',
    emoji: '🥚',
    vowel: 'E',
    skyVeil: 'from-teal-400/25 via-emerald-100/20 to-amber-100/35',
    particleColor: '#10b981',
    activeTabGradient: 'from-[#34d399] via-[#10b981] to-[#059669]',
    activeTabShadow: 'shadow-[0_4px_0_#065f46,0_8px_18px_rgba(16,185,129,0.35)] border-emerald-200',
    rimeColor: 'text-[#059669]',
    islandEdge: '#047857',
    islandBorder: 'border-emerald-300',
    islandBg: 'from-[#ffffff] via-[#f2fdf7] to-[#dcfce7]',
    topCanopyGradient: 'from-[#34d399] via-[#10b981] to-[#059669]',
    chipStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    roadBorder: '#065f46',
    roadStart: '#34d399',
    roadMid: '#f59e0b',
    roadEnd: '#10b981',
  },
  {
    stage: 3,
    shortLabel: 'Short I',
    name: 'Chặng 3: Short I',
    range: 'Ngày 19 – 27',
    emoji: '🐟',
    vowel: 'I',
    skyVeil: 'from-sky-500/25 via-cyan-100/20 to-indigo-100/35',
    particleColor: '#0284c7',
    activeTabGradient: 'from-[#38bdf8] via-[#0ea5e9] to-[#0284c7]',
    activeTabShadow: 'shadow-[0_4px_0_#075985,0_8px_18px_rgba(14,165,233,0.35)] border-sky-200',
    rimeColor: 'text-[#0284c7]',
    islandEdge: '#0369a1',
    islandBorder: 'border-sky-300',
    islandBg: 'from-[#ffffff] via-[#f0f9ff] to-[#e0f2fe]',
    topCanopyGradient: 'from-[#38bdf8] via-[#0ea5e9] to-[#0284c7]',
    chipStyle: 'bg-sky-50 text-sky-700 border-sky-200/80',
    roadBorder: '#075985',
    roadStart: '#38bdf8',
    roadMid: '#f59e0b',
    roadEnd: '#0284c7',
  },
  {
    stage: 4,
    shortLabel: 'Short O',
    name: 'Chặng 4: Short O',
    range: 'Ngày 28 – 35',
    emoji: '🦊',
    vowel: 'O',
    skyVeil: 'from-amber-400/25 via-orange-100/20 to-yellow-100/40',
    particleColor: '#ea580c',
    activeTabGradient: 'from-[#fbbf24] via-[#f59e0b] to-[#ea580c]',
    activeTabShadow: 'shadow-[0_4px_0_#9a3412,0_8px_18px_rgba(245,158,11,0.35)] border-amber-200',
    rimeColor: 'text-[#d97706]',
    islandEdge: '#b45309',
    islandBorder: 'border-amber-300',
    islandBg: 'from-[#ffffff] via-[#fffbeb] to-[#fef3c7]',
    topCanopyGradient: 'from-[#fbbf24] via-[#f59e0b] to-[#ea580c]',
    chipStyle: 'bg-amber-50 text-amber-800 border-amber-200/80',
    roadBorder: '#9a3412',
    roadStart: '#fbbf24',
    roadMid: '#f97316',
    roadEnd: '#ea580c',
  },
  {
    stage: 5,
    shortLabel: 'Short U',
    name: 'Chặng 5: Short U & Đích',
    range: 'Ngày 36 – 45',
    emoji: '🦆',
    vowel: 'U',
    skyVeil: 'from-violet-400/25 via-fuchsia-100/20 to-amber-100/35',
    particleColor: '#7c3aed',
    activeTabGradient: 'from-[#a78bfa] via-[#8b5cf6] to-[#7c3aed]',
    activeTabShadow: 'shadow-[0_4px_0_#5b21b6,0_8px_18px_rgba(139,92,246,0.35)] border-violet-200',
    rimeColor: 'text-[#7c3aed]',
    islandEdge: '#5b21b6',
    islandBorder: 'border-violet-300',
    islandBg: 'from-[#ffffff] via-[#f5f3ff] to-[#ede9fe]',
    topCanopyGradient: 'from-[#a78bfa] via-[#8b5cf6] to-[#7c3aed]',
    chipStyle: 'bg-violet-50 text-violet-700 border-violet-200/80',
    roadBorder: '#4c1d95',
    roadStart: '#a78bfa',
    roadMid: '#ec4899',
    roadEnd: '#7c3aed',
  },
  {
    stage: 6,
    shortLabel: 'Mở rộng 6',
    name: 'Chặng 6 (Nâng cao): Vần+ & Âm Ghép',
    range: 'Ngày 46 – 61',
    emoji: '🧩',
    vowel: 'SH',
    skyVeil: 'from-cyan-400/25 via-sky-100/20 to-teal-100/35',
    particleColor: '#0891b2',
    activeTabGradient: 'from-[#22d3ee] via-[#06b6d4] to-[#0891b2]',
    activeTabShadow: 'shadow-[0_4px_0_#155e75,0_8px_18px_rgba(6,182,212,0.35)] border-cyan-200',
    rimeColor: 'text-[#0e7490]',
    islandEdge: '#0e7490',
    islandBorder: 'border-cyan-300',
    islandBg: 'from-[#ffffff] via-[#ecfeff] to-[#cffafe]',
    topCanopyGradient: 'from-[#22d3ee] via-[#06b6d4] to-[#0891b2]',
    chipStyle: 'bg-cyan-50 text-cyan-800 border-cyan-200/80',
    roadBorder: '#155e75',
    roadStart: '#22d3ee',
    roadMid: '#38bdf8',
    roadEnd: '#0891b2',
  },
  {
    stage: 7,
    shortLabel: 'Magic E',
    name: 'Chặng 7 (Nâng cao): Nguyên Âm Dài Magic E',
    range: 'Ngày 62 – 74',
    emoji: '🪄',
    vowel: 'a_e',
    skyVeil: 'from-fuchsia-400/25 via-pink-100/20 to-amber-100/35',
    particleColor: '#db2777',
    activeTabGradient: 'from-[#f472b6] via-[#ec4899] to-[#db2777]',
    activeTabShadow: 'shadow-[0_4px_0_#9d174d,0_8px_18px_rgba(236,72,153,0.35)] border-pink-200',
    rimeColor: 'text-[#be185d]',
    islandEdge: '#be185d',
    islandBorder: 'border-pink-300',
    islandBg: 'from-[#ffffff] via-[#fdf2f8] to-[#fce7f3]',
    topCanopyGradient: 'from-[#f472b6] via-[#ec4899] to-[#db2777]',
    chipStyle: 'bg-pink-50 text-pink-800 border-pink-200/80',
    roadBorder: '#9d174d',
    roadStart: '#f472b6',
    roadMid: '#fb7185',
    roadEnd: '#db2777',
  },
  {
    stage: 8,
    shortLabel: 'Teams & R',
    name: 'Chặng 8 (Nâng cao): Nguyên Âm Đôi & Âm R',
    range: 'Ngày 75 – 86',
    emoji: '🚂',
    vowel: 'AI',
    skyVeil: 'from-orange-400/25 via-amber-100/20 to-yellow-100/35',
    particleColor: '#ea580c',
    activeTabGradient: 'from-[#fb923c] via-[#f97316] to-[#ea580c]',
    activeTabShadow: 'shadow-[0_4px_0_#9a3412,0_8px_18px_rgba(249,115,22,0.35)] border-orange-200',
    rimeColor: 'text-[#c2410c]',
    islandEdge: '#c2410c',
    islandBorder: 'border-orange-300',
    islandBg: 'from-[#ffffff] via-[#fff7ed] to-[#ffedd5]',
    topCanopyGradient: 'from-[#fb923c] via-[#f97316] to-[#ea580c]',
    chipStyle: 'bg-orange-50 text-orange-800 border-orange-200/80',
    roadBorder: '#9a3412',
    roadStart: '#fb923c',
    roadMid: '#fbbf24',
    roadEnd: '#ea580c',
  },
];

interface CardColorTheme {
  topCanopyGradient: string;
  edgeHex: string;
  chipStyle: string;
  activeChipStyle: string;
}

const CARD_COLOR_PALETTE: CardColorTheme[] = [
  {
    // 0: Coral Rose
    topCanopyGradient: 'from-[#ff6b8b] via-[#f43f5e] to-[#e11d48]',
    edgeHex: '#be123c',
    chipStyle: 'bg-rose-50 text-rose-700 border-rose-200/90',
    activeChipStyle: 'bg-rose-500 text-white border-rose-400',
  },
  {
    // 1: Sky Azure
    topCanopyGradient: 'from-[#38bdf8] via-[#0ea5e9] to-[#0284c7]',
    edgeHex: '#0369a1',
    chipStyle: 'bg-sky-50 text-sky-700 border-sky-200/90',
    activeChipStyle: 'bg-sky-500 text-white border-sky-400',
  },
  {
    // 2: Mint Emerald
    topCanopyGradient: 'from-[#34d399] via-[#10b981] to-[#059669]',
    edgeHex: '#047857',
    chipStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200/90',
    activeChipStyle: 'bg-emerald-500 text-white border-emerald-400',
  },
  {
    // 3: Berry Fuchsia
    topCanopyGradient: 'from-[#e879f9] via-[#d946ef] to-[#c026d3]',
    edgeHex: '#86198f',
    chipStyle: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200/90',
    activeChipStyle: 'bg-fuchsia-500 text-white border-fuchsia-400',
  },
  {
    // 4: Royal Indigo
    topCanopyGradient: 'from-[#818cf8] via-[#6366f1] to-[#4f46e5]',
    edgeHex: '#3730a3',
    chipStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200/90',
    activeChipStyle: 'bg-indigo-500 text-white border-indigo-400',
  },
  {
    // 5: Tangerine Orange
    topCanopyGradient: 'from-[#fb923c] via-[#f97316] to-[#ea580c]',
    edgeHex: '#c2410c',
    chipStyle: 'bg-orange-50 text-orange-700 border-orange-200/90',
    activeChipStyle: 'bg-orange-500 text-white border-orange-400',
  },
  {
    // 6: Ocean Teal
    topCanopyGradient: 'from-[#2dd4bf] via-[#14b8a6] to-[#0d9488]',
    edgeHex: '#0f766e',
    chipStyle: 'bg-teal-50 text-teal-700 border-teal-200/90',
    activeChipStyle: 'bg-teal-500 text-white border-teal-400',
  },
  {
    // 7: Grape Violet
    topCanopyGradient: 'from-[#a78bfa] via-[#8b5cf6] to-[#7c3aed]',
    edgeHex: '#5b21b6',
    chipStyle: 'bg-violet-50 text-violet-700 border-violet-200/90',
    activeChipStyle: 'bg-violet-500 text-white border-violet-400',
  },
  {
    // 8: Crisp Cyan
    topCanopyGradient: 'from-[#22d3ee] via-[#06b6d4] to-[#0891b2]',
    edgeHex: '#0e7490',
    chipStyle: 'bg-cyan-50 text-cyan-700 border-cyan-200/90',
    activeChipStyle: 'bg-cyan-500 text-white border-cyan-400',
  },
];

/**
 * Pure Phonics Representative Mascot & Anchor Word for all 45 Days (Cách A: zero wrong "My Body" text!)
 */
const DAY_PHONICS_MASCOTS: Record<
  number,
  { emoji?: string; imgSrc?: string; anchorWord: string; isBoss?: boolean }
> = {
  // Stage 1: Short A (Synced 3D Cloudflare R2 Illustrations)
  1: { imgSrc: 'https://media.dolcake.com/phonics/words/cat.png', anchorWord: 'cat' },
  2: { imgSrc: 'https://media.dolcake.com/phonics/words/van.png', anchorWord: 'van' },
  3: { imgSrc: 'https://media.dolcake.com/phonics/words/cap.png', anchorWord: 'cap' },
  4: { imgSrc: 'https://media.dolcake.com/phonics/words/jam.png', anchorWord: 'jam' },
  5: { imgSrc: 'https://media.dolcake.com/phonics/words/dad.png', anchorWord: 'dad' },
  6: { imgSrc: 'https://media.dolcake.com/phonics/words/bag.png', anchorWord: 'bag' },
  7: { imgSrc: 'https://media.dolcake.com/phonics/words/crab.png', anchorWord: 'crab' },
  8: { imgSrc: 'https://media.dolcake.com/phonics/words/pack.png', anchorWord: 'pack' },
  9: { imgSrc: 'https://media.dolcake.com/phonics/words/splash.png', anchorWord: 'splash' },
  10: { imgSrc: 'https://media.dolcake.com/phonics/words/cat.png', anchorWord: 'Review A', isBoss: true },
  // Stage 2: Short E
  11: { emoji: '✈️', anchorWord: 'jet' },
  12: { emoji: '🐔', anchorWord: 'hen' },
  13: { emoji: '🛏️', anchorWord: 'bed' },
  14: { emoji: '🥚', anchorWord: 'egg' },
  15: { emoji: '🔔', anchorWord: 'bell' },
  16: { emoji: '🪺', anchorWord: 'nest' },
  17: { emoji: '⛺', anchorWord: 'tent' },
  18: { emoji: '🎁', anchorWord: 'Review E', isBoss: true },
  // Stage 3: Short I
  19: { emoji: '🧘', anchorWord: 'sit' },
  20: { emoji: '🐬', anchorWord: 'fin' },
  21: { emoji: '🤐', anchorWord: 'zip' },
  22: { emoji: '🐷', anchorWord: 'pig' },
  23: { emoji: '🏊', anchorWord: 'swim' },
  24: { emoji: '⛰️', anchorWord: 'hill' },
  25: { emoji: '⚽', anchorWord: 'kick' },
  26: { emoji: '🐠', anchorWord: 'fish' },
  27: { emoji: '🎁', anchorWord: 'Review I', isBoss: true },
  // Stage 4: Short O
  28: { emoji: '🍲', anchorWord: 'pot' },
  29: { emoji: '🐸', anchorWord: 'hop' },
  30: { emoji: '🐶', anchorWord: 'dog' },
  31: { emoji: '🦊', anchorWord: 'fox' },
  32: { emoji: '⏰', anchorWord: 'clock' },
  33: { emoji: '🌽', anchorWord: 'cob' },
  34: { emoji: '🫛', anchorWord: 'pod' },
  35: { emoji: '🎁', anchorWord: 'Review O', isBoss: true },
  // Stage 5: Short U & Graduation
  36: { emoji: '🐞', anchorWord: 'bug' },
  37: { emoji: '☀️', anchorWord: 'sun' },
  38: { emoji: '🥜', anchorWord: 'nut' },
  39: { emoji: '🛁', anchorWord: 'tub' },
  40: { emoji: '🐶', anchorWord: 'pup' },
  41: { emoji: '🦆', anchorWord: 'duck' },
  42: { emoji: '🥁', anchorWord: 'drum' },
  43: { emoji: '🪥', anchorWord: 'brush' },
  44: { emoji: '🏅', anchorWord: 'Master', isBoss: true },
  45: { emoji: '👑', anchorWord: 'Champion', isBoss: true },
  ...Object.fromEntries(
    ADVANCED_DAY_SPECS.map((spec) => [
      spec.day,
      {
        imgSrc: `https://media.dolcake.com/phonics/words/${spec.words[0][0]}.png`,
        anchorWord: spec.anchorWord,
        isBoss: spec.day === 86,
      },
    ])
  ),
};

export interface PhonicsCompletedStationRecord {
  completedAt: string;
  score?: number | null;
}

interface Phonics45DaysMapProps {
  initialCompletedStations?: Record<string, PhonicsCompletedStationRecord>;
}

export function Phonics45DaysMap({
  initialCompletedStations = {},
}: Phonics45DaysMapProps) {
  const router = useRouter();

  const [selectedStage, setSelectedStage] = useState(1);
  const trailScrollRef = useRef<HTMLDivElement | null>(null);
  const [openDay, setOpenDay] = useState<(typeof PHONICS_45_DAY_OVERVIEW)[0] | null>(null);
  const [activeStation, setActiveStation] = useState<PhonicsStationKey | null>(null);
  const [station1Mode, setStation1Mode] = useState<'hub' | 'birds' | 'hammer' | 'blending'>('hub');
  const [station3Mode, setStation3Mode] = useState<'hub' | 'monster' | 'car' | 'bubbles'>('hub');
  const [completedStations, setCompletedStations] = useState<
    Record<string, PhonicsCompletedStationRecord>
  >(initialCompletedStations);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentStageTheme = STAGES[selectedStage - 1] || STAGES[0];

  // Fullscreen listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen permission errors
    }
  };

  // Filter days for active stage
  const stageDays = useMemo(() => {
    return PHONICS_45_DAY_OVERVIEW.filter((d) => d.stage === selectedStage);
  }, [selectedStage]);

  // Total completed stations count across entire course
  const totalCompletedCount = useMemo(() => {
    return Object.keys(completedStations).length;
  }, [completedStations]);

  // Check how many stations completed for a given day (1..45)
  const getDayCompletedCount = useCallback(
    (dayNum: number) => {
      const keys: PhonicsStationKey[] = ['blending', 'flashcards', 'game', 'story'];
      return keys.filter((k) => Boolean(completedStations[`d${dayNum}-${k}`])).length;
    },
    [completedStations]
  );

  // Highlight one recommended active day in the current stage while keeping all 45 days unlocked
  const activeStageHighlightDay = useMemo(() => {
    const firstPending = stageDays.find((d) => getDayCompletedCount(d.day) < 4);
    return firstPending?.day ?? stageDays[stageDays.length - 1]?.day ?? 1;
  }, [stageDays, getDayCompletedCount]);

  // Panoramic Horizontal Sky Trail geometry (Idea 2)
  const TRAIL_HEIGHT = 500;
  const TRAIL_START_X = 210;
  const TRAIL_STEP_X = 335;

  const horizontalTrail = useMemo(() => {
    const waveY = [182, 330, 198, 336, 182, 326, 198, 332, 182, 322];
    const points = stageDays.map((dayItem, idx) => ({
      day: dayItem.day,
      x: TRAIL_START_X + idx * TRAIL_STEP_X,
      y: waveY[idx % waveY.length],
    }));

    const width = Math.max(
      1280,
      TRAIL_START_X * 2 + Math.max(0, stageDays.length - 1) * TRAIL_STEP_X
    );

    if (points.length === 0) {
      return { points, pathD: '', width };
    }

    const segments = [`M ${points[0].x} ${points[0].y}`];
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];
      const midX = (p1.x + p2.x) / 2;
      segments.push(`C ${midX} ${p1.y}, ${midX} ${p2.y}, ${p2.x} ${p2.y}`);
    }

    return {
      points,
      pathD: segments.join(' '),
      width,
    };
  }, [stageDays]);

  // Smoothly scroll trail to center the recommended day when stage changes
  useEffect(() => {
    const container = trailScrollRef.current;
    if (!container || horizontalTrail.points.length === 0) return;
    const targetIdx = stageDays.findIndex(
      (d) => d.day === activeStageHighlightDay
    );
    const point =
      horizontalTrail.points[targetIdx >= 0 ? targetIdx : 0] ||
      horizontalTrail.points[0];
    const nextLeft = Math.max(0, point.x - container.clientWidth / 2);
    container.scrollTo({ left: nextLeft, behavior: 'smooth' });
  }, [selectedStage, activeStageHighlightDay, stageDays, horizontalTrail]);

  const scrollTrailBy = useCallback((delta: number) => {
    trailScrollRef.current?.scrollBy({
      left: delta,
      behavior: 'smooth',
    });
  }, []);

  // Mark station completed & persist to server
  const markStationCompleted = useCallback(
    async (dayNum: number, station: PhonicsStationKey, score?: number | null) => {
      const key = `d${dayNum}-${station}`;
      const record: PhonicsCompletedStationRecord = {
        completedAt: new Date().toISOString(),
        score: score ?? null,
      };

      setCompletedStations((prev) => ({
        ...prev,
        [key]: record,
      }));

      try {
        await fetch('/api/student/phonics-progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'completeStation',
            day: dayNum,
            station,
            score: score ?? null,
          }),
        });
      } catch (err) {
        console.error('Failed to persist phonics completion:', err);
      }
    },
    []
  );

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/student/classes');
    }
  };

  const getDayCardMeta = (
    dayItem: (typeof PHONICS_45_DAY_OVERVIEW)[0],
    idx: number
  ) => {
    const mascot = DAY_PHONICS_MASCOTS[dayItem.day] || {
      emoji: '🌟',
      anchorWord: dayItem.wordSample[0] || '',
    };
    const completedCount = getDayCompletedCount(dayItem.day);
    const isRecommended = dayItem.day === activeStageHighlightDay;
    const isBoss = Boolean(mascot.isBoss);
    const displayRime =
      dayItem.day === 45
        ? '45★'
        : dayItem.day === 44
          ? 'CVC'
          : dayItem.rime.includes('Review')
            ? `Ôn ${currentStageTheme.vowel}`
            : dayItem.rime;
    const sampleWords = dayItem.wordSample.filter((w) => w.length <= 6).slice(0, 3);
    const cardPalette =
      CARD_COLOR_PALETTE[
      (idx + (selectedStage - 1) * 2) % CARD_COLOR_PALETTE.length
      ];
    return {
      mascot,
      completedCount,
      isRecommended,
      isBoss,
      displayRime,
      sampleWords,
      cardPalette,
    };
  };

  /**
   * 1.5x Enlarged Kid-Friendly 3D Island Card on the Panoramic Horizontal Sky Trail
   */
  const renderHorizontalIslandNode = (
    dayItem: (typeof PHONICS_45_DAY_OVERVIEW)[0],
    idx: number,
    isMobile = false
  ) => {
    const {
      mascot,
      completedCount,
      isRecommended,
      isBoss,
      displayRime,
      sampleWords,
      cardPalette,
    } = getDayCardMeta(dayItem, idx);

    return (
      <motion.div
        key={dayItem.day}
        initial={{ opacity: 0, scale: 0.9, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: Math.min(idx * 0.04, 0.32), duration: 0.28 }}
        className={`relative flex flex-col items-center font-fredoka ${isRecommended ? 'z-30' : 'z-20'
          }`}
      >
        {/* Subtle Magic UI Ripple Halo behind Recommended Day */}
        {isRecommended && (
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[310px] h-[310px] z-0">
            <Ripple
              mainCircleSize={170}
              circleGap={36}
              numCircles={3}
              mainCircleOpacity={0.32}
              className="mask-none overflow-visible"
              circleClassName="border-2 border-amber-400/80 bg-amber-300/20 shadow-none [--duration:2.4s]"
            />
          </div>
        )}

        {/* FLOATING TOP BADGE + 4 GOLDEN STARS */}
        <div className="relative z-10 mb-2 flex flex-col items-center gap-1">
          <span
            className={`px-3.5 py-1 rounded-full text-xs sm:text-[13px] font-black tracking-wide shadow-md border-2 border-white flex items-center gap-1.5 whitespace-nowrap ${isRecommended
              ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white animate-bounce'
              : completedCount === 4
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
                : isBoss
                  ? 'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-400 text-amber-950'
                  : 'bg-white text-slate-800'
              }`}
          >
            {isRecommended ? (
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
            ) : completedCount === 4 ? (
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            ) : isBoss ? (
              <Trophy className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-sky-500 shrink-0" />
            )}
            <span>
              {isRecommended
                ? 'VÀO HỌC!'
                : completedCount > 0 && completedCount < 4
                  ? `Ngày ${dayItem.day} (${completedCount}/4)`
                  : `Ngày ${dayItem.day}`}
            </span>
          </span>

          {(isRecommended || completedCount > 0) && (
            <div className="px-2.5 py-0.5 rounded-full bg-white/95 border border-amber-300 shadow-xs flex items-center gap-1">
              {[0, 1, 2, 3].map((starIdx) => {
                const earned = starIdx < completedCount;
                return (
                  <Star
                    key={starIdx}
                    className={`w-3.5 h-3.5 ${earned
                      ? 'fill-amber-400 text-amber-500'
                      : 'fill-slate-200 text-slate-300'
                      }`}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* 1.5x OVERSIZED CLICKABLE 3D ISLAND CARD */}
        <button
          type="button"
          onClick={() => {
            setOpenDay(dayItem);
            playPopSound();
          }}
          className={`group/card relative ${isMobile ? 'w-[264px]' : 'w-[238px] lg:w-[258px]'
            } cursor-pointer border-none bg-transparent p-0 outline-none select-none text-left transition-transform duration-200 hover:-translate-y-1.5 active:translate-y-1`}
          title={`Mở Ngày ${dayItem.day}: ${dayItem.title}`}
        >
          {/* Saturated 3D Cliff Base */}
          <div
            style={{ backgroundColor: isBoss ? '#b45309' : cardPalette.edgeHex }}
            className="pointer-events-none absolute inset-0 translate-y-[7px] rounded-[28px] shadow-[0_18px_32px_rgba(15,23,42,0.24)]"
          />

          <GlareHover
            width="100%"
            background="#ffffff"
            color="#ffffff"
            opacity={0.4}
            duration={500}
            className={`relative w-full rounded-[28px] border-[3px] border-white overflow-hidden shadow-[inset_0_2px_4px_rgba(255,255,255,0.8)] ${isRecommended ? 'ring-4 ring-amber-300/90' : ''
              }`}
          >
            {(isRecommended || isBoss) && (
              <ShineBorder
                borderWidth={2.5}
                duration={8}
                shineColor={
                  isBoss
                    ? ['#FDE047', '#F97316', '#F43F5E']
                    : ['#FDE047', '#F43F5E', '#38BDF8']
                }
              />
            )}

            {/* TIER 1: LARGE MASCOT MEDALLION + GIANT PHONICS RIME */}
            <div
              className={`relative w-full px-4 py-3.5 lg:py-4 bg-gradient-to-br ${isBoss
                ? 'from-[#fde047] via-[#f59e0b] to-[#d97706]'
                : cardPalette.topCanopyGradient
                } flex items-center justify-center gap-3.5 overflow-hidden`}
            >
              <div className="pointer-events-none absolute inset-x-3 top-0.5 h-5 rounded-t-2xl bg-gradient-to-b from-white/40 to-transparent" />
              <span className="pointer-events-none absolute -right-3 -bottom-3 w-12 h-12 rounded-full bg-white/15" />

              <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-white border-[3px] border-white shadow-[0_4px_0_rgba(0,0,0,0.14),inset_0_2px_4px_rgba(255,255,255,0.9)] flex items-center justify-center overflow-hidden shrink-0">
                {mascot.imgSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={mascot.imgSrc}
                    alt={mascot.anchorWord}
                    className="w-11 h-11 lg:w-13 lg:h-13 object-contain rounded-full select-none pointer-events-none"
                  />
                ) : (
                  <span className="text-3xl lg:text-4xl leading-none">
                    {mascot.emoji}
                  </span>
                )}
              </div>

              <div className="min-w-0 text-left">
                <div
                  className={`font-black leading-none tracking-tight drop-shadow-[0_2px_0_rgba(0,0,0,0.2)] ${displayRime.length >= 8
                    ? 'text-lg lg:text-xl'
                    : displayRime.length >= 6
                      ? 'text-2xl lg:text-[26px]'
                      : 'text-3xl lg:text-4xl'
                    } ${isBoss
                      ? 'text-amber-950 drop-shadow-[0_1px_0_rgba(255,255,255,0.5)]'
                      : 'text-white'
                    }`}
                >
                  {displayRime}
                </div>
                <div
                  className={`text-xs lg:text-[13px] font-extrabold mt-1 truncate ${isBoss ? 'text-amber-900' : 'text-white/95'
                    }`}
                >
                  {mascot.anchorWord} • Ngày {dayItem.day}
                </div>
              </div>
            </div>

            {/* TIER 2: READABLE SAMPLE WORDS + COMPLETION CHECK */}
            <div className="relative z-10 w-full px-3 py-2.5 lg:py-3 bg-gradient-to-b from-white to-slate-50 border-t-2 border-white flex items-center justify-center gap-1.5 flex-wrap">
              {sampleWords.slice(0, 3).map((word) => (
                <span
                  key={word}
                  className={`px-2.5 py-1 rounded-xl text-xs lg:text-[13px] font-black border shadow-2xs ${isBoss
                    ? 'bg-amber-100 text-amber-950 border-amber-300'
                    : cardPalette.chipStyle
                    }`}
                >
                  {word}
                </span>
              ))}
            </div>
          </GlareHover>
        </button>
      </motion.div>
    );
  };

  return (
    <div className="relative w-full min-h-screen lg:h-screen lg:overflow-hidden select-none flex flex-col justify-between bg-gradient-to-b from-[#7dd3fc] via-[#bae6fd] to-[#fef3c7] text-slate-800">
      {/* ========================================================================= */}
      {/* 1. BRIGHT WHIMSICAL SKY BACKDROP (Paused/hidden while a station is open!) */}
      {/* ========================================================================= */}
      {!activeStation && (
        <>
          <div
            className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-85 transition-all duration-700"
            style={{ backgroundImage: `url(${SKY_BG_IMAGE})` }}
          />
          <div
            className={`pointer-events-none fixed inset-0 z-0 bg-gradient-to-b ${currentStageTheme.skyVeil} transition-colors duration-500`}
          />

          {/* Twinkling Sky & Stage-Colored Magic UI Particles */}
          <Particles
            className="pointer-events-none fixed inset-0 z-0"
            quantity={32}
            staticity={45}
            ease={60}
            size={1.8}
            color="#ffffff"
          />
          <Particles
            className="pointer-events-none fixed inset-0 z-0"
            quantity={20}
            staticity={50}
            ease={65}
            size={1.9}
            color={currentStageTheme.particleColor}
          />
        </>
      )}

      {/* ========================================================================= */}
      {/* 2. SINGLE-ROW TOP 3D GAME HUD (No Line Wrapping, Zero Clipping!)          */}
      {/* ========================================================================= */}
      <header className={activeStation ? 'hidden' : 'relative z-30 w-full max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-5 pt-3 sm:pt-4 flex flex-col lg:flex-row items-center justify-between gap-2 lg:gap-2.5 flex-shrink-0 font-fredoka'}>
        {/* Top Row on Mobile (< lg), Left Cluster on Desktop (lg+) */}
        <div className="w-full lg:w-auto flex items-center justify-between gap-2 shrink-0">
          {/* Left: 3D Back Button + Single-Line Course Title */}
          <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            <button
              type="button"
              onClick={handleBack}
              className="group/back relative w-9 h-9 xl:w-10 xl:h-10 cursor-pointer border-none bg-transparent p-0 outline-none shrink-0"
              title="Quay lại danh sách lớp"
            >
              <span className="pointer-events-none absolute inset-0 translate-y-[3.5px] rounded-2xl bg-[#7dd3fc]" />
              <span className="relative w-full h-full rounded-2xl bg-white hover:bg-sky-50 border-2 border-white text-slate-700 flex items-center justify-center shadow-sm transition-transform duration-100 -translate-y-[1px] group-hover/back:-translate-y-[2px] group-active/back:translate-y-[2.5px]">
                <ArrowLeft className="w-4.5 h-4.5 stroke-[2.6] text-sky-600 shrink-0" />
              </span>
            </button>

            <div className="px-2.5 py-1.5 xl:px-3.5 xl:py-2 rounded-2xl bg-white/95 backdrop-blur-md border-2 border-white shadow-[0_4px_16px_rgba(2,132,199,0.14)] flex items-center gap-1.5 shrink-0 whitespace-nowrap">
              <span className="text-base xl:text-lg leading-none shrink-0">🔤</span>
              <SparklesText
                sparklesCount={5}
                colors={{ first: '#F43F5E', second: '#FBBF24' }}
                className="text-xs sm:text-sm xl:text-base font-black text-slate-800 tracking-tight whitespace-nowrap"
              >
                Bé Giỏi Phonics 45 Ngày
              </SparklesText>
            </div>
          </div>

          {/* Mobile/Tablet Right Controls (Visible < lg) */}
          <div className="flex lg:hidden items-center gap-2 shrink-0 whitespace-nowrap">
            <div className="px-3 py-1.5 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-400 text-amber-950 font-black text-xs flex items-center gap-1.5 border-2 border-white shadow-[0_3px_0_#d97706] shrink-0 whitespace-nowrap">
              <Star className="w-4 h-4 fill-amber-900 text-amber-900 shrink-0" />
              <span className="whitespace-nowrap">{totalCompletedCount} Sao</span>
            </div>
          </div>
        </div>

        {/* CENTER: 8-STAGE DOCK (5 Core CVC + 3 Bonus Advanced Stages 6–8) */}
        <div className="w-full lg:flex-1 lg:min-w-0 max-w-full overflow-x-auto no-scrollbar flex items-center justify-start sm:justify-center py-1 lg:py-0">
          <Dock
            iconDistance={110}
            direction="bottom"
            className="mx-0 h-auto w-max shrink-0 overflow-visible bg-white/92 backdrop-blur-md border-2 border-white rounded-[20px] px-2 py-1.5 xl:px-2.5 xl:py-2 shadow-[0_6px_22px_rgba(2,132,199,0.16)] flex items-center justify-center gap-1 xl:gap-1.5"
          >
            {STAGES.map((st) => {
              const isSelected = selectedStage === st.stage;
              return (
                <DockWaveItem
                  key={st.stage}
                  maxScale={1.1}
                  maxLift={4}
                  className="shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStage(st.stage);
                      playPopSound();
                    }}
                    className={`px-2 py-1.5 xl:px-3 xl:py-1.5 rounded-xl xl:rounded-2xl text-xs xl:text-sm font-black transition-all cursor-pointer flex items-center gap-1 xl:gap-1.5 border-2 whitespace-nowrap shrink-0 ${isSelected
                      ? `bg-gradient-to-b ${st.activeTabGradient} text-white ${st.activeTabShadow} -translate-y-0.5`
                      : 'bg-white hover:bg-sky-50/70 text-slate-700 border-slate-200/85 shadow-[0_2px_0_#cbd5e1]'
                      }`}
                  >
                    <span className="text-sm xl:text-base leading-none shrink-0">
                      {st.emoji}
                    </span>
                    <span className="whitespace-nowrap">{st.shortLabel}</span>
                  </button>
                </DockWaveItem>
              );
            })}
          </Dock>
        </div>

        {/* Desktop Right Cluster: 3D Star Counter + Single-Line Fullscreen Button (lg+) */}
        <div className="hidden lg:flex items-center gap-2 shrink-0 whitespace-nowrap">
          <div className="px-2.5 py-1.5 xl:px-3.5 xl:py-2 rounded-2xl bg-gradient-to-b from-[#fde047] via-[#fbbf24] to-[#f59e0b] text-amber-950 font-black text-xs xl:text-sm flex items-center gap-1.5 border-2 border-white shadow-[0_4px_0_#b45309,0_8px_16px_rgba(245,158,11,0.28)] shrink-0 whitespace-nowrap">
            <Star className="w-4 h-4 fill-amber-900 text-amber-900 shrink-0" />
            {totalCompletedCount === 0 ? (
              <span className="tabular-nums">0</span>
            ) : (
              <NumberTicker
                value={totalCompletedCount}
                startValue={0}
                className="text-amber-950 dark:text-amber-950 font-black tracking-normal"
              />
            )}
            <span className="whitespace-nowrap">Sao</span>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="px-2.5 py-1.5 xl:px-3.5 xl:py-2 rounded-2xl bg-white/95 hover:bg-white text-slate-700 font-bold text-xs xl:text-sm flex items-center gap-1.5 border-2 border-white shadow-[0_3px_0_#bae6fd,0_6px_14px_rgba(2,132,199,0.12)] active:translate-y-[2px] active:shadow-[0_1px_0_#bae6fd] transition-all cursor-pointer shrink-0 whitespace-nowrap"
            title="Bật/Tắt Toàn Màn Hình"
          >
            {isFullscreen ? (
              <Minimize className="w-4 h-4 text-sky-600 shrink-0" />
            ) : (
              <Maximize className="w-4 h-4 text-sky-600 shrink-0" />
            )}
            <span className="whitespace-nowrap">
              {isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
            </span>
          </button>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 3. PANORAMIC HORIZONTAL SKY TRAIL (Ý tưởng 2: Đường đua ngang + Thẻ 1.5x) */}
      {/* ========================================================================= */}
      <main
        className={
          activeStation
            ? 'hidden'
            : 'relative z-10 w-full flex-1 flex flex-col justify-center min-h-0 pb-3 pt-1'
        }
      >
        {/* DESKTOP / TABLET HORIZONTAL SKY TRAIL (md+) */}
        <div className="hidden md:flex relative w-full flex-1 flex-col items-center justify-center min-h-0">
          {/* Left Floating 3D Scroll Button */}
          <button
            type="button"
            onClick={() => {
              scrollTrailBy(-560);
              playPopSound();
            }}
            aria-label="Cuộn sang trái"
            title="Cuộn sang trái"
            className="group/scroll fixed md:absolute left-3 lg:left-5 top-1/2 -translate-y-1/2 z-40 w-12 h-12 lg:w-14 lg:h-14 border-none bg-transparent p-0 cursor-pointer outline-none select-none"
          >
            <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#38bdf8]" />
            <span className="relative w-full h-full rounded-full bg-white/95 hover:bg-sky-50 border-[3px] border-white text-sky-600 flex items-center justify-center shadow-[0_10px_24px_rgba(2,132,199,0.28)] -translate-y-[1px] group-hover/scroll:-translate-y-[2.5px] group-active/scroll:translate-y-[3px] transition-transform">
              <ChevronLeft className="w-7 h-7 stroke-[3]" />
            </span>
          </button>

          {/* Right Floating 3D Scroll Button */}
          <button
            type="button"
            onClick={() => {
              scrollTrailBy(560);
              playPopSound();
            }}
            aria-label="Cuộn sang phải"
            title="Cuộn sang phải"
            className="group/scroll fixed md:absolute right-3 lg:right-5 top-1/2 -translate-y-1/2 z-40 w-12 h-12 lg:w-14 lg:h-14 border-none bg-transparent p-0 cursor-pointer outline-none select-none"
          >
            <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#38bdf8]" />
            <span className="relative w-full h-full rounded-full bg-white/95 hover:bg-sky-50 border-[3px] border-white text-sky-600 flex items-center justify-center shadow-[0_10px_24px_rgba(2,132,199,0.28)] -translate-y-[1px] group-hover/scroll:-translate-y-[2.5px] group-active/scroll:translate-y-[3px] transition-transform">
              <ChevronRight className="w-7 h-7 stroke-[3]" />
            </span>
          </button>

          {/* Horizontally Scrollable Panoramic Sky Canvas */}
          <div
            ref={trailScrollRef}
            onWheel={(e) => {
              if (e.deltaY !== 0 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                e.currentTarget.scrollLeft += e.deltaY;
              }
            }}
            className="w-full overflow-x-auto no-scrollbar scroll-smooth px-6 lg:px-12 py-2"
          >
            <div
              className="relative mx-auto"
              style={{
                width: `${horizontalTrail.width}px`,
                height: `${TRAIL_HEIGHT}px`,
              }}
            >
              {/* 4-Layer Winding Sky Road + Stepping Stones SVG */}
              <svg
                viewBox={`0 0 ${horizontalTrail.width} ${TRAIL_HEIGHT}`}
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full z-0 overflow-visible"
              >
                <defs>
                  <linearGradient
                    id="phonics-road-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor={currentStageTheme.roadStart} />
                    <stop offset="50%" stopColor={currentStageTheme.roadMid} />
                    <stop offset="100%" stopColor={currentStageTheme.roadEnd} />
                  </linearGradient>
                </defs>

                {horizontalTrail.pathD && (
                  <>
                    {/* 1. Soft sky drop shadow */}
                    <path
                      d={horizontalTrail.pathD}
                      fill="none"
                      stroke="rgba(14, 116, 144, 0.2)"
                      strokeWidth={34}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      transform="translate(0, 7)"
                    />
                    {/* 2. Colored outer rim */}
                    <path
                      d={horizontalTrail.pathD}
                      fill="none"
                      stroke={currentStageTheme.roadBorder}
                      strokeWidth={28}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* 3. White road curb */}
                    <path
                      d={horizontalTrail.pathD}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth={21}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* 4. Bold saturated gradient track */}
                    <path
                      d={horizontalTrail.pathD}
                      fill="none"
                      stroke="url(#phonics-road-grad)"
                      strokeWidth={15}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* 5. Animated marching dashes */}
                    <path
                      d={horizontalTrail.pathD}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth={4.5}
                      strokeLinecap="round"
                      strokeDasharray="16 14"
                      className="animate-sky-road"
                    />
                  </>
                )}

                {/* Circular White Stepping Stones under each Island Node */}
                {horizontalTrail.points.map((pt) => (
                  <g key={pt.day}>
                    <circle cx={pt.x} cy={pt.y} r={16} fill="#ffffff" />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={10}
                      fill={currentStageTheme.roadMid}
                    />
                  </g>
                ))}
              </svg>

              {/* Positioned 1.5x Oversized Island Nodes along the Winding Sky Trail */}
              {stageDays.map((dayItem, idx) => {
                const pt = horizontalTrail.points[idx];
                if (!pt) return null;

                return (
                  <div
                    key={dayItem.day}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${pt.x}px`, top: `${pt.y}px` }}
                  >
                    {renderHorizontalIslandNode(dayItem, idx, false)}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subtle Panoramic Trail Hint Bar */}
          <div className="mt-1 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border-2 border-white shadow-sm text-xs font-extrabold text-sky-700 flex items-center gap-2 font-fredoka">
            <span>
              Chặng {selectedStage}: {currentStageTheme.shortLabel} ({stageDays.length} ngày)
            </span>
            <span className="text-sky-400">•</span>
            <span>Lướt ngang hoặc bấm mũi tên để xem toàn chặng đường</span>
          </div>
        </div>

        {/* MOBILE PORTRAIT OVERSIZED SNAKE TRAIL (< md) */}
        <div className="flex md:hidden flex-col items-center gap-6 px-4 py-4 overflow-y-auto">
          {stageDays.map((dayItem, idx) => (
            <React.Fragment key={dayItem.day}>
              {renderHorizontalIslandNode(dayItem, idx, true)}
              {idx < stageDays.length - 1 && (
                <div
                  className="w-2.5 h-8 rounded-full border-2 border-white shadow-sm"
                  style={{
                    background: `linear-gradient(180deg, ${currentStageTheme.roadStart}, ${currentStageTheme.roadEnd})`,
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </main>

      {/* ========================================================================= */}
      {/* MODAL 1: HÀNH TRÌNH 4 TRẠM HÔM NAY (Unmounted while inside a station!)    */}
      {/* ========================================================================= */}
      {openDay && !activeStation && (
        <div
          onClick={() => {
            setOpenDay(null);
            playPopSound();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-sky-950/40 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[94vh] overflow-y-auto bg-gradient-to-b from-[#ffffff] via-[#f8fdff] to-[#ecf8ff] dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 rounded-[32px] sm:rounded-[38px] border-3 border-white/95 dark:border-slate-700 shadow-[0_24px_60px_rgba(2,132,199,0.28),0_8px_0_#bae6fd] dark:shadow-2xl px-5 pt-5 pb-6 sm:px-7 sm:pt-6 sm:pb-7 animate-in zoom-in-95 duration-200"
          >
            {/* Magic UI Animated Glowing Perimeter */}
            <ShineBorder
              borderWidth={3}
              duration={12}
              shineColor={['#FBBF24', '#F472B6', '#38BDF8']}
            />

            {/* Top 3D Tactile Close Button */}
            <button
              onClick={() => {
                setOpenDay(null);
                playPopSound();
              }}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-10 h-10 rounded-full bg-white dark:bg-slate-800 text-slate-500 hover:text-rose-600 dark:hover:text-white border-2 border-slate-200 dark:border-slate-700 shadow-[0_3px_0_#cbd5e1] dark:shadow-none hover:bg-rose-50 flex items-center justify-center transition-all cursor-pointer active:translate-y-[2px] active:shadow-[0_1px_0_#cbd5e1]"
              title="Đóng"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Clean, Airy Header (No cluttered word-list subtitle) */}
            <div className="text-center mb-4 sm:mb-5 px-10 sm:px-12">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 text-white font-black text-xs shadow-[0_3px_10px_rgba(168,85,247,0.3)] border border-white/60 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Chặng {openDay.stage} • Ngày {openDay.day}
              </span>

              <SparklesText
                sparklesCount={6}
                colors={{ first: '#FBBF24', second: '#F43F5E' }}
                className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1.5 leading-tight"
              >
                {openDay.title}
              </SparklesText>

              {/* Unified Glass Progress & Star Chest Capsule */}
              <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 bg-white/90 dark:bg-slate-800/90 px-3.5 py-1.5 rounded-full border-2 border-sky-100 dark:border-slate-700 shadow-xs">
                <div className="flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-black text-slate-700 dark:text-slate-200 whitespace-nowrap">
                    {getDayCompletedCount(openDay.day)}/4 hoàn thành
                  </span>
                </div>

                <div className="w-24 sm:w-32 h-2.5 rounded-full bg-sky-100/90 dark:bg-slate-700 overflow-hidden border border-sky-200/80 dark:border-slate-600 p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-400 transition-all duration-500"
                    style={{
                      width: `${Math.max(
                        6,
                        (getDayCompletedCount(openDay.day) / 4) * 100
                      )}%`,
                    }}
                  />
                </div>

                <span className="text-[11px] font-black text-amber-700 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-300/70 whitespace-nowrap">
                  🎁 Mở Rương Sao
                </span>
              </div>
            </div>

            {/* 2x2 SPACIOUS 3D PASTEL STATION CARDS (All 45 Days Unlocked!) */}
            {(() => {
              const openDayData = getPhonicsDayDataByNumber(openDay.day);
              const doneCount = getDayCompletedCount(openDay.day);

              return (
                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {PHONICS_STATIONS.map((st) => {
                      const isDone = Boolean(
                        completedStations[`d${openDay.day}-${st.key}`]
                      );
                      const stationSubtitle =
                        st.key === 'story'
                          ? openDayData.decodableStory.title
                          : st.subtitle;

                      return (
                        <div
                          key={st.key}
                          onClick={() => {
                            if (st.key === 'blending') setStation1Mode('hub');
                            if (st.key === 'game') setStation3Mode('hub');
                            setActiveStation(st.key);
                            playPopSound();
                          }}
                          className={`group relative rounded-[26px] p-4 sm:p-5 border-2 transition-all duration-200 flex flex-col justify-between cursor-pointer select-none hover:-translate-y-1 ${st.cardSurface} ${st.cardBorder3D}`}
                        >
                          {/* Top Glossy Specular Highlight */}
                          <div className="pointer-events-none absolute inset-x-4 top-1 h-5 rounded-t-2xl bg-gradient-to-b from-white/75 to-transparent dark:from-white/5" />

                          <div>
                            {/* Top Row: Station Step Badge + Duration Pill */}
                            <div className="relative z-10 flex items-center justify-between gap-2 mb-3.5">
                              <span
                                className={`text-[11px] font-black px-3 py-1 rounded-full tracking-wide ${isDone
                                  ? 'bg-emerald-500 text-white shadow-xs'
                                  : st.pillBg
                                  }`}
                              >
                                {st.badge}
                              </span>

                              <span className="text-[11px] font-extrabold text-slate-500 dark:text-slate-300 bg-white/85 dark:bg-slate-900/70 px-2.5 py-0.5 rounded-full border border-white dark:border-slate-700 shadow-2xs whitespace-nowrap">
                                ⏱ {st.time}
                              </span>
                            </div>

                            {/* Middle Row: 3D Icon Cushion + Full Unclipped Title & Subtitle */}
                            <div className="relative z-10 flex items-center gap-3.5 mb-4">
                              <div
                                className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${st.iconBg} text-white flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.12),inset_0_2px_2px_rgba(255,255,255,0.45)] border-2 border-white/80 flex-shrink-0 group-hover:scale-105 group-hover:-rotate-3 transition-transform`}
                              >
                                {st.key === 'blending' && (
                                  <span className="text-base font-black tracking-tight">
                                    abc
                                  </span>
                                )}
                                {st.key === 'flashcards' && (
                                  <Layers className="w-6 h-6" />
                                )}
                                {st.key === 'game' && (
                                  <Gamepad2 className="w-6 h-6" />
                                )}
                                {st.key === 'story' && (
                                  <BookOpen className="w-6 h-6" />
                                )}
                              </div>

                              <div className="min-w-0 flex-1">
                                <h4 className="font-black text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
                                  {st.title}
                                </h4>
                                <p
                                  className={`text-xs sm:text-[13px] font-bold mt-0.5 leading-snug ${isDone
                                    ? 'text-emerald-600 dark:text-emerald-400 flex items-center gap-1'
                                    : st.accentText
                                    }`}
                                >
                                  {isDone ? (
                                    <>
                                      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                                      <span>Đã hoàn thành xuất sắc</span>
                                    </>
                                  ) : (
                                    stationSubtitle
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Bottom Row: XP Pill + Uiverse 3D Pushable CTA Button */}
                          <div className="relative z-10 flex items-center justify-between gap-2 pt-3 border-t border-slate-900/[0.06] dark:border-white/10">
                            <span className="inline-flex items-center gap-1 text-xs font-black text-amber-700 dark:text-amber-300 bg-amber-100/90 dark:bg-amber-950/70 px-2.5 py-1 rounded-full border border-amber-300/80 whitespace-nowrap">
                              ⭐ +{st.xp} XP
                            </span>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (st.key === 'blending') setStation1Mode('hub');
                                if (st.key === 'game') setStation3Mode('hub');
                                setActiveStation(st.key);
                                playPopSound();
                              }}
                              className="group/btn relative inline-flex cursor-pointer select-none border-none bg-transparent p-0 outline-none"
                            >
                              {/* 3D Extruded Shadow Base */}
                              <span
                                className={`pointer-events-none absolute inset-0 translate-y-[3.5px] rounded-full ${isDone ? 'bg-[#065f46]' : st.btnEdge
                                  }`}
                              />

                              {/* 3D Pushable Front Face */}
                              <span
                                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-[13px] font-black text-white border transition-transform duration-100 -translate-y-[1px] group-hover/btn:-translate-y-[2.5px] group-active/btn:translate-y-[2.5px] shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.45)] whitespace-nowrap ${isDone
                                  ? 'bg-gradient-to-b from-emerald-400 via-emerald-500 to-teal-600 border-emerald-200'
                                  : st.btnFront
                                  }`}
                              >
                                <span>{isDone ? 'Chơi lại' : 'Vào trạm'}</span>
                                <ArrowRight className="w-3.5 h-3.5 stroke-[2.8]" />
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Celebration Star Chest Banner when 4/4 completed */}
                  {doneCount >= 4 && (
                    <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 dark:from-amber-950/60 dark:to-amber-900/40 border-2 border-amber-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center text-2xl shadow-md flex-shrink-0">
                          🎁
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-black text-amber-950 dark:text-amber-200">
                            Rương Sao Ngày {openDay.day} Đã Mở!
                          </h4>
                          <p className="text-xs text-amber-800 dark:text-amber-300 font-bold">
                            Tuyệt vời! Bé đã chinh phục trọn vẹn cả 4 trạm của bài{' '}
                            {openDay.title}!
                          </p>
                        </div>
                      </div>
                      <span className="px-3.5 py-1.5 rounded-full bg-emerald-500 text-white font-black text-xs shadow-sm whitespace-nowrap">
                        +65 XP Đạt Đỉnh!
                      </span>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: FULLSCREEN 100VH STATION ACTIVITIES (All 45 Days Active!)        */}
      {/* ========================================================================= */}
      {activeStation &&
        openDay &&
        (() => {
          const activeDayData = getPhonicsDayDataByNumber(openDay.day);

          if (activeStation === 'blending') {
            if (station1Mode === 'hub') {
              return (
                <PhonicsGameHub
                  key={`d${openDay.day}-blending-hub`}
                  variant="blending"
                  dayData={activeDayData}
                  onSelectMode={(mode) => {
                    if (mode === 'birds') {
                      setStation1Mode('birds');
                    } else if (mode === 'hammer') {
                      setStation1Mode('hammer');
                    } else {
                      setStation1Mode('blending');
                    }
                  }}
                  onClose={() => {
                    setActiveStation(null);
                    playPopSound();
                  }}
                />
              );
            }

            if (station1Mode === 'hammer') {
              return (
                <PhonicsHammerSmashGame
                  key={`d${openDay.day}-hammer`}
                  dayData={activeDayData}
                  onClose={() => {
                    setActiveStation(null);
                    playPopSound();
                  }}
                  onComplete={() => {
                    markStationCompleted(openDay.day, 'blending', 100);
                  }}
                  isAlreadyCompleted={Boolean(
                    completedStations[`d${openDay.day}-blending`]
                  )}
                  onSwitchToBirds={() => setStation1Mode('birds')}
                  onSwitchToBubbles={() => setStation1Mode('blending')}
                />
              );
            }

            if (station1Mode === 'birds') {
              return (
                <PhonicsBirdsBlendingGame
                  key={`d${openDay.day}-birds`}
                  dayData={activeDayData}
                  onClose={() => {
                    setActiveStation(null);
                    playPopSound();
                  }}
                  onComplete={() => {
                    markStationCompleted(openDay.day, 'blending', 100);
                  }}
                  isAlreadyCompleted={Boolean(
                    completedStations[`d${openDay.day}-blending`]
                  )}
                  onSwitchToBubbles={() => setStation1Mode('blending')}
                />
              );
            }

            return (
              <PhonicsBlendingLab
                key={`d${openDay.day}-blending`}
                dayData={activeDayData}
                onClose={() => {
                  setActiveStation(null);
                  playPopSound();
                }}
                onComplete={() => {
                  markStationCompleted(openDay.day, 'blending', 100);
                }}
                isAlreadyCompleted={Boolean(
                  completedStations[`d${openDay.day}-blending`]
                )}
                onSwitchToBirds={() => setStation1Mode('birds')}
              />
            );
          }

          if (activeStation === 'flashcards') {
            return (
              <PhonicsFlashcardsStation
                key={`d${openDay.day}-flashcards`}
                dayData={activeDayData}
                onClose={() => {
                  setActiveStation(null);
                  playPopSound();
                }}
                onComplete={() => {
                  markStationCompleted(openDay.day, 'flashcards', 100);
                }}
                isAlreadyCompleted={Boolean(
                  completedStations[`d${openDay.day}-flashcards`]
                )}
              />
            );
          }

          if (activeStation === 'game') {
            if (station3Mode === 'hub') {
              return (
                <PhonicsGameHub
                  key={`d${openDay.day}-hub`}
                  dayData={activeDayData}
                  onSelectMode={(mode) => {
                    if (mode === 'car') {
                      setStation3Mode('car');
                    } else if (mode === 'bubbles') {
                      setStation3Mode('bubbles');
                    } else {
                      setStation3Mode('monster');
                    }
                  }}
                  onClose={() => {
                    setActiveStation(null);
                    playPopSound();
                  }}
                />
              );
            }

            if (station3Mode === 'car') {
              return (
                <PhonicsCarTracingGame
                  key={`d${openDay.day}-car`}
                  dayData={activeDayData}
                  onClose={() => {
                    setActiveStation(null);
                    playPopSound();
                  }}
                  onComplete={(score) => {
                    markStationCompleted(openDay.day, 'game', score);
                  }}
                  isAlreadyCompleted={Boolean(
                    completedStations[`d${openDay.day}-game`]
                  )}
                  onSwitchToMonster={() => setStation3Mode('monster')}
                  onSwitchToBubbles={() => setStation3Mode('bubbles')}
                />
              );
            }

            if (station3Mode === 'monster') {
              return (
                <PhonicsMonsterGame
                  key={`d${openDay.day}-monster`}
                  dayData={activeDayData}
                  onClose={() => {
                    setActiveStation(null);
                    playPopSound();
                  }}
                  onComplete={(score) => {
                    markStationCompleted(openDay.day, 'game', score);
                  }}
                  isAlreadyCompleted={Boolean(
                    completedStations[`d${openDay.day}-game`]
                  )}
                  onSwitchToBubbles={() => setStation3Mode('bubbles')}
                />
              );
            }

            return (
              <PhonicsReflexGame
                key={`d${openDay.day}-bubbles`}
                dayData={activeDayData}
                onClose={() => {
                  setActiveStation(null);
                  playPopSound();
                }}
                onComplete={(score) => {
                  markStationCompleted(openDay.day, 'game', score);
                }}
                isAlreadyCompleted={Boolean(
                  completedStations[`d${openDay.day}-game`]
                )}
                onSwitchToMonster={() => setStation3Mode('monster')}
              />
            );
          }

          return (
            <PhonicsDecodableStoryStation
              key={`d${openDay.day}-story`}
              dayData={activeDayData}
              onClose={() => {
                setActiveStation(null);
                playPopSound();
              }}
              onComplete={() => {
                markStationCompleted(openDay.day, 'story', 100);
              }}
              isAlreadyCompleted={Boolean(
                completedStations[`d${openDay.day}-story`]
              )}
            />
          );
        })()}
    </div>
  );
}
