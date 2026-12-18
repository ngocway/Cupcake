'use client';

import React from 'react';
import Image from 'next/image';
import { Volume2, Zap } from 'lucide-react';
import type { AdventureGameId } from '@/lib/phonics-adventure';

interface PreviewProps {
  gameId: AdventureGameId;
}

const BUNTING_COLORS = ['#fb7185', '#fbbf24', '#34d399', '#a78bfa', '#fb923c', '#f472b6'];

const PREVIEW_KEYFRAMES_CSS = `
/* 1. BIRDS BLENDING (4.8s GPU Loop) */
@keyframes adv-bird-1 {
  0% { transform: translate3d(-135px, -110px, 0) scale(0.75) rotate(-14deg); opacity: 0; }
  4% { opacity: 1; }
  18% { transform: translate3d(0px, 0px, 0) scale(1) rotate(0deg); opacity: 1; }
  52% { transform: translate3d(0px, 0px, 0) scale(1) rotate(0deg); opacity: 1; }
  62% { transform: translate3d(38px, 6px, 0) scale(1.04) rotate(0deg); opacity: 1; }
  70% { transform: translate3d(38px, 0px, 0) scale(1.06) rotate(0deg); opacity: 1; }
  76% { transform: translate3d(38px, 6px, 0) scale(1.04) rotate(0deg); opacity: 1; }
  82% { transform: translate3d(38px, 0px, 0) scale(1.06) rotate(0deg); opacity: 1; }
  90% { transform: translate3d(38px, 6px, 0) scale(1); opacity: 1; }
  97%, 100% { transform: translate3d(38px, 6px, 0) scale(0.95); opacity: 0; }
}
@keyframes adv-bird-2 {
  0%, 16% { transform: translate3d(-155px, -115px, 0) scale(0.75) rotate(-14deg); opacity: 0; }
  20% { opacity: 1; }
  34% { transform: translate3d(0px, 0px, 0) scale(1) rotate(0deg); opacity: 1; }
  52% { transform: translate3d(0px, 0px, 0) scale(1) rotate(0deg); opacity: 1; }
  62% { transform: translate3d(0px, 8px, 0) scale(1.05) rotate(0deg); opacity: 1; }
  70% { transform: translate3d(0px, 1px, 0) scale(1.07) rotate(0deg); opacity: 1; }
  76% { transform: translate3d(0px, 8px, 0) scale(1.05) rotate(0deg); opacity: 1; }
  82% { transform: translate3d(0px, 1px, 0) scale(1.07) rotate(0deg); opacity: 1; }
  90% { transform: translate3d(0px, 8px, 0) scale(1.02); opacity: 1; }
  97%, 100% { transform: translate3d(0px, 8px, 0) scale(0.95); opacity: 0; }
}
@keyframes adv-bird-3 {
  0%, 32% { transform: translate3d(-175px, -115px, 0) scale(0.75) rotate(-14deg); opacity: 0; }
  36% { opacity: 1; }
  50% { transform: translate3d(0px, 0px, 0) scale(1) rotate(0deg); opacity: 1; }
  54% { transform: translate3d(0px, 0px, 0) scale(1) rotate(0deg); opacity: 1; }
  62% { transform: translate3d(-38px, 6px, 0) scale(1.04) rotate(0deg); opacity: 1; }
  70% { transform: translate3d(-38px, 0px, 0) scale(1.06) rotate(0deg); opacity: 1; }
  76% { transform: translate3d(-38px, 6px, 0) scale(1.04) rotate(0deg); opacity: 1; }
  82% { transform: translate3d(-38px, 0px, 0) scale(1.06) rotate(0deg); opacity: 1; }
  90% { transform: translate3d(-38px, 6px, 0) scale(1); opacity: 1; }
  97%, 100% { transform: translate3d(-38px, 6px, 0) scale(0.95); opacity: 0; }
}
@keyframes adv-bird-fly-b1 { 0%, 17% { opacity: 1; } 18%, 100% { opacity: 0; } }
@keyframes adv-bird-perch-b1 { 0%, 17% { opacity: 0; } 18%, 61% { opacity: 1; } 62%, 100% { opacity: 0; } }
@keyframes adv-bird-sing-b1 { 0%, 61% { opacity: 0; } 62%, 100% { opacity: 1; } }

@keyframes adv-bird-fly-b2 { 0%, 33% { opacity: 1; } 34%, 100% { opacity: 0; } }
@keyframes adv-bird-perch-b2 { 0%, 33% { opacity: 0; } 34%, 61% { opacity: 1; } 62%, 100% { opacity: 0; } }
@keyframes adv-bird-sing-b2 { 0%, 61% { opacity: 0; } 62%, 100% { opacity: 1; } }

@keyframes adv-bird-fly-b3 { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes adv-bird-perch-b3 { 0%, 49% { opacity: 0; } 50%, 61% { opacity: 1; } 62%, 100% { opacity: 0; } }
@keyframes adv-bird-sing-b3 { 0%, 61% { opacity: 0; } 62%, 100% { opacity: 1; } }

@keyframes adv-bird-reward {
  0%, 64% { transform: translate3d(-50%, 12px, 0) scale(0.65); opacity: 0; }
  72% { transform: translate3d(-50%, 0px, 0) scale(1.05); opacity: 1; }
  76%, 90% { transform: translate3d(-50%, 0px, 0) scale(1); opacity: 1; }
  97%, 100% { transform: translate3d(-50%, -6px, 0) scale(0.88); opacity: 0; }
}

/* 2. HAMMER SMASH (4.8s GPU Loop) */
@keyframes adv-hammer-swing {
  0% { transform: translate3d(38px, -16px, 0) rotate(12deg); opacity: 0; }
  6% { transform: translate3d(38px, -16px, 0) rotate(14deg); opacity: 1; }
  12% { transform: translate3d(26px, -24px, 0) rotate(24deg); opacity: 1; }
  17% { transform: translate3d(20px, -2px, 0) rotate(-54deg); opacity: 1; }
  23% { transform: translate3d(34px, -20px, 0) rotate(16deg); opacity: 1; }
  32% { transform: translate3d(26px, -24px, 0) rotate(24deg); opacity: 1; }
  37% { transform: translate3d(20px, -2px, 0) rotate(-54deg); opacity: 1; }
  44% { transform: translate3d(34px, -20px, 0) rotate(20deg); opacity: 1; }
  52% { transform: translate3d(26px, -26px, 0) rotate(28deg); opacity: 1; }
  57% { transform: translate3d(18px, 2px, 0) rotate(-60deg); opacity: 1; }
  66% { transform: translate3d(44px, -28px, 0) rotate(14deg); opacity: 0.3; }
  90% { transform: translate3d(44px, -28px, 0) rotate(14deg); opacity: 0.2; }
  97%, 100% { transform: translate3d(38px, -16px, 0) rotate(12deg); opacity: 0; }
}
@keyframes adv-rock-shake {
  0%, 15% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
  17% { transform: translate3d(-6px, 2px, 0) scale(0.95); opacity: 1; }
  20% { transform: translate3d(5px, -1px, 0) scale(1.02); opacity: 1; }
  23%, 35% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
  37% { transform: translate3d(-6px, 2px, 0) scale(0.95); opacity: 1; }
  40% { transform: translate3d(5px, -1px, 0) scale(1.02); opacity: 1; }
  43%, 55% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
  57% { transform: translate3d(0, 0, 0) scale(1.12); opacity: 1; }
  62%, 100% { transform: translate3d(0, 0, 0) scale(0.35); opacity: 0; }
}
@keyframes adv-rock-layer-0 { 0%, 17% { opacity: 1; } 18%, 100% { opacity: 0; } }
@keyframes adv-rock-layer-1 { 0%, 17% { opacity: 0; } 18%, 37% { opacity: 1; } 38%, 100% { opacity: 0; } }
@keyframes adv-rock-layer-2 { 0%, 37% { opacity: 0; } 38%, 100% { opacity: 1; } }
@keyframes adv-hammer-reward {
  0%, 57% { transform: translate3d(0, 12px, 0) scale(0.55); opacity: 0; }
  65% { transform: translate3d(0, -4px, 0) scale(1.06); opacity: 1; }
  70%, 90% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
  97%, 100% { transform: translate3d(0, 6px, 0) scale(0.88); opacity: 0; }
}

/* 3. CAR TRACING (4.8s GPU Loop with SVG stroke + CSS offset-path) */
@keyframes adv-car-path-draw {
  0% { stroke-dashoffset: 480; opacity: 0.25; }
  6% { stroke-dashoffset: 480; opacity: 0.95; }
  30% { stroke-dashoffset: 0; opacity: 0.95; }
  90% { stroke-dashoffset: 0; opacity: 0.95; }
  97%, 100% { stroke-dashoffset: 0; opacity: 0; }
}
@keyframes adv-car-drive {
  0% { offset-distance: 0%; opacity: 0; transform: scale(0.9); }
  6% { offset-distance: 0%; opacity: 1; transform: scale(1); }
  28% { offset-distance: 0%; opacity: 1; transform: scale(1); }
  76% { offset-distance: 100%; opacity: 1; transform: scale(1); }
  90% { offset-distance: 100%; opacity: 1; transform: scale(1); }
  97%, 100% { offset-distance: 100%; opacity: 0; transform: scale(0.9); }
}
@keyframes adv-car-tile-c {
  0%, 40% { transform: translate3d(-50%, -50%, 0) scale(1); background: #ffffff; border-color: #38bdf8; }
  43% { transform: translate3d(-50%, -50%, 0) scale(1.2); background: #fde047; border-color: #f59e0b; }
  48%, 90% { transform: translate3d(-50%, -50%, 0) scale(1.06); background: #fde047; border-color: #f59e0b; }
  97%, 100% { transform: translate3d(-50%, -50%, 0) scale(1); background: #ffffff; border-color: #38bdf8; }
}
@keyframes adv-car-tile-a {
  0%, 54% { transform: translate3d(-50%, -50%, 0) scale(1); background: #f5f3ff; border-color: #a78bfa; }
  57% { transform: translate3d(-50%, -50%, 0) scale(1.2); background: #fde047; border-color: #f59e0b; }
  62%, 90% { transform: translate3d(-50%, -50%, 0) scale(1.06); background: #fde047; border-color: #f59e0b; }
  97%, 100% { transform: translate3d(-50%, -50%, 0) scale(1); background: #f5f3ff; border-color: #a78bfa; }
}
@keyframes adv-car-tile-t {
  0%, 66% { transform: translate3d(-50%, -50%, 0) scale(1); background: #ffffff; border-color: #38bdf8; }
  69% { transform: translate3d(-50%, -50%, 0) scale(1.2); background: #fde047; border-color: #f59e0b; }
  74%, 90% { transform: translate3d(-50%, -50%, 0) scale(1.06); background: #fde047; border-color: #f59e0b; }
  97%, 100% { transform: translate3d(-50%, -50%, 0) scale(1); background: #ffffff; border-color: #38bdf8; }
}
@keyframes adv-car-flag {
  0%, 74% { transform: translate3d(-50%, -50%, 0) scale(1); }
  79% { transform: translate3d(-50%, -50%, 0) scale(1.28) rotate(-8deg); }
  85%, 100% { transform: translate3d(-50%, -50%, 0) scale(1.08) rotate(0deg); }
}

/* 4. MONSTER MOMO (4.8s GPU Loop) */
@keyframes adv-cookie-fly {
  0% { transform: translate3d(0px, 0px, 0) scale(0.85) rotate(0deg); opacity: 0; }
  8% { transform: translate3d(0px, 0px, 0) scale(1) rotate(0deg); opacity: 1; }
  18% { transform: translate3d(-6px, -10px, 0) scale(1.1) rotate(-6deg); opacity: 1; }
  32% { transform: translate3d(-85px, -36px, 0) scale(1.12) rotate(-14deg); opacity: 1; }
  44% { transform: translate3d(-155px, 6px, 0) scale(0.45) rotate(-24deg); opacity: 0; }
  100% { transform: translate3d(-155px, 6px, 0) scale(0.45); opacity: 0; }
}
@keyframes adv-momo-bounce {
  0%, 42% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
  48% { transform: translate3d(0, 2px, 0) scale(1.08, 0.93); opacity: 1; }
  54% { transform: translate3d(0, -2px, 0) scale(0.95, 1.06); opacity: 1; }
  60% { transform: translate3d(0, 2px, 0) scale(1.06, 0.95); opacity: 1; }
  68% { transform: translate3d(0, -10px, 0) scale(1.06); opacity: 1; }
  74% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
  80% { transform: translate3d(0, -8px, 0) scale(1.05); opacity: 1; }
  90% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
  97%, 100% { transform: translate3d(0, 0, 0) scale(0.95); opacity: 0; }
}
@keyframes adv-momo-hungry { 0%, 43% { opacity: 1; } 44%, 100% { opacity: 0; } }
@keyframes adv-momo-chew { 0%, 43% { opacity: 0; } 44%, 65% { opacity: 1; } 66%, 100% { opacity: 0; } }
@keyframes adv-momo-happy { 0%, 65% { opacity: 0; } 66%, 100% { opacity: 1; } }
@keyframes adv-momo-stars {
  0%, 65% { transform: translate3d(0, 12px, 0) scale(0.5); opacity: 0; }
  74% { transform: translate3d(0, -6px, 0) scale(1.1); opacity: 1; }
  90% { transform: translate3d(0, -12px, 0) scale(1); opacity: 1; }
  97%, 100% { transform: translate3d(0, -16px, 0) scale(0.8); opacity: 0; }
}

/* 5. CRYSTAL BUBBLES (4.8s GPU Loop) */
@keyframes adv-bubble-c {
  0% { transform: translate3d(-50%, -50%, 0) scale(0.85); opacity: 0; }
  8% { transform: translate3d(-50%, -50%, 0) scale(1); opacity: 1; }
  18% { transform: translate3d(-50%, calc(-50% - 6px), 0) scale(1.22); opacity: 1; }
  28% { transform: translate3d(-50%, -50%, 0) scale(1); opacity: 1; }
  50% { transform: translate3d(-50%, -50%, 0) scale(1); opacity: 1; }
  62% { transform: translate3d(calc(-50% + 40px), -50%, 0) scale(1.06); opacity: 1; }
  90% { transform: translate3d(calc(-50% + 40px), calc(-50% - 3px), 0) scale(1.04); opacity: 1; }
  97%, 100% { transform: translate3d(calc(-50% + 40px), -50%, 0) scale(0.85); opacity: 0; }
}
@keyframes adv-bubble-a {
  0% { transform: translate3d(-50%, -50%, 0) scale(0.85); opacity: 0; }
  8% { transform: translate3d(-50%, -50%, 0) scale(1); opacity: 1; }
  26% { transform: translate3d(-50%, -50%, 0) scale(1); opacity: 1; }
  34% { transform: translate3d(-50%, calc(-50% - 6px), 0) scale(1.22); opacity: 1; }
  44% { transform: translate3d(-50%, -50%, 0) scale(1); opacity: 1; }
  62% { transform: translate3d(-50%, calc(-50% + 4px), 0) scale(1.06); opacity: 1; }
  90% { transform: translate3d(-50%, calc(-50% + 1px), 0) scale(1.04); opacity: 1; }
  97%, 100% { transform: translate3d(-50%, -50%, 0) scale(0.85); opacity: 0; }
}
@keyframes adv-bubble-t {
  0% { transform: translate3d(-50%, -50%, 0) scale(0.85); opacity: 0; }
  8% { transform: translate3d(-50%, -50%, 0) scale(1); opacity: 1; }
  40% { transform: translate3d(-50%, -50%, 0) scale(1); opacity: 1; }
  48% { transform: translate3d(-50%, calc(-50% - 6px), 0) scale(1.22); opacity: 1; }
  62% { transform: translate3d(calc(-50% - 40px), -50%, 0) scale(1.06); opacity: 1; }
  90% { transform: translate3d(calc(-50% - 40px), calc(-50% - 3px), 0) scale(1.04); opacity: 1; }
  97%, 100% { transform: translate3d(calc(-50% - 40px), -50%, 0) scale(0.85); opacity: 0; }
}
@keyframes adv-bubble-reward {
  0%, 60% { transform: translate3d(-50%, 10px, 0) scale(0.6); opacity: 0; }
  68% { transform: translate3d(-50%, 0px, 0) scale(1.08); opacity: 1; }
  74%, 90% { transform: translate3d(-50%, 0px, 0) scale(1); opacity: 1; }
  97%, 100% { transform: translate3d(-50%, -6px, 0) scale(0.85); opacity: 0; }
}

/* 6. REFLEX HUNT (4.8s GPU Loop) */
@keyframes adv-reflex-wave {
  0% { transform: scale(1); opacity: 0.65; }
  32% { transform: scale(1.9); opacity: 0; }
  40% { transform: scale(1); opacity: 0.65; }
  72% { transform: scale(1.9); opacity: 0; }
  100% { transform: scale(1); opacity: 0; }
}
@keyframes adv-reflex-hand {
  0%, 26% { transform: translate3d(38px, 34px, 0) scale(0.95); opacity: 0; }
  36% { transform: translate3d(14px, 12px, 0) scale(1); opacity: 1; }
  48% { transform: translate3d(0px, 0px, 0) scale(1); opacity: 1; }
  54% { transform: translate3d(0px, 4px, 0) scale(0.84); opacity: 1; }
  64% { transform: translate3d(0px, 0px, 0) scale(1); opacity: 0.9; }
  74%, 100% { transform: translate3d(10px, 14px, 0) scale(0.9); opacity: 0; }
}
@keyframes adv-reflex-winner {
  0%, 52% { transform: translate3d(0, 0, 0) scale(1); background: rgba(255,255,255,0.95); border-color: #bae6fd; }
  56% { transform: translate3d(0, -6px, 0) scale(1.13); background: #d1fae5; border-color: #10b981; }
  64%, 90% { transform: translate3d(0, -4px, 0) scale(1.08); background: #d1fae5; border-color: #10b981; }
  97%, 100% { transform: translate3d(0, 0, 0) scale(1); background: rgba(255,255,255,0.95); border-color: #bae6fd; }
}
@keyframes adv-reflex-zap {
  0%, 53% { transform: scale(0) rotate(-25deg); opacity: 0; }
  60% { transform: scale(1.2) rotate(8deg); opacity: 1; }
  68%, 90% { transform: scale(1) rotate(0deg); opacity: 1; }
  97%, 100% { transform: scale(0.5); opacity: 0; }
}
`;

function BirdsPreview() {
  const birds = [
    {
      letter: 'c',
      left: '26%',
      bottom: '28%',
      anim: 'adv-bird-1 4.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      flyAnim: 'adv-bird-fly-b1 4.8s steps(1) infinite',
      perchAnim: 'adv-bird-perch-b1 4.8s steps(1) infinite',
      singAnim: 'adv-bird-sing-b1 4.8s steps(1) infinite',
      flyingSrc: '/phonics/birds/bird-onset-flying.png',
      perchedSrc: '/phonics/birds/bird-onset-perched.png',
      singingSrc: '/phonics/birds/bird-onset-singing.png',
      badgeBg: 'bg-sky-500',
    },
    {
      letter: 'a',
      left: '50%',
      bottom: '24%',
      anim: 'adv-bird-2 4.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      flyAnim: 'adv-bird-fly-b2 4.8s steps(1) infinite',
      perchAnim: 'adv-bird-perch-b2 4.8s steps(1) infinite',
      singAnim: 'adv-bird-sing-b2 4.8s steps(1) infinite',
      flyingSrc: '/phonics/birds/bird-vowel-flying.png',
      perchedSrc: '/phonics/birds/bird-vowel-perched.png',
      singingSrc: '/phonics/birds/bird-vowel-singing.png',
      badgeBg: 'bg-violet-500',
    },
    {
      letter: 't',
      left: '74%',
      bottom: '28%',
      anim: 'adv-bird-3 4.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      flyAnim: 'adv-bird-fly-b3 4.8s steps(1) infinite',
      perchAnim: 'adv-bird-perch-b3 4.8s steps(1) infinite',
      singAnim: 'adv-bird-sing-b3 4.8s steps(1) infinite',
      flyingSrc: '/phonics/birds/bird-coda-flying.png',
      perchedSrc: '/phonics/birds/bird-coda-perched.png',
      singingSrc: '/phonics/birds/bird-coda-singing.png',
      badgeBg: 'bg-amber-500',
    },
  ];

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#1796ec] via-[#34b3fc] to-[#7dd3fc] overflow-hidden">
      <div className="absolute top-4 left-5 w-16 h-6 rounded-full bg-white/80" />
      <div className="absolute top-6 right-6 w-20 h-7 rounded-full bg-white/75" />

      {/* Top mini word reward pop */}
      <div
        style={{ animation: 'adv-bird-reward 4.8s ease-out infinite' }}
        className="absolute top-4 left-1/2 z-20 px-4 py-1.5 rounded-2xl bg-white/95 border-2 border-amber-300 shadow-md flex items-center gap-2 will-change-transform"
      >
        <span className="text-xl">🐱</span>
        <span className="font-fredoka font-black text-lg text-slate-900 tracking-wide">cat</span>
        <span className="text-sm">🎵</span>
      </div>

      {/* Sagging power wire + bunting flags */}
      <svg
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-3 w-full h-28 pointer-events-none"
      >
        {Array.from({ length: 14 }).map((_, i) => {
          const t = 0.05 + (i / 13) * 0.9;
          const x = t * 400;
          const sag = 4 * t * (1 - t) * 32;
          const y = 38 + sag;
          return (
            <polygon
              key={i}
              points={`${x - 7},${y} ${x + 7},${y} ${x},${y + 13}`}
              fill={BUNTING_COLORS[i % BUNTING_COLORS.length]}
            />
          );
        })}
        <path
          d="M -10,38 Q 200,100 410,38"
          fill="none"
          stroke="#0f172a"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Stacked preloaded GPU-animated 3D Birds */}
      {birds.map((b) => (
        <div
          key={b.letter}
          style={{ left: b.left, bottom: b.bottom }}
          className="absolute -translate-x-1/2 z-10 pointer-events-none"
        >
          <div style={{ animation: b.anim }} className="relative w-20 h-20 sm:w-22 sm:h-22 will-change-transform">
            <Image
              src={b.flyingSrc}
              alt={`${b.letter} flying`}
              fill
              sizes="88px"
              style={{ animation: b.flyAnim }}
              className="object-contain drop-shadow-md"
            />
            <Image
              src={b.perchedSrc}
              alt={`${b.letter} perched`}
              fill
              sizes="88px"
              style={{ animation: b.perchAnim }}
              className="object-contain drop-shadow-md"
            />
            <Image
              src={b.singingSrc}
              alt={`${b.letter} singing`}
              fill
              sizes="88px"
              style={{ animation: b.singAnim }}
              className="object-contain drop-shadow-md"
            />
            <span
              className={`absolute bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full ${b.badgeBg} text-white font-fredoka font-black text-xs border border-white shadow-sm leading-none`}
            >
              {b.letter}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function HammerPreview() {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#54b3f7] via-[#9fd7fd] to-[#f4bd7b] overflow-hidden flex items-center justify-center">
      {/* Desert canyon horizon */}
      <svg
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-24 pointer-events-none"
      >
        <path
          d="M0,75 L70,40 L140,40 L185,72 L280,72 L335,38 L400,62 L400,120 L0,120 Z"
          fill="#df8857"
          fillOpacity="0.6"
        />
        <path d="M0,90 Q 200,68 400,86 L400,120 L0,120 Z" fill="#d48c46" />
      </svg>

      <div className="relative z-10 flex items-center justify-center w-44 h-40">
        {/* Stacked preloaded Rock layers */}
        <div
          style={{ animation: 'adv-rock-shake 4.8s ease-out infinite' }}
          className="relative w-32 h-32 will-change-transform"
        >
          <Image
            src="/phonics/hammer/rock-intact.png"
            alt="Intact boulder"
            fill
            sizes="128px"
            style={{ animation: 'adv-rock-layer-0 4.8s steps(1) infinite' }}
            className="object-contain drop-shadow-xl"
          />
          <Image
            src="/phonics/hammer/rock-crack1.png"
            alt="Cracked boulder 1"
            fill
            sizes="128px"
            style={{ animation: 'adv-rock-layer-1 4.8s steps(1) infinite' }}
            className="object-contain drop-shadow-xl"
          />
          <Image
            src="/phonics/hammer/rock-crack2.png"
            alt="Cracked boulder 2"
            fill
            sizes="128px"
            style={{ animation: 'adv-rock-layer-2 4.8s steps(1) infinite' }}
            className="object-contain drop-shadow-xl"
          />
        </div>

        {/* Smashed Reward Card + Letter Tiles */}
        <div
          style={{ animation: 'adv-hammer-reward 4.8s cubic-bezier(0.22, 1, 0.36, 1) infinite' }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 pointer-events-none will-change-transform"
        >
          <div className="px-4 py-2 rounded-2xl bg-white/95 border-3 border-amber-300 shadow-lg flex items-center gap-2">
            <span className="text-3xl">🐱</span>
            <span className="font-fredoka font-black text-2xl text-slate-900">cat</span>
            <span className="text-lg">✨</span>
          </div>
          <div className="flex items-center gap-1.5">
            {[
              { l: 'c', cls: 'border-sky-400 text-sky-900' },
              { l: 'a', cls: 'border-violet-400 text-violet-800 bg-violet-50' },
              { l: 't', cls: 'border-sky-400 text-sky-900' },
            ].map((tile) => (
              <span
                key={tile.l}
                className={`w-9 h-9 rounded-xl bg-white border-2 border-b-4 font-fredoka font-black text-lg flex items-center justify-center shadow-sm ${tile.cls}`}
              >
                {tile.l}
              </span>
            ))}
          </div>
        </div>

        {/* Toy Hammer */}
        <div
          style={{ animation: 'adv-hammer-swing 4.8s ease-in-out infinite' }}
          className="absolute right-1 top-1 w-20 h-20 pointer-events-none origin-bottom-right will-change-transform"
        >
          <Image
            src="/phonics/hammer/hammer-3d.png"
            alt="Toy Hammer"
            fill
            sizes="80px"
            className="object-contain drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}

const CAR_TRACK_SVG_PATH =
  'M 42,126 C 85,126 88,68 122,68 C 156,68 156,158 190,158 C 224,158 224,68 258,68 C 284,68 286,116 302,116';

function CarPreview() {
  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{
        backgroundColor: '#3ea935',
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    >
      {/* Fixed 340x220 Logical Track Coordinate Box -> exact 1:1 SVG + CSS offset-path */}
      <div className="relative w-[340px] h-[220px] shrink-0">
        <svg
          viewBox="0 0 340 220"
          className="absolute inset-0 w-[340px] h-[220px] pointer-events-none"
        >
          <path
            d={CAR_TRACK_SVG_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="6"
            strokeDasharray="8 7"
            strokeLinecap="round"
          />
          <path
            d={CAR_TRACK_SVG_PATH}
            fill="none"
            stroke="#fde047"
            strokeWidth="5.5"
            strokeDasharray="480"
            strokeLinecap="round"
            style={{ animation: 'adv-car-path-draw 4.8s ease-in-out infinite' }}
          />
        </svg>

        {/* Letter Checkpoints matching exact curve control knots */}
        <div
          style={{
            left: '122px',
            top: '68px',
            animation: 'adv-car-tile-c 4.8s ease-out infinite',
          }}
          className="absolute z-10 w-10 h-10 rounded-xl font-fredoka font-black text-xl text-sky-900 flex items-center justify-center border-2 border-b-4 shadow-md will-change-transform"
        >
          c
        </div>

        <div
          style={{
            left: '190px',
            top: '158px',
            animation: 'adv-car-tile-a 4.8s ease-out infinite',
          }}
          className="absolute z-10 w-10 h-10 rounded-xl font-fredoka font-black text-xl text-violet-800 flex items-center justify-center border-2 border-b-4 shadow-md will-change-transform"
        >
          a
        </div>

        <div
          style={{
            left: '258px',
            top: '68px',
            animation: 'adv-car-tile-t 4.8s ease-out infinite',
          }}
          className="absolute z-10 w-10 h-10 rounded-xl font-fredoka font-black text-xl text-sky-900 flex items-center justify-center border-2 border-b-4 shadow-md will-change-transform"
        >
          t
        </div>

        {/* Finish Flag */}
        <div
          style={{
            left: '302px',
            top: '116px',
            animation: 'adv-car-flag 4.8s ease-out infinite',
          }}
          className="absolute z-10 w-10 h-10 rounded-full bg-white border-2 border-slate-800 shadow-md flex items-center justify-center text-lg will-change-transform"
        >
          🏁
        </div>

        {/* Smooth 60fps Car driving along exact Bezier path */}
        <div
          style={{
            offsetPath: `path('${CAR_TRACK_SVG_PATH}')`,
            offsetRotate: 'auto',
            animation: 'adv-car-drive 4.8s cubic-bezier(0.37, 0, 0.63, 1) infinite',
          }}
          className="absolute top-0 left-0 z-20 w-14 h-10 pointer-events-none will-change-transform"
        >
          <Image
            src="/phonics/car/toy-car-topdown.png"
            alt="3D Toy Car"
            fill
            sizes="56px"
            className="object-contain drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}

function MonsterPreview() {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#0ea5e9] via-[#38bdf8] to-[#86efac] overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-emerald-500/70 to-emerald-300/20" />

      {/* Target Sound Bubble */}
      <div className="absolute top-3 left-4 z-20 px-3 py-1 rounded-2xl bg-white/95 border-2 border-violet-300 shadow-sm flex items-center gap-1.5">
        <Volume2 className="w-3.5 h-3.5 text-violet-600" />
        <span className="text-base">🐱</span>
        <span className="font-fredoka font-black text-sm text-slate-900">cat</span>
      </div>

      {/* Stacked preloaded Momo layers */}
      <div
        style={{ animation: 'adv-momo-bounce 4.8s ease-out infinite' }}
        className="absolute left-6 bottom-3 w-32 h-32 z-10 will-change-transform"
      >
        <Image
          src="/phonics/monster/monster-hungry.png"
          alt="Momo hungry"
          fill
          sizes="128px"
          style={{ animation: 'adv-momo-hungry 4.8s steps(1) infinite' }}
          className="object-contain drop-shadow-xl"
        />
        <Image
          src="/phonics/monster/monster-chewing.png"
          alt="Momo chewing"
          fill
          sizes="128px"
          style={{ animation: 'adv-momo-chew 4.8s steps(1) infinite' }}
          className="object-contain drop-shadow-xl"
        />
        <Image
          src="/phonics/monster/monster-happy.png"
          alt="Momo happy"
          fill
          sizes="128px"
          style={{ animation: 'adv-momo-happy 4.8s steps(1) infinite' }}
          className="object-contain drop-shadow-xl"
        />
      </div>

      {/* Cookie Tray on Right */}
      <div className="absolute right-5 bottom-6 flex flex-col gap-2 z-10">
        {['dog', 'pig'].map((w) => (
          <div key={w} className="relative w-12 h-12 flex items-center justify-center opacity-85">
            <Image
              src="/phonics/monster/cookie-token.png"
              alt={w}
              fill
              sizes="48px"
              className="object-contain drop-shadow"
            />
            <span className="relative z-10 font-fredoka font-black text-xs text-amber-950 bg-white/80 px-1.5 rounded-full">
              {w}
            </span>
          </div>
        ))}
      </div>

      {/* Flying Cookie ("cat") */}
      <div
        style={{ animation: 'adv-cookie-fly 4.8s cubic-bezier(0.22, 1, 0.36, 1) infinite' }}
        className="absolute right-16 bottom-16 w-14 h-14 z-20 flex items-center justify-center pointer-events-none will-change-transform"
      >
        <Image
          src="/phonics/monster/cookie-token.png"
          alt="cat cookie"
          fill
          sizes="56px"
          className="object-contain drop-shadow-lg"
        />
        <span className="relative z-10 font-fredoka font-black text-sm text-amber-950 bg-white/90 px-2 rounded-full shadow-2xs">
          cat
        </span>
      </div>

      {/* Happy stars burst */}
      <div
        style={{ animation: 'adv-momo-stars 4.8s ease-out infinite' }}
        className="absolute left-36 top-14 z-20 text-2xl pointer-events-none will-change-transform"
      >
        ⭐🍪✨
      </div>
    </div>
  );
}

function BubblesPreview() {
  const bubbles = [
    {
      letter: 'c',
      left: '26%',
      top: '56%',
      grad: 'from-sky-300 via-blue-400 to-blue-600',
      anim: 'adv-bubble-c 4.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
    },
    {
      letter: 'a',
      left: '50%',
      top: '48%',
      grad: 'from-pink-300 via-rose-400 to-rose-600',
      anim: 'adv-bubble-a 4.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
    },
    {
      letter: 't',
      left: '74%',
      top: '56%',
      grad: 'from-amber-300 via-orange-400 to-orange-500',
      anim: 'adv-bubble-t 4.8s cubic-bezier(0.22, 1, 0.36, 1) infinite',
    },
  ];

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#38bdf8] via-[#7dd3fc] to-[#e0f2fe] overflow-hidden">
      <div className="absolute top-4 right-5 w-18 h-6 rounded-full bg-white/80" />
      <div className="absolute bottom-5 left-5 w-14 h-5 rounded-full bg-white/70" />

      {/* Word Result Pop */}
      <div
        style={{ animation: 'adv-bubble-reward 4.8s ease-out infinite' }}
        className="absolute top-5 left-1/2 z-20 px-4 py-1.5 rounded-2xl bg-white/95 border-2 border-cyan-300 shadow-md flex items-center gap-2 will-change-transform"
      >
        <span className="text-xl">🐱</span>
        <span className="font-fredoka font-black text-lg text-slate-900">cat</span>
        <span>✨</span>
      </div>

      {/* Smooth 60fps Crystal Bubbles */}
      {bubbles.map((b) => (
        <div
          key={b.letter}
          style={{ left: b.left, top: b.top, animation: b.anim }}
          className="absolute z-10 pointer-events-none will-change-transform"
        >
          <div
            className={`relative w-16 h-16 rounded-full bg-gradient-to-br ${b.grad} border-3 border-white/85 shadow-[0_8px_20px_rgba(14,116,144,0.28),inset_0_4px_8px_rgba(255,255,255,0.65)] flex items-center justify-center`}
          >
            <span className="absolute top-2 left-3 w-4 h-2 rounded-full bg-white/70 rotate-[-30deg]" />
            <span className="font-fredoka font-black text-3xl text-white drop-shadow">
              {b.letter}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function ReflexPreview() {
  const choices = [
    { emoji: '🐶', word: 'dog', isTarget: false },
    { emoji: '🐱', word: 'cat', isTarget: true },
    { emoji: '☀️', word: 'sun', isTarget: false },
  ];

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#a5f3fc] via-[#e0f2fe] to-[#fef08a] overflow-hidden flex flex-col items-center justify-between py-5 px-4">
      {/* Top Speaker with GPU sound waves */}
      <div className="relative flex items-center justify-center mt-1">
        <span
          style={{ animation: 'adv-reflex-wave 4.8s ease-out infinite' }}
          className="absolute w-14 h-14 rounded-2xl bg-rose-400 will-change-transform"
        />
        <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 border-2 border-white shadow-lg flex items-center justify-center text-white">
          <Volume2 className="w-7 h-7 stroke-[2.5]" />
        </div>
      </div>

      {/* 3 Choice Treasure Cards */}
      <div className="relative z-10 grid grid-cols-3 gap-2.5 w-full max-w-[270px] mb-1">
        {choices.map((c) => (
          <div
            key={c.word}
            style={
              c.isTarget
                ? { animation: 'adv-reflex-winner 4.8s ease-out infinite' }
                : undefined
            }
            className="relative rounded-2xl py-2.5 px-2 bg-white/95 border-2 border-b-4 border-sky-200 flex flex-col items-center gap-1 shadow-sm will-change-transform"
          >
            <span className="text-2xl">{c.emoji}</span>
            <span className="font-fredoka font-black text-xs text-slate-800">{c.word}</span>

            {c.isTarget && (
              <>
                <span
                  style={{ animation: 'adv-reflex-hand 4.8s ease-in-out infinite' }}
                  className="absolute -bottom-3 -right-1 text-xl drop-shadow pointer-events-none will-change-transform"
                >
                  👆
                </span>
                <span
                  style={{ animation: 'adv-reflex-zap 4.8s ease-out infinite' }}
                  className="absolute -top-2.5 -right-2 w-6 h-6 rounded-full bg-amber-400 border border-white flex items-center justify-center shadow pointer-events-none will-change-transform"
                >
                  <Zap className="w-3.5 h-3.5 fill-slate-900 text-slate-900" />
                </span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PhonicsAdventureGamePreview({ gameId }: PreviewProps) {
  return (
    <div className="w-full h-full">
      <style jsx global>{PREVIEW_KEYFRAMES_CSS}</style>
      {gameId === 'birds' && <BirdsPreview />}
      {gameId === 'hammer' && <HammerPreview />}
      {gameId === 'car' && <CarPreview />}
      {gameId === 'monster' && <MonsterPreview />}
      {gameId === 'bubbles' && <BubblesPreview />}
      {gameId === 'reflex' && <ReflexPreview />}
    </div>
  );
}
