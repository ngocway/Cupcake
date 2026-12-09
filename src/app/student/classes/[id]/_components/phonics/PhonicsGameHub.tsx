'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Sparkles, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { PHONICS_DAY_1_DATA, PhonicsDayData } from '@/lib/phonics-45-days-units';
import { playPopSound } from './PhonicsAudioEffects';
import { MONSTER_STAGE_THEMES } from './PhonicsMonsterCharacter';
import { PhonicsBirdCharacter } from './PhonicsBirdCharacter';
import { splitWordForBubbles } from './PhonicsBlendingLab';
import { ShineBorder } from '@/components/ui/shine-border';

export type StationHubSelection =
  | 'monster'
  | 'car'
  | 'bubbles'
  | 'birds'
  | 'hammer'
  | 'blending';

export interface PhonicsGameHubProps {
  variant?: 'game' | 'blending';
  dayData?: PhonicsDayData;
  onSelectMode: (mode: StationHubSelection) => void;
  onClose?: () => void;
}

/**
 * Fullscreen 2-Card Arcade Lobby shared by Station 1 (Birds vs Bubbles Machine)
 * and Station 3 (Hungry Monster vs Crystal Bubbles) so kids see both modes clearly.
 */
export function PhonicsGameHub({
  variant = 'game',
  dayData = PHONICS_DAY_1_DATA,
  onSelectMode,
  onClose,
}: PhonicsGameHubProps) {
  const monsterTheme = MONSTER_STAGE_THEMES[dayData.stage] || MONSTER_STAGE_THEMES[1];
  const sampleWords = dayData.words.slice(0, 3);
  const sampleBirdParts = splitWordForBubbles(dayData.words[0], dayData.vowel);

  return (
    <div className="fixed inset-0 z-50 w-screen h-dvh overflow-y-auto overflow-x-hidden flex flex-col justify-between select-none font-sans bg-[linear-gradient(180deg,#0f2d5c_0%,#154c8a_42%,#1d6fa5_78%,#2482b5_100%)]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700;900&display=swap');
        .font-fredoka {
          font-family: 'Fredoka', 'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
            sans-serif;
        }
      `}</style>

      {/* Soft Studio Spotlight Backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[920px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(254,249,195,0.22)_0%,rgba(56,189,248,0.16)_48%,transparent_72%)] blur-2xl" />
        <span className="absolute top-[16%] left-[10%] text-amber-200/60 text-lg animate-pulse">✦</span>
        <span className="absolute top-[22%] right-[12%] text-sky-200/60 text-base animate-pulse">✦</span>
      </div>

      {/* Top Header */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-3 sm:px-6 pt-3 sm:pt-5 flex items-center justify-between gap-2 flex-shrink-0">
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl bg-white/95 hover:bg-white text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-1.5 border-2 border-sky-100 shadow-[0_3px_0_#0369a1] active:translate-y-[2px] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-sky-600" />
            <span>Quay lại</span>
          </button>
        ) : (
          <div />
        )}

        <div className="px-3.5 py-1.5 rounded-full bg-white/95 border-2 border-white shadow-[0_4px_14px_rgba(3,105,161,0.28)] font-fredoka font-black text-xs sm:text-sm text-sky-900 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>
            Chặng {dayData.stage} • Ngày {dayData.day}
          </span>
        </div>
      </header>

      {/* Center 3 Giant Tactile Arcade Game Cards */}
      <main className="relative z-20 flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-8 py-4 sm:py-6 flex items-center justify-center">
        {variant === 'blending' ? (
          <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-7 items-stretch">
            {/* BLENDING CARD 1: BIRDS ON A WIRE */}
            <motion.div
              whileHover={{ y: -8, scale: 1.018 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => {
                playPopSound();
                onSelectMode('birds');
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPopSound();
                  onSelectMode('birds');
                }
              }}
              className="group relative rounded-[36px] bg-gradient-to-b from-[#fffdf7] via-[#fff9eb] to-[#fef3c7] border-4 border-white shadow-[0_14px_0_#d97706,0_28px_56px_rgba(10,25,60,0.42)] p-5 sm:p-7 flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              <ShineBorder
                borderWidth={3}
                duration={14}
                shineColor={['#38BDF8', '#A855F7', '#FBBF24']}
              />

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500 text-white font-fredoka font-black text-xs sm:text-sm shadow-xs">
                    <span>🐦</span>
                    <span>MẪU GIÁO &amp; VUI NHỘN</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-200/85 text-amber-900 font-fredoka font-black text-xs">
                    Mới &amp; Hot
                  </span>
                </div>

                {/* Preview Stage: 3 Cute Birds on Sagging Sky Wire */}
                <div className="relative h-56 sm:h-64 md:h-72 rounded-[26px] bg-gradient-to-b from-[#1d9bf0] via-[#38bdf8] to-[#93c5fd] border-2 border-amber-200/80 shadow-inner overflow-hidden flex flex-col items-center justify-center mb-5 px-3">
                  <svg
                    viewBox="0 0 600 90"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 top-[54%] w-full h-16"
                    aria-hidden="true"
                  >
                    <path
                      d="M 0,16 Q 300,72 600,16"
                      fill="none"
                      stroke="#0f172a"
                      strokeWidth="4.5"
                    />
                  </svg>
                  <div className="relative z-10 flex items-end justify-center gap-1 sm:gap-2 mt-2">
                    <PhonicsBirdCharacter
                      letter={sampleBirdParts.b1}
                      role="onset"
                      expression="sleeping"
                      sizeClass="w-20 h-20 sm:w-26 sm:h-26"
                    />
                    <PhonicsBirdCharacter
                      letter={sampleBirdParts.b2}
                      role="vowel"
                      expression="singing"
                      sizeClass="w-22 h-22 sm:w-28 sm:h-28"
                    />
                    {sampleBirdParts.b3 && sampleBirdParts.b3 !== '✨' && (
                      <PhonicsBirdCharacter
                        letter={sampleBirdParts.b3}
                        role="coda"
                        expression="flying"
                        sizeClass="w-20 h-20 sm:w-26 sm:h-26"
                      />
                    )}
                  </div>
                </div>

                <h3 className="font-fredoka font-black text-2xl sm:text-[1.75rem] text-slate-900 leading-tight">
                  Đàn Chim Ghép Vần
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium leading-relaxed">
                  Các chú chim chữ cái tự bay lên đậu dây điện rồi chụm lại hót ghép thành từ!
                </p>
              </div>

              <div className="mt-6">
                <span className="group/cta relative flex w-full">
                  <span className="pointer-events-none absolute inset-0 translate-y-[5px] rounded-full bg-[#b45309]" />
                  <span className="relative w-full inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-b from-[#fbbf24] via-[#f59e0b] to-[#d97706] border-2 border-[#fef08a] text-white font-fredoka font-black text-base sm:text-lg shadow-[inset_0_2px_2px_rgba(255,255,255,0.5)] group-hover:-translate-y-[2px] transition-transform">
                    <span>Chơi Đàn Chim</span>
                    <ArrowRight className="w-5 h-5 stroke-[3]" />
                  </span>
                </span>
              </div>
            </motion.div>

            {/* BLENDING CARD 2: HAMMER SMASH PHONICS ROCKS */}
            <motion.div
              whileHover={{ y: -8, scale: 1.018 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => {
                playPopSound();
                onSelectMode('hammer');
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPopSound();
                  onSelectMode('hammer');
                }
              }}
              className="group relative rounded-[36px] bg-gradient-to-b from-[#fffbf5] via-[#fef2e4] to-[#fde4ca] border-4 border-white shadow-[0_14px_0_#ea580c,0_28px_56px_rgba(10,25,60,0.42)] p-5 sm:p-6 flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              <ShineBorder
                borderWidth={3}
                duration={14}
                shineColor={['#FB923C', '#FBBF24', '#A855F7']}
              />

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-500 text-white font-fredoka font-black text-xs sm:text-sm shadow-xs">
                    <span>🔨</span>
                    <span>ĐẬP ĐÁ VUI NHỘN</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-orange-200/85 text-orange-950 font-fredoka font-black text-xs">
                    Mới &amp; Hot
                  </span>
                </div>

                {/* Live Canyon Rock & 3D Hammer Preview */}
                <div className="relative h-56 sm:h-64 md:h-72 rounded-[26px] bg-gradient-to-b from-[#54b3f7] via-[#9fd7fd] to-[#e6a667] border-2 border-orange-200 shadow-inner overflow-hidden flex flex-col items-center justify-center gap-2 mb-5 px-3">
                  <div className="relative flex items-center justify-center">
                    <Image
                      src="/phonics/hammer/rock-crack2.png"
                      alt="Tảng đá bí mật"
                      width={130}
                      height={130}
                      unoptimized
                      className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-md"
                    />
                    <motion.div
                      animate={{ rotate: [16, -24, 16] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ transformOrigin: '80% 85%' }}
                      className="absolute -top-3 -right-5 w-16 h-16 sm:w-20 sm:h-20"
                    >
                      <Image
                        src="/phonics/hammer/hammer-3d.png"
                        alt="Búa vàng 3D"
                        width={110}
                        height={110}
                        unoptimized
                        className="w-full h-full object-contain drop-shadow-md"
                      />
                    </motion.div>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#f0f9ff] border-2 border-[#38bdf8] text-[#0369a1] font-fredoka font-black text-xl sm:text-2xl flex items-center justify-center shadow-[0_4px_0_#0284c7]">
                      {sampleBirdParts.b1}
                    </div>
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#faf5ff] border-2 border-[#a855f7] text-[#7e22ce] font-fredoka font-black text-xl sm:text-2xl flex items-center justify-center shadow-[0_4px_0_#9333ea]">
                      {sampleBirdParts.b2}
                    </div>
                    <Image
                      src="/phonics/hammer/rock-intact.png"
                      alt="Đá chữ cái"
                      width={64}
                      height={64}
                      unoptimized
                      className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-sm"
                    />
                  </div>
                </div>

                <h3 className="font-fredoka font-black text-2xl sm:text-[1.75rem] text-slate-900 leading-tight">
                  Búa Đập Đá Ghép Vần
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium leading-relaxed">
                  Gõ 3 nhát đập vỡ từng tảng đá để mở khóa âm vị và khám phá bức tranh bí ẩn!
                </p>
              </div>

              <div className="mt-6">
                <span className="group/cta relative flex w-full">
                  <span className="pointer-events-none absolute inset-0 translate-y-[5px] rounded-full bg-[#9a3412]" />
                  <span className="relative w-full inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-b from-[#fb923c] via-[#f97316] to-[#ea580c] border-2 border-[#fed7aa] text-white font-fredoka font-black text-base sm:text-lg shadow-[inset_0_2px_2px_rgba(255,255,255,0.5)] group-hover:-translate-y-[2px] transition-transform">
                    <span>Chơi Đập Đá</span>
                    <ArrowRight className="w-5 h-5 stroke-[3]" />
                  </span>
                </span>
              </div>
            </motion.div>

            {/* BLENDING CARD 3: CLASSIC BUBBLE BLENDING MACHINE */}
            <motion.div
              whileHover={{ y: -8, scale: 1.018 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => {
                playPopSound();
                onSelectMode('blending');
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPopSound();
                  onSelectMode('blending');
                }
              }}
              className="group relative rounded-[36px] bg-gradient-to-b from-[#fff7f9] via-[#ffeff3] to-[#ffe4eb] border-4 border-white shadow-[0_14px_0_#e11d48,0_28px_56px_rgba(10,25,60,0.42)] p-5 sm:p-7 flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              <ShineBorder
                borderWidth={3}
                duration={14}
                shineColor={['#FB7185', '#F43F5E', '#FBBF24']}
              />

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-500 text-white font-fredoka font-black text-xs sm:text-sm shadow-xs">
                    <span>🫧</span>
                    <span>GHÉP BONG BÓNG NƯỚC</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-rose-200/85 text-rose-900 font-fredoka font-black text-xs">
                    Truyền thống
                  </span>
                </div>

                {/* Preview Stage: 3 Merging Phonics Water Bubbles */}
                <div className="relative h-56 sm:h-64 md:h-72 rounded-[26px] bg-gradient-to-b from-[#38bdf8] via-[#7dd3fc] to-[#e0f2fe] border-2 border-rose-200 shadow-inner overflow-hidden flex flex-col items-center justify-center gap-4 mb-5 px-4">
                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                    {[
                      {
                        txt: sampleBirdParts.b1,
                        bg: 'radial-gradient(circle at 28% 24%, #fff 0%, #fecdd3 46%, #fb7185 100%)',
                        color: 'text-rose-700',
                      },
                      {
                        txt: sampleBirdParts.b2,
                        bg: 'radial-gradient(circle at 28% 24%, #fff 0%, #fde68a 46%, #f59e0b 100%)',
                        color: 'text-amber-700',
                      },
                      ...(sampleBirdParts.b3 && sampleBirdParts.b3 !== '✨'
                        ? [
                            {
                              txt: sampleBirdParts.b3,
                              bg: 'radial-gradient(circle at 28% 24%, #fff 0%, #bae6fd 46%, #38bdf8 100%)',
                              color: 'text-sky-700',
                            },
                          ]
                        : []),
                    ].map((b, idx) => (
                      <motion.div
                        key={`${b.txt}-${idx}`}
                        animate={{ y: [0, idx === 1 ? -7 : 5, 0] }}
                        transition={{
                          duration: 2.5,
                          delay: idx * 0.3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{ background: b.bg }}
                        className={`w-18 h-18 sm:w-24 sm:h-24 rounded-full border-3 border-white shadow-lg flex items-center justify-center font-fredoka font-black text-2xl sm:text-4xl ${b.color}`}
                      >
                        {b.txt}
                      </motion.div>
                    ))}
                  </div>
                  <div className="px-4 py-1.5 rounded-full bg-white/95 border-2 border-white shadow-sm font-fredoka font-black text-base sm:text-lg text-slate-900">
                    ➔ {dayData.words[0]?.word}
                  </div>
                </div>

                <h3 className="font-fredoka font-black text-2xl sm:text-[1.75rem] text-slate-900 leading-tight">
                  Máy Ghép Vần Bong Bóng
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium leading-relaxed">
                  Tách 3 bong bóng âm tiết rồi hòa quyện thành từ hoàn chỉnh cùng cầu vồng bầu trời!
                </p>
              </div>

              <div className="mt-6">
                <span className="group/cta relative flex w-full">
                  <span className="pointer-events-none absolute inset-0 translate-y-[5px] rounded-full bg-[#9f1239]" />
                  <span className="relative w-full inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-b from-[#ff5c82] via-[#f43f5e] to-[#e11d48] border-2 border-[#fecdd3] text-white font-fredoka font-black text-base sm:text-lg shadow-[inset_0_2px_2px_rgba(255,255,255,0.5)] group-hover:-translate-y-[2px] transition-transform">
                    <span>Vào Máy Ghép Vần</span>
                    <ArrowRight className="w-5 h-5 stroke-[3]" />
                  </span>
                </span>
              </div>
            </motion.div>
          </div>
        ) : (
        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-7 items-stretch">
          {/* CARD 1: HUNGRY PHONICS MONSTER */}
          <motion.div
            whileHover={{ y: -8, scale: 1.018 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => {
              playPopSound();
              onSelectMode('monster');
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                playPopSound();
                onSelectMode('monster');
              }
            }}
            className="group relative rounded-[36px] bg-gradient-to-b from-[#fffdf7] via-[#fff9eb] to-[#fef3c7] border-4 border-white shadow-[0_14px_0_#d97706,0_28px_56px_rgba(10,25,60,0.42)] p-5 sm:p-7 flex flex-col justify-between cursor-pointer overflow-hidden"
          >
            <ShineBorder
              borderWidth={3}
              duration={14}
              shineColor={['#34D399', '#FBBF24', '#F59E0B']}
            />

            <div>
              {/* Card Top Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500 text-white font-fredoka font-black text-xs sm:text-sm shadow-xs">
                  <span>👾</span>
                  <span>KÉO THẢ &amp; BẢNG LỚP</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-200/85 text-amber-900 font-fredoka font-black text-xs">
                  Mới &amp; Hot
                </span>
              </div>

              {/* Large Live Visual Preview Stage */}
              <div className="relative h-56 sm:h-64 md:h-72 rounded-[26px] bg-[linear-gradient(180deg,#164e8d_0%,#1f73aa_68%,#eab364_68%,#d48c3e_100%)] border-2 border-amber-200/80 shadow-inner overflow-hidden flex flex-col items-center justify-center mb-5">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-40 h-40 sm:w-48 sm:h-48 -mt-6"
                >
                  <Image
                    src="/phonics/monster/monster-hungry.png"
                    alt={`Quái vật ${monsterTheme.name}`}
                    width={280}
                    height={280}
                    unoptimized
                    style={{
                      filter:
                        monsterTheme.hueFilter !== 'none'
                          ? `${monsterTheme.hueFilter} drop-shadow(0 10px 14px rgba(15,23,42,0.34))`
                          : 'drop-shadow(0 10px 14px rgba(15,23,42,0.34))',
                    }}
                    className="w-full h-full object-contain"
                  />
                </motion.div>

                {/* Clean 3D Cookies on Counter Shelf */}
                <div className="relative z-20 flex items-center gap-4 -mt-4">
                  {sampleWords.slice(0, 2).map((w, idx) => (
                    <div
                      key={w.word}
                      className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center drop-shadow-[0_6px_8px_rgba(92,45,12,0.38)]"
                      style={{ transform: idx === 0 ? 'rotate(-7deg)' : 'rotate(7deg)' }}
                    >
                      <Image
                        src="/phonics/monster/cookie-token.png"
                        alt={w.word}
                        width={110}
                        height={110}
                        unoptimized
                        className="w-full h-full object-contain"
                      />
                      <span
                        style={{
                          WebkitTextStroke: '3px #fffbeb',
                          paintOrder: 'stroke fill',
                        }}
                        className="absolute font-fredoka font-black text-base sm:text-lg text-slate-900"
                      >
                        <span className="text-rose-600">{w.onset}</span>
                        {w.rime}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="font-fredoka font-black text-2xl sm:text-[1.75rem] text-slate-900 leading-tight">
                Quái Vật Ăn Từ Vựng
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium leading-relaxed">
                Nghe tiếng, nhìn gợi ý và chạm hoặc kéo bánh quy thả vào miệng Quái Vật{' '}
                <strong>{monsterTheme.name}</strong>!
              </p>
            </div>

            <div className="mt-6">
              <span className="group/cta relative flex w-full">
                <span className="pointer-events-none absolute inset-0 translate-y-[5px] rounded-full bg-[#065f46]" />
                <span className="relative w-full inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-b from-[#34d399] via-[#10b981] to-[#059669] border-2 border-[#a7f3d0] text-white font-fredoka font-black text-base sm:text-lg shadow-[inset_0_2px_2px_rgba(255,255,255,0.5)] group-hover:-translate-y-[2px] transition-transform">
                  <span>Chơi Quái Vật</span>
                  <ArrowRight className="w-5 h-5 stroke-[3]" />
                </span>
              </span>
            </div>
          </motion.div>

          {/* CARD 2: DRAW-TO-BLEND RACING CAR */}
          <motion.div
            whileHover={{ y: -8, scale: 1.018 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => {
              playPopSound();
              onSelectMode('car');
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                playPopSound();
                onSelectMode('car');
              }
            }}
            className="group relative rounded-[36px] bg-gradient-to-b from-[#f7fff4] via-[#ecfdf5] to-[#dcfce7] border-4 border-white shadow-[0_14px_0_#16a34a,0_28px_56px_rgba(10,25,60,0.42)] p-5 sm:p-6 flex flex-col justify-between cursor-pointer overflow-hidden"
          >
            <ShineBorder
              borderWidth={3}
              duration={14}
              shineColor={['#4ADE80', '#A855F7', '#FACC15']}
            />

            <div>
              {/* Card Top Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-lime-600 text-white font-fredoka font-black text-xs sm:text-sm shadow-xs">
                  <span>🏎️</span>
                  <span>VẼ ĐƯỜNG ĐUA</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-lime-200/85 text-lime-950 font-fredoka font-black text-xs">
                  Mới &amp; Hot
                </span>
              </div>

              {/* Large Live Lawn Preview Stage */}
              <div
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
                className="relative h-56 sm:h-64 md:h-72 rounded-[26px] bg-[#84db4c] border-2 border-lime-200 shadow-inner overflow-hidden flex items-center justify-center mb-5"
              >
                {/* Curved Purple Path Preview */}
                <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full">
                  <path
                    d="M 48,118 Q 108,52 162,126 T 272,98"
                    fill="none"
                    stroke="#9333ea"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Preview Toy Car */}
                <motion.div
                  animate={{ x: [0, 8, 0], rotate: [-12, -5, -12] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-3 top-[46%] w-16 h-12 z-20"
                >
                  <Image
                    src="/phonics/car/toy-car-topdown.png"
                    alt="Xe đua ghép vần 3D"
                    width={140}
                    height={96}
                    unoptimized
                    className="w-full h-full object-contain drop-shadow-md"
                  />
                </motion.div>

                {/* Preview Vowel / Consonant Tiles */}
                <div className="absolute left-[34%] top-[24%] w-11 h-11 rounded-xl bg-[#f4fbff] border-2 border-[#7dd3fc] text-[#0369a1] font-fredoka font-black text-xl flex items-center justify-center shadow-[0_4px_0_#0284c7]">
                  {sampleBirdParts.b1}
                </div>
                <div className="absolute left-[50%] top-[62%] w-11 h-11 rounded-xl bg-[#fdf8ff] border-2 border-[#c084fc] text-[#7e22ce] font-fredoka font-black text-xl flex items-center justify-center shadow-[0_4px_0_#a855f7]">
                  {sampleBirdParts.b2}
                </div>

                {/* Mini Checkered Finish Flag */}
                <div className="absolute right-4 top-[38%] w-11 h-11 rounded-xl border-3 border-white shadow-md overflow-hidden grid grid-cols-4 grid-rows-4">
                  {Array.from({ length: 16 }).map((_, cellIdx) => (
                    <div
                      key={cellIdx}
                      className={
                        (Math.floor(cellIdx / 4) + (cellIdx % 4)) % 2 === 0
                          ? 'bg-slate-900'
                          : 'bg-white'
                      }
                    />
                  ))}
                </div>
              </div>

              <h3 className="font-fredoka font-black text-2xl sm:text-[1.75rem] text-slate-900 leading-tight">
                Đua Xe Vẽ Đường
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium leading-relaxed">
                Kéo nét vẽ nối xe qua đúng thứ tự chữ cái tới cờ đích để xe chạy ghép thành từ!
              </p>
            </div>

            <div className="mt-6">
              <span className="group/cta relative flex w-full">
                <span className="pointer-events-none absolute inset-0 translate-y-[5px] rounded-full bg-[#15803d]" />
                <span className="relative w-full inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-b from-[#4ade80] via-[#22c55e] to-[#16a34a] border-2 border-[#bbf7d0] text-white font-fredoka font-black text-base sm:text-lg shadow-[inset_0_2px_2px_rgba(255,255,255,0.5)] group-hover:-translate-y-[2px] transition-transform">
                  <span>Chơi Đua Xe</span>
                  <ArrowRight className="w-5 h-5 stroke-[3]" />
                </span>
              </span>
            </div>
          </motion.div>

          {/* CARD 3: CRYSTAL REFLEX BUBBLES */}
          <motion.div
            whileHover={{ y: -8, scale: 1.018 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => {
              playPopSound();
              onSelectMode('bubbles');
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                playPopSound();
                onSelectMode('bubbles');
              }
            }}
            className="group relative rounded-[36px] bg-gradient-to-b from-[#f8fdff] via-[#ecf8ff] to-[#dff2fe] border-4 border-white shadow-[0_14px_0_#0284c7,0_28px_56px_rgba(10,25,60,0.42)] p-5 sm:p-7 flex flex-col justify-between cursor-pointer overflow-hidden"
          >
            <ShineBorder
              borderWidth={3}
              duration={14}
              shineColor={['#38BDF8', '#0EA5E9', '#67E8F9']}
            />

            <div>
              {/* Card Top Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-500 text-white font-fredoka font-black text-xs sm:text-sm shadow-xs">
                  <span>🫧</span>
                  <span>PHẢN XẠ NHANH</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-sky-200/85 text-sky-900 font-fredoka font-black text-xs">
                  Đập bóng nổ
                </span>
              </div>

              {/* Large Live Visual Preview Stage */}
              <div className="relative h-56 sm:h-64 md:h-72 rounded-[26px] bg-gradient-to-b from-[#bae6fd] via-[#e0f2fe] to-[#fef9c3] border-2 border-sky-200 shadow-inner overflow-hidden flex flex-col items-center justify-center gap-4 mb-5 px-4">
                {/* Golden Speaker Orb */}
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-b from-[#fde047] via-[#fb923c] to-[#ea580c] border-3 border-white shadow-[0_5px_0_#b45309] text-white flex items-center justify-center">
                  <Volume2 className="w-6 h-6" />
                </div>

                {/* 3 Crystal Preview Bubbles */}
                <div className="flex items-center justify-center gap-3 sm:gap-4">
                  {sampleWords.map((w, idx) => (
                    <motion.div
                      key={w.word}
                      animate={{ y: [0, idx === 1 ? -7 : 6, 0] }}
                      transition={{
                        duration: 2.6,
                        delay: idx * 0.35,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{
                        background:
                          'radial-gradient(circle at 30% 24%, rgba(255,255,255,0.97) 0%, rgba(224,242,254,0.85) 52%, rgba(125,211,252,0.65) 100%)',
                        boxShadow:
                          'inset -5px -7px 14px rgba(14,165,233,0.25), inset 5px 6px 12px rgba(255,255,255,0.98), 0 8px 16px rgba(2,132,199,0.18), 0 4px 0 rgba(56,189,248,0.6)',
                      }}
                      className="w-20 h-20 sm:w-24 sm:h-24 md:w-26 md:h-26 rounded-full border-2 border-white flex items-center justify-center font-fredoka font-black text-lg sm:text-2xl"
                    >
                      <span className="text-rose-600">{w.onset}</span>
                      <span className="text-sky-700">{w.rime}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <h3 className="font-fredoka font-black text-2xl sm:text-[1.75rem] text-slate-900 leading-tight">
                Bong Bóng Phản Xạ
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 font-medium leading-relaxed">
                Lắng nghe âm thanh phát ra và đập vỡ thật nhanh đúng chiếc bong bóng pha lê đang bay!
              </p>
            </div>

            <div className="mt-6">
              <span className="group/cta relative flex w-full">
                <span className="pointer-events-none absolute inset-0 translate-y-[5px] rounded-full bg-[#0369a1]" />
                <span className="relative w-full inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-b from-[#38bdf8] via-[#0ea5e9] to-[#0284c7] border-2 border-[#bae6fd] text-white font-fredoka font-black text-base sm:text-lg shadow-[inset_0_2px_2px_rgba(255,255,255,0.5)] group-hover:-translate-y-[2px] transition-transform">
                  <span>Chơi Bong Bóng</span>
                  <ArrowRight className="w-5 h-5 stroke-[3]" />
                </span>
              </span>
            </div>
          </motion.div>
        </div>
        )}
      </main>

      <div className="h-2 sm:h-4 flex-shrink-0" />
    </div>
  );
}
