'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Maximize,
  Minimize,
  Play,
  RotateCcw,
  Sparkles,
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
  playToyBounceSound,
  playMagneticSnapSound,
  playCorrectSound,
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
import {
  BIRD_SPRITE_PATHS,
  BirdExpression,
  BirdPhonicsRole,
  PhonicsBirdCharacter,
} from './PhonicsBirdCharacter';
import { PhonicsWordIllustration } from './PhonicsWordIllustrations';
import { ShineBorder } from '@/components/ui/shine-border';

export interface PhonicsBirdsDemoPreset {
  id: string;
  label: string;
  words: PhonicsWordItem[];
  vowel?: 'a' | 'e' | 'i' | 'o' | 'u';
}

export interface PhonicsBirdsBlendingGameProps {
  dayData?: PhonicsDayData;
  onComplete?: (xp: number) => void;
  isAlreadyCompleted?: boolean;
  onClose?: () => void;
  onSwitchToBubbles?: () => void;
  embedded?: boolean;
  waitForFirstClick?: boolean;
  isVi?: boolean;
  hideTopNav?: boolean;
  demoPresets?: PhonicsBirdsDemoPreset[];
  fullCourseHref?: string;
}

interface BirdSlotDef {
  slotIdx: number;
  letter: string;
  phoneme: string;
  phonemeLabel: string;
  role: BirdPhonicsRole;
}

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function fireBirdConfetti(particleCount = 50) {
  try {
    confetti({
      particleCount,
      spread: 78,
      origin: { y: 0.48 },
      colors: ['#38bdf8', '#a855f7', '#fbbf24', '#fb7185', '#34d399'],
      zIndex: 9999,
    });
  } catch {
    triggerConfetti();
  }
}

function buildBirdsForWord(
  wordItem: PhonicsWordItem,
  fallbackVowel: string
): BirdSlotDef[] {
  const parts = splitWordForBubbles(wordItem, fallbackVowel);
  const birds: BirdSlotDef[] = [
    {
      slotIdx: 0,
      letter: parts.b1,
      phoneme: parts.b1Phoneme,
      phonemeLabel: parts.b1Label,
      role: 'onset',
    },
    {
      slotIdx: 1,
      letter: parts.b2,
      phoneme: parts.b2Phoneme,
      phonemeLabel: parts.b2Label,
      role: 'vowel',
    },
  ];
  if (parts.b3 && parts.b3 !== '✨') {
    birds.push({
      slotIdx: 2,
      letter: parts.b3,
      phoneme: parts.b3Phoneme,
      phonemeLabel: parts.b3Label,
      role: 'coda',
    });
  }
  return birds;
}

const BUNTING_COLORS = [
  '#fb7185', // coral pink
  '#fbbf24', // sunny amber
  '#34d399', // mint green
  '#a78bfa', // lavender violet
  '#fb923c', // warm tangerine
  '#f472b6', // berry pink
] as const;

/**
 * Exact quadratic Bezier y-value at horizontal fraction t in [0, 1].
 */
function wireYAt(t: number, controlY: number, anchorY: number): number {
  const inv = 1 - t;
  return inv * inv * anchorY + 2 * inv * t * controlY + t * t * anchorY;
}

function wireXAt(t: number): number {
  return -20 + 1240 * t;
}

interface WireFlagDef {
  id: number;
  points: string;
  color: string;
}

function buildWireBuntingFlags(
  controlY: number,
  anchorY: number,
  flagDrop: number,
  count = 26
): WireFlagDef[] {
  const flags: WireFlagDef[] = [];
  const halfSpan = 0.013;
  for (let i = 0; i < count; i++) {
    const tMid = 0.028 + (i / (count - 1)) * 0.944;
    const t0 = tMid - halfSpan;
    const t1 = tMid + halfSpan;

    const x0 = wireXAt(t0);
    const y0 = wireYAt(t0, controlY, anchorY) + 1.5;
    const x1 = wireXAt(t1);
    const y1 = wireYAt(t1, controlY, anchorY) + 1.5;

    const dx = 1240;
    const dy = 2 * (1 - 2 * tMid) * (controlY - anchorY);
    const len = Math.hypot(dx, dy) || 1;
    // Blend perpendicular-to-wire normal with gravity for natural hanging pennants
    const gx = (-dy / len) * 0.55;
    const gy = (dx / len) * 0.55 + 0.45;
    const gLen = Math.hypot(gx, gy) || 1;

    const tipX = wireXAt(tMid) + (gx / gLen) * flagDrop;
    const tipY = wireYAt(tMid, controlY, anchorY) + 1.5 + (gy / gLen) * flagDrop;

    flags.push({
      id: i,
      points: `${x0.toFixed(1)},${y0.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)}`,
      color: BUNTING_COLORS[i % BUNTING_COLORS.length],
    });
  }
  return flags;
}

/**
 * Automated 3D Clay Birds on a Sagging Power Wire:
 * - Birds 1 -> 2 -> 3 fly sequentially from top-left onto the full-width wire,
 *   singing their isolated phoneme on touchdown then dozing softly.
 * - Once all birds land, they slide shoulder-to-shoulder at center, sing the rapid
 *   blending sequence + read the full word, reveal the illustrated card, and pause
 *   for the student or teacher to pick the next word in the bottom dock.
 */
export function PhonicsBirdsBlendingGame({
  dayData = PHONICS_DAY_1_DATA,
  onComplete,
  isAlreadyCompleted = false,
  onClose,
  onSwitchToBubbles,
  embedded = false,
  waitForFirstClick = false,
  isVi = true,
  hideTopNav = false,
  demoPresets,
  fullCourseHref,
}: PhonicsBirdsBlendingGameProps) {
  const [presetIndex, setPresetIndex] = useState(0);
  const activePreset = demoPresets?.[presetIndex];

  const words = useMemo<PhonicsWordItem[]>(() => {
    if (activePreset && activePreset.words.length > 0) {
      return activePreset.words;
    }
    const base = dayData.words || [];
    if (base.length > 0) return base;
    return PHONICS_DAY_1_DATA.words;
  }, [activePreset, dayData]);

  const containerRef = useRef<HTMLDivElement>(null);
  const sequenceGenRef = useRef(0);
  const completedAwardedRef = useRef(false);

  const [hasStartedDemo, setHasStartedDemo] = useState(() => !waitForFirstClick);
  const [isExpanded, setIsExpanded] = useState(false);

  const [wordIndex, setWordIndex] = useState(0);
  const [flightRunId, setFlightRunId] = useState(0);
  const [perchedIndices, setPerchedIndices] = useState<number[]>([]);
  const [flyingIdx, setFlyingIdx] = useState<number | null>(null);
  const [singingIdx, setSingingIdx] = useState<number | null>(null);
  const [isMerged, setIsMerged] = useState(false);
  const [showWordCard, setShowWordCard] = useState(false);
  const [completedWords, setCompletedWords] = useState<Set<string>>(() => new Set());
  const [isDoneAll, setIsDoneAll] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isFullscreenLayout = !embedded || isExpanded;
  const currentWord = words[wordIndex] || words[0];
  const fallbackVowel = activePreset?.vowel || dayData.vowel || 'a';
  const birds = useMemo(
    () => buildBirdsForWord(currentWord, fallbackVowel),
    [currentWord, fallbackVowel]
  );

  // Sync fullscreen status and Escape key exit for embedded expand mode
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isExpanded) {
        setIsExpanded(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isExpanded]);

  const toggleFullscreen = useCallback(() => {
    if (embedded) {
      setIsExpanded((prev) => !prev);
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, [embedded]);

  // Preload 12 bird PNG sprites + Jolly Phonics phonemes once
  useEffect(() => {
    BIRD_SPRITE_PATHS.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });

    const allPresetWords = demoPresets
      ? demoPresets.flatMap((p) => p.words)
      : words;
    const tokens = allPresetWords.flatMap((w) => {
      const parts = buildBirdsForWord(w, fallbackVowel);
      return [w.word, ...parts.map((p) => p.phoneme)];
    });
    preloadJollyPhonicsAudio(tokens);
  }, [demoPresets, words, fallbackVowel]);

  // Core automated flight -> perch -> sleep -> center huddle & blend -> pause
  const startWordSequence = useCallback(
    async (targetIdx: number, wordListOverride?: PhonicsWordItem[]) => {
      const activeList = wordListOverride || words;
      const myGen = ++sequenceGenRef.current;
      const targetWord = activeList[targetIdx] || activeList[0];
      const targetBirds = buildBirdsForWord(targetWord, fallbackVowel);

      setHasStartedDemo(true);
      setWordIndex(targetIdx);
      setFlightRunId((n) => n + 1);
      setIsDoneAll(false);
      setPerchedIndices([]);
      setFlyingIdx(null);
      setSingingIdx(null);
      setIsMerged(false);
      setShowWordCard(false);

      await sleep(200);
      if (sequenceGenRef.current !== myGen) return;

      // 1) Fly each bird sequentially from top-left onto the sagging wire
      for (let i = 0; i < targetBirds.length; i++) {
        if (sequenceGenRef.current !== myGen) return;

        setFlyingIdx(i);
        // Wait for arc flight onto the wire
        await sleep(660);
        if (sequenceGenRef.current !== myGen) return;

        playToyBounceSound();
        setFlyingIdx(null);
        setPerchedIndices((prev) => (prev.includes(i) ? prev : [...prev, i]));

        await sleep(110);
        if (sequenceGenRef.current !== myGen) return;

        // Bird opens beak & sings its isolated phoneme clearly on arrival
        setSingingIdx(i);
        await Promise.all([
          playLetterPhoneme(targetBirds[i].phoneme),
          sleep(560),
        ]);
        if (sequenceGenRef.current !== myGen) return;

        // Relax into peaceful sleeping pose on the wire until all siblings arrive
        setSingingIdx(null);
        await sleep(140);
      }

      // 2) Short cozy beat with all birds perched on wire, then auto-blend!
      await sleep(340);
      if (sequenceGenRef.current !== myGen) return;

      playMagneticSnapSound();
      setIsMerged(true);

      await sleep(320);
      if (sequenceGenRef.current !== myGen) return;

      // 3) Rapid cheerful blending wave left -> right across huddled birds
      for (let i = 0; i < targetBirds.length; i++) {
        if (sequenceGenRef.current !== myGen) return;
        setSingingIdx(i);
        await Promise.all([
          playLetterPhoneme(targetBirds[i].phoneme),
          sleep(280),
        ]);
      }
      if (sequenceGenRef.current !== myGen) return;

      // 4) Reveal illustrated reward card & pronounce whole word loudly
      setSingingIdx(null);
      setShowWordCard(true);
      playCorrectSound();
      fireBirdConfetti(40);

      setCompletedWords((prev) => {
        const next = new Set(prev);
        next.add(targetWord.word);
        return next;
      });

      await sleep(180);
      if (sequenceGenRef.current !== myGen) return;
      await playSpokenText(targetWord.word);
      // Pause here cleanly so student/teacher can discuss or tap next word below
    },
    [words, fallbackVowel]
  );

  // Trigger initial word sequence ONLY when auto-start is allowed (not waiting for first click)
  useEffect(() => {
    const genRef = sequenceGenRef;
    if (!waitForFirstClick) {
      void startWordSequence(0);
    }
    return () => {
      genRef.current++;
    };
  }, [waitForFirstClick, startWordSequence]);

  const handleSelectPreset = useCallback(
    (idx: number) => {
      if (!demoPresets?.[idx]) return;
      playPopSound();
      sequenceGenRef.current++;
      setPresetIndex(idx);
      setWordIndex(0);
      setCompletedWords(new Set());
      setIsDoneAll(false);
      setPerchedIndices([]);
      setFlyingIdx(null);
      setSingingIdx(null);
      setIsMerged(false);
      setShowWordCard(false);
      if (hasStartedDemo) {
        void startWordSequence(0, demoPresets[idx].words);
      }
    },
    [demoPresets, hasStartedDemo, startWordSequence]
  );

  const handleTapBird = useCallback(
    (bird: BirdSlotDef) => {
      if (!hasStartedDemo) {
        playPopSound();
        void startWordSequence(wordIndex);
        return;
      }
      if (!perchedIndices.includes(bird.slotIdx) && !isMerged) return;
      setSingingIdx(bird.slotIdx);
      playLetterPhoneme(bird.phoneme).finally(() => {
        setTimeout(() => {
          setSingingIdx((curr) => (curr === bird.slotIdx ? null : curr));
        }, 420);
      });
    },
    [hasStartedDemo, startWordSequence, wordIndex, perchedIndices, isMerged]
  );

  const handleOpenCelebration = useCallback(() => {
    sequenceGenRef.current++;
    setIsDoneAll(true);
    playCheerSound();
    fireBirdConfetti(90);
    if (!completedAwardedRef.current && !isAlreadyCompleted) {
      completedAwardedRef.current = true;
      onComplete?.(15);
    }
  }, [isAlreadyCompleted, onComplete]);

  const handleGoNextOrFinish = useCallback(() => {
    playPopSound();
    if (wordIndex < words.length - 1) {
      void startWordSequence(wordIndex + 1);
      return;
    }
    const nextUnfinished = words.findIndex((w) => !completedWords.has(w.word));
    if (nextUnfinished !== -1) {
      void startWordSequence(nextUnfinished);
      return;
    }
    handleOpenCelebration();
  }, [wordIndex, words, completedWords, startWordSequence, handleOpenCelebration]);

  const handleRestartAll = useCallback(() => {
    playPopSound();
    completedAwardedRef.current = false;
    setCompletedWords(new Set());
    setIsDoneAll(false);
    void startWordSequence(0);
  }, [startWordSequence]);

  const wireSvgHeight = isFullscreenLayout ? 160 : 115;
  const wireAnchorY = isFullscreenLayout ? 18 : 14;
  const flagDrop = isFullscreenLayout ? 24 : 19;
  const idleWaiting = !hasStartedDemo;

  // Dynamic sag of the edge-to-edge wire based on landed weight / huddle state
  const wireControlY = isFullscreenLayout
    ? isMerged
      ? 112
      : idleWaiting || perchedIndices.length >= birds.length
        ? 88
        : perchedIndices.length > 0
          ? 74
          : 58
    : isMerged
      ? 82
      : idleWaiting || perchedIndices.length >= birds.length
        ? 66
        : perchedIndices.length > 0
          ? 52
          : 42;

  const buntingFlags = useMemo(
    () => buildWireBuntingFlags(wireControlY, wireAnchorY, flagDrop, isFullscreenLayout ? 26 : 20),
    [wireControlY, wireAnchorY, flagDrop, isFullscreenLayout]
  );

  // Horizontal wire percentages: spaced nicely across center sky when landing, shoulder-to-shoulder when blended
  const birdXPcts = useMemo(() => {
    if (birds.length === 2) {
      return isMerged ? [43.5, 56.5] : [36, 64];
    }
    return isMerged ? [38.5, 50, 61.5] : [26, 50, 74];
  }, [birds.length, isMerged]);

  const allWordsDone = completedWords.size >= words.length;
  const meaningVi = formatShortMeaningVi(currentWord.meaningVi);
  const fullscreenActive = embedded ? isExpanded : isFullscreen;

  return (
    <div
      ref={containerRef}
      className={
        isFullscreenLayout
          ? 'fixed inset-0 z-[100] flex flex-col overflow-hidden select-none bg-gradient-to-b from-[#1796ec] via-[#34b3fc] to-[#7dd3fc] text-slate-900'
          : 'relative w-full h-[410px] sm:h-[435px] xl:h-[465px] rounded-[28px] border-4 border-white shadow-[0_14px_38px_rgba(3,105,161,0.22)] flex flex-col overflow-hidden select-none bg-gradient-to-b from-[#1796ec] via-[#34b3fc] to-[#7dd3fc] text-slate-900'
      }
    >
      {/* Crisp Vector Cartoon Clouds & Soft Neighborhood Horizon Silhouette */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Top-Right Crisp Vector Cloud */}
        <motion.svg
          animate={{ x: [0, -18, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 220 96"
          className={`absolute top-[9%] right-[5%] opacity-90 drop-shadow-[0_6px_12px_rgba(14,116,144,0.12)] ${
            isFullscreenLayout ? 'w-40 sm:w-56' : 'w-24 sm:w-32'
          }`}
        >
          <path
            d="M42,80 H178 C196,80 208,68 208,54 C208,41 197,30 183,29 C177,12 160,2 140,2 C121,2 105,12 99,28 C93,24 85,22 76,22 C58,22 44,35 43,52 C27,53 16,64 16,74 C16,78 24,80 42,80 Z"
            fill="#ffffff"
            fillOpacity="0.88"
          />
        </motion.svg>

        {/* Subtle High-Left Distant Cloud */}
        <motion.svg
          animate={{ x: [0, 14, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 180 80"
          className={`absolute top-[16%] left-[8%] opacity-65 ${
            isFullscreenLayout ? 'w-28 sm:w-40' : 'w-20 sm:w-24'
          }`}
        >
          <path
            d="M32,68 H148 C163,68 173,58 173,46 C173,35 164,26 152,25 C146,11 132,3 115,3 C99,3 85,12 80,25 C74,22 68,20 60,20 C45,20 34,31 33,45 C20,46 11,55 11,63 C11,66 18,68 32,68 Z"
            fill="#ffffff"
            fillOpacity="0.82"
          />
        </motion.svg>

        {/* Faint City / Rooftop Skyline along bottom */}
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className={`absolute bottom-0 inset-x-0 w-full opacity-22 ${
            isFullscreenLayout ? 'h-24 sm:h-32' : 'h-16'
          }`}
        >
          <path
            d="M0,160 L0,96 L64,96 L64,58 L138,58 L138,108 L196,108 L196,44 L274,44 L274,90 L338,90 L338,72 L422,72 L422,114 L490,114 L490,52 L578,52 L578,94 L646,94 L646,66 L732,66 L732,102 L808,102 L808,42 L892,42 L892,88 L968,88 L968,70 L1054,70 L1054,106 L1128,106 L1128,48 L1212,48 L1212,92 L1288,92 L1288,64 L1374,64 L1374,100 L1440,100 L1440,160 Z"
            fill="#0c4a6e"
          />
        </svg>
      </div>

      {/* Ultra-Clean Top Header */}
      <header
        className={`relative z-30 flex items-center justify-between ${
          isFullscreenLayout ? 'px-4 sm:px-6 pt-3 sm:pt-4' : 'px-3 pt-2.5'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {embedded && isExpanded && (
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 hover:bg-white text-sky-900 font-fredoka font-bold text-xs sm:text-sm shadow-sm border border-white transition-all cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isVi ? 'Thu gọn' : 'Minimize'}</span>
            </button>
          )}

          {!hideTopNav && onClose && (
            <button
              type="button"
              onClick={() => {
                sequenceGenRef.current++;
                onClose();
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/90 hover:bg-white text-sky-900 font-fredoka font-bold text-xs sm:text-sm shadow-sm border border-white transition-all cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isVi ? 'Bản đồ' : 'Back'}</span>
            </button>
          )}

          {!hideTopNav && onSwitchToBubbles && (
            <button
              type="button"
              onClick={() => {
                sequenceGenRef.current++;
                playPopSound();
                onSwitchToBubbles();
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/25 hover:bg-white/40 text-white font-fredoka font-bold text-xs sm:text-sm border border-white/50 backdrop-blur-sm transition-all cursor-pointer"
              title={isVi ? 'Đổi sang Máy ghép vần bong bóng' : 'Switch to Sound Bubbles'}
            >
              <span>🫧</span>
              <span>{isVi ? 'Máy ghép vần' : 'Bubbles'}</span>
            </button>
          )}

          {/* Optional Demo Word-Set Tabs (e.g. A·E·I·O·U vs -at) */}
          {demoPresets && demoPresets.length > 1 && (
            <div className="inline-flex items-center p-0.5 rounded-full bg-sky-950/25 border border-white/40 backdrop-blur-sm">
              {demoPresets.map((preset, idx) => {
                const isSelected = idx === presetIndex;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(idx)}
                    className={`px-2.5 py-1 rounded-full font-fredoka font-bold text-[11px] sm:text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white text-sky-900 shadow-xs'
                        : 'text-white/90 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            className={`flex items-center gap-1 rounded-full bg-white/90 text-amber-600 font-fredoka font-black shadow-sm border border-white ${
              isFullscreenLayout
                ? 'px-3.5 py-1.5 text-xs sm:text-sm gap-1.5'
                : 'px-2.5 py-1 text-xs'
            }`}
          >
            <Star className={`${isFullscreenLayout ? 'w-4 h-4' : 'w-3.5 h-3.5'} fill-amber-400 text-amber-500`} />
            <span>
              {completedWords.size}/{words.length}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={
              fullscreenActive
                ? isVi
                  ? 'Thoát toàn màn hình'
                  : 'Exit fullscreen'
                : isVi
                  ? 'Phóng to toàn màn hình'
                  : 'Expand fullscreen'
            }
            title={
              fullscreenActive
                ? isVi
                  ? 'Thu gọn'
                  : 'Minimize'
                : isVi
                  ? 'Phóng to chơi thử'
                  : 'Expand'
            }
            className={`rounded-full bg-white/25 hover:bg-white/40 text-white border border-white/50 flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer ${
              isFullscreenLayout ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-8 h-8'
            }`}
          >
            {fullscreenActive ? (
              <Minimize className="w-4 h-4" />
            ) : (
              <Maximize className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </header>

      {!isDoneAll ? (
        <main
          className={`relative z-20 flex-1 w-full flex flex-col justify-between overflow-hidden ${
            isFullscreenLayout ? 'py-2 sm:py-3' : 'py-1.5'
          }`}
        >
          {/* Top Illustrated Word Card OR Interactive Play CTA Banner */}
          <div
            className={`w-full flex items-center justify-center px-3 shrink-0 ${
              isFullscreenLayout ? 'min-h-[144px] sm:min-h-[168px]' : 'min-h-[108px] sm:min-h-[122px]'
            }`}
          >
            <AnimatePresence mode="wait">
              {idleWaiting ? (
                <motion.button
                  key="demo-start-cta"
                  type="button"
                  initial={{ opacity: 0, y: 10, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    playPopSound();
                    void startWordSequence(wordIndex);
                  }}
                  className="group/play relative inline-flex cursor-pointer border-none bg-transparent p-0 outline-none"
                >
                  <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#b45309]" />
                  <span
                    className={`relative inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#fde047] via-[#fbbf24] to-[#f59e0b] border-2 border-[#fef9c3] text-slate-950 font-fredoka font-black shadow-[inset_0_2px_2px_rgba(255,255,255,0.65)] ${
                      isFullscreenLayout
                        ? 'px-8 py-3.5 text-lg sm:text-xl'
                        : 'px-6 py-2.5 text-base sm:text-lg'
                    }`}
                  >
                    <Play className="w-5 h-5 fill-slate-950" />
                    <span>{isVi ? 'Chơi thử ngay!' : 'Play Free Demo!'}</span>
                  </span>
                </motion.button>
              ) : (
                showWordCard && (
                  <motion.div
                    key={`reward-${currentWord.word}-${wordIndex}`}
                    initial={{ opacity: 0, y: 14, scale: 0.88 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: 'spring', bounce: 0.42, duration: 0.45 }}
                    onClick={() => void playSpokenText(currentWord.word)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        void playSpokenText(currentWord.word);
                      }
                    }}
                    title={isVi ? 'Bấm để nghe lại từ này' : 'Tap to hear word'}
                    className={`group relative flex items-center bg-white/95 backdrop-blur-md border-amber-300 cursor-pointer hover:scale-[1.02] active:scale-[0.99] transition-transform ${
                      isFullscreenLayout
                        ? 'gap-4 sm:gap-7 px-5 sm:px-8 py-3 sm:py-4 rounded-[32px] border-4 shadow-[0_10px_0_#f59e0b,0_20px_40px_rgba(3,105,161,0.3)]'
                        : 'gap-3.5 px-5 py-2 rounded-[26px] border-3 shadow-[0_7px_0_#f59e0b,0_14px_28px_rgba(3,105,161,0.24)]'
                    }`}
                  >
                    <div
                      className={`rounded-2xl bg-sky-50 border-2 border-sky-100 flex items-center justify-center shrink-0 overflow-hidden shadow-inner group-hover:scale-105 transition-transform ${
                        isFullscreenLayout
                          ? 'w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36'
                          : 'w-18 h-18 sm:w-22 sm:h-22'
                      }`}
                    >
                      <PhonicsWordIllustration
                        word={currentWord.word}
                        size={isFullscreenLayout ? 136 : 88}
                        frameless
                        className="w-full h-full"
                      />
                    </div>

                    <div className="text-left pr-1 sm:pr-2">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <span
                          className={`font-fredoka font-black text-slate-900 tracking-wide leading-none ${
                            isFullscreenLayout
                              ? 'text-5xl sm:text-6xl md:text-7xl'
                              : 'text-4xl sm:text-5xl'
                          }`}
                        >
                          {currentWord.word}
                        </span>
                        <span
                          className={`rounded-full bg-amber-400 group-hover:bg-amber-300 text-slate-900 flex items-center justify-center shadow-sm transition-colors shrink-0 ${
                            isFullscreenLayout ? 'w-11 h-11 sm:w-12 sm:h-12' : 'w-9 h-9'
                          }`}
                          aria-label={currentWord.word}
                        >
                          <Volume2
                            className={`${
                              isFullscreenLayout ? 'w-5 h-5 sm:w-6 sm:h-6' : 'w-4.5 h-4.5'
                            } stroke-[2.7]`}
                          />
                        </span>
                      </div>

                      {(isVi ? meaningVi : currentWord.ipa) && (
                        <p
                          className={`font-bold text-slate-600 ${
                            isFullscreenLayout ? 'mt-1.5 sm:mt-2 text-base sm:text-xl' : 'mt-1 text-xs sm:text-sm'
                          }`}
                        >
                          {isVi ? meaningVi : currentWord.ipa}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>

          {/* CENTER EDGE-TO-EDGE POWER WIRE + COLORFUL BUNTING FLAGS + 3D CLAY BIRDS */}
          <div
            className={`relative w-full my-auto shrink-0 ${
              isFullscreenLayout ? 'h-[200px] sm:h-[230px] md:h-[255px]' : 'h-[175px] sm:h-[195px] xl:h-[205px]'
            }`}
          >
            {/* Full-Width Edge-to-Edge Sagging Black Power Wire + Triangular Bunting Flags */}
            <svg
              viewBox={`0 0 1200 ${wireSvgHeight}`}
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 bottom-0 w-full"
              style={{ height: `${wireSvgHeight}px` }}
              aria-hidden="true"
            >
              {/* Colorful Party Pennants Hanging Underneath the Wire Curve */}
              {buntingFlags.map((flag) => (
                <motion.polygon
                  key={flag.id}
                  initial={false}
                  animate={{ points: flag.points }}
                  transition={{ type: 'spring', stiffness: 150, damping: 16 }}
                  fill={flag.color}
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              ))}

              {/* Soft Shadow Wire beneath for crisp depth */}
              <motion.path
                animate={{
                  d: `M -20,${wireAnchorY} Q 600,${wireControlY} 1220,${wireAnchorY}`,
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 16 }}
                fill="none"
                stroke="rgba(12, 74, 110, 0.28)"
                strokeWidth={isFullscreenLayout ? 9 : 7}
                transform="translate(0, 4)"
              />
              {/* Main Crisp Dark Slate Power Line */}
              <motion.path
                animate={{
                  d: `M -20,${wireAnchorY} Q 600,${wireControlY} 1220,${wireAnchorY}`,
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 16 }}
                fill="none"
                stroke="#0f172a"
                strokeWidth={isFullscreenLayout ? 6 : 4.5}
                strokeLinecap="round"
              />
            </svg>

            {/* 3D Clay Birds flying in from Top-Left -> Perching & Dozing -> Huddling Shoulder-to-Shoulder */}
            {birds.map((bird, idx) => {
              const isFlying = flyingIdx === idx;
              const isPerched = perchedIndices.includes(idx);
              const isVisible = idleWaiting ? true : isFlying || isPerched || isMerged;

              if (!isVisible) return null;

              const xPct = birdXPcts[idx] ?? 50;
              const tNorm = xPct / 100;
              const svgY = wireYAt(tNorm, wireControlY, wireAnchorY);
              const wireBottomPx = wireSvgHeight - svgY - (isFullscreenLayout ? 8 : 5);

              let expression: BirdExpression = 'sleeping';
              if (idleWaiting) {
                expression = idx === 1 ? 'awake' : 'sleeping';
              } else if (isFlying) {
                expression = 'flying';
              } else if (singingIdx === idx) {
                expression = 'singing';
              } else if (showWordCard) {
                expression = 'happy';
              } else if (isMerged) {
                expression = 'awake';
              } else if (isPerched) {
                expression = 'sleeping';
              }

              // Keep initial flight coordinates scaled cleanly to fullscreen vs embedded frame!
              const enterX: string | number = isFullscreenLayout
                ? `-${Math.round(xPct + 22)}vw`
                : -Math.round(xPct * 5.2 + 125);
              const enterY: string | number = isFullscreenLayout ? '-46vh' : -195;

              return (
                <motion.div
                  key={`${currentWord.word}-${presetIndex}-${wordIndex}-${flightRunId}-bird-${idx}`}
                  initial={
                    idleWaiting
                      ? false
                      : {
                          x: enterX,
                          y: enterY,
                          scale: 0.42,
                          rotate: -16,
                          opacity: 0.75,
                          left: `${xPct}%`,
                          bottom: `${Math.round(wireBottomPx)}px`,
                        }
                  }
                  animate={{
                    x: 0,
                    y: 0,
                    scale: isMerged ? 1.05 : 1,
                    rotate: 0,
                    opacity: 1,
                    bottom: `${Math.round(wireBottomPx)}px`,
                    left: `${xPct}%`,
                  }}
                  transition={
                    isFlying
                      ? {
                          x: { duration: 0.64, ease: [0.22, 1, 0.36, 1] },
                          y: { duration: 0.64, ease: [0.45, 0, 0.22, 1.06] },
                          default: { duration: 0.64, ease: 'easeOut' },
                        }
                      : {
                          type: 'spring',
                          stiffness: 185,
                          damping: 20,
                        }
                  }
                  style={{ position: 'absolute', zIndex: 20 + idx }}
                >
                  <button
                    type="button"
                    onClick={() => handleTapBird(bird)}
                    className="-translate-x-1/2 relative flex flex-col items-center cursor-pointer border-none bg-transparent p-0 outline-none hover:scale-[1.04] active:scale-95 transition-transform"
                    aria-label={
                      isVi
                        ? `Nghe âm ${bird.phonemeLabel}`
                        : `Listen to sound ${bird.phonemeLabel}`
                    }
                  >
                    <PhonicsBirdCharacter
                      letter={bird.letter}
                      phonemeLabel={bird.phonemeLabel}
                      role={bird.role}
                      expression={expression}
                      sizeClass={
                        isFullscreenLayout
                          ? 'w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48'
                          : 'w-24 h-24 sm:w-28 sm:h-28 xl:w-32 xl:h-32'
                      }
                      showPhonemePill={showWordCard || singingIdx === idx}
                      isHighlighted={singingIdx === idx}
                    />
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Control Stack: Centered "Từ tiếp theo ->" button directly above Word Pills Dock */}
          <div
            className={`relative z-30 flex flex-col items-center px-3 shrink-0 ${
              isFullscreenLayout ? 'gap-2.5 pb-1' : 'gap-1.5 pb-1.5'
            }`}
          >
            <div
              className={`flex items-center justify-center ${
                isFullscreenLayout ? 'min-h-[46px]' : 'min-h-[34px]'
              }`}
            >
              <AnimatePresence>
                {showWordCard && (
                  <motion.button
                    key={`next-btn-${wordIndex}`}
                    type="button"
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    onClick={handleGoNextOrFinish}
                    className="group/next relative inline-flex cursor-pointer border-none bg-transparent p-0 outline-none"
                  >
                    <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#047857]" />
                    <span
                      className={`relative inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#34d399] via-[#10b981] to-[#059669] border-2 border-[#a7f3d0] text-white font-fredoka font-black shadow-[inset_0_2px_2px_rgba(255,255,255,0.45)] transition-transform duration-100 -translate-y-[1px] group-hover/next:-translate-y-[2px] group-active/next:translate-y-[3px] ${
                        isFullscreenLayout ? 'px-7 py-2.5 text-base sm:text-lg' : 'px-5 py-1.5 text-xs sm:text-sm'
                      }`}
                    >
                      <span>
                        {allWordsDone
                          ? fullCourseHref
                            ? isVi
                              ? 'Hoàn thành 5 từ! 🏆'
                              : 'All 5 Done! 🏆'
                            : isVi
                              ? 'Nhận thưởng +15 XP 🏆'
                              : 'Finish! 🏆'
                          : isVi
                            ? 'Từ tiếp theo'
                            : 'Next Word'}
                      </span>
                      {!allWordsDone && (
                        <ArrowRight className={`${isFullscreenLayout ? 'w-5 h-5' : 'w-4 h-4'} stroke-[3]`} />
                      )}
                    </span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Interactive Word Dock (Child / Teacher clicks any word here to start!) */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {words.map((w, idx) => {
                const done = completedWords.has(w.word);
                const active = hasStartedDemo && idx === wordIndex;
                return (
                  <button
                    key={`${w.word}-${idx}`}
                    type="button"
                    onClick={() => {
                      playPopSound();
                      void startWordSequence(idx);
                    }}
                    className={`rounded-full font-fredoka font-black border-2 transition-all cursor-pointer active:scale-95 ${
                      isFullscreenLayout
                        ? 'px-4 py-1.5 sm:px-5 sm:py-2 text-sm sm:text-base'
                        : 'px-3 py-1 text-xs sm:text-sm'
                    } ${
                      active
                        ? 'bg-amber-300 text-slate-900 border-white scale-108 shadow-[0_4px_12px_rgba(245,158,11,0.45)]'
                        : done
                          ? 'bg-emerald-400 hover:bg-emerald-300 text-white border-white shadow-sm'
                          : 'bg-white/90 hover:bg-white text-sky-900 border-white shadow-sm'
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
        /* CELEBRATION SCREEN (+15 XP or Demo Course Prompt) */
        <main className="relative z-20 flex-1 w-full flex flex-col items-center justify-center px-4 py-3 overflow-y-auto">
          <div
            className={`relative w-full bg-white/95 backdrop-blur-md border-3 border-sky-200 flex flex-col items-center text-center animate-in zoom-in-95 font-fredoka overflow-hidden ${
              isFullscreenLayout
                ? 'max-w-lg rounded-[34px] p-6 sm:p-8 shadow-[0_12px_0_#0369a1,0_24px_50px_rgba(3,105,161,0.3)]'
                : 'max-w-md rounded-[26px] p-4 sm:p-5 shadow-[0_8px_0_#0369a1,0_16px_32px_rgba(3,105,161,0.25)]'
            }`}
          >
            <ShineBorder
              borderWidth={3}
              duration={12}
              shineColor={['#38BDF8', '#A855F7', '#FBBF24']}
            />

            <div className="flex items-center justify-center -space-x-4 mb-2">
              <PhonicsBirdCharacter
                letter={birds[0]?.letter || 'c'}
                role="onset"
                expression="happy"
                sizeClass={isFullscreenLayout ? 'w-24 h-24' : 'w-16 h-16'}
              />
              <PhonicsBirdCharacter
                letter={birds[1]?.letter || 'a'}
                role="vowel"
                expression="happy"
                sizeClass={isFullscreenLayout ? 'w-26 h-26' : 'w-18 h-18'}
              />
              {birds[2] && (
                <PhonicsBirdCharacter
                  letter={birds[2].letter}
                  role="coda"
                  expression="happy"
                  sizeClass={isFullscreenLayout ? 'w-24 h-24' : 'w-16 h-16'}
                />
              )}
            </div>

            <h3
              className={`font-black text-slate-900 mb-1.5 ${
                isFullscreenLayout ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
              }`}
            >
              {isVi ? 'Đàn Chim Ghép Vần Tuyệt Vời!' : 'Awesome Bird Blending!'}
            </h3>
            <p
              className={`text-slate-600 max-w-md font-sans ${
                isFullscreenLayout ? 'text-sm sm:text-base mb-5' : 'text-xs sm:text-sm mb-3'
              }`}
            >
              {fullCourseHref ? (
                isVi ? (
                  <>
                    Bé vừa thử thành công <strong>{words.length}/{words.length} từ mẫu</strong>. Khám phá trọn bộ{' '}
                    <strong>45 Ngày Phonics &amp; 6 Mini-Games</strong> ngay!
                  </>
                ) : (
                  <>
                    Great job blending all <strong>{words.length}/{words.length} sample words</strong>! Ready for the full{' '}
                    <strong>45-Day Phonics Journey</strong>?
                  </>
                )
              ) : isVi ? (
                <>
                  Bé đã nghe đàn chim ghép đúng{' '}
                  <strong>
                    {words.length}/{words.length} từ ({dayData.title})
                  </strong>
                  !
                </>
              ) : (
                <>
                  You blended all{' '}
                  <strong>
                    {words.length}/{words.length} words ({dayData.title})
                  </strong>
                  !
                </>
              )}
            </p>

            {!fullCourseHref && (
              <div className="flex items-center gap-2.5 bg-amber-50 px-5 py-2.5 rounded-2xl border-2 border-amber-200 mb-6">
                <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
                <span className="font-black text-amber-700 text-lg">
                  {isVi ? '+15 XP & Hoàn Thành Trạm 1' : 'Great Job! +1 Star'}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleRestartAll}
                className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isVi ? 'Chơi lại' : 'Replay'}</span>
              </button>

              {fullCourseHref && (
                <Link
                  href={fullCourseHref}
                  className="group/full relative inline-flex cursor-pointer border-none bg-transparent p-0 outline-none"
                >
                  <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#0369a1]" />
                  <span className="relative inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-b from-[#38bdf8] via-[#0ea5e9] to-[#0284c7] border-2 border-[#bae6fd] text-white font-black text-xs sm:text-sm shadow-[inset_0_2px_2px_rgba(255,255,255,0.55)]">
                    <Sparkles className="w-4 h-4" />
                    <span>{isVi ? 'Mở Khóa Đủ 45 Ngày ➔' : 'Explore All 45 Days ➔'}</span>
                  </span>
                </Link>
              )}

              {onSwitchToBubbles && (
                <button
                  type="button"
                  onClick={() => {
                    playPopSound();
                    onSwitchToBubbles();
                  }}
                  className="px-5 py-2.5 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-800 border-2 border-sky-200 font-extrabold text-sm transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <span>🫧</span>
                  <span>{isVi ? 'Thử Máy Ghép Vần' : 'Try Bubbles'}</span>
                </button>
              )}

              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="group/done relative inline-flex cursor-pointer border-none bg-transparent p-0 outline-none"
                >
                  <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#0369a1]" />
                  <span className="relative px-6 py-2.5 rounded-full bg-gradient-to-b from-[#38bdf8] via-[#0ea5e9] to-[#0284c7] border-2 border-[#bae6fd] text-white font-black text-sm shadow-[inset_0_2px_2px_rgba(255,255,255,0.55)] transition-transform duration-100 -translate-y-[1px] group-hover/done:-translate-y-[2px] group-active/done:translate-y-[3px]">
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
