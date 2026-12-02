'use client';

import React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';

export type MonsterMood = 'hungry' | 'open_wide' | 'chewing' | 'happy' | 'oops';

export interface MonsterStageTheme {
  name: string;
  treatName: string;
  hueFilter: string;
  ringGlow: string;
}

export const MONSTER_STAGE_THEMES: Record<number, MonsterStageTheme> = {
  1: {
    name: 'Momo',
    treatName: 'Bánh Quy',
    hueFilter: 'none',
    ringGlow: 'rgba(134, 239, 172, 0.35)',
  },
  2: {
    name: 'Bibi',
    treatName: 'Bánh Quy',
    hueFilter: 'hue-rotate(155deg) saturate(1.1)',
    ringGlow: 'rgba(216, 180, 254, 0.35)',
  },
  3: {
    name: 'Kiki',
    treatName: 'Bánh Quy',
    hueFilter: 'hue-rotate(85deg) saturate(1.05)',
    ringGlow: 'rgba(125, 211, 252, 0.38)',
  },
  4: {
    name: 'Roro',
    treatName: 'Bánh Quy',
    hueFilter: 'hue-rotate(-68deg) saturate(1.18)',
    ringGlow: 'rgba(253, 186, 116, 0.38)',
  },
  5: {
    name: 'Lala',
    treatName: 'Bánh Quy',
    hueFilter: 'hue-rotate(220deg) saturate(1.15)',
    ringGlow: 'rgba(249, 168, 212, 0.38)',
  },
};

export interface PhonicsMonsterCharacterProps {
  stage?: number;
  mood: MonsterMood;
  speechText: string;
  gazeOffset?: { x: number; y: number };
  isDropHighlighted?: boolean;
  isLargeBoard?: boolean;
}

const DEFAULT_SPEECH: Record<MonsterMood, string> = {
  hungry: "I'm hungry!",
  open_wide: 'Ooh, feed me!',
  chewing: 'Nom, nom, nom!',
  happy: 'Yummy! Thank you!',
  oops: 'Oops! Try again!',
};

const MOOD_SPRITE_SRC: Record<MonsterMood, string> = {
  hungry: '/phonics/monster/monster-hungry.png',
  open_wide: '/phonics/monster/monster-hungry.png',
  chewing: '/phonics/monster/monster-chewing.png',
  happy: '/phonics/monster/monster-happy.png',
  oops: '/phonics/monster/monster-oops.png',
};

/**
 * Unobstructed 3D Pixar-Clay Phonics Monster with 4 cohesive sprites,
 * squishy Framer Motion physics, drop-target glow, and comic speech bubble.
 */
export function PhonicsMonsterCharacter({
  stage = 1,
  mood,
  speechText,
  gazeOffset = { x: 0, y: 0 },
  isDropHighlighted = false,
  isLargeBoard = false,
}: PhonicsMonsterCharacterProps) {
  const theme = MONSTER_STAGE_THEMES[stage] || MONSTER_STAGE_THEMES[1];
  const isMouthOpen = mood === 'hungry' || mood === 'open_wide';
  const bubbleText = speechText || DEFAULT_SPEECH[mood];
  const spriteSrc = MOOD_SPRITE_SRC[mood];

  const tiltDeg = Math.max(-4.5, Math.min(4.5, gazeOffset.x * 0.75));

  const bodyAnimation =
    mood === 'chewing'
      ? {
          scaleY: [1, 0.91, 1.07, 0.93, 1],
          scaleX: [1, 1.08, 0.95, 1.06, 1],
          y: [0, 7, -5, 4, 0],
        }
      : mood === 'happy'
      ? { y: [0, -20, 0, -10, 0], scale: [1, 1.06, 1, 1.02, 1] }
      : mood === 'oops'
      ? { x: [0, -12, 12, -8, 6, 0], rotate: [0, -4, 4, -2, 1, 0] }
      : mood === 'open_wide'
      ? { scale: 1.06, y: -5, rotate: tiltDeg }
      : { y: [0, -6, 0], scaleY: [1, 1.018, 1], rotate: tiltDeg };

  const bodyTransition =
    mood === 'hungry'
      ? { duration: 2.5, repeat: Infinity, ease: 'easeInOut' as const }
      : mood === 'chewing'
      ? { duration: 0.38, repeat: Infinity, ease: 'easeInOut' as const }
      : mood === 'happy'
      ? { duration: 0.9, ease: 'easeOut' as const }
      : mood === 'oops'
      ? { duration: 0.5, ease: 'easeInOut' as const }
      : { type: 'spring' as const, stiffness: 320, damping: 18 };

  const containerSizeClass = isLargeBoard
    ? 'w-[290px] h-[290px] sm:w-[410px] sm:h-[410px] md:w-[470px] md:h-[470px]'
    : 'w-[260px] h-[260px] sm:w-[375px] sm:h-[375px] md:w-[435px] md:h-[435px]';

  return (
    <div className={`relative flex items-center justify-center select-none ${containerSizeClass}`}>
      {/* Soft Stage Floor Shadow Under Monster's Feet */}
      <motion.div
        animate={
          mood === 'happy'
            ? { scaleX: [1, 0.78, 1, 0.86, 1], opacity: [0.34, 0.18, 0.34, 0.22, 0.34] }
            : { scaleX: 1, opacity: 0.34 }
        }
        className="pointer-events-none absolute bottom-[3%] left-1/2 -translate-x-1/2 w-[56%] h-6 rounded-full bg-slate-950/45 blur-md"
      />

      {/* Comic Speech Bubble (Top-Left of Monster Head) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${mood}-${bubbleText}`}
          initial={{ scale: 0.78, opacity: 0, y: 8 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          className="pointer-events-none absolute top-[2%] -left-4 sm:-left-12 z-30"
        >
          <div
            className={`relative px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-2xl border-2 font-fredoka font-black text-xs sm:text-base shadow-[0_8px_20px_rgba(15,23,42,0.16)] whitespace-nowrap ${
              mood === 'happy'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : mood === 'oops'
                ? 'bg-rose-50 border-rose-300 text-rose-700'
                : mood === 'chewing'
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-white border-sky-100 text-slate-800'
            }`}
          >
            {bubbleText}
            <span
              className={`absolute -bottom-2 right-5 w-3.5 h-3.5 rotate-45 border-r-2 border-b-2 ${
                mood === 'happy'
                  ? 'bg-emerald-50 border-emerald-300'
                  : mood === 'oops'
                  ? 'bg-rose-50 border-rose-300'
                  : mood === 'chewing'
                  ? 'bg-amber-50 border-amber-300'
                  : 'bg-white border-sky-100'
              }`}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Main Unobstructed 3D Clay Monster Sprite */}
      <motion.div
        animate={bodyAnimation}
        transition={bodyTransition}
        className="relative w-full h-full flex items-center justify-center"
      >
        <Image
          src={spriteSrc}
          alt={`${theme.name} Monster (${mood})`}
          width={680}
          height={680}
          priority
          unoptimized
          style={{
            filter: `${
              theme.hueFilter !== 'none' ? theme.hueFilter + ' ' : ''
            }drop-shadow(0 14px 22px rgba(15, 23, 42, 0.24))`,
          }}
          className="w-full h-full object-contain pointer-events-none select-none"
        />

        {/* Golden Mouth Drop-Target Ring Only While Dragging Cookie Over Mouth */}
        {isMouthOpen && isDropHighlighted && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0, x: '-50%', y: '-50%' }}
            animate={{ scale: 1.08, opacity: 1, x: '-50%', y: '-50%' }}
            style={{ top: '50%', left: '50%' }}
            className="pointer-events-none absolute z-20 w-[34%] h-[21%] rounded-full border-4 border-amber-300 bg-amber-300/15 shadow-[0_0_26px_rgba(253,224,71,0.9)]"
          />
        )}

        {/* Celebratory Sparkles when Happy */}
        <AnimatePresence>
          {mood === 'happy' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1.08 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-30"
            >
              <span className="absolute top-[8%] right-[10%] text-2xl sm:text-3xl animate-bounce">
                ✨
              </span>
              <span className="absolute top-[20%] left-[8%] text-xl sm:text-2xl animate-pulse">
                ⭐
              </span>
              <span className="absolute bottom-[24%] right-[8%] text-xl sm:text-2xl animate-bounce">
                🌟
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
