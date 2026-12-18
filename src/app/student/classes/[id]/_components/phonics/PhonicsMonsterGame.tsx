'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import {
  ArrowLeft,
  Volume2,
  Maximize,
  Minimize,
  Star,
  RotateCcw,
  Eye,
  EyeOff,
  GraduationCap,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragMoveEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import {
  PHONICS_DAY_1_DATA,
  PhonicsDayData,
  PhonicsWordItem,
  getPhonicsDayDataByNumber,
} from '@/lib/phonics-45-days-units';
import {
  playPopSound,
  playCorrectSound,
  playCheerSound,
  playCrunchSound,
  playMonsterOopsSound,
  playSpokenText,
  triggerConfetti,
} from './PhonicsAudioEffects';
import { PhonicsWordIllustration } from './PhonicsWordIllustrations';
import {
  MONSTER_STAGE_THEMES,
  MonsterMood,
  PhonicsMonsterCharacter,
} from './PhonicsMonsterCharacter';
import { ShineBorder } from '@/components/ui/shine-border';
import { CoolMode, type CoolParticleOptions } from '@/components/ui/cool-mode';

export interface PhonicsMonsterGameProps {
  dayData?: PhonicsDayData;
  onComplete: (score: number, xp: number) => void;
  isAlreadyCompleted?: boolean;
  onClose?: () => void;
  onSwitchToBubbles?: () => void;
  isVi?: boolean;
  hideTopNav?: boolean;
}

interface MonsterRoundData {
  targetWord: PhonicsWordItem;
  options: PhonicsWordItem[];
  isMinimalPairMode: boolean;
  isListeningBoss: boolean;
}

const VICTORY_COOL_OPTIONS: CoolParticleOptions = {
  particles: ['🍪', '⭐', '✨', '🎉'],
  particleCount: 10,
  size: 22,
};

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Collect all unique Phonics words within the given stage (and neighbors if needed)
 * so minimal-pair distractors (like cat / can / cap sharing onset "c") work naturally.
 */
function buildStageWordPool(dayData: PhonicsDayData): PhonicsWordItem[] {
  const seen = new Set<string>();
  const pool: PhonicsWordItem[] = [];

  for (const w of dayData.words) {
    if (!seen.has(w.word)) {
      seen.add(w.word);
      pool.push(w);
    }
  }

  for (let d = 1; d <= 45; d++) {
    const other = getPhonicsDayDataByNumber(d);
    if (!other || other.stage !== dayData.stage) continue;
    for (const w of other.words) {
      if (!seen.has(w.word)) {
        seen.add(w.word);
        pool.push(w);
      }
    }
  }

  return pool;
}

function generateMonsterRounds(dayData: PhonicsDayData): MonsterRoundData[] {
  const words = dayData.words;
  const stagePool = buildStageWordPool(dayData);
  const desiredCount = Math.max(words.length, Math.min(5, words.length * 2));

  const targets: PhonicsWordItem[] = [];
  while (targets.length < desiredCount && words.length > 0) {
    targets.push(...shuffleArray(words));
  }
  const finalTargets = targets.slice(0, desiredCount);

  return finalTargets.map((target, idx) => {
    const useMinimalPairs = idx >= 2 && stagePool.length >= 6;
    const sameOnsetPool = useMinimalPairs
      ? stagePool.filter(
          (w) =>
            w.word !== target.word &&
            w.onset.toLowerCase() === target.onset.toLowerCase() &&
            w.rime !== target.rime
        )
      : [];

    const chosen: PhonicsWordItem[] = [];
    for (const item of shuffleArray(sameOnsetPool)) {
      if (chosen.length >= 2) break;
      chosen.push(item);
    }

    if (chosen.length < 2) {
      const sameDayOthers = shuffleArray(
        words.filter(
          (w) => w.word !== target.word && !chosen.some((c) => c.word === w.word)
        )
      );
      for (const item of sameDayOthers) {
        if (chosen.length >= 2) break;
        chosen.push(item);
      }
    }

    if (chosen.length < 2) {
      const fallbackStage = shuffleArray(
        stagePool.filter(
          (w) => w.word !== target.word && !chosen.some((c) => c.word === w.word)
        )
      );
      for (const item of fallbackStage) {
        if (chosen.length >= 2) break;
        chosen.push(item);
      }
    }

    const isListeningBoss = desiredCount >= 5 && idx === desiredCount - 1;

    return {
      targetWord: target,
      options: shuffleArray([target, ...chosen.slice(0, 2)]),
      isMinimalPairMode: sameOnsetPool.length > 0,
      isListeningBoss,
    };
  });
}

function fireCookieConfetti(particleCount = 55) {
  try {
    confetti({
      particleCount,
      spread: 75,
      origin: { y: 0.45 },
      colors: ['#f59e0b', '#fbbf24', '#34d399', '#fb7185', '#38bdf8'],
      zIndex: 9999,
    });
  } catch {
    triggerConfetti();
  }
}

function fireCookieCrumbsConfetti() {
  try {
    confetti({
      particleCount: 28,
      spread: 62,
      startVelocity: 26,
      gravity: 1.35,
      scalar: 0.72,
      ticks: 95,
      origin: { x: 0.5, y: 0.46 },
      colors: ['#78350f', '#92400e', '#d97706', '#f59e0b', '#fde68a'],
      zIndex: 9999,
    });
  } catch {
    triggerConfetti();
  }
}

const BITE_CLIP_PATHS: Record<0 | 1 | 2, string | undefined> = {
  0: undefined,
  1: 'polygon(0% 0%, 62% 0%, 54% 19%, 71% 24%, 64% 43%, 85% 47%, 100% 39%, 100% 100%, 0% 100%)',
  2: 'polygon(0% 0%, 40% 0%, 32% 24%, 51% 29%, 44% 51%, 67% 59%, 100% 56%, 100% 100%, 0% 100%)',
};

interface FlyFlightTarget {
  word: string;
  dx: number;
  dy: number;
}

interface CookieChipProps {
  item: PhonicsWordItem;
  index: number;
  disabled: boolean;
  isWrong: boolean;
  flyVector: { dx: number; dy: number } | null;
  isDimmed: boolean;
  isLargeBoard: boolean;
  registerButtonRef: (word: string, el: HTMLButtonElement | null) => void;
  onTap: (item: PhonicsWordItem) => void;
}

function CookieVisual({
  item,
  isWrong,
  isLargeBoard,
  isBeingDragged,
  isLifted,
  biteStage = 0,
  showShimmer = false,
  shimmerDelay = 0,
}: {
  item: PhonicsWordItem;
  isWrong: boolean;
  isLargeBoard: boolean;
  isBeingDragged?: boolean;
  isLifted?: boolean;
  biteStage?: 0 | 1 | 2;
  showShimmer?: boolean;
  shimmerDelay?: number;
}) {
  const sizeClass = isLargeBoard
    ? 'w-28 h-28 sm:w-40 sm:h-40 md:w-46 md:h-46'
    : 'w-24 h-24 sm:w-34 sm:h-34 md:w-40 md:h-40';

  const len = item.word.length;
  const fontSize = len >= 6 ? 48 : len === 5 ? 56 : len === 4 ? 64 : 72;

  return (
    <div
      style={BITE_CLIP_PATHS[biteStage] ? { clipPath: BITE_CLIP_PATHS[biteStage] } : undefined}
      className={`relative ${sizeClass} flex items-center justify-center select-none ${
        isBeingDragged ? 'scale-108' : ''
      }`}
    >
      {/* Real 3D Baked Choco-Chip Cookie PNG (keeps warm golden tone even when wrong) */}
      <Image
        src="/phonics/monster/cookie-token.png"
        alt={item.word}
        width={360}
        height={360}
        priority
        unoptimized
        style={{
          filter: isBeingDragged
            ? 'drop-shadow(0 22px 28px rgba(92,45,12,0.42))'
            : isLifted
            ? 'drop-shadow(0 16px 20px rgba(92,45,12,0.34)) brightness(1.04)'
            : isWrong
            ? 'drop-shadow(0 6px 12px rgba(225,29,72,0.35))'
            : 'drop-shadow(0 6px 10px rgba(92,45,12,0.28))',
        }}
        className="w-full h-full object-contain pointer-events-none select-none"
      />

      {/* Fresh-Baked Warm Shimmer Sweep When Round Enters */}
      {showShimmer && (
        <div className="pointer-events-none absolute inset-[6%] rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-130%', opacity: 0.7 }}
            animate={{ x: '145%', opacity: 0 }}
            transition={{ duration: 0.75, delay: 0.16 + shimmerDelay, ease: 'easeOut' }}
            className="w-1/2 h-full -skew-x-20 bg-gradient-to-r from-transparent via-white/55 to-transparent"
          />
        </div>
      )}

      {/* Frosted Crisp SVG Phonics Word Directly on the Cookie (No White Box) */}
      <svg
        viewBox="0 0 240 120"
        className="pointer-events-none absolute inset-x-[6%] top-1/2 -translate-y-1/2 w-[88%] h-auto overflow-visible"
        aria-hidden="true"
      >
        <text
          x="120"
          y="78"
          textAnchor="middle"
          fontSize={fontSize}
          fontWeight="900"
          className="font-fredoka"
          style={{
            paintOrder: 'stroke fill',
            stroke: isWrong ? '#ffe4e6' : '#fffbeb',
            strokeWidth: '13px',
            strokeLinejoin: 'round',
            filter: 'drop-shadow(0 3px 3px rgba(120, 53, 15, 0.35))',
          }}
        >
          <tspan fill="#e11d48" dy={isLifted ? -3 : 0}>
            {item.onset}
          </tspan>
          <tspan fill="#0f172a" dy={isLifted ? 3 : 0}>
            {item.rime}
          </tspan>
        </text>
      </svg>
    </div>
  );
}

function DraggableCookieChip({
  item,
  index,
  disabled,
  isWrong,
  flyVector,
  isDimmed,
  isLargeBoard,
  registerButtonRef,
  onTap,
}: CookieChipProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `cookie-${item.word}`,
    data: { item },
    disabled,
  });
  const [isHovered, setIsHovered] = useState(false);

  const isFlying = flyVector !== null;
  const isLifted = (isHovered || isDragging) && !disabled && !isWrong;
  const dx = flyVector?.dx ?? 0;
  const dy = flyVector?.dy ?? -260;
  const arcPeakY = Math.min(-110, dy * 0.55) - 48;
  const arcSpin = dx > 20 ? 28 : dx < -20 ? -28 : 14;

  const plateSizeClass = isLargeBoard
    ? 'w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52'
    : 'w-28 h-28 sm:w-40 sm:h-40 md:w-46 md:h-46';

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.72 }}
      animate={{
        opacity: isDimmed ? 0.42 : 1,
        y: 0,
        scale: isDimmed ? 0.92 : 1,
      }}
      transition={{
        type: 'spring',
        stiffness: 350,
        damping: 20,
        delay: index * 0.09,
      }}
      className={`relative flex items-center justify-center ${plateSizeClass}`}
    >
      {/* Crisp White Ceramic Bakery Plate Resting on Wooden Counter */}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white via-[#f8fafc] to-[#e2e8f0] border-3 border-white shadow-[0_7px_0_#cbd5e1,0_16px_26px_rgba(92,45,12,0.34)] flex items-center justify-center">
        <div className="w-[78%] h-[78%] rounded-full border-2 border-dashed border-amber-200/80 bg-gradient-to-b from-slate-100/80 to-white/95 shadow-inner" />

        {/* Dynamic Contact Shadow Separated Inside Plate (Shrinks as Cookie Lifts!) */}
        <motion.div
          animate={{
            scale: isFlying || isDragging ? 0.35 : isLifted ? 0.62 : 1,
            opacity: isFlying || isDragging ? 0.08 : isLifted ? 0.16 : 0.36,
          }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-[13%] w-[64%] h-4 rounded-full bg-[#78350f] blur-[5px]"
        />
      </div>

      {/* Cartoon Dust Puff on Wrong Choice */}
      <AnimatePresence>
        {isWrong && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.15, opacity: [0, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none absolute inset-x-0 -bottom-1 z-30 flex justify-between px-1 text-lg sm:text-xl"
          >
            <span>💨</span>
            <span className="-scale-x-100">💨</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lively Cookie Sitting Above the Plate */}
      <motion.div
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        animate={
          isFlying
            ? {
                x: [0, dx * 0.36, dx],
                y: [0, arcPeakY, dy],
                scale: [1, 1.16, 0.58],
                rotate: [0, arcSpin * 0.55, arcSpin],
              }
            : isWrong
            ? {
                x: [0, -14, 14, -9, 9, -4, 0],
                rotate: [0, -9, 9, -5, 5, 0],
                y: [0, -10, 0],
              }
            : isHovered && !disabled && !isDragging
            ? { y: -18, scale: 1.13, rotate: 0 }
            : {
                y: [0, -5, 0],
                rotate: index === 1 ? [-1.5, 1.5, -1.5] : [-2.4, 2.4, -2.4],
              }
        }
        whileTap={
          !disabled
            ? { scaleX: 1.09, scaleY: 0.89, y: -4 }
            : undefined
        }
        transition={
          isFlying
            ? { duration: 0.48, ease: 'easeInOut' }
            : isWrong
            ? { duration: 0.48 }
            : isHovered && !disabled && !isDragging
            ? { type: 'spring', stiffness: 420, damping: 18 }
            : {
                duration: 2.4,
                delay: index * 0.42,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        className={`group/cookie relative ${isFlying ? 'z-40' : 'z-10'} ${
          isDragging ? 'opacity-15 scale-95 transition-opacity' : ''
        }`}
      >
        {/* Warm Honey-Gold Halo Glow When Cookie Lifts Off Plate */}
        {isLifted && (
          <div className="pointer-events-none absolute -inset-3 rounded-full bg-amber-300/55 blur-md transition-all duration-200" />
        )}

        <button
          ref={(node) => {
            setNodeRef(node);
            registerButtonRef(item.word, node);
          }}
          type="button"
          disabled={disabled}
          onClick={() => {
            if (!disabled) onTap(item);
          }}
          {...listeners}
          {...attributes}
          className="relative touch-none cursor-grab active:cursor-grabbing outline-none bg-transparent p-0 border-none"
          aria-label={`Chọn hoặc kéo từ ${item.word}`}
        >
          <CookieVisual
            item={item}
            isWrong={isWrong}
            isLargeBoard={isLargeBoard}
            isLifted={isLifted}
            showShimmer={!disabled && !isWrong}
            shimmerDelay={index * 0.12}
          />

          {/* Twinkling Gold Glint When Hovered / Lifted */}
          {isLifted && (
            <motion.span
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1.15, opacity: 1, rotate: [0, 15, -10, 0] }}
              className="pointer-events-none absolute -top-2 -right-2 text-lg sm:text-2xl"
            >
              ✨
            </motion.span>
          )}

          {/* Cute Mini Oops Pill on Wrong Pick (Replaces Harsh Red Cookie) */}
          <AnimatePresence>
            {isWrong && (
              <motion.span
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: [0, 1.25, 1], rotate: 0 }}
                exit={{ scale: 0, opacity: 0 }}
                className="pointer-events-none absolute -top-1 -right-1 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-rose-500 text-white border-2 border-white shadow-md flex items-center justify-center font-fredoka font-black text-sm"
              >
                ✕
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </motion.div>
    </motion.div>
  );
}

/**
 * Drop zone wrapper positioned right over the Monster's hungry mouth.
 */
function MonsterMouthDropTarget({
  targetRef,
  children,
}: {
  targetRef: React.RefObject<HTMLDivElement | null>;
  children: (isOver: boolean) => React.ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: 'monster-mouth' });
  return (
    <div
      ref={(node) => {
        setNodeRef(node);
        targetRef.current = node;
      }}
      className="relative flex items-center justify-center"
    >
      {children(isOver)}
    </div>
  );
}

export function PhonicsMonsterGame({
  dayData = PHONICS_DAY_1_DATA,
  onComplete,
  onClose,
  onSwitchToBubbles,
  isVi = true,
  hideTopNav = false,
}: PhonicsMonsterGameProps) {
  const [rounds, setRounds] = useState<MonsterRoundData[]>(() =>
    generateMonsterRounds(dayData)
  );
  const [gameSessionId, setGameSessionId] = useState(1);
  const [roundIndex, setRoundIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [mood, setMood] = useState<MonsterMood>('hungry');
  const [speechText, setSpeechText] = useState("I'm hungry!");
  const [solvedWord, setSolvedWord] = useState<string | null>(null);
  const [flyTarget, setFlyTarget] = useState<FlyFlightTarget | null>(null);
  const [chompingCookie, setChompingCookie] = useState<{
    item: PhonicsWordItem;
    stage: 1 | 2;
  } | null>(null);
  const [wrongWord, setWrongWord] = useState<string | null>(null);
  const [activeDragItem, setActiveDragItem] = useState<PhonicsWordItem | null>(null);
  const [dragTilt, setDragTilt] = useState(0);
  const [gazeOffset, setGazeOffset] = useState({ x: 0, y: 0 });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Classroom teaching toggles
  const [classroomMode, setClassroomMode] = useState(false);
  const [hidePictureOverride, setHidePictureOverride] = useState(false);

  const speakGenRef = useRef(0);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const mouthTargetRef = useRef<HTMLDivElement | null>(null);
  const cookieButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevDragXRef = useRef(0);

  const registerCookieButtonRef = useCallback(
    (word: string, el: HTMLButtonElement | null) => {
      cookieButtonRefs.current[word] = el;
    },
    []
  );

  const monsterTheme = MONSTER_STAGE_THEMES[dayData.stage] || MONSTER_STAGE_THEMES[1];
  const currentRound = rounds[roundIndex] || rounds[0];
  const TOTAL_ROUNDS = rounds.length;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  const clearPendingTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const t = setTimeout(fn, ms);
    timersRef.current.push(t);
    return t;
  }, []);

  useEffect(() => {
    return () => clearPendingTimers();
  }, [clearPendingTimers]);

  useEffect(() => {
    const handleFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFs);
    return () => document.removeEventListener('fullscreenchange', handleFs);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Ignore fullscreen permissions errors
    }
  };

  const speakTargetWord = useCallback(async (wordText: string) => {
    const gen = ++speakGenRef.current;
    setIsSpeaking(true);
    try {
      await playSpokenText(wordText);
    } catch {
      // Ignore autoplay errors
    } finally {
      if (speakGenRef.current === gen) {
        setIsSpeaking(false);
      }
    }
  }, []);

  useEffect(() => {
    if (isGameOver || !currentRound) return;
    const target = currentRound.targetWord.word;
    const timer = setTimeout(() => {
      void speakTargetWord(target);
    }, 320);
    return () => clearTimeout(timer);
  }, [roundIndex, gameSessionId, isGameOver, currentRound, speakTargetWord]);

  const advanceToNextRound = useCallback(
    (nextScore: number) => {
      if (classroomMode) {
        // Teacher Classroom Mode keeps cycling words endlessly without locking into victory screen
        setRoundIndex((prev) => {
          const next = prev + 1;
          if (next >= rounds.length) {
            setRounds(generateMonsterRounds(dayData));
            return 0;
          }
          return next;
        });
        setSolvedWord(null);
        setFlyTarget(null);
        setMood('hungry');
        setSpeechText("I'm hungry!");
        return;
      }

      if (roundIndex + 1 < TOTAL_ROUNDS) {
        setRoundIndex((prev) => prev + 1);
        setSolvedWord(null);
        setFlyTarget(null);
        setChompingCookie(null);
        setMood('hungry');
        setSpeechText("I'm hungry!");
      } else {
        setIsGameOver(true);
        playCheerSound();
        fireCookieConfetti(110);
        onComplete(nextScore, 20);
      }
    },
    [classroomMode, dayData, onComplete, roundIndex, rounds.length, TOTAL_ROUNDS]
  );

  const processFeedChoice = (item: PhonicsWordItem, usedTapFlight: boolean) => {
    if (solvedWord !== null || !currentRound) return;
    const target = currentRound.targetWord;

    if (item.word === target.word) {
      clearPendingTimers();
      setWrongWord(null);
      setSolvedWord(item.word);

      if (usedTapFlight) {
        let dx = 0;
        let dy = -260;
        const btnEl = cookieButtonRefs.current[item.word];
        const mouthEl = mouthTargetRef.current;
        if (btnEl && mouthEl) {
          const btnRect = btnEl.getBoundingClientRect();
          const mouthRect = mouthEl.getBoundingClientRect();
          dx =
            mouthRect.left +
            mouthRect.width / 2 -
            (btnRect.left + btnRect.width / 2);
          dy =
            mouthRect.top +
            mouthRect.height * 0.5 -
            (btnRect.top + btnRect.height / 2);
        }
        setFlyTarget({ word: item.word, dx, dy });
        setMood('open_wide');
        setSpeechText('Aaaah!');
        playPopSound();
      }

      const earned = 20 + combo * 5;
      const nextScore = score + earned;
      setScore(nextScore);
      setCombo((c) => c + 1);

      const arriveDelay = usedTapFlight ? 460 : 15;

      // Bite 1 inside Monster's mouth ("Chomp!") + Brown/Gold Cookie Crumbs
      scheduleTimer(() => {
        setFlyTarget(null);
        setChompingCookie({ item, stage: 1 });
        playCrunchSound(2);
        fireCookieCrumbsConfetti();
      }, arriveDelay);

      // Bite 2 deeper chomp right before swallowing
      scheduleTimer(() => {
        setChompingCookie({ item, stage: 2 });
        playCrunchSound(2);
      }, arriveDelay + 170);

      // Monster closes mouth and chews happily ("Nom, nom, nom!")
      scheduleTimer(() => {
        setChompingCookie(null);
        setMood('chewing');
        setSpeechText('Nom, nom, nom!');
        playCrunchSound(3);
        fireCookieCrumbsConfetti();
      }, arriveDelay + 340);

      // Second juicy chewing crunch wave
      scheduleTimer(() => {
        playCrunchSound(3);
      }, arriveDelay + 920);

      scheduleTimer(() => {
        setMood('happy');
        setSpeechText('Yummy! Thank you!');
        playCorrectSound();
        fireCookieConfetti(55);
        void speakTargetWord(target.word);
      }, arriveDelay + 1620);

      scheduleTimer(() => {
        advanceToNextRound(nextScore);
      }, arriveDelay + 2900);
    } else {
      clearPendingTimers();
      setWrongWord(item.word);
      setCombo(0);
      setMood('oops');
      setSpeechText('Oops! Try again!');
      playMonsterOopsSound();

      scheduleTimer(() => {
        setWrongWord(null);
        setMood('hungry');
        setSpeechText("I'm hungry!");
        void speakTargetWord(target.word);
      }, 760);
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    const item = event.active.data.current?.item as PhonicsWordItem | undefined;
    if (item) {
      prevDragXRef.current = 0;
      setDragTilt(0);
      setActiveDragItem(item);
      playPopSound();
    }
  };

  const handleDragMove = (event: DragMoveEvent) => {
    const vx = event.delta.x - prevDragXRef.current;
    prevDragXRef.current = event.delta.x;
    setDragTilt(Math.max(-16, Math.min(16, vx * 1.15)));
    setGazeOffset({
      x: Math.max(-5, Math.min(5, event.delta.x / 28)),
      y: Math.max(-4, Math.min(4, event.delta.y / 32)),
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const item = event.active.data.current?.item as PhonicsWordItem | undefined;
    setActiveDragItem(null);
    setDragTilt(0);
    setGazeOffset({ x: 0, y: 0 });

    if (item && event.over?.id === 'monster-mouth') {
      processFeedChoice(item, false);
    }
  };

  const handleRestart = () => {
    clearPendingTimers();
    speakGenRef.current += 1;
    setRounds(generateMonsterRounds(dayData));
    setGameSessionId((prev) => prev + 1);
    setRoundIndex(0);
    setScore(0);
    setCombo(0);
    setSolvedWord(null);
    setFlyTarget(null);
    setChompingCookie(null);
    setWrongWord(null);
    setMood('hungry');
    setSpeechText("I'm hungry!");
    setIsGameOver(false);
    playPopSound();
  };

  const handleSkipClassroomRound = () => {
    if (solvedWord !== null) return;
    playPopSound();
    setRoundIndex((prev) => {
      const next = prev + 1;
      if (next >= rounds.length) {
        setRounds(generateMonsterRounds(dayData));
        return 0;
      }
      return next;
    });
  };

  const showMysteryPrompt =
    hidePictureOverride || (!classroomMode && currentRound?.isListeningBoss);

  return (
    <div className="fixed inset-0 z-50 w-screen h-dvh overflow-hidden flex flex-col justify-between select-none font-sans bg-gradient-to-b from-[#0284c7] via-[#0ea5e9] to-[#38bdf8]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700;900&display=swap');
        .font-fredoka {
          font-family: 'Fredoka', 'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
            sans-serif;
        }
      `}</style>

      {/* Sân Khấu Tiệm Bánh Pastel / Bảng Học Có Spotlight (Vector + CSS 4K Crisp) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[linear-gradient(180deg,#0f2d5c_0%,#154c8a_38%,#1d6fa5_72%,#2482b5_100%)]">
        {/* Soft Studio Spotlight Illuminating Behind the Monster */}
        <div className="absolute top-[2%] left-1/2 -translate-x-1/2 w-[780px] sm:w-[980px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(254,249,195,0.28)_0%,rgba(56,189,248,0.16)_42%,transparent_72%)] blur-xl" />

        {/* Diagonal Subtle Spotlight Rays */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-20"
          aria-hidden="true"
        >
          <polygon points="480,0 960,0 1240,900 200,900" fill="url(#stageRay)" />
          <defs>
            <linearGradient id="stageRay" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#bae6fd" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Crisp Pastel Decorative Bunting Flags along Top Corners */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="hidden sm:block absolute top-0 inset-x-0 w-full h-20 opacity-85"
          aria-hidden="true"
        >
          <path d="M0,12 Q320,76 620,6" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" />
          <path d="M820,6 Q1120,76 1440,12" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" />
          <polygon points="150,33 190,40 164,68" fill="#fb7185" />
          <polygon points="220,44 262,48 238,78" fill="#fbbf24" />
          <polygon points="295,48 336,46 318,78" fill="#34d399" />
          <polygon points="370,45 410,38 394,70" fill="#38bdf8" />
          <polygon points="1030,38 1070,45 1046,70" fill="#38bdf8" />
          <polygon points="1104,46 1145,48 1122,78" fill="#34d399" />
          <polygon points="1178,48 1220,44 1202,78" fill="#fbbf24" />
          <polygon points="1250,40 1290,33 1276,68" fill="#fb7185" />
        </svg>

        {/* Tiny Ambient Stage Stars */}
        <span className="absolute top-[22%] left-[12%] text-amber-200/60 text-lg animate-pulse">✦</span>
        <span className="absolute top-[28%] right-[14%] text-sky-200/55 text-base animate-pulse">✦</span>
        <span className="hidden md:inline absolute top-[46%] left-[8%] text-amber-100/45 text-sm">✦</span>

        {/* Crisp Curved Warm Honey-Oak Bakery Counter (4K Vector-Sharp Foreground) */}
        <div className="absolute bottom-0 -inset-x-10 h-[35%] sm:h-[36%] rounded-t-[100%_48px] bg-gradient-to-b from-[#f6c478] via-[#e29b48] to-[#b86d24] border-t-[6px] border-[#fef3c7]/80 shadow-[inset_0_14px_28px_rgba(255,251,235,0.45),0_-16px_42px_rgba(10,25,60,0.42)]">
          {/* Subtle Bakery Counter Wood Sheen */}
          <div className="absolute inset-x-0 top-3 h-5 bg-gradient-to-b from-white/25 to-transparent rounded-t-[100%_48px]" />
          {/* Dark Warm Apron Lip at Very Bottom */}
          <div className="absolute bottom-0 inset-x-0 h-6 sm:h-8 bg-gradient-to-b from-[#9a5416]/45 to-[#78350f]/75" />
        </div>
      </div>

      {/* TOP FLOATING HUD */}
      <header className="relative z-30 w-full px-2.5 py-2 sm:px-6 sm:py-3 flex items-center justify-between gap-2 flex-shrink-0">
        {/* Left: Back + Mode Switch */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          {!hideTopNav && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-2xl bg-white/95 hover:bg-white text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-1.5 border-2 border-sky-100 shadow-[0_3px_0_#0369a1] active:translate-y-[2px] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-sky-600" />
              <span className="hidden sm:inline">{isVi ? 'Bản đồ' : 'Back'}</span>
            </button>
          )}

          {!hideTopNav && onSwitchToBubbles && !isGameOver && (
            <button
              type="button"
              onClick={() => {
                playPopSound();
                onSwitchToBubbles();
              }}
              className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-sky-900/45 hover:bg-sky-900/65 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 border border-white/30 backdrop-blur-sm transition-all cursor-pointer"
              title={isVi ? 'Đổi sang Trò chơi Bong bóng' : 'Switch to Sound Bubbles'}
            >
              <span>🫧</span>
              <span className="hidden md:inline">{isVi ? 'Bong bóng' : 'Bubbles'}</span>
            </button>
          )}
        </div>

        {/* Center: Only show Classroom Mode tag when Teacher toggles Board Mode */}
        {!isGameOver && classroomMode && (
          <div className="min-w-0 flex items-center justify-center font-fredoka">
            <div className="px-3.5 py-1.5 rounded-full bg-amber-300 text-slate-900 font-black text-xs sm:text-sm border-2 border-white shadow-md flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" />
              <span>
                {isVi
                  ? `CHẾ ĐỘ BẢNG LỚP HỌC (${dayData.title})`
                  : `CLASSROOM MODE (${dayData.title})`}
              </span>
            </div>
          </div>
        )}

        {/* Right: Classroom Toggle, Hide-Picture Toggle & Fullscreen */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {!isGameOver && (
            <>
              <button
                type="button"
                onClick={() => {
                  playPopSound();
                  setHidePictureOverride((v) => !v);
                }}
                className={`px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl text-xs font-bold flex items-center gap-1 border transition-all cursor-pointer ${
                  showMysteryPrompt
                    ? 'bg-amber-300 text-slate-900 border-white shadow-sm'
                    : 'bg-sky-900/45 hover:bg-sky-900/65 text-white border-white/30'
                }`}
                title={
                  isVi
                    ? 'Ẩn/hiện hình trong miệng để luyện nghe âm'
                    : 'Show or hide picture for listening practice'
                }
              >
                {showMysteryPrompt ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span className="hidden lg:inline">
                  {showMysteryPrompt
                    ? isVi
                      ? 'Hiện hình'
                      : 'Show Pic'
                    : isVi
                      ? 'Ẩn hình'
                      : 'Hide Pic'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playPopSound();
                  setClassroomMode((v) => !v);
                }}
                className={`px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl text-xs font-bold flex items-center gap-1 border transition-all cursor-pointer ${
                  classroomMode
                    ? 'bg-amber-300 text-slate-900 border-white shadow-sm'
                    : 'bg-sky-900/45 hover:bg-sky-900/65 text-white border-white/30'
                }`}
                title={isVi ? 'Chế độ chiếu bảng lớp học cỡ lớn' : 'Classroom Board Mode'}
              >
                <GraduationCap className="w-4 h-4" />
                <span className="hidden lg:inline">{isVi ? 'Bảng lớp' : 'Board'}</span>
              </button>

              {classroomMode && (
                <button
                  type="button"
                  onClick={handleSkipClassroomRound}
                  className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl bg-white text-sky-900 font-bold text-xs flex items-center gap-1 border border-white shadow-sm cursor-pointer"
                  title={isVi ? 'Đổi từ khác cho bạn tiếp theo' : 'Next word'}
                >
                  <Shuffle className="w-4 h-4" />
                  <span className="hidden sm:inline">{isVi ? 'Từ mới' : 'New Word'}</span>
                </button>
              )}
            </>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2 rounded-2xl bg-white/95 hover:bg-white text-sky-700 border-2 border-sky-100 shadow-[0_3px_0_#0369a1] active:translate-y-[2px] transition-all cursor-pointer"
            title={
              isFullscreen
                ? isVi
                  ? 'Thu nhỏ'
                  : 'Exit fullscreen'
                : isVi
                  ? 'Toàn màn hình'
                  : 'Fullscreen'
            }
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* MAIN MONSTER ARENA */}
      {!isGameOver ? (
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragMove={handleDragMove}
          onDragEnd={handleDragEnd}
        >
          <main className="relative z-20 flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 pb-3 sm:pb-6 flex flex-col items-center justify-evenly min-h-0">
            {/* MONSTER CENTER + THOUGHT BUBBLE CLUE BESIDE HEAD (Zero Overlap!) */}
            <div className="relative w-full flex items-center justify-center pt-4 sm:pt-0">
              <div className="relative flex items-center justify-center">
                <MonsterMouthDropTarget targetRef={mouthTargetRef}>
                  {(isOver) => (
                    <div className="relative flex items-center justify-center">
                      <PhonicsMonsterCharacter
                        stage={dayData.stage}
                        mood={activeDragItem && isOver ? 'open_wide' : mood}
                        speechText={
                          activeDragItem && isOver
                            ? 'Drop it in!!'
                            : solvedWord && mood === 'happy'
                            ? 'Yummy! Thank you!'
                            : speechText
                        }
                        gazeOffset={gazeOffset}
                        isDropHighlighted={isOver}
                        isLargeBoard={classroomMode}
                      />

                      {/* Chomp Bite Overlay Inside Monster Mouth When Cookie Arrives! */}
                      <AnimatePresence>
                        {chompingCookie && (
                          <motion.div
                            key={`chomp-${chompingCookie.item.word}`}
                            initial={{ scale: 0.72, opacity: 1, x: '-50%', y: '-50%' }}
                            animate={{
                              scale: chompingCookie.stage === 2 ? 0.56 : 0.78,
                              rotate: chompingCookie.stage === 2 ? -18 : 10,
                              opacity: 1,
                              x: '-50%',
                              y: '-50%',
                            }}
                            exit={{ scale: 0.15, opacity: 0, x: '-50%', y: '-50%' }}
                            transition={{ duration: 0.14 }}
                            style={{ top: '50%', left: '50%' }}
                            className="pointer-events-none absolute z-30"
                          >
                            <CookieVisual
                              item={chompingCookie.item}
                              isWrong={false}
                              isLargeBoard={classroomMode}
                              biteStage={chompingCookie.stage}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </MonsterMouthDropTarget>

                {/* Thought Bubble Trail + Picture Clue & Speaker Right Next to Monster Head */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`thought-${roundIndex}-${gameSessionId}`}
                    initial={{ scale: 0.72, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                    className="absolute -right-8 -top-8 sm:-right-44 md:-right-52 sm:top-4 z-30 flex items-end"
                  >
                    {/* 3 Graduated Comic Thought-Dots Connecting Monster Head to Bubble */}
                    <div className="hidden sm:flex flex-col items-start gap-1.5 mr-1 mb-5">
                      <span className="w-4 h-4 rounded-full bg-white border-2 border-sky-200 shadow-sm translate-x-2" />
                      <span className="w-3 h-3 rounded-full bg-white border-2 border-sky-200 shadow-sm translate-x-0.5" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white border border-sky-200 shadow-sm -translate-x-1" />
                    </div>

                    {/* Crisp Fluffy Thought Bubble Container */}
                    <div className="relative">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="relative w-28 h-28 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-[44px] bg-white/98 border-4 border-white shadow-[0_14px_34px_rgba(12,35,70,0.34),0_7px_0_#bae6fd] p-2 sm:p-3 flex items-center justify-center overflow-hidden"
                      >
                        {showMysteryPrompt ? (
                          <motion.div
                            animate={{ scale: [1, 1.07, 1] }}
                            transition={{ duration: 1.4, repeat: Infinity }}
                            className="w-full h-full rounded-[34px] bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 flex flex-col items-center justify-center text-white font-fredoka shadow-inner"
                          >
                            <span className="text-4xl sm:text-6xl font-black leading-none drop-shadow-sm">
                              ?
                            </span>
                            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider mt-1">
                              {isVi ? 'Nghe nhé!' : 'Listen!'}
                            </span>
                          </motion.div>
                        ) : (
                          <div className="w-full h-full rounded-[32px] bg-sky-50/70 overflow-hidden flex items-center justify-center">
                            <PhonicsWordIllustration
                              word={currentRound.targetWord.word}
                              size={classroomMode ? 184 : 168}
                              frameless
                            />
                          </div>
                        )}
                      </motion.div>

                      {/* Attached 3D Replay Speaker Button on Thought Bubble Rim */}
                      <button
                        type="button"
                        onClick={() => {
                          playPopSound();
                          void speakTargetWord(currentRound.targetWord.word);
                        }}
                        className={`absolute -bottom-2.5 -right-2.5 w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-3 border-white shadow-[0_5px_0_#0369a1,0_10px_20px_rgba(3,105,161,0.3)] active:translate-y-[2px] transition-all cursor-pointer ${
                          isSpeaking
                            ? 'bg-amber-400 text-slate-900 scale-110'
                            : 'bg-sky-500 hover:bg-sky-400 text-white'
                        }`}
                        aria-label={isVi ? 'Nghe lại từ' : 'Listen again'}
                        title={isVi ? 'Bấm để nghe lại từ' : 'Tap to listen again'}
                      >
                        <Volume2
                          className={`w-5 h-5 sm:w-7 sm:h-7 ${isSpeaking ? 'animate-pulse' : ''}`}
                        />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* 3 WORD COOKIES ON BAKERY COUNTER PLATES */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`cookies-${roundIndex}-${gameSessionId}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="w-full flex items-center justify-center gap-3 sm:gap-8 md:gap-14 pb-2 sm:pb-4"
              >
                {currentRound.options.map((opt, idx) => (
                  <DraggableCookieChip
                    key={opt.word}
                    item={opt}
                    index={idx}
                    disabled={solvedWord !== null}
                    isWrong={wrongWord === opt.word}
                    flyVector={
                      flyTarget?.word === opt.word
                        ? { dx: flyTarget.dx, dy: flyTarget.dy }
                        : null
                    }
                    isDimmed={solvedWord !== null && solvedWord !== opt.word}
                    isLargeBoard={classroomMode}
                    registerButtonRef={registerCookieButtonRef}
                    onTap={(chosen) => processFeedChoice(chosen, true)}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </main>

          <DragOverlay dropAnimation={null}>
            {activeDragItem ? (
              <motion.div
                animate={{ rotate: dragTilt }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                className="relative scale-110 cursor-grabbing"
              >
                {/* Floating Golden Crumb & Sparkle Trail Behind Dragged Cookie */}
                <motion.span
                  animate={{ y: [0, 18, 28], opacity: [0.9, 0.5, 0], scale: [1, 0.7, 0.3] }}
                  transition={{ duration: 0.55, repeat: Infinity }}
                  className="pointer-events-none absolute -bottom-2 left-1/4 w-2.5 h-2.5 rounded-full bg-amber-300 shadow-[0_0_8px_#fde047]"
                />
                <motion.span
                  animate={{ y: [0, 22, 34], opacity: [0.85, 0.45, 0], scale: [1, 0.6, 0.2] }}
                  transition={{ duration: 0.65, delay: 0.2, repeat: Infinity }}
                  className="pointer-events-none absolute -bottom-1 right-1/4 w-2 h-2 rounded-full bg-amber-700"
                />
                <motion.span
                  animate={{ y: [0, 16, 26], opacity: [1, 0.4, 0] }}
                  transition={{ duration: 0.5, delay: 0.1, repeat: Infinity }}
                  className="pointer-events-none absolute -top-2 -left-2 text-base"
                >
                  ✨
                </motion.span>

                <CookieVisual
                  item={activeDragItem}
                  isWrong={false}
                  isLargeBoard={classroomMode}
                  isBeingDragged
                  isLifted
                />
              </motion.div>
            ) : null}
          </DragOverlay>
        </DndContext>
      ) : (
        /* VICTORY CELEBRATION SCREEN */
        <main className="relative z-20 flex-1 w-full flex flex-col items-center justify-center px-4 py-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-white/95 backdrop-blur-md rounded-[34px] border-3 border-sky-200 p-6 sm:p-8 shadow-[0_12px_0_#0369a1,0_24px_50px_rgba(3,105,161,0.3)] flex flex-col items-center text-center animate-in zoom-in-95 font-fredoka overflow-hidden">
            <ShineBorder
              borderWidth={3}
              duration={12}
              shineColor={['#38BDF8', '#FBBF24', '#34D399']}
            />

            <div className="relative mb-3">
              <Image
                src="/phonics/monster/monster-happy.png"
                alt={`${monsterTheme.name} Mascot Badge`}
                width={108}
                height={108}
                unoptimized
                style={{
                  filter:
                    monsterTheme.hueFilter !== 'none' ? monsterTheme.hueFilter : undefined,
                }}
                className="w-26 h-26 rounded-full border-4 border-amber-300 shadow-lg bg-sky-100 p-1 object-contain"
              />
              <span className="absolute -bottom-1 -right-1 text-2xl">🍪</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-black mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isVi ? `${monsterTheme.name} đã ăn no căng bụng!` : `${monsterTheme.name} is full & happy!`}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
              {isVi ? 'Bé Cho Quái Vật Ăn Tuyệt Vời!' : 'Awesome Cookie Feeder!'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mb-5 font-sans">
              {isVi ? (
                <>
                  Bé đã chọn đúng toàn bộ{' '}
                  <strong>
                    {TOTAL_ROUNDS}/{TOTAL_ROUNDS} chiếc bánh từ vựng ({dayData.title})
                  </strong>{' '}
                  và ghi được <strong>{score} pts</strong>!
                </>
              ) : (
                <>
                  You fed all{' '}
                  <strong>
                    {TOTAL_ROUNDS}/{TOTAL_ROUNDS} word cookies ({dayData.title})
                  </strong>{' '}
                  and scored <strong>{score} pts</strong>!
                </>
              )}
            </p>

            <div className="flex items-center gap-2.5 bg-amber-50 px-5 py-2.5 rounded-2xl border-2 border-amber-200 mb-6">
              <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
              <span className="font-black text-amber-700 text-lg">
                {isVi ? '+20 XP & Hoàn Thành Trạm 3' : 'Yummy Job! +1 Star'}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isVi ? 'Cho ăn lại' : 'Play Again'}</span>
              </button>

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
                  <span>{isVi ? 'Thử Bong Bóng' : 'Try Bubbles'}</span>
                </button>
              )}

              {onClose && (
                <CoolMode options={VICTORY_COOL_OPTIONS} className="inline-flex">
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
                </CoolMode>
              )}
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
