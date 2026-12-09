'use client';

import React from 'react';
import { motion } from 'motion/react';

export type BirdPhonicsRole = 'onset' | 'vowel' | 'coda';
export type BirdExpression =
  | 'waiting'
  | 'flying'
  | 'sleeping'
  | 'awake'
  | 'singing'
  | 'happy';

export interface BirdPalette {
  bodyLight: string;
  bodyMain: string;
  bodyDark: string;
  wingFill: string;
  strokeColor: string;
  letterColor: string;
  badgeRing: string;
}

export const BIRD_ROLE_PALETTES: Record<BirdPhonicsRole, BirdPalette> = {
  onset: {
    bodyLight: '#7dd3fc',
    bodyMain: '#0ea5e9',
    bodyDark: '#0284c7',
    wingFill: '#38bdf8',
    strokeColor: '#0c4a6e',
    letterColor: '#0369a1',
    badgeRing: '#bae6fd',
  },
  vowel: {
    bodyLight: '#e9d5ff',
    bodyMain: '#a855f7',
    bodyDark: '#7e22ce',
    wingFill: '#c084fc',
    strokeColor: '#4c1d95',
    letterColor: '#7e22ce',
    badgeRing: '#f3e8ff',
  },
  coda: {
    bodyLight: '#fde68a',
    bodyMain: '#f59e0b',
    bodyDark: '#d97706',
    wingFill: '#fbbf24',
    strokeColor: '#78350f',
    letterColor: '#b45309',
    badgeRing: '#fef3c7',
  },
};

export interface PhonicsBirdCharacterProps {
  letter: string;
  phonemeLabel?: string;
  role: BirdPhonicsRole;
  expression: BirdExpression;
  sizeClass?: string;
  showPhonemePill?: boolean;
  isHighlighted?: boolean;
}

type SpritePose = 'perched' | 'flying' | 'sleeping' | 'singing';

function resolveSpritePose(expression: BirdExpression): SpritePose {
  switch (expression) {
    case 'flying':
      return 'flying';
    case 'sleeping':
      return 'sleeping';
    case 'singing':
    case 'happy':
      return 'singing';
    case 'awake':
    case 'waiting':
    default:
      return 'perched';
  }
}

export const BIRD_SPRITE_PATHS: readonly string[] = (
  ['onset', 'vowel', 'coda'] as const
).flatMap((role) =>
  (['perched', 'flying', 'sleeping', 'singing'] as const).map(
    (pose) => `/phonics/birds/bird-${role}-${pose}.png`
  )
);

/**
 * 3D Clay Baby Phonics Bird synced visually with Momo Monster.
 * Renders crisp transparent PNG pose sprites (`perched`, `flying`, `sleeping`, `singing`)
 * in sky-blue (`onset`), lavender (`vowel`), and sunny honey-gold (`coda`)
 * with giant edge-stroked typography nestled directly on the cream clay belly.
 */
export function PhonicsBirdCharacter({
  letter,
  phonemeLabel,
  role,
  expression,
  sizeClass = 'w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44',
  showPhonemePill = false,
  isHighlighted = false,
}: PhonicsBirdCharacterProps) {
  const palette = BIRD_ROLE_PALETTES[role];
  const pose = resolveSpritePose(expression);
  const spriteSrc = `/phonics/birds/bird-${role}-${pose}.png`;

  const isFlying = expression === 'flying';
  const isSinging = expression === 'singing';
  const isSleeping = expression === 'sleeping';
  const isHappy = expression === 'happy';
  const isMultiChar = letter.length >= 2;

  return (
    <div
      className={`relative flex flex-col items-center select-none ${sizeClass}`}
      style={{ containerType: 'inline-size' }}
    >
      {/* Floating Musical Note Pop when Singing */}
      {isSinging && (
        <motion.span
          initial={{ opacity: 0, y: 10, scale: 0.5 }}
          animate={{ opacity: [0, 1, 1, 0], y: [-4, -22, -32], scale: [0.7, 1.18, 1] }}
          transition={{ duration: 0.85, repeat: Infinity, ease: 'easeOut' }}
          className="pointer-events-none absolute -top-3 right-[12%] z-20 text-lg sm:text-2xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.28)]"
          aria-hidden="true"
        >
          🎵
        </motion.span>
      )}

      {/* Peaceful Sleepy Zzz Cue */}
      {isSleeping && (
        <motion.span
          animate={{ opacity: [0.25, 0.9, 0.25], y: [0, -7, -12], x: [0, 3, 5] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-2 right-[14%] z-20 font-fredoka font-black text-xs sm:text-sm text-white drop-shadow-[0_2px_3px_rgba(12,74,110,0.55)]"
          aria-hidden="true"
        >
          z
        </motion.span>
      )}

      {/* Celebratory Sparkle Star when Happy */}
      {isHappy && (
        <motion.span
          animate={{ opacity: [0.55, 1, 0.55], y: [-2, -10, -2], rotate: [-10, 12, -10] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-3 left-[14%] z-20 text-base sm:text-xl drop-shadow-sm"
          aria-hidden="true"
        >
          ✨
        </motion.span>
      )}

      {/* Animated 3D Bird Body + Embossed Belly Letter */}
      <motion.div
        animate={
          isFlying
            ? {
                y: [0, -7, 0],
                rotate: [-4, 3, -4],
                scaleY: [1, 0.96, 1],
              }
            : isSinging
              ? {
                  y: [0, -9, -3],
                  scale: [1, 1.07, 1.04],
                }
              : isHappy
                ? {
                    y: [0, -10, 0],
                    rotate: [-3, 3, -3],
                    scale: [1, 1.04, 1],
                  }
                : isSleeping
                  ? {
                      scaleY: [1, 1.022, 1],
                      rotate: [-1.2, 1.2, -1.2],
                    }
                  : {
                      scaleY: [1, 1.016, 1],
                    }
        }
        transition={
          isFlying
            ? { duration: 0.36, repeat: Infinity, ease: 'easeInOut' }
            : isSinging
              ? { duration: 0.45, repeat: Infinity, repeatType: 'reverse', ease: 'easeOut' }
              : isHappy
                ? { duration: 0.72, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 2.3, repeat: Infinity, ease: 'easeInOut' }
        }
        style={{ transformOrigin: '50% 90%' }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={spriteSrc}
          alt={`Baby bird ${letter}`}
          draggable={false}
          className={`w-full h-full object-contain pointer-events-none transition-[filter] duration-200 ${
            isHighlighted
              ? 'drop-shadow-[0_0_16px_rgba(253,224,71,0.92)] brightness-[1.03]'
              : 'drop-shadow-[0_10px_14px_rgba(12,74,110,0.22)]'
          }`}
        />

        {/* Crisp Giant Belly Typography directly on the smooth cream belly */}
        <span
          className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 font-fredoka font-black leading-none tracking-tight ${
            isFlying ? 'left-[53%] top-[62%]' : 'left-1/2 top-[70%]'
          }`}
          style={{
            fontSize: isMultiChar
              ? letter.length >= 3
                ? '18cqw'
                : '22cqw'
              : '29cqw',
            color: palette.letterColor,
            WebkitTextStroke: '2px rgba(255,255,255,0.92)',
            paintOrder: 'stroke fill',
            textShadow: '0 2px 4px rgba(15,23,42,0.14)',
          }}
        >
          {letter}
        </span>
      </motion.div>

      {/* Optional Compact Phoneme Pill Beneath Feet */}
      {showPhonemePill && phonemeLabel && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`-mt-1 sm:-mt-1.5 z-30 px-2.5 sm:px-3 py-0.5 rounded-full border-2 font-mono font-black text-xs sm:text-sm shadow-[0_3px_8px_rgba(15,23,42,0.28)] transition-all ${
            isHighlighted
              ? 'bg-amber-300 border-white text-slate-900 scale-110 shadow-md'
              : 'bg-white border-sky-900/20 text-slate-900'
          }`}
        >
          {phonemeLabel}
        </motion.div>
      )}
    </div>
  );
}
