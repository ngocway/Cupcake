'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Play, Shuffle, Star, Volume2, Zap } from 'lucide-react';
import {
  ADVENTURE_LEVELS,
  ADVENTURE_VOWEL_LANDS,
  type AdventureGameId,
  type AdventureLevelId,
  type AdventurePhonicsPack,
  type AdventureVowelId,
  type PhonicsAdventureProgress,
} from '@/lib/phonics-adventure';
import { PHONICS_SLUG_BY_PACK_ID, getPackHref } from '@/lib/phonics-seo';
import {
  playLetterPhoneme,
  playPopSound,
} from '@/app/student/classes/[id]/_components/phonics/PhonicsAudioEffects';
import { PhonicsWordIllustration } from '@/app/student/classes/[id]/_components/phonics/PhonicsWordIllustrations';

interface SoundPickerProps {
  gameId: AdventureGameId;
  selectedLevel: AdventureLevelId;
  selectedVowel: AdventureVowelId;
  vowelPacks: AdventurePhonicsPack[];
  levelPacks: AdventurePhonicsPack[];
  progress: PhonicsAdventureProgress;
  onSelectLevel: (level: AdventureLevelId) => void;
  onSelectVowel: (vowel: AdventureVowelId) => void;
  onSelectPack: (pack: AdventurePhonicsPack) => void;
  onPlayRandomMix: () => void;
  onPlayLevelMix: (level: AdventureLevelId) => void;
}

interface GameThemeStyle {
  backdropClass: string;
  cardClass: string;
  cardMasteredClass: string;
  headingClass: string;
  subTextClass: string;
  sampleTextClass: string;
  playIconBg: string;
}

const GAME_THEME_STYLES: Record<AdventureGameId, GameThemeStyle> = {
  birds: {
    backdropClass: 'bg-gradient-to-b from-[#1796ec] via-[#34b3fc] to-[#7dd3fc]',
    cardClass:
      'rounded-[30px] bg-white/95 hover:bg-white border-3 border-sky-200 border-b-[6px] shadow-[0_8px_20px_rgba(3,105,161,0.18)] text-slate-900',
    cardMasteredClass:
      'rounded-[30px] bg-gradient-to-b from-amber-50 to-white border-3 border-amber-400 border-b-[6px] shadow-[0_8px_20px_rgba(245,158,11,0.25)] text-slate-900',
    headingClass: 'text-white drop-shadow-[0_3px_0_rgba(3,105,161,0.35)]',
    subTextClass: 'text-sky-50/95',
    sampleTextClass: 'text-slate-500',
    playIconBg: 'bg-sky-500 text-white',
  },
  hammer: {
    backdropClass: 'bg-gradient-to-b from-[#54b3f7] via-[#9fd7fd] to-[#f4bd7b]',
    cardClass:
      'rounded-[24px] bg-gradient-to-b from-stone-50 via-stone-100 to-stone-200 hover:from-white hover:to-stone-100 border-3 border-stone-500 border-b-[6px] shadow-[0_8px_18px_rgba(120,53,15,0.22)] text-stone-900',
    cardMasteredClass:
      'rounded-[24px] bg-gradient-to-b from-amber-100 via-amber-50 to-stone-100 border-3 border-amber-500 border-b-[6px] shadow-[0_8px_20px_rgba(180,83,9,0.28)] text-stone-900',
    headingClass: 'text-slate-900 drop-shadow-[0_2px_0_rgba(255,255,255,0.85)]',
    subTextClass: 'text-amber-950/85',
    sampleTextClass: 'text-stone-600',
    playIconBg: 'bg-amber-500 text-slate-950',
  },
  car: {
    backdropClass: 'bg-[#3ea935]',
    cardClass:
      'rounded-[22px] bg-white/95 hover:bg-white border-3 border-emerald-600 border-b-[6px] shadow-[0_8px_18px_rgba(6,78,59,0.25)] text-slate-900',
    cardMasteredClass:
      'rounded-[22px] bg-gradient-to-b from-yellow-50 to-white border-3 border-amber-500 border-b-[6px] shadow-[0_8px_20px_rgba(217,119,6,0.3)] text-slate-900',
    headingClass: 'text-white drop-shadow-[0_3px_0_rgba(20,83,45,0.45)]',
    subTextClass: 'text-emerald-50',
    sampleTextClass: 'text-slate-500',
    playIconBg: 'bg-emerald-500 text-white',
  },
  monster: {
    backdropClass: 'bg-gradient-to-b from-[#0ea5e9] via-[#38bdf8] to-[#86efac]',
    cardClass:
      'rounded-[28px] bg-gradient-to-b from-[#fffbeb] via-[#fef3c7] to-[#fde68a] hover:from-white hover:to-[#fef3c7] border-3 border-amber-500 border-b-[6px] shadow-[0_8px_20px_rgba(146,64,14,0.22)] text-amber-950',
    cardMasteredClass:
      'rounded-[28px] bg-gradient-to-b from-emerald-50 via-[#fef3c7] to-amber-200 border-3 border-emerald-500 border-b-[6px] shadow-[0_8px_20px_rgba(5,150,105,0.25)] text-amber-950',
    headingClass: 'text-white drop-shadow-[0_3px_0_rgba(3,105,161,0.35)]',
    subTextClass: 'text-sky-50',
    sampleTextClass: 'text-amber-900/70',
    playIconBg: 'bg-violet-500 text-white',
  },
  bubbles: {
    backdropClass: 'bg-gradient-to-b from-[#38bdf8] via-[#7dd3fc] to-[#e0f2fe]',
    cardClass:
      'rounded-[32px] bg-white/88 hover:bg-white backdrop-blur-md border-3 border-cyan-300 border-b-[6px] shadow-[0_8px_20px_rgba(14,116,144,0.18),inset_0_4px_10px_rgba(255,255,255,0.95)] text-slate-900',
    cardMasteredClass:
      'rounded-[32px] bg-gradient-to-b from-white to-amber-50/95 border-3 border-amber-400 border-b-[6px] shadow-[0_8px_20px_rgba(245,158,11,0.22),inset_0_4px_10px_rgba(255,255,255,0.95)] text-slate-900',
    headingClass: 'text-slate-900 drop-shadow-[0_2px_0_rgba(255,255,255,0.85)]',
    subTextClass: 'text-sky-950/80',
    sampleTextClass: 'text-slate-500',
    playIconBg: 'bg-cyan-500 text-white',
  },
  reflex: {
    backdropClass: 'bg-gradient-to-b from-[#a5f3fc] via-[#e0f2fe] to-[#fef08a]',
    cardClass:
      'rounded-[26px] bg-white/95 hover:bg-white border-3 border-rose-400 border-b-[6px] shadow-[0_8px_18px_rgba(225,29,72,0.16)] text-slate-900',
    cardMasteredClass:
      'rounded-[26px] bg-gradient-to-b from-emerald-50 to-white border-3 border-emerald-500 border-b-[6px] shadow-[0_8px_20px_rgba(16,185,129,0.22)] text-slate-900',
    headingClass: 'text-slate-900 drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]',
    subTextClass: 'text-slate-700',
    sampleTextClass: 'text-slate-500',
    playIconBg: 'bg-rose-500 text-white',
  },
};

const VOWEL_SHORT_LABEL: Record<AdventureVowelId, string> = {
  a: 'Short A',
  e: 'Short E',
  i: 'Short I',
  o: 'Short O',
  u: 'Short U',
  mix: 'All Sounds',
};

const LEVEL_2_FILTERS = [
  { id: 'all', label: 'All (12)' },
  { id: 'digraphs', label: 'Digraphs (4)' },
  { id: 'blends', label: 'Blends (8)' },
] as const;

type Level2Filter = (typeof LEVEL_2_FILTERS)[number]['id'];

const LEVEL_3_FILTERS = [
  { id: 'all', label: 'All (25)' },
  { id: 'magic-e', label: 'Magic E (13)' },
  { id: 'teams', label: 'Vowel Teams (7)' },
  { id: 'bossy-r', label: 'Bossy R (5)' },
] as const;

type Level3Filter = (typeof LEVEL_3_FILTERS)[number]['id'];

function ThemedMascotHeader({ gameId }: { gameId: AdventureGameId }) {
  switch (gameId) {
    case 'birds':
      return (
        <div className="flex items-end justify-center -space-x-3 sm:-space-x-4">
          <Image
            src="/phonics/birds/bird-onset-perched.png"
            alt="Blue bird"
            width={96}
            height={96}
            className="w-[68px] h-[68px] sm:w-[88px] sm:h-[88px] object-contain drop-shadow-md"
          />
          <Image
            src="/phonics/birds/bird-vowel-singing.png"
            alt="Purple bird"
            width={112}
            height={112}
            className="w-[84px] h-[84px] sm:w-[110px] sm:h-[110px] object-contain drop-shadow-lg"
          />
          <Image
            src="/phonics/birds/bird-coda-perched.png"
            alt="Yellow bird"
            width={96}
            height={96}
            className="w-[68px] h-[68px] sm:w-[88px] sm:h-[88px] object-contain drop-shadow-md"
          />
        </div>
      );
    case 'hammer':
      return (
        <div className="flex items-center justify-center">
          <Image
            src="/phonics/hammer/rock-crack1.png"
            alt="Rock"
            width={112}
            height={112}
            className="w-[84px] h-[84px] sm:w-[108px] sm:h-[108px] object-contain drop-shadow-md"
          />
          <Image
            src="/phonics/hammer/hammer-3d.png"
            alt="Hammer"
            width={96}
            height={96}
            className="w-[68px] h-[68px] sm:w-[90px] sm:h-[90px] object-contain -ml-7 -mt-6 sm:-ml-9 sm:-mt-8 drop-shadow-lg"
          />
        </div>
      );
    case 'car':
      return (
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <Image
            src="/phonics/car/toy-car-topdown.png"
            alt="Race car"
            width={128}
            height={96}
            className="w-[96px] h-[72px] sm:w-[126px] sm:h-[94px] object-contain drop-shadow-lg"
          />
          <span className="text-4xl sm:text-6xl drop-shadow-md">🏁</span>
        </div>
      );
    case 'monster':
      return (
        <div className="flex items-end justify-center">
          <Image
            src="/phonics/monster/monster-happy.png"
            alt="Momo"
            width={112}
            height={112}
            className="w-[88px] h-[88px] sm:w-[112px] sm:h-[112px] object-contain drop-shadow-lg"
          />
          <Image
            src="/phonics/monster/cookie-token.png"
            alt="Cookie"
            width={64}
            height={64}
            className="w-[46px] h-[46px] sm:w-[60px] sm:h-[60px] object-contain -ml-3 mb-1.5 drop-shadow-md"
          />
        </div>
      );
    case 'bubbles':
      return (
        <div className="flex items-center justify-center gap-2 sm:gap-2.5">
          {[
            { l: 'c', c: 'from-sky-300 to-blue-500', center: false },
            { l: 'a', c: 'from-pink-300 to-rose-500', center: true },
            { l: 't', c: 'from-amber-300 to-orange-500', center: false },
          ].map((b) => (
            <span
              key={b.l}
              className={`${
                b.center
                  ? 'w-16 h-16 sm:w-24 sm:h-24 text-3xl sm:text-5xl -translate-y-1 sm:-translate-y-1.5'
                  : 'w-14 h-14 sm:w-[78px] sm:h-[78px] text-2xl sm:text-4xl'
              } rounded-full bg-gradient-to-br ${b.c} border-[3px] border-white text-white font-fredoka font-black flex items-center justify-center shadow-lg`}
            >
              {b.l}
            </span>
          ))}
        </div>
      );
    case 'reflex':
      return (
        <div className="flex items-center justify-center gap-2.5 sm:gap-3.5">
          <span className="w-16 h-16 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-rose-400 to-pink-500 border-[3px] border-white text-white flex items-center justify-center shadow-lg">
            <Volume2 className="w-8 h-8 sm:w-12 sm:h-12" />
          </span>
          <span className="w-14 h-14 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-br from-amber-300 to-yellow-500 border-[3px] border-white text-slate-900 flex items-center justify-center shadow-lg">
            <Zap className="w-7 h-7 sm:w-10 sm:h-10 fill-slate-900" />
          </span>
        </div>
      );
  }
}

export function PhonicsAdventureSoundPicker({
  gameId,
  selectedLevel,
  selectedVowel,
  vowelPacks,
  levelPacks,
  progress,
  onSelectLevel,
  onSelectVowel,
  onSelectPack,
  onPlayRandomMix,
  onPlayLevelMix,
}: SoundPickerProps) {
  const theme = GAME_THEME_STYLES[gameId];
  const [level2Filter, setLevel2Filter] = useState<Level2Filter>('all');
  const [level3Filter, setLevel3Filter] = useState<Level3Filter>('all');

  const handleTapVowel = (vowel: AdventureVowelId) => {
    if (vowel === 'mix') {
      playPopSound();
    } else {
      playPopSound();
      void playLetterPhoneme(vowel);
    }
    onSelectVowel(vowel);
  };

  const displayedPacks =
    selectedLevel === 'level1'
      ? vowelPacks
      : selectedLevel === 'level2' && level2Filter !== 'all'
        ? levelPacks.filter((p) => p.category === level2Filter)
        : selectedLevel === 'level3' && level3Filter !== 'all'
          ? levelPacks.filter((p) => p.category === level3Filter)
          : levelPacks;

  return (
    <div
      style={
        gameId === 'car'
          ? {
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }
          : undefined
      }
      className={`relative w-full h-full overflow-y-auto ${theme.backdropClass} px-4 py-4 sm:py-6 flex flex-col items-center justify-start`}
    >
      {/* Subtle Scenery Accents Matching Each Game */}
      {gameId === 'hammer' && (
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="pointer-events-none fixed bottom-0 inset-x-0 w-full h-40 opacity-65"
        >
          <path d="M0,180 L140,95 L290,95 L370,150 L560,150 L650,75 L820,75 L900,155 L1120,155 L1220,82 L1440,120 L1440,260 L0,260 Z" fill="#df8857" />
          <path d="M0,210 Q 420,175 900,215 T 1440,195 L1440,260 L0,260 Z" fill="#d48c46" />
        </svg>
      )}

      {gameId === 'monster' && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 h-28 bg-gradient-to-t from-emerald-500/45 to-transparent" />
      )}

      <div className="relative z-10 w-full max-w-5xl mx-auto space-y-4 sm:space-y-5 pb-6">
        {/* Large Open-Air Game Mascot Avatar */}
        <div className="flex items-center justify-center pt-1">
          <ThemedMascotHeader gameId={gameId} />
        </div>

        {/* 3-Level Selector Tabs (Level 1: Short Vowels | Level 2: Digraphs & Blends | Level 3: Magic E & Teams) */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-[24px] bg-white/85 backdrop-blur-md border-2 border-white shadow-lg">
            {ADVENTURE_LEVELS.map((lvl) => {
              const active = selectedLevel === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => {
                    playPopSound();
                    onSelectLevel(lvl.id);
                  }}
                  className={`px-3.5 sm:px-5 py-2 rounded-[18px] font-fredoka font-black text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-gradient-to-b from-sky-500 to-blue-600 text-white shadow-md scale-[1.03]'
                      : 'text-slate-700 hover:bg-sky-50'
                  }`}
                >
                  <span className="text-base leading-none">{lvl.emoji}</span>
                  <span>{lvl.label}:</span>
                  <span className={active ? 'text-sky-100' : 'text-slate-500 font-bold'}>
                    {lvl.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Level 1: Giant Uppercase Vowel Tiles */}
        {selectedLevel === 'level1' && (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
            {ADVENTURE_VOWEL_LANDS.map((land) => {
              const isSelected = selectedVowel === land.id;
              const isMix = land.letter === '★';
              return (
                <motion.button
                  key={land.id}
                  type="button"
                  whileHover={{ scale: isSelected ? 1.05 : 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => handleTapVowel(land.id)}
                  className={`relative rounded-[28px] px-3 pt-5 pb-3 sm:pt-6 sm:pb-3.5 min-h-[112px] sm:min-h-[132px] border-4 border-b-[8px] active:border-b-4 transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                    isSelected
                      ? `bg-gradient-to-b ${land.gradient} text-white border-white shadow-[0_12px_26px_rgba(15,23,42,0.22)] ring-4 ring-white/55 -translate-y-1 scale-[1.03]`
                      : 'bg-white/95 hover:bg-white border-white/90 text-slate-800 shadow-[0_6px_16px_rgba(15,23,42,0.12)]'
                  }`}
                >
                  <span className="absolute top-2.5 right-3 text-lg sm:text-2xl leading-none pointer-events-none">
                    {land.emoji}
                  </span>
                  <span
                    className={`font-fredoka font-black leading-none tracking-tight ${
                      isMix ? 'text-3xl sm:text-4xl' : 'text-5xl sm:text-6xl'
                    } ${isSelected ? 'text-white drop-shadow-[0_2px_0_rgba(15,23,42,0.2)]' : land.pillText}`}
                  >
                    {isMix ? 'Mix' : land.letter.toUpperCase()}
                  </span>
                  <span
                    className={`font-fredoka font-extrabold text-xs sm:text-sm leading-none ${
                      isSelected ? 'text-white/95' : 'text-slate-600'
                    }`}
                  >
                    {VOWEL_SHORT_LABEL[land.id]}
                  </span>
                </motion.button>
              );
            })}
          </div>
        )}

        {/* Level 2 Sub-Category Filter Pills */}
        {selectedLevel === 'level2' && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {LEVEL_2_FILTERS.map((f) => {
              const active = level2Filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    playPopSound();
                    setLevel2Filter(f.id);
                  }}
                  className={`px-4 py-1.5 rounded-full font-fredoka font-black text-xs sm:text-sm border-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-amber-400 text-slate-950 border-white shadow-md scale-105'
                      : 'bg-white/90 text-slate-700 border-white/80 hover:bg-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Level 3 Sub-Category Filter Pills */}
        {selectedLevel === 'level3' && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {LEVEL_3_FILTERS.map((f) => {
              const active = level3Filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    playPopSound();
                    setLevel3Filter(f.id);
                  }}
                  className={`px-4 py-1.5 rounded-full font-fredoka font-black text-xs sm:text-sm border-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-amber-400 text-slate-950 border-white shadow-md scale-105'
                      : 'bg-white/90 text-slate-700 border-white/80 hover:bg-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Themed Rime / Sound Family Cards (With Picture + Big Sound Label + 3 Sample Words) */}
        <div className="w-full max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {displayedPacks.map((pack) => {
            const mastered = Boolean(progress.completedRimes[pack.id]);
            const heroWord = pack.words[0]?.word || 'cat';
            const sampleWords = pack.words
              .slice(0, 3)
              .map((w) => w.word)
              .join(' · ');

            const hasSeoSlug = Boolean(PHONICS_SLUG_BY_PACK_ID[pack.id]);
            const cardInner = (
              <>
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-white border-2 border-white/90 shadow-inner flex items-center justify-center shrink-0 overflow-hidden">
                    <PhonicsWordIllustration word={heroWord} size={44} frameless />
                  </div>
                  <div className="min-w-0">
                    <div className="font-fredoka font-black text-xl leading-none flex items-center gap-1.5">
                      <span>{pack.label}</span>
                    </div>
                    <div className={`text-xs font-bold truncate mt-1 ${theme.sampleTextClass}`}>
                      {sampleWords}
                    </div>
                  </div>
                </div>

                {mastered ? (
                  <span className="w-8 h-8 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center shrink-0">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  </span>
                ) : (
                  <span
                    className={`w-8 h-8 rounded-full ${theme.playIconBg} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current translate-x-[0.5px]" />
                  </span>
                )}
              </>
            );

            if (hasSeoSlug) {
              return (
                <motion.div
                  key={pack.id}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Link
                    href={getPackHref(gameId, pack)}
                    prefetch={false}
                    onClick={() => onSelectPack(pack)}
                    className={`group active:border-b-3 px-3.5 py-3 text-left transition-all cursor-pointer flex items-center justify-between gap-3 w-full ${
                      mastered ? theme.cardMasteredClass : theme.cardClass
                    }`}
                  >
                    {cardInner}
                  </Link>
                </motion.div>
              );
            }

            return (
              <motion.button
                key={pack.id}
                type="button"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectPack(pack)}
                className={`group active:border-b-3 px-3.5 py-3 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  mastered ? theme.cardMasteredClass : theme.cardClass
                }`}
              >
                {cardInner}
              </motion.button>
            );
          })}
        </div>

        {/* Bottom 3D Shuffle Mix CTA */}
        <div className="flex justify-center pt-1 pb-2">
          <button
            type="button"
            onClick={() =>
              selectedLevel === 'level1'
                ? onPlayRandomMix()
                : onPlayLevelMix(selectedLevel)
            }
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 border-2 border-white border-b-[6px] active:border-b-2 active:translate-y-0.5 text-slate-950 font-fredoka font-black text-sm sm:text-base shadow-lg cursor-pointer transition-all"
          >
            <Shuffle className="w-4 h-4" />
            <span>
              {selectedLevel === 'level1'
                ? '🎲 Shuffle Mix & Play!'
                : selectedLevel === 'level2'
                  ? '🎲 Shuffle Level 2 & Play!'
                  : '🎲 Shuffle Level 3 & Play!'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
