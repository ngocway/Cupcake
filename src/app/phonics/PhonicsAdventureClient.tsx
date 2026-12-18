'use client';

import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ChevronDown,
  Lock,
  Play,
  Shuffle,
  Star,
  Trophy,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ADVENTURE_LEVELS,
  ADVENTURE_PHONICS_PACKS,
  ADVENTURE_VOWEL_LANDS,
  ALL_ADVENTURE_WORDS,
  EMPTY_ADVENTURE_PROGRESS,
  buildRandomMixPack,
  buildRandomMixPackForLevel,
  getPacksForLevel,
  getPacksForVowel,
  type AdventureGameId,
  type AdventureLevelId,
  type AdventurePhonicsPack,
  type AdventureVowelId,
  type PhonicsAdventureProgress,
} from '@/lib/phonics-adventure';
import {
  playCheerSound,
  playPopSound,
  playSpokenText,
} from '@/app/student/classes/[id]/_components/phonics/PhonicsAudioEffects';
import { PhonicsWordIllustration } from '@/app/student/classes/[id]/_components/phonics/PhonicsWordIllustrations';
import { SparklesText } from '@/components/ui/sparkles-text';
import { Particles } from '@/components/ui/particles';
import { NumberTicker } from '@/components/ui/number-ticker';
import { LoginModal } from '@/components/LoginButton';
import { PhonicsAdventureGamePreview } from './PhonicsAdventureGamePreviews';
import { PhonicsAdventureSoundPicker } from './PhonicsAdventureSoundPicker';
import { PHONICS_SLUG_BY_PACK_ID, getGameHref, getPackHref } from '@/lib/phonics-seo';

const PhonicsBirdsBlendingGame = dynamic(
  () =>
    import(
      '@/app/student/classes/[id]/_components/phonics/PhonicsBirdsBlendingGame'
    ).then((m) => m.PhonicsBirdsBlendingGame),
  { ssr: false }
);

const PhonicsHammerSmashGame = dynamic(
  () =>
    import(
      '@/app/student/classes/[id]/_components/phonics/PhonicsHammerSmashGame'
    ).then((m) => m.PhonicsHammerSmashGame),
  { ssr: false }
);

const PhonicsCarTracingGame = dynamic(
  () =>
    import(
      '@/app/student/classes/[id]/_components/phonics/PhonicsCarTracingGame'
    ).then((m) => m.PhonicsCarTracingGame),
  { ssr: false }
);

const PhonicsMonsterGame = dynamic(
  () =>
    import(
      '@/app/student/classes/[id]/_components/phonics/PhonicsMonsterGame'
    ).then((m) => m.PhonicsMonsterGame),
  { ssr: false }
);

const PhonicsBlendingLab = dynamic(
  () =>
    import(
      '@/app/student/classes/[id]/_components/phonics/PhonicsBlendingLab'
    ).then((m) => m.PhonicsBlendingLab),
  { ssr: false }
);

const PhonicsReflexGame = dynamic(
  () =>
    import(
      '@/app/student/classes/[id]/_components/phonics/PhonicsReflexGame'
    ).then((m) => m.PhonicsReflexGame),
  { ssr: false }
);

interface Props {
  isLoggedIn: boolean;
  initialProgress: PhonicsAdventureProgress;
  initialGameId?: AdventureGameId | null;
  initialLevel?: AdventureLevelId;
  initialVowel?: AdventureVowelId;
  initialPackId?: string;
  initialHasPickedPack?: boolean;
}

const GUEST_STORAGE_KEY = 'dolcake_phonics_adventure_guest_v1';

interface AdventureGameDef {
  id: AdventureGameId;
  emoji: string;
  titleVi: string;
  titleEn: string;
  taglineVi: string;
  taglineEn: string;
  cardBg: string;
  border: string;
  btnBg: string;
  btnShadow: string;
  badgeVi: string;
  badgeEn: string;
}

const ADVENTURE_GAMES: AdventureGameDef[] = [
  {
    id: 'birds',
    emoji: '🐦',
    titleVi: 'Đàn Chim Ghép Vần',
    titleEn: 'Bird Wire Blending',
    taglineVi: 'Chim 3D bay đậu dây điện hát từng âm và tự ghép chữ!',
    taglineEn: 'Cute 3D birds land on a wire, sing sounds & blend words!',
    cardBg: 'from-sky-50 via-white to-cyan-50/90',
    border: 'border-sky-300',
    btnBg: 'bg-gradient-to-b from-sky-400 to-blue-500 border-sky-600',
    btnShadow: 'bg-sky-700',
    badgeVi: 'Nghe & Ghép âm',
    badgeEn: 'Listen & Blend',
  },
  {
    id: 'hammer',
    emoji: '🔨',
    titleVi: 'Búa Vàng Đập Đá',
    titleEn: 'Gold Hammer Smash',
    taglineVi: 'Gõ 3 nhát đập vỡ tảng đá 3D mở khóa tranh bí mật!',
    taglineEn: 'Tap 3 times to crack 3D boulders & reveal hidden pictures!',
    cardBg: 'from-amber-50 via-white to-orange-50/90',
    border: 'border-amber-300',
    btnBg: 'bg-gradient-to-b from-amber-400 to-orange-500 border-amber-600',
    btnShadow: 'bg-orange-700',
    badgeVi: 'Đập vỡ đá',
    badgeEn: 'Tap & Smash',
  },
  {
    id: 'car',
    emoji: '🏎️',
    titleVi: 'Xe Đua Chữ Cái',
    titleEn: 'Letter Race Car',
    taglineVi: 'Vẽ đường cho xe đua 3D chạy qua đúng chữ tới cờ đích!',
    taglineEn: 'Trace the road for your 3D car to hit every letter!',
    cardBg: 'from-emerald-50 via-white to-lime-50/90',
    border: 'border-emerald-300',
    btnBg: 'bg-gradient-to-b from-emerald-400 to-green-500 border-emerald-600',
    btnShadow: 'bg-emerald-700',
    badgeVi: 'Vẽ đường đua',
    badgeEn: 'Trace & Race',
  },
  {
    id: 'monster',
    emoji: '👾',
    titleVi: 'Quái Vật Momo',
    titleEn: 'Hungry Momo',
    taglineVi: 'Đút bánh quy chữ đúng vần cho bạn quái vật 3D Momo!',
    taglineEn: 'Feed yummy letter cookies to friendly 3D monster Momo!',
    cardBg: 'from-violet-50 via-white to-purple-50/90',
    border: 'border-violet-300',
    btnBg: 'bg-gradient-to-b from-violet-400 to-purple-600 border-violet-700',
    btnShadow: 'bg-purple-800',
    badgeVi: 'Kéo thả bánh quy',
    badgeEn: 'Feed Cookies',
  },
  {
    id: 'bubbles',
    emoji: '🫧',
    titleVi: 'Bong Bóng Ghép Âm',
    titleEn: 'Crystal Bubbles',
    taglineVi: 'Chạm bong bóng pha lê phát âm chuẩn và nối thành từ!',
    taglineEn: 'Pop glowing sound bubbles & snap letters together!',
    cardBg: 'from-cyan-50 via-white to-blue-50/90',
    border: 'border-cyan-300',
    btnBg: 'bg-gradient-to-b from-cyan-400 to-teal-500 border-cyan-600',
    btnShadow: 'bg-teal-700',
    badgeVi: 'Ghép bong bóng',
    badgeEn: 'Sound Bubbles',
  },
  {
    id: 'reflex',
    emoji: '⚡',
    titleVi: 'Kho Báu Phản Xạ',
    titleEn: 'Lightning Hunt',
    taglineVi: 'Nghe giọng bản xứ rồi chọn nhanh đúng hình kho báu!',
    taglineEn: 'Hear native audio & tap the matching treasure fast!',
    cardBg: 'from-rose-50 via-white to-pink-50/90',
    border: 'border-rose-300',
    btnBg: 'bg-gradient-to-b from-rose-400 to-pink-500 border-rose-600',
    btnShadow: 'bg-rose-700',
    badgeVi: 'Nghe & Phản xạ',
    badgeEn: 'Speed Reflex',
  },
];

export function PhonicsAdventureClient({
  isLoggedIn,
  initialProgress,
  initialGameId = null,
  initialLevel = 'level1',
  initialVowel = 'a',
  initialPackId,
  initialHasPickedPack = false,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const [progress, setProgress] = useState<PhonicsAdventureProgress>(initialProgress);
  const [hubTab, setHubTab] = useState<'games' | 'stickers'>('games');
  const [activeGame, setActiveGame] = useState<AdventureGameId | null>(initialGameId);
  const [hasPickedPackInGame, setHasPickedPackInGame] = useState(initialHasPickedPack);

  const [selectedLevel, setSelectedLevel] = useState<AdventureLevelId>(initialLevel);
  const [selectedVowel, setSelectedVowel] = useState<AdventureVowelId>(initialVowel);
  const [selectedPackId, setSelectedPackId] = useState<string>(
    initialPackId || ADVENTURE_PHONICS_PACKS[0]?.id || 'a:at'
  );
  const [mixPack, setMixPack] = useState<AdventurePhonicsPack>(() =>
    buildRandomMixPack('mix')
  );
  const [mixNonce, setMixNonce] = useState(0);

  const [isRimeDrawerOpen, setIsRimeDrawerOpen] = useState(false);
  const [isGameSwitchOpen, setIsGameSwitchOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const guestSyncAttemptedRef = useRef(false);

  const propSyncKey = `${initialGameId ?? 'hub'}|${initialHasPickedPack}|${initialLevel}|${initialVowel}|${initialPackId ?? ''}`;
  const [prevPropSyncKey, setPrevPropSyncKey] = useState(propSyncKey);
  if (prevPropSyncKey !== propSyncKey) {
    setPrevPropSyncKey(propSyncKey);
    setActiveGame(initialGameId);
    setHasPickedPackInGame(initialHasPickedPack);
    setSelectedLevel(initialLevel);
    setSelectedVowel(initialVowel);
    if (initialPackId) {
      setSelectedPackId(initialPackId);
    }
    setIsRimeDrawerOpen(false);
    setIsGameSwitchOpen(false);
  }

  // Sync guest localStorage progress on mount (deferred via rAF/async to avoid cascading renders)
  useEffect(() => {
    let active = true;
    const readGuest = (): PhonicsAdventureProgress => {
      try {
        const raw = localStorage.getItem(GUEST_STORAGE_KEY);
        if (!raw) return EMPTY_ADVENTURE_PROGRESS;
        const parsed = JSON.parse(raw) as Partial<PhonicsAdventureProgress>;
        return {
          stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
          completedRimes:
            parsed.completedRimes && typeof parsed.completedRimes === 'object'
              ? parsed.completedRimes
              : {},
          unlockedWords: Array.isArray(parsed.unlockedWords) ? parsed.unlockedWords : [],
        };
      } catch {
        return EMPTY_ADVENTURE_PROGRESS;
      }
    };

    if (!isLoggedIn) {
      const raf = requestAnimationFrame(() => {
        if (!active) return;
        const guest = readGuest();
        if (guest.stars > 0 || guest.unlockedWords.length > 0) {
          setProgress(guest);
        }
      });
      return () => {
        active = false;
        cancelAnimationFrame(raf);
      };
    }

    if (!guestSyncAttemptedRef.current) {
      guestSyncAttemptedRef.current = true;
      const guest = readGuest();
      if (guest.stars > 0 || guest.unlockedWords.length > 0) {
        fetch('/api/student/phonics-adventure', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'syncGuest', guestProgress: guest }),
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((merged: PhonicsAdventureProgress | null) => {
            if (active && merged) {
              setProgress(merged);
              try {
                localStorage.removeItem(GUEST_STORAGE_KEY);
              } catch {}
            }
          })
          .catch(() => {});
      }
    }

    return () => {
      active = false;
    };
  }, [isLoggedIn]);

  const levelPacks = useMemo(() => {
    return getPacksForLevel(selectedLevel);
  }, [selectedLevel]);

  const vowelPacks = useMemo(() => {
    if (selectedVowel === 'mix') {
      return [...getPacksForVowel('mix'), mixPack];
    }
    return getPacksForVowel(selectedVowel);
  }, [selectedVowel, mixPack]);

  const drawerPacks = useMemo(() => {
    return selectedLevel === 'level1' ? vowelPacks : levelPacks;
  }, [selectedLevel, vowelPacks, levelPacks]);

  const activePack = useMemo<AdventurePhonicsPack>(() => {
    if (selectedPackId === mixPack.id) return mixPack;
    return (
      ADVENTURE_PHONICS_PACKS.find((p) => p.id === selectedPackId) ||
      drawerPacks[0] ||
      ADVENTURE_PHONICS_PACKS[0]
    );
  }, [selectedPackId, mixPack, drawerPacks]);

  const handleSelectLevel = useCallback(
    (level: AdventureLevelId) => {
      playPopSound();
      setSelectedLevel(level);
      let nextPack: AdventurePhonicsPack | undefined;
      if (level === 'level1') {
        nextPack = getPacksForVowel('a')[0];
        setSelectedVowel('a');
      } else {
        nextPack = getPacksForLevel(level)[0];
      }
      if (nextPack) {
        setSelectedPackId(nextPack.id);
        if (hasPickedPackInGame && activeGame && PHONICS_SLUG_BY_PACK_ID[nextPack.id]) {
          const href = getPackHref(activeGame, nextPack);
          if (pathname !== href) router.push(href);
        }
      }
      setIsRimeDrawerOpen(false);
    },
    [activeGame, hasPickedPackInGame, pathname, router]
  );

  const handleSelectVowel = useCallback(
    (vowel: AdventureVowelId) => {
      playPopSound();
      setSelectedLevel('level1');
      setSelectedVowel(vowel);
      if (vowel === 'mix') {
        const fresh = buildRandomMixPack('mix');
        setMixPack(fresh);
        setSelectedPackId(fresh.id);
        setMixNonce((n) => n + 1);
      } else {
        const first = getPacksForVowel(vowel)[0];
        if (first) {
          setSelectedPackId(first.id);
          if (hasPickedPackInGame && activeGame && PHONICS_SLUG_BY_PACK_ID[first.id]) {
            const href = getPackHref(activeGame, first);
            if (pathname !== href) router.push(href);
          }
        }
      }
      setIsRimeDrawerOpen(false);
    },
    [activeGame, hasPickedPackInGame, pathname, router]
  );

  const handleSelectRimePack = useCallback((pack: AdventurePhonicsPack) => {
    playPopSound();
    setSelectedPackId(pack.id);
    setHasPickedPackInGame(true);
    setIsRimeDrawerOpen(false);
  }, []);

  const handleStartGame = useCallback((gameId: AdventureGameId, preservePicked = false) => {
    playPopSound();
    setIsRimeDrawerOpen(false);
    setIsGameSwitchOpen(false);
    setHasPickedPackInGame(preservePicked);
    setActiveGame(gameId);
  }, []);

  const handleExitToGames = useCallback(() => {
    playPopSound();
    setActiveGame(null);
    setHasPickedPackInGame(false);
    setIsRimeDrawerOpen(false);
    setIsGameSwitchOpen(false);
    if (pathname !== '/phonics') {
      router.push('/phonics');
    }
  }, [pathname, router]);

  const handleSwitchGameFromModal = useCallback(
    (targetGame: AdventureGameId) => {
      handleStartGame(targetGame, true);
      const targetHref =
        hasPickedPackInGame && PHONICS_SLUG_BY_PACK_ID[activePack.id]
          ? getPackHref(targetGame, activePack)
          : getGameHref(targetGame);
      if (pathname !== targetHref) {
        router.push(targetHref);
      }
    },
    [activePack, handleStartGame, hasPickedPackInGame, pathname, router]
  );

  const handlePlayRandomMixNow = useCallback(() => {
    playPopSound();
    const fresh = buildRandomMixPack('mix');
    setSelectedLevel('level1');
    setSelectedVowel('mix');
    setMixPack(fresh);
    setSelectedPackId(fresh.id);
    setMixNonce((n) => n + 1);
    setHasPickedPackInGame(true);
    setIsRimeDrawerOpen(false);
  }, []);

  const handlePlayLevelMixNow = useCallback((level: AdventureLevelId) => {
    playPopSound();
    const fresh = buildRandomMixPackForLevel(level);
    setSelectedLevel(level);
    setMixPack(fresh);
    setSelectedPackId(fresh.id);
    setMixNonce((n) => n + 1);
    setHasPickedPackInGame(true);
    setIsRimeDrawerOpen(false);
  }, []);

  const handleGameComplete = useCallback(async () => {
    playCheerSound();
    try {
      confetti({
        particleCount: 80,
        spread: 85,
        origin: { y: 0.5 },
        colors: ['#38bdf8', '#fb7185', '#fbbf24', '#34d399', '#a78bfa'],
        zIndex: 9999,
      });
    } catch {}

    const wordNames = activePack.words.map((w) => w.word.toLowerCase());
    const starsDelta = 1;

    setProgress((prev) => {
      const unlockedSet = new Set(prev.unlockedWords);
      wordNames.forEach((w) => unlockedSet.add(w));
      const next: PhonicsAdventureProgress = {
        stars: prev.stars + starsDelta,
        completedRimes: {
          ...prev.completedRimes,
          [activePack.id]: {
            completedAt: new Date().toISOString(),
            starsEarned: (prev.completedRimes[activePack.id]?.starsEarned || 0) + starsDelta,
          },
        },
        unlockedWords: Array.from(unlockedSet),
      };

      if (!isLoggedIn) {
        try {
          localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(next));
        } catch {}
      }
      return next;
    });

    if (isLoggedIn) {
      try {
        const res = await fetch('/api/student/phonics-adventure', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'completeRime',
            packId: activePack.id,
            stars: starsDelta,
            words: wordNames,
          }),
        });
        if (res.ok) {
          const synced = (await res.json()) as PhonicsAdventureProgress;
          setProgress(synced);
        }
      } catch {}
    }
  }, [activePack, isLoggedIn]);

  const unlockedSet = useMemo(
    () => new Set(progress.unlockedWords.map((w) => w.toLowerCase())),
    [progress.unlockedWords]
  );

  const activeGameMeta = useMemo(
    () => ADVENTURE_GAMES.find((g) => g.id === activeGame) || null,
    [activeGame]
  );

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-[#bae6fd] via-[#e0f2fe] to-[#fef9c3] text-slate-900 pb-12">
      {/* Playful Floating Particles & Sky Backdrop */}
      <Particles
        className="pointer-events-none fixed inset-0 z-0"
        quantity={36}
        ease={80}
        color="#ffffff"
        refresh={false}
      />

      {/* Decorative Soft Hills along bottom */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-32 opacity-60" aria-hidden="true">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M0,120 Q360,30 720,95 T1440,80 L1440,160 L0,160 Z"
            fill="#86efac"
            fillOpacity="0.45"
          />
          <path
            d="M0,140 Q420,85 960,125 T1440,105 L1440,160 L0,160 Z"
            fill="#4ade80"
            fillOpacity="0.35"
          />
        </svg>
      </div>

      {/* Top Sticky Adventure Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b-2 border-white/90 shadow-xs">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-900 font-fredoka font-bold text-xs sm:text-sm border border-sky-200 shadow-2xs active:scale-95 transition-all shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Dolcake</span>
            </Link>

            <div className="min-w-0 flex items-center gap-2">
              <span className="text-xl sm:text-2xl">🏝️</span>
              <SparklesText
                sparklesCount={4}
                className="font-fredoka font-black text-lg sm:text-2xl text-slate-900 truncate"
              >
                Phonics Island
              </SparklesText>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Unified Adventure Stars Counter */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 border-2 border-amber-300 text-amber-900 font-fredoka font-black text-xs sm:text-sm shadow-2xs">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <NumberTicker value={progress.stars} className="text-amber-900 font-black" />
            </div>

            {/* Unified Sticker Counter */}
            <button
              type="button"
              onClick={() => {
                playPopSound();
                setHubTab((prev) => (prev === 'stickers' ? 'games' : 'stickers'));
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border-2 font-fredoka font-black text-xs sm:text-sm shadow-2xs cursor-pointer transition-colors ${
                hubTab === 'stickers'
                  ? 'bg-rose-500 text-white border-rose-600'
                  : 'bg-rose-100 hover:bg-rose-200 border-rose-300 text-rose-900'
              }`}
              title="Sticker Book"
            >
              <Trophy className={`w-4 h-4 ${hubTab === 'stickers' ? 'text-white' : 'text-rose-500'}`} />
              <span>
                {unlockedSet.size}/{ALL_ADVENTURE_WORDS.length}
              </span>
            </button>

            {!isLoggedIn && (
              <button
                type="button"
                onClick={() => setIsLoginModalOpen(true)}
                className="px-3 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-fredoka font-bold text-xs shadow-sm cursor-pointer active:scale-95 transition-all"
              >
                Save Stars
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Adventure Workspace — 6 Full-Bleed Animated Game Scene Cards */}
      <main className="relative z-10 max-w-6xl mx-auto px-3 sm:px-6 pt-6 sm:pt-8">
        {hubTab === 'games' ? (
          <section>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {ADVENTURE_GAMES.map((game) => (
                <Link
                  key={game.id}
                  href={getGameHref(game.id)}
                  prefetch={false}
                  onClick={() => handleStartGame(game.id, false)}
                  aria-label={game.titleEn}
                  className="group relative block w-full h-[245px] sm:h-[265px] rounded-[28px] overflow-hidden border-[3px] border-white border-b-[7px] shadow-xl hover:shadow-2xl hover:-translate-y-1.5 active:translate-y-0.5 transition-all duration-300 cursor-pointer p-0 text-left bg-sky-100"
                >
                  {/* Full-Bleed Live Animated Mini-Game Demo */}
                  <PhonicsAdventureGamePreview gameId={game.id} />

                  {/* Single Small Circular Play Button in Bottom-Right Corner */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 z-30 w-11 h-11 rounded-full bg-white/95 group-hover:bg-white border-2 border-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform"
                  >
                    <Play className="w-5 h-5 fill-sky-600 text-sky-600 translate-x-[1px]" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : (
          /* Unified Sticker Treasure Chest Across ALL Adventure Games */
          <section className="rounded-[32px] bg-white/92 backdrop-blur-md border-[3px] border-white shadow-xl p-5 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-fredoka font-black text-2xl sm:text-3xl text-slate-900 flex items-center gap-2">
                  <span>🏆</span>
                  <span>Your Phonics Sticker Book</span>
                </h2>
                <p className="text-sm font-semibold text-slate-600 mt-1">
                  Win any game to unlock Stickers! Tap any unlocked sticker to hear the word.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="px-4 py-2 rounded-2xl bg-amber-100 border-2 border-amber-300 font-fredoka font-black text-amber-900">
                  🎁 {unlockedSet.size} / {ALL_ADVENTURE_WORDS.length}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playPopSound();
                    setHubTab('games');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-fredoka font-black text-sm shadow-sm cursor-pointer active:scale-95 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>6 Games</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-8 gap-3">
              {ALL_ADVENTURE_WORDS.map((item) => {
                const isUnlocked = unlockedSet.has(item.word.toLowerCase());
                return (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => {
                      if (isUnlocked) {
                        playPopSound();
                        void playSpokenText(item.word);
                      } else {
                        playPopSound();
                        setSelectedPackId(
                          ADVENTURE_PHONICS_PACKS.find((p) =>
                            p.words.some((w) => w.word === item.word)
                          )?.id || 'a:at'
                        );
                        setHubTab('games');
                      }
                    }}
                    title={
                      isUnlocked
                        ? `${item.word} (${item.ipa})`
                        : `Play -${item.rime} to unlock`
                    }
                    className={`rounded-2xl p-2.5 border-2 flex flex-col items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
                      isUnlocked
                        ? 'bg-gradient-to-b from-amber-50 to-white border-amber-300 shadow-sm hover:-translate-y-1 hover:shadow-md'
                        : 'bg-slate-100/80 border-slate-200/80 opacity-65 hover:opacity-90'
                    }`}
                  >
                    <div className="relative w-14 h-14 rounded-xl bg-white flex items-center justify-center overflow-hidden border border-slate-100">
                      {isUnlocked ? (
                        <PhonicsWordIllustration word={item.word} size={52} frameless />
                      ) : (
                        <Lock className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                    <span className="font-fredoka font-black text-xs text-slate-800 truncate w-full text-center">
                      {isUnlocked ? item.word : `-${item.rime}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* ===================================================================== */}
      {/* ACTIVE FULLSCREEN GAME ARENA + KIỂU A IN-GAME SOUND PICKER            */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {activeGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-sky-950"
          >
            {/* Dedicated 58px Sky-Themed Adventure Switcher Bar (Works uniformly across ALL 6 games!) */}
            <div className="fixed top-0 inset-x-0 h-[58px] z-[130] bg-gradient-to-r from-[#0284c7] via-[#0ea5e9] to-[#2563eb] border-b-2 border-white/25 px-2.5 sm:px-4 flex items-center justify-between gap-2 text-white shadow-md">
              {/* Left: Back to 6 Game Cards */}
              <Link
                href="/phonics"
                prefetch={false}
                onClick={() => {
                  playPopSound();
                  setActiveGame(null);
                  setHasPickedPackInGame(false);
                  setIsRimeDrawerOpen(false);
                  setIsGameSwitchOpen(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white font-fredoka font-bold text-xs sm:text-sm cursor-pointer active:scale-95 transition-all shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Games</span>
              </Link>

              {/* Center: Only show quick A-E-I-O-U bar AFTER picking a sound (avoid duplicate row in picker!) */}
              {hasPickedPackInGame ? (
                <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-1">
                  {ADVENTURE_LEVELS.map((lvl) => {
                    const isLvl = selectedLevel === lvl.id;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => {
                          handleSelectLevel(lvl.id);
                          setIsRimeDrawerOpen(true);
                        }}
                        className={`px-2 sm:px-2.5 py-1 rounded-full font-fredoka font-black text-[11px] sm:text-xs transition-all cursor-pointer shrink-0 flex items-center gap-1 ${
                          isLvl
                            ? 'bg-white text-sky-900 shadow-sm'
                            : 'bg-white/15 hover:bg-white/25 text-white'
                        }`}
                      >
                        <span>{lvl.emoji}</span>
                        <span className="hidden md:inline">{lvl.label}</span>
                      </button>
                    );
                  })}

                  {selectedLevel === 'level1' &&
                    ADVENTURE_VOWEL_LANDS.map((land) => {
                      const isSelected = selectedVowel === land.id;
                      return (
                        <button
                          key={land.id}
                          type="button"
                          onClick={() => handleSelectVowel(land.id)}
                          className={`px-2 sm:px-2.5 py-1 rounded-full font-fredoka font-black text-xs transition-all cursor-pointer shrink-0 flex items-center gap-1 ${
                            isSelected
                              ? 'bg-white text-sky-900 shadow-sm scale-105'
                              : 'bg-white/15 hover:bg-white/25 text-white'
                          }`}
                        >
                          <span>{land.emoji}</span>
                          <span>{land.letter}</span>
                        </button>
                      );
                    })}

                  <button
                    type="button"
                    onClick={() => {
                      playPopSound();
                      setIsGameSwitchOpen(false);
                      setIsRimeDrawerOpen((v) => !v);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-300 hover:bg-amber-200 text-slate-950 font-fredoka font-black text-xs cursor-pointer shrink-0 transition-colors shadow-xs"
                  >
                    <span>{activePack.label}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 font-fredoka font-black text-xs sm:text-sm">
                  <span>{activeGameMeta?.emoji}</span>
                  <span className="truncate">{activeGameMeta?.titleEn}</span>
                </div>
              )}

              {/* Right: Switch Game + Stars */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    playPopSound();
                    setIsRimeDrawerOpen(false);
                    setIsGameSwitchOpen((v) => !v);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white font-fredoka font-black text-xs cursor-pointer transition-colors"
                >
                  <span>{activeGameMeta?.emoji || '🎮'}</span>
                  <span className="hidden md:inline">Switch Game</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                <div className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 font-fredoka font-black text-xs text-amber-200">
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>{progress.stars}</span>
                </div>
              </div>
            </div>

            {/* Rime Family Picker Popover (when already playing & changing sound from top bar) */}
            {hasPickedPackInGame && isRimeDrawerOpen && (
              <div className="fixed top-[64px] left-1/2 -translate-x-1/2 z-[140] w-[94vw] max-w-lg rounded-3xl bg-white text-slate-900 border-2 border-sky-200 shadow-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-fredoka font-black text-sm text-slate-800">
                    Choose Word Family:
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      selectedLevel === 'level1'
                        ? handlePlayRandomMixNow()
                        : handlePlayLevelMixNow(selectedLevel)
                    }
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 font-fredoka font-black text-xs cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Random Mix</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 max-h-60 overflow-y-auto">
                  {drawerPacks.map((pack) => {
                    const isCurrent = activePack.id === pack.id;
                    const mastered = Boolean(progress.completedRimes[pack.id]);
                    const hasSeoSlug = Boolean(PHONICS_SLUG_BY_PACK_ID[pack.id]);
                    const pillClass = `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-fredoka font-black text-sm border-2 cursor-pointer transition-all ${
                      isCurrent
                        ? 'bg-sky-500 text-white border-sky-600'
                        : mastered
                          ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                    }`;
                    if (hasSeoSlug && activeGame) {
                      return (
                        <Link
                          key={pack.id}
                          href={getPackHref(activeGame, pack)}
                          prefetch={false}
                          onClick={() => handleSelectRimePack(pack)}
                          className={pillClass}
                        >
                          <span>{pack.label}</span>
                          {mastered && (
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                          )}
                        </Link>
                      );
                    }
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => handleSelectRimePack(pack)}
                        className={pillClass}
                      >
                        <span>{pack.label}</span>
                        {mastered && (
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quick Switch Game Popover */}
            {isGameSwitchOpen && (
              <div className="fixed top-[64px] right-3 z-[140] w-64 rounded-3xl bg-white text-slate-900 border-2 border-sky-200 shadow-2xl p-3 space-y-1.5">
                <p className="px-2 py-1 font-fredoka font-black text-xs uppercase tracking-wider text-slate-400">
                  Switch Game
                </p>
                {ADVENTURE_GAMES.map((g) => {
                  const targetHref =
                    hasPickedPackInGame && PHONICS_SLUG_BY_PACK_ID[activePack.id]
                      ? getPackHref(g.id, activePack)
                      : getGameHref(g.id);
                  return (
                    <Link
                      key={g.id}
                      href={targetHref}
                      prefetch={false}
                      onClick={() => handleStartGame(g.id, hasPickedPackInGame)}
                      className={`w-full px-3 py-2 rounded-2xl flex items-center gap-2.5 text-left font-fredoka font-bold text-sm cursor-pointer transition-colors ${
                        g.id === activeGame
                          ? 'bg-sky-500 text-white'
                          : 'hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      <span className="text-lg">{g.emoji}</span>
                      <span>{g.titleEn}</span>
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Contained Game Viewport (below 58px bar; `transform` scopes child `fixed inset-0`) */}
            <div
              className="adventure-arena-stage fixed inset-x-0 top-[58px] bottom-0 z-[120] overflow-hidden"
              style={{ transform: 'translate3d(0, 0, 0)' }}
            >
              <style jsx global>{`
                .adventure-arena-stage > div {
                  height: 100% !important;
                  max-height: 100% !important;
                  width: 100% !important;
                  inset: 0 !important;
                }
              `}</style>

              {!hasPickedPackInGame ? (
                <PhonicsAdventureSoundPicker
                  gameId={activeGame}
                  selectedLevel={selectedLevel}
                  selectedVowel={selectedVowel}
                  vowelPacks={vowelPacks}
                  levelPacks={levelPacks}
                  progress={progress}
                  onSelectLevel={handleSelectLevel}
                  onSelectVowel={handleSelectVowel}
                  onSelectPack={handleSelectRimePack}
                  onPlayRandomMix={handlePlayRandomMixNow}
                  onPlayLevelMix={handlePlayLevelMixNow}
                />
              ) : (
                <>
                  {activeGame === 'birds' && (
                    <PhonicsBirdsBlendingGame
                      key={`birds-${activePack.id}-${mixNonce}`}
                      dayData={activePack.dayData}
                      isVi={false}
                      hideTopNav
                      isAlreadyCompleted={false}
                      onComplete={() => void handleGameComplete()}
                      onClose={handleExitToGames}
                      onSwitchToBubbles={() => handleSwitchGameFromModal('bubbles')}
                    />
                  )}

                  {activeGame === 'hammer' && (
                    <PhonicsHammerSmashGame
                      key={`hammer-${activePack.id}-${mixNonce}`}
                      dayData={activePack.dayData}
                      isVi={false}
                      hideTopNav
                      isAlreadyCompleted={false}
                      onComplete={() => void handleGameComplete()}
                      onClose={handleExitToGames}
                      onSwitchToBirds={() => handleSwitchGameFromModal('birds')}
                      onSwitchToBubbles={() => handleSwitchGameFromModal('bubbles')}
                    />
                  )}

                  {activeGame === 'car' && (
                    <PhonicsCarTracingGame
                      key={`car-${activePack.id}-${mixNonce}`}
                      dayData={activePack.dayData}
                      isVi={false}
                      hideTopNav
                      isAlreadyCompleted={false}
                      onComplete={() => void handleGameComplete()}
                      onClose={handleExitToGames}
                      onSwitchToMonster={() => handleSwitchGameFromModal('monster')}
                      onSwitchToBubbles={() => handleSwitchGameFromModal('bubbles')}
                    />
                  )}

                  {activeGame === 'monster' && (
                    <PhonicsMonsterGame
                      key={`monster-${activePack.id}-${mixNonce}`}
                      dayData={activePack.dayData}
                      isVi={false}
                      hideTopNav
                      isAlreadyCompleted={false}
                      onComplete={() => void handleGameComplete()}
                      onClose={handleExitToGames}
                      onSwitchToBubbles={() => handleSwitchGameFromModal('bubbles')}
                    />
                  )}

                  {activeGame === 'bubbles' && (
                    <PhonicsBlendingLab
                      key={`bubbles-${activePack.id}-${mixNonce}`}
                      dayData={activePack.dayData}
                      isVi={false}
                      hideTopNav
                      isAlreadyCompleted={false}
                      onComplete={() => void handleGameComplete()}
                      onClose={handleExitToGames}
                      onSwitchToBirds={() => handleSwitchGameFromModal('birds')}
                    />
                  )}

                  {activeGame === 'reflex' && (
                    <PhonicsReflexGame
                      key={`reflex-${activePack.id}-${mixNonce}`}
                      dayData={activePack.dayData}
                      isVi={false}
                      hideTopNav
                      isAlreadyCompleted={false}
                      onComplete={() => void handleGameComplete()}
                      onClose={handleExitToGames}
                      onSwitchToMonster={() => handleSwitchGameFromModal('monster')}
                    />
                  )}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Optional Login Modal to sync Adventure Stars & Stickers to DB */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        defaultView="studentLogin"
        callbackUrl={pathname || '/phonics'}
        onLoginSuccess={() => {
          setIsLoginModalOpen(false);
          if (progress.stars > 0 || progress.unlockedWords.length > 0) {
            fetch('/api/student/phonics-adventure', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ action: 'syncGuest', guestProgress: progress }),
            })
              .then((r) => (r.ok ? r.json() : null))
              .then((merged: PhonicsAdventureProgress | null) => {
                if (merged) {
                  setProgress(merged);
                  try {
                    localStorage.removeItem(GUEST_STORAGE_KEY);
                  } catch {}
                }
              })
              .finally(() => router.refresh());
          } else {
            fetch('/api/student/phonics-adventure')
              .then((r) => (r.ok ? r.json() : null))
              .then((dbData: PhonicsAdventureProgress | null) => {
                if (dbData) setProgress(dbData);
              })
              .finally(() => router.refresh());
          }
        }}
      />
    </div>
  );
}
