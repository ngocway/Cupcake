'use client';

import React, { useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Home,
  Lock,
  Star,
} from 'lucide-react';
import type { ClassLangContent, PublicClassDetail } from '@/lib/public-classes-data';
import { CLASS_DETAIL_UI_LABELS } from '@/lib/public-classes-data';
import { PHONICS_45_DAY_OVERVIEW } from '@/lib/phonics-45-days-units';
import { AnimatedBeam } from '@/components/ui/animated-beam';
import { GlareHover } from '@/components/ui/glare-hover';
import { NumberTicker } from '@/components/ui/number-ticker';
import { ShimmerButton } from '@/components/ui/shimmer-button';
import { ShineBorder } from '@/components/ui/shine-border';
import { SparklesText } from '@/components/ui/sparkles-text';
import TiltedCard from '@/components/ui/tilted-card';

interface Props {
  classData: PublicClassDetail;
}

const STORAGE_LANG_KEY = 'dolcake_class_detail_lang';
const LANG_CHANGE_EVENT = 'dolcake_class_detail_lang_change';

const subscribeLang = (callback: () => void) => {
  window.addEventListener('storage', callback);
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
  };
};

const getLangSnapshot = (): 'en' | 'vi' => {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'vi';
};

const getLangServerSnapshot = (): 'en' | 'vi' => 'vi';

interface StageIslandMeta {
  stage: number;
  vowel: string;
  emoji: string;
  daysVi: string;
  daysEn: string;
  lessonsCount: number;
  sampleWords: string[];
  cardBg: string;
  selectedBg: string;
  borderClass: string;
  boardBorder: string;
  badgeBg: string;
  pillBg: string;
  shineColors: [string, string, string];
}

const PHONICS_ISLANDS: StageIslandMeta[] = [
  {
    stage: 1,
    vowel: 'A',
    emoji: '🐱',
    daysVi: 'Ngày 1–10',
    daysEn: 'Days 1–10',
    lessonsCount: 10,
    sampleWords: ['cat', 'map', 'jam'],
    cardBg: 'bg-rose-100/90 hover:bg-rose-100',
    selectedBg: 'bg-gradient-to-br from-rose-100 via-pink-50 to-white',
    borderClass: 'border-rose-300 border-b-[6px]',
    boardBorder: 'border-rose-300',
    badgeBg: 'bg-rose-500 text-white border-b-4 border-rose-700',
    pillBg: 'bg-rose-500 text-white',
    shineColors: ['#f43f5e', '#fb923c', '#fda4af'],
  },
  {
    stage: 2,
    vowel: 'E',
    emoji: '🛏️',
    daysVi: 'Ngày 11–18',
    daysEn: 'Days 11–18',
    lessonsCount: 8,
    sampleWords: ['bed', 'pen', 'bell'],
    cardBg: 'bg-amber-100/90 hover:bg-amber-100',
    selectedBg: 'bg-gradient-to-br from-amber-100 via-yellow-50 to-white',
    borderClass: 'border-amber-300 border-b-[6px]',
    boardBorder: 'border-amber-300',
    badgeBg: 'bg-amber-400 text-slate-900 border-b-4 border-amber-600',
    pillBg: 'bg-amber-500 text-white',
    shineColors: ['#f59e0b', '#fbbf24', '#fb7185'],
  },
  {
    stage: 3,
    vowel: 'I',
    emoji: '🐷',
    daysVi: 'Ngày 19–27',
    daysEn: 'Days 19–27',
    lessonsCount: 9,
    sampleWords: ['pig', 'sit', 'fish'],
    cardBg: 'bg-sky-100/90 hover:bg-sky-100',
    selectedBg: 'bg-gradient-to-br from-sky-100 via-cyan-50 to-white',
    borderClass: 'border-sky-300 border-b-[6px]',
    boardBorder: 'border-sky-300',
    badgeBg: 'bg-sky-500 text-white border-b-4 border-sky-700',
    pillBg: 'bg-sky-500 text-white',
    shineColors: ['#0ea5e9', '#06b6d4', '#34d399'],
  },
  {
    stage: 4,
    vowel: 'O',
    emoji: '🐶',
    daysVi: 'Ngày 28–35',
    daysEn: 'Days 28–35',
    lessonsCount: 8,
    sampleWords: ['dog', 'fox', 'hot'],
    cardBg: 'bg-violet-100/90 hover:bg-violet-100',
    selectedBg: 'bg-gradient-to-br from-violet-100 via-purple-50 to-white',
    borderClass: 'border-violet-300 border-b-[6px]',
    boardBorder: 'border-violet-300',
    badgeBg: 'bg-violet-500 text-white border-b-4 border-violet-700',
    pillBg: 'bg-violet-500 text-white',
    shineColors: ['#8b5cf6', '#ec4899', '#38bdf8'],
  },
  {
    stage: 5,
    vowel: 'U',
    emoji: '☀️',
    daysVi: 'Ngày 36–45',
    daysEn: 'Days 36–45',
    lessonsCount: 10,
    sampleWords: ['sun', 'cup', '🏆'],
    cardBg: 'bg-emerald-100/90 hover:bg-emerald-100',
    selectedBg: 'bg-gradient-to-br from-emerald-100 via-teal-50 to-white',
    borderClass: 'border-emerald-300 border-b-[6px]',
    boardBorder: 'border-emerald-300',
    badgeBg: 'bg-emerald-500 text-white border-b-4 border-emerald-700',
    pillBg: 'bg-emerald-500 text-white',
    shineColors: ['#10b981', '#06b6d4', '#f59e0b'],
  },
  {
    stage: 6,
    vowel: 'SH',
    emoji: '🧩',
    daysVi: 'Ngày 46–61',
    daysEn: 'Days 46–61',
    lessonsCount: 16,
    sampleWords: ['ship', 'chick', 'whale'],
    cardBg: 'bg-cyan-100/90 hover:bg-cyan-100',
    selectedBg: 'bg-gradient-to-br from-cyan-100 via-sky-50 to-white',
    borderClass: 'border-cyan-300 border-b-[6px]',
    boardBorder: 'border-cyan-300',
    badgeBg: 'bg-cyan-500 text-white border-b-4 border-cyan-700',
    pillBg: 'bg-cyan-500 text-white',
    shineColors: ['#06b6d4', '#38bdf8', '#14b8a6'],
  },
  {
    stage: 7,
    vowel: 'a_e',
    emoji: '🪄',
    daysVi: 'Ngày 62–74',
    daysEn: 'Days 62–74',
    lessonsCount: 13,
    sampleWords: ['cake', 'bike', 'bone'],
    cardBg: 'bg-pink-100/90 hover:bg-pink-100',
    selectedBg: 'bg-gradient-to-br from-pink-100 via-rose-50 to-white',
    borderClass: 'border-pink-300 border-b-[6px]',
    boardBorder: 'border-pink-300',
    badgeBg: 'bg-pink-500 text-white border-b-4 border-pink-700',
    pillBg: 'bg-pink-500 text-white',
    shineColors: ['#ec4899', '#f43f5e', '#f59e0b'],
  },
  {
    stage: 8,
    vowel: 'AI',
    emoji: '🚂',
    daysVi: 'Ngày 75–86',
    daysEn: 'Days 75–86',
    lessonsCount: 12,
    sampleWords: ['train', 'moon', 'surf'],
    cardBg: 'bg-orange-100/90 hover:bg-orange-100',
    selectedBg: 'bg-gradient-to-br from-orange-100 via-amber-50 to-white',
    borderClass: 'border-orange-300 border-b-[6px]',
    boardBorder: 'border-orange-300',
    badgeBg: 'bg-orange-500 text-white border-b-4 border-orange-700',
    pillBg: 'bg-orange-500 text-white',
    shineColors: ['#f97316', '#f59e0b', '#fb7185'],
  },
];

interface StationMeta {
  id: string;
  step: string;
  sticker: string;
  titleVi: string;
  titleEn: string;
  subVi: string;
  subEn: string;
  chipText: string;
  demoVi: string;
  demoEn: string;
  glareBg: string;
  tileStyle: string;
  selectedStyle: string;
  badgeStyle: string;
  chipStyle: string;
}

const DAILY_STATIONS: StationMeta[] = [
  {
    id: 'blending',
    step: '1',
    sticker: '🧩',
    titleVi: 'Ghép vần',
    titleEn: 'Blending Lab',
    subVi: 'Kéo & ghép âm',
    subEn: 'Slide & blend',
    chipText: 'c + at → cat',
    demoVi: 'Khối chữ cái lướt ghép vào vần rồi đọc vang thành từ hoàn chỉnh!',
    demoEn: 'Letter blocks slide into the rime and speak the full word!',
    glareBg: 'linear-gradient(145deg, #ffe4e6 0%, #fecdd3 100%)',
    tileStyle: 'border-rose-300 border-b-[7px] text-rose-950',
    selectedStyle: 'ring-4 ring-rose-400/60 border-rose-500 -translate-y-1 shadow-lg shadow-rose-200/70',
    badgeStyle: 'bg-rose-500 text-white border-b-2 border-rose-700',
    chipStyle: 'bg-white text-rose-600 border-rose-200',
  },
  {
    id: 'flashcards',
    step: '2',
    sticker: '🦊',
    titleVi: 'Thẻ hoạt hình',
    titleEn: 'Flashcards',
    subVi: 'Nhìn hình & nghe',
    subEn: 'See & listen',
    chipText: '🐱 cat · /kæt/',
    demoVi: 'Thẻ tranh vẽ dễ thương kèm loa bản xứ đọc chậm rãi, rõ từng âm.',
    demoEn: 'Cute illustrated cards with slow, crystal-clear native phonics audio.',
    glareBg: 'linear-gradient(145deg, #fef3c7 0%, #fde68a 100%)',
    tileStyle: 'border-amber-300 border-b-[7px] text-amber-950',
    selectedStyle: 'ring-4 ring-amber-400/60 border-amber-500 -translate-y-1 shadow-lg shadow-amber-200/70',
    badgeStyle: 'bg-amber-500 text-white border-b-2 border-amber-700',
    chipStyle: 'bg-white text-amber-700 border-amber-200',
  },
  {
    id: 'reflex',
    step: '3',
    sticker: '🎮',
    titleVi: 'Game phản xạ',
    titleEn: 'Reflex Pop',
    subVi: 'Chạm nhanh 5 giây',
    subEn: 'Tap in 5s',
    chipText: '⚡ Chọn đúng!',
    demoVi: 'Nghe âm đọc và chạm nhanh bong bóng đáp án đúng trong 5 giây!',
    demoEn: 'Hear the word and pop the matching bubble in 5 seconds!',
    glareBg: 'linear-gradient(145deg, #e0f2fe 0%, #bae6fd 100%)',
    tileStyle: 'border-sky-300 border-b-[7px] text-sky-950',
    selectedStyle: 'ring-4 ring-sky-400/60 border-sky-500 -translate-y-1 shadow-lg shadow-sky-200/70',
    badgeStyle: 'bg-sky-500 text-white border-b-2 border-sky-700',
    chipStyle: 'bg-white text-sky-700 border-sky-200',
  },
  {
    id: 'story',
    step: '4',
    sticker: '📖',
    titleVi: 'Truyện 4 câu',
    titleEn: 'Mini-Story',
    subVi: 'Đọc câu karaoke',
    subEn: 'Karaoke story',
    chipText: '“The fat cat sat...”',
    demoVi: 'Bé tự ghép vần đọc truyện 4 câu có chữ sáng màu chạy theo từng nhịp đọc!',
    demoEn: 'Read a 4-line decodable story with word-by-word karaoke highlights!',
    glareBg: 'linear-gradient(145deg, #ede9fe 0%, #ddd6fe 100%)',
    tileStyle: 'border-violet-300 border-b-[7px] text-violet-950',
    selectedStyle: 'ring-4 ring-violet-400/60 border-violet-500 -translate-y-1 shadow-lg shadow-violet-200/70',
    badgeStyle: 'bg-violet-500 text-white border-b-2 border-violet-700',
    chipStyle: 'bg-white text-violet-700 border-violet-200',
  },
  {
    id: 'reward',
    step: '5',
    sticker: '🏆',
    titleVi: 'Rương sao',
    titleEn: 'Star Chest',
    subVi: 'Mở quà & huy hiệu',
    subEn: 'Stars & badge',
    chipText: '⭐ + 🏆 Champion',
    demoVi: 'Hoàn thành 4 trạm mở rương nhận sao, sưu tầm đủ 45 sao nhận cúp Champion!',
    demoEn: 'Finish all 4 stations to open the treasure chest and earn 45 stars!',
    glareBg: 'linear-gradient(145deg, #d1fae5 0%, #a7f3d0 100%)',
    tileStyle: 'border-emerald-300 border-b-[7px] text-emerald-950',
    selectedStyle: 'ring-4 ring-emerald-400/60 border-emerald-500 -translate-y-1 shadow-lg shadow-emerald-200/70',
    badgeStyle: 'bg-emerald-500 text-white border-b-2 border-emerald-700',
    chipStyle: 'bg-white text-emerald-700 border-emerald-200',
  },
];

export function Phonics45LandingClient({ classData }: Props) {
  const router = useRouter();
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot
  );
  const [activeStationIdx, setActiveStationIdx] = useState<number>(0);
  const [activeStage, setActiveStage] = useState<number>(1);

  const diagramRef = useRef<HTMLDivElement>(null);
  const station0Ref = useRef<HTMLButtonElement>(null);
  const station1Ref = useRef<HTMLButtonElement>(null);
  const station2Ref = useRef<HTMLButtonElement>(null);
  const station3Ref = useRef<HTMLButtonElement>(null);
  const station4Ref = useRef<HTMLButtonElement>(null);
  const stationRefs = [station0Ref, station1Ref, station2Ref, station3Ref, station4Ref];

  const handleToggleLang = (nextLang: 'en' | 'vi') => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, nextLang);
      window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  const content: ClassLangContent =
    (classData[lang] as ClassLangContent) ||
    classData.vi ||
    classData.en;
  const labels = CLASS_DETAIL_UI_LABELS[lang] || CLASS_DETAIL_UI_LABELS.vi;
  const enrollUrl = `/student/classes/${classData.id}`;

  const currentIsland =
    PHONICS_ISLANDS.find((s) => s.stage === activeStage) || PHONICS_ISLANDS[0];
  const currentStageDays = PHONICS_45_DAY_OVERVIEW.filter(
    (d) => d.stage === activeStage
  );
  const activeUnit = content.units.find((u) => u.unitIndex === activeStage);
  const activeStation = DAILY_STATIONS[activeStationIdx] || DAILY_STATIONS[0];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#DBEAFE] via-[#FEF9C3]/75 to-[#D1FAE5]/75 pb-20 text-slate-800">
      {/* ─── PLAYFUL SKY & TOYBOX BACKGROUND DECORATIONS ─────────────────────── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {/* Soft Sun Glow */}
        <div className="absolute -top-20 -right-16 w-72 h-72 rounded-full bg-amber-300/35 blur-3xl" />
        <div className="absolute top-1/3 -left-24 w-72 h-72 rounded-full bg-pink-300/25 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-emerald-300/25 blur-3xl" />

        {/* Decorative SVG Clouds */}
        <svg
          className="hidden md:block absolute top-20 left-[6%] w-28 text-white/75 drop-shadow-xs"
          viewBox="0 0 120 60"
          fill="currentColor"
        >
          <path d="M25 50h70a15 15 0 0 0 4-29.4A22 22 0 0 0 58 12a18 18 0 0 0-33 10A14 14 0 0 0 25 50Z" />
        </svg>
        <svg
          className="hidden md:block absolute top-28 right-[42%] w-24 text-white/70"
          viewBox="0 0 120 60"
          fill="currentColor"
        >
          <path d="M25 50h70a15 15 0 0 0 4-29.4A22 22 0 0 0 58 12a18 18 0 0 0-33 10A14 14 0 0 0 25 50Z" />
        </svg>
      </div>

      {/* ─── TOP STICKY BAR ──────────────────────────────────────────────────── */}
      <div className="w-full border-b-2 border-sky-200/80 bg-[#FFFDF7]/85 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.history.length > 1) {
                  router.back();
                } else {
                  router.push('/');
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border-2 border-sky-200 border-b-4 hover:bg-sky-50 active:translate-y-0.5 active:border-b-2 text-slate-700 text-xs font-extrabold transition-all cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Back' : 'Quay lại'}</span>
            </button>

            <nav className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-slate-600 font-bold min-w-0">
              <Link
                href="/"
                className="hover:text-rose-500 flex items-center transition-colors shrink-0"
                title={labels.breadcrumbHome}
              >
                <Home className="w-4 h-4 text-sky-500 hover:text-rose-500" />
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <Link
                href="/"
                className="hover:text-rose-500 transition-colors shrink-0"
              >
                {labels.breadcrumbClasses}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-slate-900 font-black truncate max-w-[260px]">
                {lang === 'en' ? '45-Day Phonics Master' : 'Bé Giỏi Phonics 45 Ngày'}
              </span>
            </nav>
          </div>

          {/* Language Toggle */}
          <div className="inline-flex items-center p-1 rounded-full bg-sky-100/90 border-2 border-sky-200 shrink-0">
            <button
              type="button"
              onClick={() => handleToggleLang('en')}
              className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🇺🇸 EN
            </button>
            <button
              type="button"
              onClick={() => handleToggleLang('vi')}
              className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                lang === 'vi'
                  ? 'bg-white text-rose-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🇻🇳 VI
            </button>
          </div>
        </div>
      </div>

      {/* ─── MAIN CONTENT ────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 space-y-9 sm:space-y-12">
        {/* ═══ HERO: TOYBOX 3D BLOCKS (NO 0đ CARD!) ═══════════════════════════ */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Hero */}
          <div className="lg:col-span-7 space-y-5">
            {/* Tactile 3D Toy Pill Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-rose-100 text-rose-700 border-2 border-rose-300 border-b-4">
                🔤 {content.subjectBadge}
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-800 border-2 border-amber-300 border-b-4">
                🧸 {content.audienceBadge}
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-700 border-2 border-emerald-300 border-b-4">
                {content.typeBadge}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 leading-[1.16] tracking-tight font-headline">
              {lang === 'en' ? (
                <>
                  Master Phonics in{' '}
                  <SparklesText
                    className="inline-block text-3xl sm:text-4xl lg:text-[44px] font-black text-rose-500"
                    sparklesCount={7}
                    colors={{ first: '#f43f5e', second: '#f59e0b' }}
                  >
                    45 Days
                  </SparklesText>
                  <span className="block text-slate-800 mt-1">
                    Play & Read with Pure Joy!
                  </span>
                </>
              ) : (
                <>
                  Bé Giỏi Phonics{' '}
                  <SparklesText
                    className="inline-block text-3xl sm:text-4xl lg:text-[44px] font-black text-rose-500"
                    sparklesCount={7}
                    colors={{ first: '#f43f5e', second: '#f59e0b' }}
                  >
                    45 Ngày
                  </SparklesText>
                  <span className="block text-slate-800 mt-1">
                    Vừa Chơi Xếp Chữ, Vừa Tự Đọc Hay
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-slate-700 font-semibold leading-relaxed max-w-xl">
              {lang === 'en'
                ? 'Kids ages 4–8 blend 45 CVC word families & read mini-stories in just 8–10 fun minutes a day.'
                : 'Bé 4–8 tuổi ghép 45 họ vần CVC & tự đọc truyện ngắn chỉ với 8–10 phút vui chơi mỗi ngày.'}
            </p>

            {/* 2 Colorful 3D Toy Blocks (Removed 0đ Card!) */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 max-w-lg pt-1">
              <div className="rounded-[24px] bg-gradient-to-br from-rose-400 to-pink-500 text-white border-2 border-rose-600 border-b-[6px] p-4 shadow-md shadow-rose-300/40">
                <div className="flex items-baseline gap-1.5">
                  <NumberTicker
                    value={content.lessonsCount || 45}
                    className="text-3xl sm:text-4xl font-black text-white"
                  />
                  <span className="text-sm font-black text-rose-50">
                    {lang === 'en' ? 'days' : 'ngày'}
                  </span>
                </div>
                <p className="text-xs font-extrabold text-rose-50/95 mt-1">
                  {lang === 'en' ? '🧩 45 CVC families' : '🧩 45 họ vần cốt lõi'}
                </p>
              </div>

              <div className="rounded-[24px] bg-gradient-to-br from-amber-300 to-amber-400 text-slate-900 border-2 border-amber-500 border-b-[6px] p-4 shadow-md shadow-amber-300/40">
                <div className="flex items-baseline gap-1.5">
                  <NumberTicker
                    value={4}
                    className="text-3xl sm:text-4xl font-black text-slate-900"
                  />
                  <span className="text-sm font-black text-slate-800">
                    {lang === 'en' ? 'stations/day' : 'trạm / bài'}
                  </span>
                </div>
                <p className="text-xs font-extrabold text-slate-800 mt-1">
                  {lang === 'en' ? '⏱️ 8–10 mins/day' : '⏱️ 8–10 phút mỗi ngày'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Toy Showcase Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[32px] bg-[#FFFDF7] border-[3px] border-sky-300 border-b-[8px] shadow-xl shadow-sky-300/40 p-4 sm:p-5 space-y-4">
              <TiltedCard
                imageSrc={classData.thumbnail}
                altText={content.title}
                containerHeight="250px"
                containerWidth="100%"
                imageHeight="250px"
                imageWidth="100%"
                rotateAmplitude={8}
                scaleOnHover={1.03}
                glare={0.25}
                shadow={0}
                showTooltip={false}
                radius="22px"
                displayOverlayContent={true}
                overlayContent={
                  <div className="h-full w-full p-3 flex items-end justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-[11px] font-black text-slate-800 border-b-2 border-slate-200 shadow-xs">
                      CODE: {classData.joinCode || 'PHONICS45'}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-amber-400 text-[11px] font-black text-slate-900 border-b-2 border-amber-600 shadow-xs flex items-center gap-1">
                      <Star className="w-3 h-3 fill-slate-900 text-slate-900" />
                      {classData.rating.toFixed(1)} ({classData.reviewsCount})
                    </span>
                  </div>
                }
              />

              {/* 3 Playful 1-line highlights */}
              <div className="space-y-2 px-1">
                <div className="flex items-center gap-2.5 rounded-2xl bg-rose-50/90 border border-rose-200 px-3 py-2 text-xs sm:text-sm font-extrabold text-rose-900">
                  <span>🧩</span>
                  <span>
                    {lang === 'en'
                      ? 'Slide & blend letters with live sound'
                      : 'Ghép chữ cái trượt vào vần cực vui'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl bg-sky-50/90 border border-sky-200 px-3 py-2 text-xs sm:text-sm font-extrabold text-sky-900">
                  <span>🔊</span>
                  <span>
                    {lang === 'en'
                      ? 'Cartoon cards & karaoke mini-stories'
                      : 'Thẻ hoạt hình & truyện đọc karaoke'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl bg-emerald-50/90 border border-emerald-200 px-3 py-2 text-xs sm:text-sm font-extrabold text-emerald-900">
                  <span>🏆</span>
                  <span>
                    {lang === 'en'
                      ? 'Collect 45 stars & Champion trophy'
                      : 'Tích 45 sao vàng đổi cúp Champion'}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <Link href={enrollUrl} className="block">
                  <ShimmerButton
                    background="linear-gradient(135deg, #f43f5e 0%, #fb7185 50%, #fb923c 100%)"
                    borderRadius="20px"
                    shimmerColor="#fff7ed"
                    className="w-full py-3.5 text-sm sm:text-base font-black border-b-[5px] border-rose-700 shadow-lg shadow-rose-400/30 active:translate-y-0.5 gap-2"
                  >
                    <span>
                      {lang === 'en' ? 'Start Playing & Learning!' : 'Vào lớp học ngay!'}
                    </span>
                    <ArrowRight className="w-4 h-4 stroke-[3]" />
                  </ShimmerButton>
                </Link>

                <p className="text-[11px] text-slate-500 font-bold text-center flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3" />
                  <span>{labels.loginRequiredNote}</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ DIAGRAM: ĐẢO ZICZAC 4 TRẠM + KHUNG MINH HỌA MINI ═════════════════ */}
        <section className="rounded-[34px] bg-[#FFFDF7]/95 border-[3px] border-amber-300 border-b-[8px] p-5 sm:p-7 shadow-lg shadow-amber-200/40 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black border-2 border-amber-300">
                ✨ {lang === 'en' ? '8–10 mins / adventure' : '8–10 phút / chuyến phiêu lưu'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-2 font-headline">
                {lang === 'en'
                  ? '4 Fun Islands + 1 Star Treasure Chest'
                  : 'Hành trình 4 đảo trò chơi mỗi ngày'}
              </h2>
            </div>
          </div>

          {/* Zigzag 5-Island Diagram (Opaque candy backgrounds, beam strictly behind!) */}
          <div ref={diagramRef} className="relative pt-4 pb-2 lg:pb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 relative z-10 items-start">
              {DAILY_STATIONS.map((station, idx) => {
                const isSelected = activeStationIdx === idx;
                const isLowerZigzag = idx % 2 === 1;
                return (
                  <button
                    key={station.id}
                    ref={stationRefs[idx]}
                    type="button"
                    onClick={() => setActiveStationIdx(idx)}
                    className={`relative z-10 text-left focus:outline-none group cursor-pointer transition-transform duration-200 ${
                      isLowerZigzag ? 'lg:mt-8' : 'lg:mt-0'
                    }`}
                  >
                    <GlareHover
                      width="100%"
                      height="100%"
                      background={station.glareBg}
                      opacity={0.45}
                      color="#ffffff"
                      className={`!w-full !h-full rounded-[28px] border-2 px-4 pt-5 pb-4 transition-all duration-200 active:translate-y-0.5 ${station.tileStyle} ${
                        isSelected
                          ? station.selectedStyle
                          : 'hover:-translate-y-1 shadow-sm'
                      }`}
                    >
                      <div className="w-full flex flex-col items-center text-center gap-2.5">
                        <div className="relative">
                          <div className="w-14 h-14 rounded-2xl bg-white/95 border-2 border-white shadow-sm flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                            {station.sticker}
                          </div>
                          <span
                            className={`absolute -top-2 -right-2 w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center shadow-xs ${station.badgeStyle}`}
                          >
                            {station.step}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-sm sm:text-[15px] font-black leading-snug">
                            {lang === 'en' ? station.titleEn : station.titleVi}
                          </h3>
                          <p className="text-[11px] font-bold opacity-75 mt-0.5">
                            {lang === 'en' ? station.subEn : station.subVi}
                          </p>
                        </div>
                      </div>
                    </GlareHover>
                  </button>
                );
              })}
            </div>

            {/* Rainbow Curved AnimatedBeams Strictly Behind Islands (z-0) */}
            <div className="hidden lg:block pointer-events-none absolute inset-0 z-0">
              <AnimatedBeam
                containerRef={diagramRef}
                fromRef={station0Ref}
                toRef={station1Ref}
                curvature={34}
                duration={2.6}
                pathWidth={4}
                pathOpacity={0.45}
                pathColor="#fda4af"
                gradientStartColor="#f43f5e"
                gradientStopColor="#f59e0b"
              />
              <AnimatedBeam
                containerRef={diagramRef}
                fromRef={station1Ref}
                toRef={station2Ref}
                curvature={-34}
                duration={2.6}
                delay={0.35}
                pathWidth={4}
                pathOpacity={0.45}
                pathColor="#fcd34d"
                gradientStartColor="#f59e0b"
                gradientStopColor="#0ea5e9"
              />
              <AnimatedBeam
                containerRef={diagramRef}
                fromRef={station2Ref}
                toRef={station3Ref}
                curvature={34}
                duration={2.6}
                delay={0.7}
                pathWidth={4}
                pathOpacity={0.45}
                pathColor="#7dd3fc"
                gradientStartColor="#0ea5e9"
                gradientStopColor="#8b5cf6"
              />
              <AnimatedBeam
                containerRef={diagramRef}
                fromRef={station3Ref}
                toRef={station4Ref}
                curvature={-34}
                duration={2.6}
                delay={1.05}
                pathWidth={4}
                pathOpacity={0.45}
                pathColor="#c4b5fd"
                gradientStartColor="#8b5cf6"
                gradientStopColor="#10b981"
              />
            </div>
          </div>

          {/* Mini Visual Toy Frame Preview */}
          <div className="rounded-[26px] bg-gradient-to-br from-sky-50 via-white to-amber-50/70 border-[3px] border-sky-200 border-b-[6px] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Station Caption */}
            <div className="md:col-span-5 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border-2 border-slate-200 shadow-2xs">
                <span className="text-lg">{activeStation.sticker}</span>
                <span className="text-xs font-black text-slate-900">
                  {activeStation.id === 'reward'
                    ? lang === 'en'
                      ? 'Goal · Star Chest'
                      : 'Đích · Rương sao'
                    : `${lang === 'en' ? 'Station' : 'Trạm'} ${activeStation.step} · ${
                        lang === 'en' ? activeStation.titleEn : activeStation.titleVi
                      }`}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-700 leading-relaxed">
                {lang === 'en' ? activeStation.demoEn : activeStation.demoVi}
              </p>
            </div>

            {/* Bespoke Mini Illustration Per Station */}
            <div className="md:col-span-7">
              {activeStation.id === 'blending' && (
                <div className="rounded-2xl bg-white border-2 border-rose-200 p-3.5 sm:p-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 shadow-xs">
                  <span className="px-4 py-2 rounded-2xl bg-sky-500 border-b-4 border-sky-700 text-white text-xl font-black">
                    c
                  </span>
                  <span className="text-lg font-black text-slate-400">+</span>
                  <span className="px-4 py-2 rounded-2xl bg-amber-400 border-b-4 border-amber-600 text-slate-900 text-xl font-black">
                    at
                  </span>
                  <span className="text-lg font-black text-rose-500">➔</span>
                  <div className="px-4 py-2 rounded-2xl bg-rose-500 border-b-4 border-rose-700 text-white text-xl font-black flex items-center gap-2">
                    <span>🐱</span>
                    <span>cat</span>
                    <span className="text-xs font-bold text-rose-100">/kæt/</span>
                  </div>
                </div>
              )}

              {activeStation.id === 'flashcards' && (
                <div className="rounded-2xl bg-white border-2 border-amber-200 p-3.5 sm:p-4 flex items-center justify-between gap-4 shadow-xs">
                  <div className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-3xl">
                      🐱
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-black text-slate-900">cat</span>
                        <span className="text-xs font-extrabold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                          /kæt/
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-500 mt-0.5">
                        “The cute cat says meow.”
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1.5 rounded-xl bg-amber-400 border-b-3 border-amber-600 text-xs font-black text-slate-900 shrink-0">
                    🔊 {lang === 'en' ? 'Phonics Audio' : 'Loa bản xứ'}
                  </span>
                </div>
              )}

              {activeStation.id === 'reflex' && (
                <div className="rounded-2xl bg-white border-2 border-sky-200 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-black">
                      🔊 “cat”
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-black">
                      ⚡ 5s
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-xl bg-slate-100 border-b-3 border-slate-300 text-xs font-extrabold text-slate-600">
                      🦇 bat
                    </span>
                    <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500 border-b-4 border-emerald-700 text-xs font-black text-white shadow-xs">
                      🐱 cat ✓
                    </span>
                    <span className="px-3 py-1.5 rounded-xl bg-slate-100 border-b-3 border-slate-300 text-xs font-extrabold text-slate-600">
                      🎩 hat
                    </span>
                  </div>
                </div>
              )}

              {activeStation.id === 'story' && (
                <div className="rounded-2xl bg-white border-2 border-violet-200 p-3.5 sm:p-4 space-y-1.5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-violet-600 uppercase tracking-wide">
                      📖 The Fat Cat on the Mat
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">Karaoke</span>
                  </div>
                  <p className="text-sm font-bold text-slate-700 leading-relaxed">
                    I see a{' '}
                    <span className="px-1.5 py-0.5 rounded-md bg-violet-100 text-violet-800 font-black">
                      fat cat
                    </span>
                    . The cat sat on the{' '}
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-800 font-black">
                      mat
                    </span>
                    .
                  </p>
                </div>
              )}

              {activeStation.id === 'reward' && (
                <div className="rounded-2xl bg-white border-2 border-emerald-200 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-xl bg-amber-100 border border-amber-300 text-xs font-black text-amber-800">
                      ⭐ Day 1
                    </span>
                    <span className="text-slate-300 font-black">···</span>
                    <span className="px-2.5 py-1 rounded-xl bg-amber-100 border border-amber-300 text-xs font-black text-amber-800">
                      ⭐ Day 45
                    </span>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-xl bg-emerald-500 border-b-4 border-emerald-700 text-xs font-black text-white">
                    🏆 Phonics Champion
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ═══ BẢN ĐỒ 5 HÒN ĐẢO NGUYÊN ÂM (A – E – I – O – U) ═══════════════════ */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-headline">
                {lang === 'en'
                  ? '5 Vowel Toy Islands (A – E – I – O – U)'
                  : 'Bản đồ 5 hòn đảo nguyên âm (A – E – I – O – U)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-0.5">
                {lang === 'en'
                  ? 'Pick an island block to explore its daily word families'
                  : 'Chọn từng đảo chữ cái để xem các họ vần theo ngày'}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-white border-2 border-emerald-300 text-xs sm:text-sm font-black text-emerald-700">
              🏝️ {lang === 'en' ? '5 Core Islands + 3 Bonus Stages (86 Days)' : '5 Đảo CVC + 3 Chặng Nâng Cao (86 Ngày)'}
            </span>
          </div>

          {/* 8 Chunky 3D Phonics Island Blocks (5 Core + 3 Bonus Advanced) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
            {PHONICS_ISLANDS.map((island) => {
              const isSelected = island.stage === activeStage;
              return (
                <button
                  key={island.stage}
                  type="button"
                  onClick={() => setActiveStage(island.stage)}
                  className={`relative rounded-[24px] p-3.5 text-left transition-all cursor-pointer border-2 active:translate-y-0.5 ${
                    isSelected
                      ? `${island.selectedBg} ${island.borderClass} -translate-y-1 shadow-lg`
                      : `${island.cardBg} ${island.borderClass} opacity-90 hover:opacity-100 hover:-translate-y-0.5`
                  }`}
                >
                  {isSelected && (
                    <ShineBorder
                      borderWidth={2.5}
                      duration={7}
                      shineColor={island.shineColors}
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl font-black shadow-xs ${island.badgeBg}`}
                    >
                      {island.vowel}
                    </span>
                    <span className="text-2xl">{island.emoji}</span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-1">
                    <p className="text-xs font-black text-slate-900">
                      {lang === 'en' ? island.daysEn : island.daysVi}
                    </p>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black ${island.pillBg}`}
                    >
                      {island.lessonsCount} {lang === 'en' ? 'd' : 'bài'}
                    </span>
                  </div>
                  <p className="text-[11px] font-bold text-slate-700 mt-1 truncate">
                    {island.sampleWords.join(' · ')}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Island Toy Board */}
          <div
            className={`rounded-[30px] bg-white/95 border-[3px] border-b-[8px] p-4 sm:p-6 shadow-md space-y-4 ${currentIsland.boardBorder}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-base font-black ${currentIsland.badgeBg}`}
                >
                  {currentIsland.vowel}
                </span>
                <h3 className="text-sm sm:text-base font-black text-slate-900">
                  {activeUnit?.title}
                </h3>
              </div>
              <span className="text-xs font-black text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                {currentIsland.emoji}{' '}
                {lang === 'en' ? currentIsland.daysEn : currentIsland.daysVi}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {currentStageDays.map((dayItem) => (
                <div
                  key={dayItem.day}
                  className="rounded-2xl bg-[#FFFDF7] border-2 border-slate-200 border-b-4 px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-black text-slate-400">
                        D{String(dayItem.day).padStart(2, '0')}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-black ${currentIsland.pillBg}`}
                      >
                        {dayItem.rime}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-700 truncate mt-1">
                      {dayItem.wordSample.slice(0, 4).join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ COMPACT TRUST STRIP: TEACHER + 2 REVIEWS (CHUNKY 3D) ════════════ */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-[24px] bg-white/95 border-2 border-rose-200 border-b-[5px] p-4 shadow-xs flex items-start gap-3">
            <div className="relative w-12 h-12 rounded-2xl overflow-hidden bg-rose-50 border-2 border-rose-200 shrink-0">
              <Image
                src={content.teacher.avatar}
                alt={content.teacher.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-black text-slate-900 truncate">
                  {content.teacher.name}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black shrink-0">
                  Phonics
                </span>
              </div>
              <p className="text-[11px] font-bold text-slate-500 line-clamp-1">
                {content.teacher.degree}
              </p>
              <p className="text-xs font-medium text-slate-700 line-clamp-2 italic">
                {content.teacher.quote}
              </p>
            </div>
          </div>

          {content.reviews.slice(0, 2).map((review, rIdx) => (
            <div
              key={review.id}
              className={`rounded-[24px] bg-white/95 border-2 border-b-[5px] p-4 shadow-xs space-y-2 ${
                rIdx === 0 ? 'border-amber-200' : 'border-sky-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                    <Image
                      src={review.avatar}
                      alt={review.author}
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                  <span className="text-xs font-extrabold text-slate-800 truncate">
                    {review.author}
                  </span>
                </div>
                <div className="flex items-center gap-0.5 shrink-0">
                  {Array.from({ length: review.stars }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>
              <p className="text-xs font-medium text-slate-700 leading-relaxed line-clamp-2">
                {review.content}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
