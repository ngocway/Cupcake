'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Maximize,
  Minimize,
  RotateCcw,
  Star,
  Volume2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  PHONICS_DAY_1_DATA,
  PhonicsDayData,
  PhonicsWordItem,
} from '@/lib/phonics-45-days-units';
import {
  playPopSound,
  playRockTapSound,
  playRockSmashSound,
  playCorrectSound,
  playWrongSound,
  playCheerSound,
  playLetterPhoneme,
  playSpokenText,
  preloadJollyPhonicsAudio,
  triggerConfetti,
} from './PhonicsAudioEffects';
import {
  formatShortMeaningVi,
  splitWordForBubbles,
} from './PhonicsBlendingLab';
import { PhonicsWordIllustration } from './PhonicsWordIllustrations';
import { ShineBorder } from '@/components/ui/shine-border';

export interface PhonicsHammerSmashGameProps {
  dayData?: PhonicsDayData;
  onComplete: (xp: number) => void;
  isAlreadyCompleted?: boolean;
  onClose?: () => void;
  onSwitchToBirds?: () => void;
  onSwitchToBubbles?: () => void;
  isVi?: boolean;
  hideTopNav?: boolean;
}

interface RockSlotDef {
  slotIdx: number;
  letter: string;
  phoneme: string;
  isVowel: boolean;
}

const VOWEL_TEAMS = new Set([
  'a', 'e', 'i', 'o', 'u', 'y',
  'ai', 'ay', 'ee', 'ea', 'ie', 'igh', 'oa', 'ow', 'oo',
  'ue', 'ew', 'ar', 'er', 'ir', 'or', 'ur', 'ou', 'oi', 'oy', 'au', 'aw',
]);

function isPhonicsVowelToken(token: string): boolean {
  const clean = token.toLowerCase().trim();
  return VOWEL_TEAMS.has(clean) || /^[aeiou]+$/.test(clean);
}

function buildRockSlots(wordItem: PhonicsWordItem, fallbackVowel: string): RockSlotDef[] {
  const parts = splitWordForBubbles(wordItem, fallbackVowel);
  const slots: RockSlotDef[] = [
    {
      slotIdx: 0,
      letter: parts.b1,
      phoneme: parts.b1Phoneme,
      isVowel: isPhonicsVowelToken(parts.b1),
    },
    {
      slotIdx: 1,
      letter: parts.b2,
      phoneme: parts.b2Phoneme,
      isVowel: true,
    },
  ];
  if (parts.b3 && parts.b3 !== '✨') {
    slots.push({
      slotIdx: 2,
      letter: parts.b3,
      phoneme: parts.b3Phoneme,
      isVowel: isPhonicsVowelToken(parts.b3),
    });
  }
  return slots;
}

function rockSpriteForHits(hits: number): string {
  if (hits >= 2) return '/phonics/hammer/rock-crack2.png';
  if (hits === 1) return '/phonics/hammer/rock-crack1.png';
  return '/phonics/hammer/rock-intact.png';
}

function fireHammerConfetti(particleCount = 55) {
  try {
    confetti({
      particleCount,
      spread: 76,
      origin: { y: 0.44 },
      colors: ['#fbbf24', '#f97316', '#38bdf8', '#a855f7', '#34d399'],
      zIndex: 9999,
    });
  } catch {
    triggerConfetti();
  }
}

const HAMMER_ASSET_PATHS = [
  '/phonics/hammer/hammer-3d.png',
  '/phonics/hammer/rock-intact.png',
  '/phonics/hammer/rock-crack1.png',
  '/phonics/hammer/rock-crack2.png',
];

const BIG_ROCK_CHUNKS = [
  {
    id: 'top-left',
    clipPath: 'polygon(0% 0%, 56% 0%, 48% 50%, 0% 56%)',
    exit: { x: -115, y: -75, rotate: -38, opacity: 0, scale: 0.72 },
  },
  {
    id: 'top-right',
    clipPath: 'polygon(56% 0%, 100% 0%, 100% 60%, 48% 50%)',
    exit: { x: 115, y: -75, rotate: 38, opacity: 0, scale: 0.72 },
  },
  {
    id: 'bottom-base',
    clipPath: 'polygon(0% 56%, 48% 50%, 100% 60%, 100% 100%, 0% 100%)',
    exit: { x: 0, y: 95, rotate: 12, opacity: 0, scale: 1.15 },
  },
] as const;

const STONE_CHIP_ANGLES = [
  { x: -58, y: -52, r: -45 },
  { x: 54, y: -48, r: 40 },
  { x: -72, y: 14, r: -75 },
  { x: 68, y: 18, r: 65 },
  { x: -24, y: -74, r: -20 },
  { x: 28, y: -70, r: 28 },
];

/**
 * Animated 3D Hammer Strike Overlay rendered directly atop whichever stone is struck.
 */
function HammerStrikeOverlay({ strikeKey, large = false }: { strikeKey: number; large?: boolean }) {
  if (strikeKey <= 0) return null;
  return (
    <motion.div
      key={strikeKey}
      initial={{ opacity: 1, rotate: 24, x: 28, y: -32, scale: 0.92 }}
      animate={{
        opacity: [1, 1, 0],
        rotate: [24, -44, -18],
        x: [28, -4, 14],
        y: [-32, 6, -12],
        scale: [0.95, 1.12, 0.85],
      }}
      transition={{ duration: 0.34, times: [0, 0.42, 1], ease: 'easeOut' }}
      style={{ transformOrigin: '80% 85%' }}
      className={`pointer-events-none absolute -top-6 -right-6 z-40 ${
        large ? 'w-28 h-28 sm:w-36 sm:h-36' : 'w-22 h-22 sm:w-28 sm:h-28'
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/phonics/hammer/hammer-3d.png"
        alt="Búa vàng 3D"
        draggable={false}
        className="w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(15,23,42,0.34)]"
      />
    </motion.div>
  );
}

/**
 * Station 1 Mode: Phonics Hammer Smash ("Búa Đập Đá Ghép Vần")
 * - 3 taps ("tap, tap, smash!") on each bottom letter stone left-to-right to crack & speak phonemes.
 * - Then 3 progressively chipping hits on the Big Picture Boulder at the top:
 *   each hit breaks off a big 3D clay chunk peeking at the hidden illustration until Hit 3 smashes
 *   open the full image & blends the word aloud!
 */
export function PhonicsHammerSmashGame({
  dayData = PHONICS_DAY_1_DATA,
  onComplete,
  isAlreadyCompleted = false,
  onClose,
  onSwitchToBirds,
  onSwitchToBubbles,
  isVi = true,
  hideTopNav = false,
}: PhonicsHammerSmashGameProps) {
  const words = useMemo<PhonicsWordItem[]>(() => {
    const base = dayData.words || [];
    if (base.length > 0) return base;
    return PHONICS_DAY_1_DATA.words;
  }, [dayData]);

  const rootRef = useRef<HTMLDivElement>(null);
  const cursorHammerRef = useRef<HTMLDivElement>(null);
  const swingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const completedAwardedRef = useRef(false);

  const [wordIndex, setWordIndex] = useState(0);
  const [letterHits, setLetterHits] = useState<number[]>([0, 0, 0]);
  const [letterStrikeCounters, setLetterStrikeCounters] = useState<number[]>([0, 0, 0]);
  const [bigRockHits, setBigRockHits] = useState(0);
  const [bigRockStrikeCounter, setBigRockStrikeCounter] = useState(0);
  const [shakeWrongIdx, setShakeWrongIdx] = useState<number | 'big' | null>(null);

  const [showHammerCursor, setShowHammerCursor] = useState(false);
  const [isCursorSwinging, setIsCursorSwinging] = useState(false);
  const [lastInputWasTouch, setLastInputWasTouch] = useState(false);

  const [completedWords, setCompletedWords] = useState<Set<string>>(() => new Set());
  const [isDoneAll, setIsDoneAll] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentWord = words[wordIndex] || words[0];
  const fallbackVowel = dayData.vowel || 'a';
  const slots = useMemo(
    () => buildRockSlots(currentWord, fallbackVowel),
    [currentWord, fallbackVowel]
  );

  // Determine the next active target stone index (strict left-to-right discovery)
  const activeLetterIdx = useMemo(() => {
    for (let i = 0; i < slots.length; i++) {
      if ((letterHits[i] ?? 0) < 3) return i;
    }
    return -1; // All letter rocks smashed! Now smash Big Picture Boulder!
  }, [slots.length, letterHits]);

  const allLettersOpened = activeLetterIdx === -1;
  const isPictureRevealed = bigRockHits >= 3;
  const allWordsDone = completedWords.size >= words.length;
  const meaningVi = formatShortMeaningVi(currentWord.meaningVi);

  // Preload 3D Hammer & Rock sprites + Jolly Phonics phonemes
  useEffect(() => {
    HAMMER_ASSET_PATHS.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });

    const tokens = words.flatMap((w) => {
      const s = buildRockSlots(w, fallbackVowel);
      return [w.word, ...s.map((item) => item.phoneme)];
    });
    preloadJollyPhonicsAudio(tokens);
  }, [words, fallbackVowel]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      if (swingTimeoutRef.current) clearTimeout(swingTimeoutRef.current);
    };
  }, []);

  const handleArenaPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    setLastInputWasTouch(false);
    setShowHammerCursor(true);
    const el = cursorHammerRef.current;
    if (el) {
      el.style.transform = `translate3d(${e.clientX - 24}px, ${e.clientY - 26}px, 0)`;
    }
  }, []);

  const handleArenaPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') {
      setShowHammerCursor(false);
      setLastInputWasTouch(true);
      return;
    }

    setLastInputWasTouch(false);
    setShowHammerCursor(true);
    const el = cursorHammerRef.current;
    if (el) {
      el.style.transform = `translate3d(${e.clientX - 24}px, ${e.clientY - 26}px, 0)`;
    }
    setIsCursorSwinging(true);
    if (swingTimeoutRef.current) clearTimeout(swingTimeoutRef.current);
    swingTimeoutRef.current = setTimeout(() => {
      setIsCursorSwinging(false);
    }, 200);
  }, []);

  const handleArenaPointerLeave = useCallback(() => {
    setShowHammerCursor(false);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const setupRound = useCallback((idx: number) => {
    setWordIndex(idx);
    setLetterHits([0, 0, 0]);
    setLetterStrikeCounters([0, 0, 0]);
    setBigRockHits(0);
    setBigRockStrikeCounter(0);
    setShakeWrongIdx(null);
  }, []);

  const handleTapLetterRock = useCallback(
    (idx: number) => {
      const currentHits = letterHits[idx] ?? 0;

      // If rock is already smashed open, tapping replays its phoneme!
      if (currentHits >= 3) {
        void playLetterPhoneme(slots[idx].phoneme);
        return;
      }

      // Encourage strict left-to-right sound discovery
      if (idx !== activeLetterIdx) {
        playWrongSound();
        setShakeWrongIdx(idx);
        setTimeout(() => setShakeWrongIdx((c) => (c === idx ? null : c)), 450);
        return;
      }

      const nextHits = currentHits + 1;
      setLetterHits((prev) => {
        const copy = [...prev];
        copy[idx] = nextHits;
        return copy;
      });
      setLetterStrikeCounters((prev) => {
        const copy = [...prev];
        copy[idx] = (copy[idx] ?? 0) + 1;
        return copy;
      });

      if (nextHits < 3) {
        playRockTapSound(nextHits);
      } else {
        playRockSmashSound();
        void playLetterPhoneme(slots[idx].phoneme);
      }
    },
    [letterHits, activeLetterIdx, slots]
  );

  const handleTapBigRock = useCallback(() => {
    if (isPictureRevealed) {
      void playSpokenText(currentWord.word);
      return;
    }

    if (!allLettersOpened) {
      playWrongSound();
      setShakeWrongIdx('big');
      setTimeout(() => setShakeWrongIdx((c) => (c === 'big' ? null : c)), 450);
      return;
    }

    const nextHits = Math.min(3, bigRockHits + 1);
    setBigRockHits(nextHits);
    setBigRockStrikeCounter((c) => c + 1);

    if (nextHits < 3) {
      // Breaks a stone chunk away + crisp tap SFX
      playRockSmashSound();
    } else {
      // Hit 3: Full reveal + Victory celebration + Read full blended word!
      playRockSmashSound();
      playCorrectSound();
      fireHammerConfetti(60);

      setCompletedWords((prev) => {
        const next = new Set(prev);
        next.add(currentWord.word);
        return next;
      });

      setTimeout(() => {
        void playSpokenText(currentWord.word);
      }, 260);
    }
  }, [isPictureRevealed, allLettersOpened, bigRockHits, currentWord.word]);

  const handleNextOrFinish = useCallback(() => {
    playPopSound();
    if (wordIndex < words.length - 1) {
      setupRound(wordIndex + 1);
      return;
    }
    const nextUnfinished = words.findIndex((w) => !completedWords.has(w.word));
    if (nextUnfinished !== -1) {
      setupRound(nextUnfinished);
      return;
    }

    setIsDoneAll(true);
    playCheerSound();
    fireHammerConfetti(90);
    if (!completedAwardedRef.current && !isAlreadyCompleted) {
      completedAwardedRef.current = true;
      onComplete(15);
    }
  }, [wordIndex, words, completedWords, setupRound, isAlreadyCompleted, onComplete]);

  const handleRestartAll = useCallback(() => {
    playPopSound();
    completedAwardedRef.current = false;
    setCompletedWords(new Set());
    setIsDoneAll(false);
    setupRound(0);
  }, [setupRound]);

  // Dynamic status prompt banner
  let promptText = '';
  if (!allLettersOpened) {
    const remaining = 3 - (letterHits[activeLetterIdx] ?? 0);
    promptText = isVi
      ? remaining === 1
        ? `Âm ${activeLetterIdx + 1}: Đập thêm 1 nhát vỡ tan! (SMASH!)`
        : `Âm ${activeLetterIdx + 1}: Gõ ${remaining} nhát vào tảng đá sáng nhé!`
      : remaining === 1
        ? `Sound ${activeLetterIdx + 1}: 1 more hit to SMASH!`
        : `Sound ${activeLetterIdx + 1}: Tap the glowing rock ${remaining} times!`;
  } else if (!isPictureRevealed) {
    const remaining = 3 - bigRockHits;
    promptText = isVi
      ? bigRockHits === 0
        ? 'Tuyệt! Giờ hãy đập vỡ tảng đá khổng lồ ở trên!'
        : `Sắp lộ hết rồi! Còn ${remaining} nhát nữa thôi!`
      : bigRockHits === 0
        ? 'Great! Now smash the giant rock at the top!'
        : `Almost there! ${remaining} more hits!`;
  } else {
    promptText = isVi
      ? `Cả lớp cùng đọc to: "${currentWord.word}"!`
      : `Say it together: "${currentWord.word}"!`;
  }

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col overflow-hidden select-none bg-gradient-to-b from-[#54b3f7] via-[#9fd7fd] to-[#f4bd7b] text-slate-900"
    >
      {/* Desert Canyon Scenery Backdrop Matching TV Classroom Theme */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Crisp Vector Clouds */}
        <svg viewBox="0 0 220 96" className="absolute top-[8%] left-[7%] w-36 sm:w-48 opacity-85">
          <path
            d="M42,80 H178 C196,80 208,68 208,54 C208,41 197,30 183,29 C177,12 160,2 140,2 C121,2 105,12 99,28 C93,24 85,22 76,22 C58,22 44,35 43,52 C27,53 16,64 16,74 C16,78 24,80 42,80 Z"
            fill="#ffffff"
            fillOpacity="0.9"
          />
        </svg>
        <svg viewBox="0 0 200 84" className="absolute top-[13%] right-[6%] w-32 sm:w-44 opacity-75">
          <path
            d="M36,70 H164 C180,70 190,60 190,48 C190,37 180,28 168,27 C162,12 146,3 128,3 C111,3 96,12 91,26 C85,23 78,21 70,21 C54,21 41,32 40,46 C26,47 16,56 16,64 C16,68 23,70 36,70 Z"
            fill="#ffffff"
            fillOpacity="0.85"
          />
        </svg>

        {/* Distant Canyon Mesas & Sandy Hills */}
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-[46vh]"
        >
          <path
            d="M0,180 L110,95 L230,95 L290,150 L460,150 L540,75 L700,75 L770,155 L960,155 L1050,82 L1210,82 L1280,145 L1440,115 L1440,320 L0,320 Z"
            fill="#df8857"
            fillOpacity="0.55"
          />
          <path
            d="M0,210 Q 320,165 680,215 T 1440,195 L1440,320 L0,320 Z"
            fill="#e6a667"
          />
          <path
            d="M0,260 Q 420,235 900,262 T 1440,248 L1440,320 L0,320 Z"
            fill="#d48c46"
          />
        </svg>
      </div>

      {/* Ultra-Clean Top Header */}
      <header className="relative z-30 flex items-center justify-between px-4 sm:px-6 pt-3 sm:pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {!hideTopNav && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 hover:bg-white text-amber-950 font-fredoka font-bold text-xs sm:text-sm shadow-sm border border-white transition-all cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isVi ? 'Bản đồ' : 'Back'}</span>
            </button>
          )}

          {!hideTopNav && onSwitchToBirds && (
            <button
              type="button"
              onClick={() => {
                playPopSound();
                onSwitchToBirds();
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/25 hover:bg-white/40 text-white font-fredoka font-bold text-xs sm:text-sm border border-white/55 backdrop-blur-sm transition-all cursor-pointer"
            >
              <span>🐦</span>
              <span>{isVi ? 'Đàn chim' : 'Birds'}</span>
            </button>
          )}

          {!hideTopNav && onSwitchToBubbles && (
            <button
              type="button"
              onClick={() => {
                playPopSound();
                onSwitchToBubbles();
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/25 hover:bg-white/40 text-white font-fredoka font-bold text-xs sm:text-sm border border-white/55 backdrop-blur-sm transition-all cursor-pointer"
            >
              <span>🫧</span>
              <span>{isVi ? 'Máy ghép vần' : 'Bubbles'}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 text-amber-600 font-fredoka font-black text-xs sm:text-sm shadow-sm border border-white">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>
              {completedWords.size}/{words.length}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={
              isFullscreen
                ? isVi
                  ? 'Thoát toàn màn hình'
                  : 'Exit fullscreen'
                : isVi
                  ? 'Toàn màn hình'
                  : 'Fullscreen'
            }
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/25 hover:bg-white/40 text-white border border-white/55 flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {!isDoneAll ? (
        <main className="relative z-20 flex-1 min-h-0 w-full max-w-5xl mx-auto flex flex-col items-center justify-between px-4 py-1.5 overflow-hidden gap-1">
          {/* Interactive Stone Canyon Arena — Mouse Cursor becomes a swinging 3D Hammer */}
          <div
            onPointerMove={handleArenaPointerMove}
            onPointerDown={handleArenaPointerDown}
            onPointerLeave={handleArenaPointerLeave}
            style={{ cursor: showHammerCursor ? 'none' : undefined }}
            className="w-full flex-1 min-h-0 flex flex-col items-center justify-center gap-[clamp(26px,5.8vh,56px)] py-1"
          >
            {/* TOP GIANT PICTURE BOULDER (No card visible until chipped; Hit 1 & 2 peek inside boulder; Hit 3 reveals full hero card!) */}
            <div className="relative flex flex-col items-center justify-center shrink-0">
              <motion.button
                type="button"
                onClick={handleTapBigRock}
                animate={
                  shakeWrongIdx === 'big'
                    ? { x: [-9, 9, -6, 6, 0] }
                    : allLettersOpened && !isPictureRevealed
                      ? { scale: [1, 1.03, 1] }
                      : {}
                }
                transition={
                  shakeWrongIdx === 'big'
                    ? { duration: 0.32 }
                    : { duration: 1.5, repeat: allLettersOpened && !isPictureRevealed ? Infinity : 0 }
                }
                style={{ cursor: showHammerCursor ? 'none' : isPictureRevealed || allLettersOpened ? 'pointer' : 'not-allowed' }}
                className={`relative w-[clamp(155px,33vh,275px)] h-[clamp(155px,33vh,275px)] rounded-[38px] border-none bg-transparent p-0 outline-none select-none ${
                  allLettersOpened && !isPictureRevealed ? 'active:scale-95' : ''
                }`}
                aria-label={
                  isPictureRevealed
                    ? `Nghe từ ${currentWord.word}`
                    : `Đập tảng đá tranh (${bigRockHits}/3)`
                }
              >
                {/* Stage A: Partial Peek Inside Rock Cavity (Hits 1 & 2 — Clipped inside stone outline, NO white square card!) */}
                {bigRockHits > 0 && !isPictureRevealed && (
                  <div
                    style={{
                      clipPath:
                        bigRockHits === 1
                          ? 'polygon(0% 0%, 57% 0%, 49% 55%, 0% 60%)'
                          : 'polygon(0% 0%, 100% 0%, 100% 62%, 48% 52%, 0% 60%)',
                    }}
                    className="pointer-events-none absolute inset-[13%] z-10 rounded-[38%] bg-white/95 p-3 overflow-hidden shadow-[inset_0_4px_12px_rgba(30,27,75,0.42)] flex items-center justify-center"
                  >
                    <PhonicsWordIllustration
                      word={currentWord.word}
                      size={210}
                      frameless
                      className="w-full h-full"
                    />
                  </div>
                )}

                {/* Stage B: Full Hero Picture Card Unlocks at Hit 3 */}
                {isPictureRevealed && (
                  <motion.div
                    initial={{ scale: 0.84, opacity: 0.6 }}
                    animate={{ scale: [0.84, 1.06, 1], opacity: 1 }}
                    transition={{ duration: 0.36, ease: 'easeOut' }}
                    className="relative w-full h-full rounded-[38px] bg-white border-4 border-amber-300 shadow-[0_10px_0_#f59e0b,0_22px_42px_rgba(120,53,15,0.28)] flex flex-col items-center justify-center p-4 overflow-hidden"
                  >
                    <PhonicsWordIllustration
                      word={currentWord.word}
                      size={220}
                      frameless
                      className="w-full h-full"
                    />

                    <span className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 border-2 border-white shadow-md flex items-center justify-center">
                      <Volume2 className="w-4.5 h-4.5 stroke-[2.7]" />
                    </span>

                    {(isVi ? meaningVi : currentWord.ipa) && (
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-2 left-2 px-3 py-0.5 rounded-full bg-amber-100/95 border border-amber-300 text-amber-900 font-fredoka font-bold text-xs shadow-xs"
                      >
                        {isVi ? meaningVi : currentWord.ipa}
                      </motion.span>
                    )}
                  </motion.div>
                )}

                {/* Big Picture Boulder Sprite Layer (Clean single drop-shadow — no stacked dark box!) */}
                <div className="pointer-events-none absolute -inset-2 z-20 drop-shadow-[0_8px_14px_rgba(30,27,75,0.26)]">
                  {bigRockHits === 0 ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src="/phonics/hammer/rock-intact.png"
                      alt="Tảng đá bí ẩn"
                      draggable={false}
                      className={`w-full h-full object-contain transition-all ${
                        allLettersOpened
                          ? 'drop-shadow-[0_0_16px_rgba(251,191,36,0.92)]'
                          : ''
                      }`}
                    />
                  ) : (
                    <AnimatePresence>
                      {BIG_ROCK_CHUNKS.map((chunk, chunkIdx) => {
                        const isBrokenOff = bigRockHits > chunkIdx;
                        if (isBrokenOff) return null;

                        const textureSrc = rockSpriteForHits(bigRockHits);
                        return (
                          <motion.div
                            key={`${currentWord.word}-${wordIndex}-big-${chunk.id}`}
                            initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                            exit={chunk.exit}
                            transition={{ duration: 0.42, ease: 'easeOut' }}
                            style={{ clipPath: chunk.clipPath }}
                            className="absolute inset-0"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={textureSrc}
                              alt="Tảng đá bí ẩn"
                              draggable={false}
                              className="w-full h-full object-contain"
                            />
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  )}
                </div>

                {/* Stone Chips Particle Explosion when Hitting Big Boulder */}
                <AnimatePresence>
                  {bigRockStrikeCounter > 0 && bigRockHits <= 3 && (
                    <div key={`big-chips-${bigRockStrikeCounter}`} className="pointer-events-none absolute inset-0 z-30">
                      {STONE_CHIP_ANGLES.map((chip, cIdx) => (
                        <motion.span
                          key={cIdx}
                          initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                          animate={{ x: chip.x * 1.4, y: chip.y * 1.3, rotate: chip.r, scale: 0.2, opacity: 0 }}
                          transition={{ duration: 0.45, ease: 'easeOut' }}
                          className="absolute left-1/2 top-1/2 w-4 h-3 rounded-sm bg-[#787189] border border-[#4c455c]"
                        />
                      ))}
                    </div>
                  )}
                </AnimatePresence>

                {lastInputWasTouch && (
                  <HammerStrikeOverlay strikeKey={bigRockStrikeCounter} large />
                )}
              </motion.button>
            </div>

            {/* MIDDLE ROW: Giant 3-Hit Letter Rocks (tap -> tap -> smash!) */}
            <div className="relative flex items-center justify-center gap-4 sm:gap-7 md:gap-10 shrink-0">
              {slots.map((slot, idx) => {
                const hits = letterHits[idx] ?? 0;
                const isSmashed = hits >= 3;
                const isActiveTarget = idx === activeLetterIdx;
                const strikeCount = letterStrikeCounters[idx] ?? 0;

                return (
                  <motion.button
                    key={`${currentWord.word}-${wordIndex}-letter-${idx}`}
                    type="button"
                    onClick={() => handleTapLetterRock(idx)}
                    animate={
                      shakeWrongIdx === idx
                        ? { x: [-8, 8, -6, 6, 0] }
                        : isActiveTarget
                          ? { y: [0, -4, 0] }
                          : {}
                    }
                    transition={
                      shakeWrongIdx === idx
                        ? { duration: 0.3 }
                        : { duration: 1.4, repeat: isActiveTarget ? Infinity : 0, ease: 'easeInOut' }
                    }
                    style={{ cursor: showHammerCursor ? 'none' : 'pointer' }}
                    className="relative w-[clamp(100px,26vh,200px)] max-w-[27vw] aspect-square rounded-[32px] border-none bg-transparent p-0 outline-none active:scale-95 transition-transform"
                    aria-label={
                      isSmashed
                        ? `Nghe âm ${slot.letter}`
                        : `Đập tảng đá chữ thứ ${idx + 1}`
                    }
                  >
                    {/* Revealed Phonics Letter Card — Rendered ONLY after Stone Shatters */}
                    {isSmashed && (
                      <motion.div
                        initial={{ scale: 0.72, opacity: 0.4 }}
                        animate={{ scale: [0.72, 1.1, 1], opacity: 1 }}
                        transition={{ duration: 0.34, ease: 'easeOut' }}
                        className={`w-full h-full rounded-[32px] border-4 flex items-center justify-center font-fredoka font-black text-5xl sm:text-7xl lg:text-[5.25rem] relative ${
                          slot.isVowel
                            ? 'bg-[#faf5ff] border-[#a855f7] text-[#7e22ce] shadow-[0_8px_0_#9333ea,0_14px_24px_rgba(30,27,75,0.2)]'
                            : 'bg-[#f0f9ff] border-[#38bdf8] text-[#0369a1] shadow-[0_8px_0_#0284c7,0_14px_24px_rgba(30,27,75,0.2)]'
                        }`}
                      >
                        {slot.letter}

                        <span className="absolute bottom-2 right-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/95 border border-slate-200 text-slate-600 flex items-center justify-center shadow-xs">
                          <Volume2 className="w-3.5 h-3.5" />
                        </span>
                      </motion.div>
                    )}

                    {/* 3D Clay Stone Covering Letter until 3rd Smash */}
                    <AnimatePresence>
                      {!isSmashed && (
                        <motion.div
                          key={`stone-cover-${idx}`}
                          initial={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 1.25, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="pointer-events-none absolute -inset-2 z-20 flex items-center justify-center"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={rockSpriteForHits(hits)}
                            alt="Đá che chữ cái"
                            draggable={false}
                            className={`w-full h-full object-contain transition-all ${
                              isActiveTarget
                                ? 'drop-shadow-[0_0_16px_rgba(251,191,36,0.92)]'
                                : 'drop-shadow-[0_6px_10px_rgba(30,27,75,0.25)]'
                            }`}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Burst Chips on Each Strike */}
                    <AnimatePresence>
                      {strikeCount > 0 && (
                        <div key={`chips-${idx}-${strikeCount}`} className="pointer-events-none absolute inset-0 z-30">
                          {STONE_CHIP_ANGLES.map((chip, cIdx) => (
                            <motion.span
                              key={cIdx}
                              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                              animate={{ x: chip.x, y: chip.y, rotate: chip.r, scale: 0.2, opacity: 0 }}
                              transition={{ duration: 0.4, ease: 'easeOut' }}
                              className="absolute left-1/2 top-1/2 w-3 h-2.5 rounded-sm bg-[#787189] border border-[#4c455c]"
                            />
                          ))}
                        </div>
                      )}
                    </AnimatePresence>

                    {lastInputWasTouch && <HammerStrikeOverlay strikeKey={strikeCount} />}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Persistent Custom 3D Hammer Cursor (Mounted always to prevent frame-0 flicker at 0,0) */}
          <div
            ref={cursorHammerRef}
            className={`pointer-events-none fixed top-0 left-0 z-[200] w-18 h-18 transition-opacity duration-75 ${
              showHammerCursor ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ willChange: 'transform', transform: 'translate3d(-200px, -200px, 0)' }}
            aria-hidden="true"
          >
            <motion.div
              animate={
                isCursorSwinging
                  ? { rotate: -48, scale: 1.14, y: 6 }
                  : { rotate: 10, scale: 1, y: 0 }
              }
              transition={{ duration: isCursorSwinging ? 0.08 : 0.14, ease: 'easeOut' }}
              style={{ transformOrigin: '80% 85%' }}
              className="w-full h-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/phonics/hammer/hammer-3d.png"
                alt=""
                draggable={false}
                className="w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(15,23,42,0.34)]"
              />
            </motion.div>
          </div>

          {/* BOTTOM CONTROL DOCK: Prompt + "Từ tiếp theo ->" + Word Selector Pills */}
          <div className="relative z-30 flex flex-col items-center gap-2 shrink-0 pb-1">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="px-4 py-1.5 rounded-full bg-white/95 border-2 border-amber-200 shadow-sm font-fredoka font-black text-xs sm:text-sm text-amber-950">
                {promptText}
              </div>

              <AnimatePresence>
                {isPictureRevealed && (
                  <motion.button
                    key={`next-hammer-${wordIndex}`}
                    type="button"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    onClick={handleNextOrFinish}
                    className="group/next relative inline-flex cursor-pointer border-none bg-transparent p-0 outline-none"
                  >
                    <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#047857]" />
                    <span className="relative inline-flex items-center gap-1.5 px-6 py-2 rounded-full bg-gradient-to-b from-[#34d399] via-[#10b981] to-[#059669] border-2 border-[#a7f3d0] text-white font-fredoka font-black text-sm sm:text-base shadow-[inset_0_2px_2px_rgba(255,255,255,0.45)] transition-transform duration-100 -translate-y-[1px] group-hover/next:-translate-y-[2px]">
                      <span>
                        {allWordsDone
                          ? isVi
                            ? 'Nhận +15 XP 🏆'
                            : 'Finish! 🏆'
                          : isVi
                            ? 'Từ tiếp theo'
                            : 'Next Word'}
                      </span>
                      {!allWordsDone && <ArrowRight className="w-4 h-4 stroke-[3]" />}
                    </span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {words.map((w, idx) => {
                const done = completedWords.has(w.word);
                const active = idx === wordIndex;
                return (
                  <button
                    key={`${w.word}-${idx}`}
                    type="button"
                    onClick={() => {
                      playPopSound();
                      setupRound(idx);
                    }}
                    className={`px-3.5 py-1 sm:px-4.5 sm:py-1.5 rounded-full font-fredoka font-black text-xs sm:text-sm border-2 transition-all cursor-pointer active:scale-95 ${
                      active
                        ? 'bg-amber-300 text-slate-900 border-white scale-108 shadow-md'
                        : done
                          ? 'bg-emerald-500 text-white border-white shadow-xs'
                          : 'bg-white/90 hover:bg-white text-amber-950 border-white shadow-xs'
                    }`}
                  >
                    {done && !active ? `✓ ${w.word}` : w.word}
                  </button>
                );
              })}
            </div>
          </div>
        </main>
      ) : (
        /* CELEBRATION SCREEN (+15 XP) */
        <main className="relative z-20 flex-1 w-full flex flex-col items-center justify-center px-4 py-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-white/95 backdrop-blur-md rounded-[34px] border-3 border-amber-200 p-6 sm:p-8 shadow-[0_12px_0_#b45309,0_24px_50px_rgba(120,53,15,0.3)] flex flex-col items-center text-center animate-in zoom-in-95 font-fredoka overflow-hidden">
            <ShineBorder
              borderWidth={3}
              duration={12}
              shineColor={['#FBBF24', '#F97316', '#38BDF8']}
            />

            <motion.div
              animate={{ rotate: [-12, 16, -12], y: [0, -8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-28 h-28 mb-2"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/phonics/hammer/hammer-3d.png"
                alt="Búa vàng chiến thắng"
                className="w-full h-full object-contain drop-shadow-md"
              />
            </motion.div>

            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
              {isVi ? 'Thợ Đập Đá Siêu Đẳng!' : 'Super Rock Smasher!'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mb-5 font-sans">
              {isVi ? (
                <>
                  Bé đã đập mở toàn bộ{' '}
                  <strong>
                    {words.length}/{words.length} từ ({dayData.title})
                  </strong>
                  !
                </>
              ) : (
                <>
                  You smashed all{' '}
                  <strong>
                    {words.length}/{words.length} rocks ({dayData.title})
                  </strong>
                  !
                </>
              )}
            </p>

            <div className="flex items-center gap-2.5 bg-amber-50 px-5 py-2.5 rounded-2xl border-2 border-amber-200 mb-6">
              <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
              <span className="font-black text-amber-700 text-lg">
                {isVi ? '+15 XP & Hoàn Thành Trạm 1' : 'Awesome Job! +1 Star'}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRestartAll}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isVi ? 'Chơi lại' : 'Replay'}</span>
              </button>

              {onSwitchToBirds && (
                <button
                  type="button"
                  onClick={() => {
                    playPopSound();
                    onSwitchToBirds();
                  }}
                  className="px-5 py-2.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-amber-200 font-extrabold text-sm transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <span>🐦</span>
                  <span>{isVi ? 'Thử Đàn Chim' : 'Try Birds'}</span>
                </button>
              )}

              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="group/done relative inline-flex cursor-pointer border-none bg-transparent p-0 outline-none"
                >
                  <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#b45309]" />
                  <span className="relative px-6 py-2.5 rounded-full bg-gradient-to-b from-[#fbbf24] via-[#f59e0b] to-[#d97706] border-2 border-[#fef08a] text-slate-950 font-black text-sm shadow-[inset_0_2px_2px_rgba(255,255,255,0.55)] transition-transform duration-100 -translate-y-[1px] group-hover/done:-translate-y-[2px] group-active/done:translate-y-[3px]">
                    {isVi ? 'Trở về Bản đồ ➔' : 'Back to Games ➔'}
                  </span>
                </button>
              )}
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
