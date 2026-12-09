"use client"

import React, { useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import { SessionContext } from 'next-auth/react'
import { useLocale } from 'next-intl'
import { useContentStore } from '@/store/useContentStore'
import { GraduationCap, ArrowRight } from 'lucide-react'
import { LoginModal } from '@/components/LoginButton'
import type { PhonicsWordItem } from '@/lib/phonics-45-days-units'
import type { PhonicsBirdsDemoPreset } from '@/app/student/classes/[id]/_components/phonics/PhonicsBirdsBlendingGame'

const PhonicsBirdsBlendingGame = dynamic(
  () =>
    import('@/app/student/classes/[id]/_components/phonics/PhonicsBirdsBlendingGame').then(
      (m) => m.PhonicsBirdsBlendingGame
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[410px] sm:h-[435px] xl:h-[465px] rounded-[28px] border-4 border-white bg-gradient-to-b from-[#1796ec] via-[#34b3fc] to-[#7dd3fc] shadow-[0_14px_38px_rgba(3,105,161,0.22)] animate-pulse" />
    ),
  }
)

const VOWEL_MIX_DEMO_WORDS: PhonicsWordItem[] = [
  {
    word: 'cat',
    onset: 'c',
    rime: 'at',
    ipa: '/kæt/',
    meaningVi: 'Con mèo',
    exampleSentence: 'The cute cat says meow.',
  },
  {
    word: 'bed',
    onset: 'b',
    rime: 'ed',
    ipa: '/bɛd/',
    meaningVi: 'Cái giường',
    exampleSentence: 'Jump into your soft bed at night.',
  },
  {
    word: 'pig',
    onset: 'p',
    rime: 'ig',
    ipa: '/pɪɡ/',
    meaningVi: 'Chú lợn hồng',
    exampleSentence: 'The happy pink pig loves puddles.',
  },
  {
    word: 'dog',
    onset: 'd',
    rime: 'og',
    ipa: '/dɔːɡ/',
    meaningVi: 'Chú chó',
    exampleSentence: 'My friendly dog greets me every day.',
  },
  {
    word: 'sun',
    onset: 's',
    rime: 'un',
    ipa: '/sʌn/',
    meaningVi: 'Mặt trời',
    exampleSentence: 'The golden sun shines brightly today!',
  },
]

const AT_RIME_DEMO_WORDS: PhonicsWordItem[] = [
  {
    word: 'bat',
    onset: 'b',
    rime: 'at',
    ipa: '/bæt/',
    meaningVi: 'Con dơi / Cây gậy bóng chày',
    exampleSentence: 'A little bat flies in the sky.',
  },
  {
    word: 'cat',
    onset: 'c',
    rime: 'at',
    ipa: '/kæt/',
    meaningVi: 'Con mèo',
    exampleSentence: 'The cute cat says meow.',
  },
  {
    word: 'hat',
    onset: 'h',
    rime: 'at',
    ipa: '/hæt/',
    meaningVi: 'Cái mũ / Nón',
    exampleSentence: 'He wears a funny blue hat.',
  },
  {
    word: 'mat',
    onset: 'm',
    rime: 'at',
    ipa: '/mæt/',
    meaningVi: 'Tấm thảm',
    exampleSentence: 'The soft mat is on the floor.',
  },
  {
    word: 'rat',
    onset: 'r',
    rime: 'at',
    ipa: '/ræt/',
    meaningVi: 'Chú chuột nâu',
    exampleSentence: 'A tiny rat loves yummy cheese.',
  },
]

interface HomeHeroSession {
  user?: {
    role?: string | null
  } | null
}

export function HomeHeroSplit({ initialSession }: { initialSession?: HomeHeroSession | null }) {
  const locale = useLocale()
  const isVi = locale === 'vi'
  const sessionContext = React.useContext(SessionContext)
  const clientSession = sessionContext?.data as HomeHeroSession | null | undefined
  const session = clientSession ?? initialSession
  const isFilterModalOpen = useContentStore(
    (s) => Boolean((s as unknown as { isFilterModalOpen?: boolean }).isFilterModalOpen)
  )

  const isStudent = Boolean(session?.user && session.user.role !== 'TEACHER')
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false)

  const phonicsDemoPresets = useMemo<PhonicsBirdsDemoPreset[]>(
    () => [
      { id: 'aeiou', label: 'A·E·I·O·U', words: VOWEL_MIX_DEMO_WORDS },
      { id: 'at', label: isVi ? 'Vần -at' : 'Rime -at', words: AT_RIME_DEMO_WORDS, vowel: 'a' },
    ],
    [isVi]
  )

  const handleScrollDown = () => {
    const section = document.getElementById('content-explore-section')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative w-full overflow-hidden mb-0 bg-transparent">
      {/* Dual Realm Hero Background with Smooth Bottom Fade Transition */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, black 75%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 75%, transparent 100%)',
        }}
      >
        {/* Mobile Base Sky Blue */}
        <div className="absolute inset-0 lg:hidden bg-[#e0f2fe]" />

        {/* Desktop S-Curve Layer with SVG Gradient Fade */}
        <div className="absolute inset-0 hidden lg:block overflow-hidden">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 600" fill="none">
            {/* Left Student Realm */}
            <path
              d="M 0 0 L 500 0 C 450 200, 550 400, 500 600 L 0 600 Z"
              fill="#e0f2fe"
            />

            {/* Right Dark Indigo Realm */}
            <path
              d="M 500 0 C 450 200, 550 400, 500 600 L 1000 600 L 1000 0 Z"
              fill="#131938"
            />
          </svg>

          {/* Subtle decorative dark circles on the far right of Teacher side */}
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-[#1b234d]/60 blur-2xl pointer-events-none" />
        </div>
      </div>

      {/* Brand Logo Dolcake - Pushed to the far top-left edge */}
      <div className="absolute top-4 sm:top-5 lg:top-6 left-4 sm:left-6 lg:left-8 z-30">
        <Link href="/" className="inline-flex items-center gap-2.5 group">
          <img
            src="https://media.dolcake.com/images/logo.png"
            alt="Dolcake"
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain group-hover:scale-105 group-hover:rotate-6 transition-transform duration-300 shrink-0"
          />
          <div className="flex flex-col text-left">
            <span className="font-headline font-black text-2xl sm:text-[26px] tracking-tight text-slate-800 leading-none">Dolcake</span>
            <span className="text-[9px] font-black text-sky-700/60 tracking-[0.2em] uppercase mt-0.5">LEARN & TEACH</span>
          </div>
        </Link>
      </div>

      {/* Mobile-only Teacher Action Pill (Top-Right, opposite Dolcake Logo - Luxury Black Frosted Glass) */}
      {!isStudent && (
        <div className="lg:hidden absolute top-4 sm:top-5 right-4 sm:right-6 z-30">
          <Link
            href="/teacher"
            className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/65 hover:bg-black/80 backdrop-blur-xl border border-white/25 hover:border-white/40 text-white font-bold text-xs tracking-wide shadow-[0_4px_16px_rgba(0,0,0,0.35),inset_0_1px_0_0_rgba(255,255,255,0.25)] ring-1 ring-white/10 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <GraduationCap className="w-3.5 h-3.5 text-white/90 group-hover:rotate-12 transition-transform shrink-0" />
            <span className="truncate">Teacher access</span>
            <ArrowRight className="w-3.5 h-3.5 text-white/70 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </Link>
        </div>
      )}

      {/* Main Content Container: 2 Centered Halves (Adaptive Dynamic Spacing) - Elevated to z-20 with room for overlapping cards */}
      <div className="relative z-20 w-full flex flex-col lg:flex-row items-stretch min-h-0 lg:min-h-[clamp(640px,80vh,880px)] pb-10 sm:pb-14 lg:pb-16">

        {/* ========================================================================= */}
        {/* 1. LỚP PHONICS ĐỀ XUẤT + CHƠI THỬ ĐÀN CHIM GHÉP VẦN (NỬA TRÁI HERO)        */}
        {/* ========================================================================= */}
        <div className="relative w-full lg:w-1/2 px-4 sm:px-8 lg:px-8 pt-20 sm:pt-22 lg:pt-24 pb-4 sm:pb-6 flex flex-col justify-start items-center text-center z-10">

          {/* Large Interactive 5-Word Birds Blending Demo Stage */}
          <div className="w-full max-w-[660px] mx-auto mb-4 sm:mb-5">
            <PhonicsBirdsBlendingGame
              embedded
              waitForFirstClick
              isVi={isVi}
              demoPresets={phonicsDemoPresets}
              fullCourseHref="/classes/phonics-45-days"
            />
          </div>

          {/* Primary CTA to Phonics 45-Day Intro Page + Clean Secondary Student Login Link */}
          <div className="w-full flex flex-col items-center gap-2 relative z-30">
            <Link
              href="/classes/phonics-45-days"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#00d2ff] to-[#0099ff] text-white font-black text-sm sm:text-base tracking-wide shadow-[0_10px_35px_-5px_rgba(0,186,242,0.65)] hover:shadow-[0_15px_42px_rgba(0,186,242,0.85)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>
                {isVi
                  ? 'Khám Phá Lớp Phonics 45 Ngày'
                  : 'Explore 45-Day Phonics Class'}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </Link>

            {!session?.user ? (
              <button
                type="button"
                onClick={() => setIsStudentModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-bold text-slate-600 hover:text-sky-700 hover:bg-white/60 transition-colors cursor-pointer"
              >
                <span>
                  {isVi
                    ? 'Đã có tài khoản? Đăng nhập Học sinh →'
                    : 'Already have an account? Student Login →'}
                </span>
              </button>
            ) : (
              <Link
                href="/student/dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-bold text-slate-600 hover:text-sky-700 hover:bg-white/60 transition-colors cursor-pointer"
              >
                <span>
                  {isVi ? 'Vào Góc Học Tập của bé →' : 'Enter Your Learning Space →'}
                </span>
              </Link>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. KHÔNG GIAN GIÁO VIÊN (NỬA PHẢI - TEACHER REALM) - Desktop Only        */}
        {/* ========================================================================= */}
        <div className="relative hidden lg:flex w-full lg:w-1/2 px-4 sm:px-10 lg:px-6 xl:px-12 py-6 sm:py-8 lg:py-[clamp(2rem,4vh,3.75rem)] flex-col justify-between items-center text-center z-10 text-white lg:bg-transparent">

          {/* Top Title Group: Teacher Realm */}
          <div className="w-full max-w-[700px] mx-auto flex flex-col items-center pt-2 sm:pt-4 lg:pt-8 mb-3 sm:mb-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black text-white tracking-tight font-headline">
              Teacher Realm
            </h2>
            <p className="text-indigo-200/70 text-xs sm:text-sm font-semibold mt-1">
              Interactive game studio creation showcase
            </p>
          </div>

          {/* 3 Colorful Interactive Game Cards (Centerpiece elevated with Celebration Confetti - Scaled 1.3x & Shifted Up) */}
          <div className="w-full max-w-[700px] mx-auto grid grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6 items-end -translate-y-2 sm:-translate-y-6 mb-8 sm:mb-10">

            {/* Card 1: Flashcard Match (Left) */}
            <div className="group relative overflow-visible hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 cursor-default select-none">
              <Image
                src="https://media.dolcake.com/images/home/card_flashcard_match.png"
                alt="Flashcard Match"
                width={336}
                height={334}
                className="w-full h-auto drop-shadow-lg sm:drop-shadow-xl group-hover:drop-shadow-2xl transition-all duration-300"
              />
            </div>

            {/* Card 2: Quiz Arena (Centerpiece HERO Card - Taller & Elevated with Celebration Confetti) */}
            <div className="group relative overflow-visible hover:-translate-y-2 hover:scale-[1.04] transition-all duration-300 cursor-default select-none z-20 sm:translate-y-1">
              <Image
                src="https://media.dolcake.com/images/home/card_quiz_arena.png"
                alt="Quiz Arena"
                width={352}
                height={540}
                className="w-full h-auto drop-shadow-xl sm:drop-shadow-2xl group-hover:drop-shadow-purple-500/50 transition-all duration-300"
                priority
              />
            </div>

            {/* Card 3: Sentence Builder (Right) */}
            <div className="group relative overflow-visible hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 cursor-default select-none">
              <Image
                src="https://media.dolcake.com/images/home/card_sentence_builder.png"
                alt="Sentence Builder"
                width={336}
                height={334}
                className="w-full h-auto drop-shadow-lg sm:drop-shadow-xl group-hover:drop-shadow-2xl transition-all duration-300"
              />
            </div>

          </div>

          {/* Teacher CTA Button with Luxurious Black Frosted Glass - Elevated to z-30 */}
          <div className="w-full flex justify-center relative z-30">
            <Link
              href="/teacher"
              className="group inline-flex items-center gap-2.5 px-9 py-3.5 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-xl border border-white/20 hover:border-white/35 text-white font-bold text-sm sm:text-base tracking-wide shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.25)] hover:shadow-[0_14px_40px_rgba(0,0,0,0.65),inset_0_1px_0_0_rgba(255,255,255,0.4)] ring-1 ring-white/10 hover:ring-white/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <GraduationCap className="w-5 h-5 text-white/80 group-hover:text-white group-hover:rotate-12 transition-transform" />
              <span>Teacher access</span>
              <ArrowRight className="w-4 h-4 text-white/60 group-hover:text-white group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>
        </div>

      </div>

      {/* Floating Minimalist Mouse Scroll Indicator */}
      {!isFilterModalOpen && (
        <div className="absolute bottom-20 sm:bottom-24 lg:bottom-28 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center pointer-events-auto">
          <button
            onClick={handleScrollDown}
            className="group flex flex-col items-center gap-2 cursor-pointer animate-mouse-breathe hover:scale-110 active:scale-95 transition-transform duration-300"
            title={isVi ? 'Cuộn xuống khám phá kho bài giảng' : 'Scroll down to explore lessons'}
            aria-label={isVi ? 'Cuộn xuống khám phá kho bài giảng' : 'Scroll down to explore lessons'}
          >
            {/* Mouse Frame with High-Contrast Deep Slate & Glowing Amber Rim */}
            <div className="w-[45px] h-[72px] rounded-full border-[3px] border-amber-400 bg-slate-900/90 backdrop-blur-md shadow-[0_8px_28px_rgba(0,0,0,0.4),0_0_24px_rgba(251,191,36,0.5)] ring-[3px] ring-amber-400/25 group-hover:border-amber-300 group-hover:bg-slate-900 group-hover:shadow-[0_0_32px_rgba(251,191,36,0.8)] flex justify-center pt-3 transition-all duration-300">
              {/* Smooth Scrolling Wheel Indicator */}
              <div className="w-[9px] h-[18px] rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.95)] animate-mouse-wheel" />
            </div>
          </button>
        </div>
      )}

      <LoginModal
        isOpen={isStudentModalOpen}
        onClose={() => setIsStudentModalOpen(false)}
        defaultView="studentLogin"
      />
    </section>
  )
}
