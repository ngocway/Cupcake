'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Star,
  RotateCcw,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Square,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { PHONICS_DAY_1_DATA, PhonicsDayData } from '@/lib/phonics-45-days-units';
import {
  playPopSound,
  playCorrectSound,
  playWrongSound,
  playCheerSound,
  playSpokenText,
  stopSpokenAudio,
  triggerConfetti,
} from './PhonicsAudioEffects';
import { PhonicsWordIllustration } from './PhonicsWordIllustrations';
import { Particles } from '@/components/ui/particles';
import { ShineBorder } from '@/components/ui/shine-border';
import { SparklesText } from '@/components/ui/sparkles-text';
import { CoolMode, type CoolParticleOptions } from '@/components/ui/cool-mode';
import { Dock, DockWaveItem } from '@/components/ui/dock';
import { GlareHover } from '@/components/ui/glare-hover';
import { Ripple } from '@/components/ui/ripple';
import { ShimmerButton } from '@/components/ui/shimmer-button';
import { TextureCardStyled } from '@/components/ui/texture-card';

export interface PhonicsDecodableStoryStationProps {
  dayData?: PhonicsDayData;
  onComplete: (xp: number) => void;
  isAlreadyCompleted?: boolean;
  onClose?: () => void;
}

const STORY_WORD_COOL_OPTIONS: CoolParticleOptions = {
  particles: ['✨', '⭐', '📖'],
  particleCount: 6,
  size: 18,
};

const STORY_ACTION_COOL_OPTIONS: CoolParticleOptions = {
  particles: ['🌟', '✨', '🎉', '📚'],
  particleCount: 9,
  size: 21,
};

const BILINGUAL_EXPLANATION = {
  en: 'The story says: "The fat cat sat on the mat."',
  vi: 'Trong truyện có câu: "Chú mèo mập ngồi trên tấm thảm."',
};

function parseBilingualExplanation(raw: string) {
  if (!raw) return BILINGUAL_EXPLANATION;
  const parts = raw.split('|').map((s) => s.trim());
  const enRaw = parts[0] || raw;
  const viRaw = parts[1] || '';
  return {
    en: enRaw.replace(/^\[EN\]\s*/i, '').trim(),
    vi: viRaw.replace(/^\[VI\]\s*/i, '').trim() || enRaw.replace(/^\[EN\]\s*/i, '').trim(),
  };
}

function fireStoryConfetti(particleCount = 95) {
  try {
    confetti({
      particleCount,
      spread: 82,
      origin: { y: 0.6 },
      colors: ['#38bdf8', '#fbbf24', '#34d399', '#f472b6', '#60a5fa'],
      zIndex: 9999,
    });
  } catch {
    triggerConfetti();
  }
}

/**
 * Splits a token like `"cat."` into `{ leading: "", word: "cat", trailing: "." }`
 * so punctuation is never trapped inside the highlighted phonics pill.
 */
function splitTokenPunctuation(token: string) {
  const match = token.match(/^([^a-zA-Z]*)([a-zA-Z]+)([^a-zA-Z]*)$/);
  if (!match) {
    return { leading: '', word: token, trailing: '' };
  }
  return {
    leading: match[1] || '',
    word: match[2] || '',
    trailing: match[3] || '',
  };
}

/**
 * Resolves up to 2 primary illustration words + caption for each story scene
 */
function getSceneVisualMeta(sceneIndex: number, dayData: PhonicsDayData) {
  if (dayData.day === 1) {
    const day1Meta = [
      { words: ['fat', 'cat'], caption: 'A fat cat' },
      { words: ['cat', 'hat'], caption: 'A yellow hat' },
      { words: ['rat', 'bat'], caption: 'A rat & a bat' },
      { words: ['cat', 'mat'], caption: 'On the mat' },
    ];
    return day1Meta[sceneIndex] || day1Meta[3];
  }

  const lineText = (dayData.decodableStory.lines[sceneIndex] || '').toLowerCase();
  const matchedWords = dayData.words.filter((item) => {
    const escaped = item.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(lineText);
  });
  const chosen = (
    matchedWords.length > 0
      ? matchedWords
      : [dayData.words[sceneIndex % dayData.words.length]].filter(Boolean)
  )
    .slice(0, 2)
    .map((w) => w.word);

  return {
    words: chosen,
    caption: chosen.join(' & '),
  };
}

/**
 * Giant Frameless Illustrated Tile inside the Storybook Stage
 */
function SceneArtTile({
  word,
  isDual,
  index,
}: {
  word: string;
  isDual: boolean;
  index: number;
}) {
  return (
    <motion.div
      animate={{
        y: index % 2 === 0 ? [0, -7, 0] : [-5, 5, -5],
        rotate: isDual ? (index === 0 ? -2 : 2) : 0,
      }}
      transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
      className="shrink-0"
    >
      <GlareHover
        background="#ffffff"
        color="#ffffff"
        opacity={0.45}
        duration={550}
        className={`${
          isDual
            ? 'w-[min(36vw,clamp(138px,26dvh,225px))]'
            : 'w-[min(60vw,clamp(175px,31dvh,265px))]'
        } aspect-square rounded-[28px] sm:rounded-[32px] border-[3px] border-white shadow-[0_12px_28px_rgba(2,132,199,0.16),0_4px_0_#bae6fd] overflow-hidden`}
      >
        <PhonicsWordIllustration
          word={word}
          size={240}
          frameless
          className="w-full h-full"
        />
      </GlareHover>
    </motion.div>
  );
}

/**
 * Dynamic Oversized Storybook Scene Canvas for the currently focused story line
 */
function StorySceneIllustration({
  sceneIndex,
  dayData,
  isSpeaking,
}: {
  sceneIndex: number;
  dayData: PhonicsDayData;
  isSpeaking?: boolean;
}) {
  const { words: displayWords, caption } = getSceneVisualMeta(sceneIndex, dayData);

  const bgThemes = [
    'from-[#dbeafe] via-[#eff6ff] to-[#fef3c7]',
    'from-[#e0f2fe] via-[#f5f3ff] to-[#fce7f3]',
    'from-[#ede9fe] via-[#ecfeff] to-[#fef9c3]',
    'from-[#dcfce7] via-[#e0f2fe] to-[#ffedd5]',
  ];

  return (
    <div
      className={`relative w-full h-full rounded-[26px] sm:rounded-[30px] bg-gradient-to-br ${
        bgThemes[sceneIndex % bgThemes.length]
      } border-2 border-white shadow-[inset_0_3px_10px_rgba(255,255,255,0.9),0_8px_22px_rgba(2,132,199,0.1)] flex flex-col items-center justify-center px-3 py-3 sm:px-6 sm:py-4 overflow-hidden transition-transform duration-300 ${
        isSpeaking ? 'ring-4 ring-amber-300/90 scale-[1.015]' : ''
      }`}
    >
      {/* Playful Floating Storybook Blobs & Sparkles */}
      <div className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/55 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-amber-300/35 blur-2xl" />
      <span className="pointer-events-none absolute top-3 left-4 text-lg sm:text-xl opacity-75 animate-pulse">
        ✨
      </span>
      <span className="pointer-events-none absolute top-3 right-4 text-lg sm:text-xl opacity-75 animate-pulse">
        🌟
      </span>

      <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-5">
        {displayWords.map((w, idx) => (
          <SceneArtTile
            key={`${sceneIndex}-${w}`}
            word={w}
            isDual={displayWords.length > 1}
            index={idx}
          />
        ))}
      </div>

      <span className="relative z-10 mt-2.5 sm:mt-3 px-4 py-1 rounded-full bg-white/95 border-2 border-sky-100 text-xs sm:text-sm font-black text-sky-800 shadow-sm">
        Trang {sceneIndex + 1} • {caption}
      </span>
    </div>
  );
}

export function PhonicsDecodableStoryStation({
  dayData = PHONICS_DAY_1_DATA,
  onComplete,
  onClose,
}: PhonicsDecodableStoryStationProps) {
  const story = dayData.decodableStory;
  const quizQuestions = React.useMemo(
    () =>
      story.comprehensionQuestions && story.comprehensionQuestions.length > 0
        ? story.comprehensionQuestions
        : [story.comprehensionQuestion],
    [story]
  );
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const currentQuiz = quizQuestions[quizIndex] || quizQuestions[0];
  const isLastQuiz = quizIndex >= quizQuestions.length - 1;
  const parsedExplanation = parseBilingualExplanation(currentQuiz.explanation);
  const wordPartsMap = React.useMemo(() => {
    const map: Record<string, { onset: string; rime: string }> = {};
    for (const item of dayData.words) {
      map[item.word.toLowerCase()] = { onset: item.onset, rime: item.rime };
    }
    return map;
  }, [dayData.words]);

  const [mode, setMode] = useState<'story' | 'quiz' | 'completed'>('story');
  const [activeLineIndex, setActiveLineIndex] = useState<number | null>(null);
  const [focusedSceneIndex, setFocusedSceneIndex] = useState<number>(0);
  const [pageDirection, setPageDirection] = useState<1 | -1>(1);
  const [readLines, setReadLines] = useState<Set<number>>(() => new Set());
  const [isPlayingAll, setIsPlayingAll] = useState(false);

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const playbackIdRef = useRef(0);
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrongTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fullscreen state listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Cleanup timers & cancel audio loop on unmount
  useEffect(() => {
    return () => {
      playbackIdRef.current += 1;
      stopSpokenAudio();
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
      if (wrongTimerRef.current) clearTimeout(wrongTimerRef.current);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen permission errors
    }
  };

  // Read a single sentence line + animate page turn to its matching scene
  const handleReadLine = async (line: string, idx: number) => {
    const runId = ++playbackIdRef.current;
    setIsPlayingAll(false);
    setPageDirection(idx >= focusedSceneIndex ? 1 : -1);
    setFocusedSceneIndex(idx);
    setActiveLineIndex(idx);
    setReadLines((prev) => new Set([...prev, idx]));
    playPopSound();

    try {
      await playSpokenText(line);
    } catch {
      // Ignore audio errors
    } finally {
      if (playbackIdRef.current === runId) {
        setActiveLineIndex(null);
      }
    }
  };

  // Read full story sequentially (or stop if currently playing)
  const handleToggleReadAll = async () => {
    if (isPlayingAll) {
      playbackIdRef.current += 1;
      stopSpokenAudio();
      setIsPlayingAll(false);
      setActiveLineIndex(null);
      playPopSound();
      return;
    }

    const runId = ++playbackIdRef.current;
    playPopSound();
    setIsPlayingAll(true);

    for (let i = 0; i < story.lines.length; i++) {
      if (playbackIdRef.current !== runId) return;
      setPageDirection(1);
      setFocusedSceneIndex(i);
      setActiveLineIndex(i);
      setReadLines((prev) => new Set([...prev, i]));
      try {
        await playSpokenText(story.lines[i]);
      } catch {
        // Ignore audio errors
      }
    }

    if (playbackIdRef.current === runId) {
      setActiveLineIndex(null);
      setIsPlayingAll(false);
    }
  };

  // Tap an individual -at word pill to hear isolated word pronunciation
  const handleWordClick = (cleanWord: string, lineIdx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    playbackIdRef.current += 1;
    setIsPlayingAll(false);
    setActiveLineIndex(null);
    setFocusedSceneIndex(lineIdx);
    playPopSound();
    void playSpokenText(cleanWord);
  };

  const handleOpenQuiz = () => {
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    if (wrongTimerRef.current) clearTimeout(wrongTimerRef.current);
    playbackIdRef.current += 1;
    setIsPlayingAll(false);
    setActiveLineIndex(null);
    setQuizIndex(0);
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
    setMode('quiz');
    playPopSound();
    const firstQ = quizQuestions[0]?.question;
    if (firstQ) {
      setTimeout(() => {
        void playSpokenText(firstQ);
      }, 280);
    }
  };

  const handleAdvanceQuiz = () => {
    if (finishTimerRef.current) {
      clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    if (wrongTimerRef.current) {
      clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = null;
    }

    if (isLastQuiz) {
      onComplete(20);
      setMode('completed');
      fireStoryConfetti(120);
      return;
    }

    const nextIdx = quizIndex + 1;
    setQuizIndex(nextIdx);
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
    playPopSound();
    const nextQ = quizQuestions[nextIdx]?.question;
    if (nextQ) {
      setTimeout(() => {
        void playSpokenText(nextQ);
      }, 240);
    }
  };

  const handleAnswerClick = (option: string) => {
    if (selectedAnswer !== null && isAnswerCorrect === true) return;
    if (wrongTimerRef.current) clearTimeout(wrongTimerRef.current);

    setSelectedAnswer(option);

    if (option === currentQuiz.correctAnswer) {
      setIsAnswerCorrect(true);
      playPopSound();
      playCorrectSound();
      playCheerSound();
      fireStoryConfetti(isLastQuiz ? 110 : 60);

      // Show praise + bilingual explanation briefly (~1.9s) before auto-advancing
      finishTimerRef.current = setTimeout(() => {
        handleAdvanceQuiz();
      }, 1900);
    } else {
      setIsAnswerCorrect(false);
      playWrongSound();
      wrongTimerRef.current = setTimeout(() => {
        setSelectedAnswer(null);
        setIsAnswerCorrect(null);
      }, 720);
    }
  };

  const handleReplayStory = () => {
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    if (wrongTimerRef.current) clearTimeout(wrongTimerRef.current);
    playbackIdRef.current += 1;
    setQuizIndex(0);
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
    setPageDirection(-1);
    setFocusedSceneIndex(0);
    setMode('story');
    playPopSound();
  };

  return (
    <div className="fixed inset-0 z-50 w-screen h-dvh overflow-hidden flex flex-col justify-between select-none font-sans bg-gradient-to-br from-[#c9e6ff] via-[#eaf5ff] to-[#fff9eb]">
      {/* Fredoka Display Typography */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700;900&display=swap');
        .font-fredoka {
          font-family: 'Fredoka', 'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
      `}</style>

      {/* Soft Sky-Cloud & Cream Ambient Glow Blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-sky-300/35 blur-3xl" />
      <div className="pointer-events-none absolute top-1/4 -right-24 w-[440px] h-[440px] rounded-full bg-blue-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 w-[500px] h-80 rounded-full bg-amber-200/40 blur-3xl" />

      {/* Magic UI Sky & Starlight Particles */}
      <Particles
        className="absolute inset-0 z-0"
        quantity={45}
        staticity={45}
        ease={60}
        size={1.6}
        color="#2563eb"
      />
      <Particles
        className="absolute inset-0 z-0"
        quantity={30}
        staticity={50}
        ease={65}
        size={1.8}
        color="#f59e0b"
      />

      {/* ========================================================================= */}
      {/* 1. FLOATING CORNER TOP CONTROLS (Maximizes vertical storybook space!)     */}
      {/* ========================================================================= */}
      <header className="pointer-events-none absolute top-0 inset-x-0 z-30 w-full px-3 py-2.5 sm:px-6 sm:py-3.5 flex items-center justify-between gap-2 bg-transparent">
        {/* Left: Back to Map */}
        <div className="pointer-events-auto">
          {onClose && (
            <button
              type="button"
              onClick={() => {
                playbackIdRef.current += 1;
                onClose();
              }}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-2xl bg-white/95 hover:bg-white text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-1.5 border-2 border-sky-100 shadow-[0_3px_0_#bae6fd,0_6px_14px_rgba(2,132,199,0.12)] active:translate-y-[2px] active:shadow-[0_1px_0_#bae6fd] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-sky-600" />
              <span className="hidden sm:inline">Quay lại Bản đồ</span>
              <span className="sm:hidden">Bản đồ</span>
            </button>
          )}
        </div>

        {/* Center: Storybook Title Pill with Magic UI SparklesText */}
        {mode !== 'completed' && (
          <div className="pointer-events-auto min-w-0 max-w-[50vw] sm:max-w-md px-3.5 sm:px-5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border-2 border-white shadow-[0_4px_18px_rgba(2,132,199,0.16)] flex items-center gap-1.5 sm:gap-2 font-fredoka">
            <BookOpen className="w-4 h-4 text-sky-600 flex-shrink-0" />
            <SparklesText
              sparklesCount={5}
              colors={{ first: '#0284c7', second: '#f59e0b' }}
              className="block truncate text-xs sm:text-base font-black text-sky-900 tracking-wide"
            >
              {story.title}
            </SparklesText>
          </div>
        )}

        {/* Right: Fullscreen Toggle */}
        <div className="pointer-events-auto">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-2xl bg-white/95 hover:bg-white text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-1.5 border-2 border-sky-100 shadow-[0_3px_0_#bae6fd,0_6px_14px_rgba(2,132,199,0.12)] active:translate-y-[2px] active:shadow-[0_1px_0_#bae6fd] transition-all cursor-pointer"
            title="Bật/Tắt Toàn Màn Hình"
          >
            {isFullscreen ? (
              <Minimize className="w-4 h-4 text-sky-600" />
            ) : (
              <Maximize className="w-4 h-4 text-sky-600" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
            </span>
          </button>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. GIANT PICTURE BOOK FOCUS STAGE (Hướng 2) OR ENLARGED STORY QUIZ PAGE   */}
      {/* ========================================================================= */}
      {mode !== 'completed' ? (
        <main
          className={`relative z-10 flex-1 w-full mx-auto flex flex-col items-center justify-center px-3 sm:px-6 pt-14 pb-3 min-h-0 overflow-y-auto overflow-x-hidden ${
            mode === 'story' ? 'max-w-[780px]' : 'max-w-5xl'
          }`}
        >
          <AnimatePresence mode="wait">
            {mode === 'story' ? (
              /* =============================================================== */
              /* SPREAD A: GIANT PICTURE BOOK FOCUS (1 Big Scene + 1 Big Line)   */
              /* =============================================================== */
              <motion.div
                key="story-picture-book"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.24 }}
                className="relative w-full font-fredoka"
              >
                {/* Ambient Magic UI Ripple Glow Halo behind Picture Book */}
                <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] z-0 hidden sm:block">
                  <Ripple
                    mainCircleSize={300}
                    circleGap={65}
                    numCircles={3}
                    mainCircleOpacity={0.22}
                    className="mask-none overflow-visible"
                    circleClassName="border-2 border-sky-400/60 bg-sky-300/15 shadow-none [--duration:3.2s]"
                  />
                </div>

                {/* Tilted Preschool Toy-Book Stacked Layers Behind */}
                <div className="pointer-events-none absolute inset-0 translate-y-3.5 -rotate-[2.1deg] scale-[0.97] rounded-[34px] bg-gradient-to-b from-pink-100 to-rose-200/80 border-2 border-rose-200 shadow-[0_8px_0_#fda4af]" />
                <div className="pointer-events-none absolute inset-0 translate-y-2 rotate-[1.7deg] scale-[0.985] rounded-[34px] bg-gradient-to-b from-amber-50 to-amber-200/80 border-2 border-amber-200 shadow-[0_8px_0_#fcd34d]" />

                {/* Tactile Main Hardcover Book Frame */}
                <TextureCardStyled className="relative z-10 w-full rounded-[34px] sm:rounded-[38px] bg-gradient-to-b from-[#7dd3fc] via-[#38bdf8] to-[#0284c7] p-[5px] sm:p-2 shadow-[0_10px_0_#0369a1,0_24px_55px_rgba(2,132,199,0.28)] border-none">
                  <div className="relative w-full rounded-[20px] sm:rounded-[24px] bg-gradient-to-b from-[#fffdf9] via-[#ffffff] to-[#f0f9ff] px-3.5 py-3 sm:px-6 sm:py-4 text-slate-800 flex flex-col gap-3 sm:gap-4 overflow-hidden">
                    <ShineBorder
                      borderWidth={3}
                      duration={12}
                      shineColor={['#FDE047', '#F472B6', '#38BDF8']}
                    />
                    {/* Book Top Action Ribbon: Page Progress + Read All + Quiz Time */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs sm:text-sm font-black shadow-sm border-2 border-white flex items-center gap-1.5">
                          <span>📖</span>
                          <span>
                            Trang {focusedSceneIndex + 1} / {story.lines.length}
                          </span>
                        </span>
                        <span className="hidden xs:inline-flex px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-extrabold text-amber-700">
                          Đã đọc {readLines.size}/{story.lines.length} ✨
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <CoolMode options={STORY_ACTION_COOL_OPTIONS} className="inline-flex">
                          <button
                            type="button"
                            onClick={() => void handleToggleReadAll()}
                            className="group/read relative cursor-pointer border-none bg-transparent p-0 outline-none"
                          >
                            <span
                              className={`pointer-events-none absolute inset-0 translate-y-[3.5px] rounded-xl ${
                                isPlayingAll ? 'bg-[#be123c]' : 'bg-[#0369a1]'
                              }`}
                            />
                            <span
                              className={`relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl border-2 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-[inset_0_2px_1px_rgba(255,255,255,0.5)] transition-transform duration-100 -translate-y-[1px] group-hover/read:-translate-y-[2px] group-active/read:translate-y-[2.5px] ${
                                isPlayingAll
                                  ? 'bg-gradient-to-b from-rose-400 to-rose-600 border-rose-200'
                                  : 'bg-gradient-to-b from-[#38bdf8] to-[#0284c7] border-[#bae6fd]'
                              }`}
                            >
                              {isPlayingAll ? (
                                <>
                                  <Square className="w-3.5 h-3.5 fill-white" />
                                  <span>Dừng đọc</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-4 h-4 stroke-[2.6]" />
                                  <span>Đọc cả truyện</span>
                                </>
                              )}
                            </span>
                          </button>
                        </CoolMode>

                        <CoolMode options={STORY_ACTION_COOL_OPTIONS} className="inline-flex">
                          <ShimmerButton
                            type="button"
                            onClick={handleOpenQuiz}
                            shimmerColor="#fef08a"
                            shimmerDuration="2.4s"
                            background="linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)"
                            borderRadius="14px"
                            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-black border-2 border-amber-200 shadow-[0_3.5px_0_#b45309] active:translate-y-[2px] flex items-center gap-1"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-yellow-100" />
                            <span>Quiz Time!</span>
                          </ShimmerButton>
                        </CoolMode>
                      </div>
                    </div>

                    {/* ANIMATED BOOK PAGE TURN (1 Giant Scene + 1 Giant Sentence) */}
                    <AnimatePresence mode="wait" custom={pageDirection}>
                      {(() => {
                        const currentLine =
                          story.lines[focusedSceneIndex] || story.lines[0] || '';
                        const tokens = currentLine.split(' ');
                        const isLineSpeaking = activeLineIndex === focusedSceneIndex;

                        return (
                          <motion.div
                            key={focusedSceneIndex}
                            custom={pageDirection}
                            initial={{ opacity: 0, x: pageDirection * 56, scale: 0.97 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: pageDirection * -56, scale: 0.97 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                            className="flex flex-col gap-3 sm:gap-4"
                          >
                            {/* 1. GIANT CLICKABLE PICTURE STAGE */}
                            <div
                              onClick={() => void handleReadLine(currentLine, focusedSceneIndex)}
                              className="w-full h-[clamp(205px,35dvh,320px)] cursor-pointer"
                              title="Bấm vào tranh để nghe câu truyện"
                            >
                              <StorySceneIllustration
                                sceneIndex={focusedSceneIndex}
                                dayData={dayData}
                                isSpeaking={isLineSpeaking}
                              />
                            </div>

                            {/* 2. GIANT INTERACTIVE STORY SENTENCE BOX */}
                            <div
                              onClick={() => void handleReadLine(currentLine, focusedSceneIndex)}
                              className={`group/line relative w-full rounded-[24px] sm:rounded-[28px] border-2 px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between gap-3 cursor-pointer transition-all ${
                                isLineSpeaking
                                  ? 'bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 border-amber-400 shadow-[0_8px_22px_rgba(251,191,36,0.3)] scale-[1.01]'
                                  : 'bg-gradient-to-r from-[#f8fbff] via-[#fffdf9] to-[#fefce8] border-sky-200 hover:border-sky-300 shadow-[inset_0_2px_6px_rgba(255,255,255,0.95),0_4px_14px_rgba(2,132,199,0.08)]'
                              }`}
                            >
                              <div className="flex-1 flex flex-wrap items-baseline justify-center sm:justify-start gap-x-2 sm:gap-x-2.5 gap-y-1.5 text-xl sm:text-3xl lg:text-[34px] font-black leading-snug">
                                {tokens.map((rawToken, wIdx) => {
                                  const { leading, word, trailing } =
                                    splitTokenPunctuation(rawToken);
                                  const cleanLower = word.toLowerCase();
                                  const phonicsParts = wordPartsMap[cleanLower];

                                  if (!phonicsParts) {
                                    return (
                                      <span key={wIdx} className="text-slate-700">
                                        {rawToken}
                                      </span>
                                    );
                                  }

                                  return (
                                    <span key={wIdx} className="inline-flex items-baseline">
                                      {leading && (
                                        <span className="text-slate-700">{leading}</span>
                                      )}
                                      <CoolMode
                                        options={STORY_WORD_COOL_OPTIONS}
                                        className="inline-flex"
                                      >
                                        <button
                                          type="button"
                                          onClick={(e) =>
                                            handleWordClick(cleanLower, focusedSceneIndex, e)
                                          }
                                          className="px-2.5 py-0.5 rounded-2xl bg-gradient-to-b from-white to-sky-50 border-2 border-sky-200 shadow-[0_3px_0_#bae6fd] hover:border-amber-300 hover:scale-108 active:translate-y-[2px] transition-all cursor-pointer font-black"
                                          title={`Nghe từ "${cleanLower}"`}
                                        >
                                          <span className="text-[#e11d48]">
                                            {phonicsParts.onset}
                                          </span>
                                          <span className="text-[#0284c7]">
                                            {phonicsParts.rime}
                                          </span>
                                        </button>
                                      </CoolMode>
                                      {trailing && (
                                        <span className="text-slate-700 ml-0.5">
                                          {trailing}
                                        </span>
                                      )}
                                    </span>
                                  );
                                })}
                              </div>

                              {/* Hero 3D Pushable Sentence Speaker Button */}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  void handleReadLine(currentLine, focusedSceneIndex);
                                }}
                                className="group/spk relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 cursor-pointer border-none bg-transparent p-0 outline-none"
                                title="Nghe câu truyện"
                              >
                                <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-2xl bg-[#b45309]" />
                                <span
                                  className={`relative w-full h-full rounded-2xl bg-gradient-to-b from-[#fde047] via-[#fbbf24] to-[#f59e0b] border-2 border-[#fef08a] text-amber-950 flex items-center justify-center shadow-[inset_0_2px_2px_rgba(255,255,255,0.8)] transition-transform duration-100 -translate-y-[1px] group-hover/spk:-translate-y-[2.5px] group-active/spk:translate-y-[3px] ${
                                    isLineSpeaking ? 'ring-4 ring-amber-300 scale-105' : ''
                                  }`}
                                >
                                  <Volume2 className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.6]" />
                                </span>
                              </button>
                            </div>
                          </motion.div>
                        );
                      })()}
                    </AnimatePresence>
                  </div>
                </TextureCardStyled>
              </motion.div>
            ) : (
              /* =============================================================== */
              /* SPREAD B: INTERACTIVE STORY GAME SHOW QUIZ (Hướng 1!)          */
              /* =============================================================== */
              <motion.div
                key="quiz-page"
                initial={{ opacity: 0, x: 36, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                className="relative w-full font-fredoka"
              >
                {/* Ambient Magic UI Ripple Spotlight Halo */}
                <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] z-0 hidden sm:block">
                  <Ripple
                    mainCircleSize={340}
                    circleGap={72}
                    numCircles={3}
                    mainCircleOpacity={0.22}
                    className="mask-none overflow-visible"
                    circleClassName="border-2 border-amber-400/60 bg-amber-300/15 shadow-none [--duration:3s]"
                  />
                </div>

                {/* Tilted Playful Pastel Game Show Layers Behind */}
                <div className="pointer-events-none absolute inset-0 translate-y-3.5 -rotate-[1.8deg] scale-[0.975] rounded-[36px] bg-gradient-to-b from-pink-100 to-rose-200/80 border-2 border-rose-200 shadow-[0_8px_0_#fda4af]" />
                <div className="pointer-events-none absolute inset-0 translate-y-2 rotate-[1.4deg] scale-[0.988] rounded-[36px] bg-gradient-to-b from-amber-50 to-amber-200/80 border-2 border-amber-200 shadow-[0_8px_0_#fcd34d]" />

                <TextureCardStyled className="relative z-10 w-full rounded-[34px] sm:rounded-[38px] bg-gradient-to-b from-[#7dd3fc] via-[#38bdf8] to-[#0284c7] p-[5px] sm:p-2 shadow-[0_10px_0_#0369a1,0_26px_60px_rgba(2,132,199,0.28)] border-none">
                  <div className="relative w-full rounded-[22px] sm:rounded-[26px] p-4 sm:p-6 lg:p-8 bg-gradient-to-b from-[#f8fbff] via-[#fffdf9] to-[#fefce8] text-slate-800 flex flex-col gap-4 sm:gap-5 overflow-hidden">
                    <ShineBorder
                      borderWidth={3}
                      duration={12}
                      shineColor={['#FDE047', '#F472B6', '#38BDF8']}
                    />

                    {/* Quiz Stage Top Bar: Back + 5-Step Progress + Game Badge */}
                    <div className="relative z-10 w-full flex flex-wrap items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
                          setMode('story');
                          playPopSound();
                        }}
                        className="px-4 py-2 rounded-2xl bg-white hover:bg-sky-50 text-sky-700 border-2 border-sky-200 shadow-[0_3px_0_#bae6fd] active:translate-y-[2px] font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Quay lại truyện</span>
                      </button>

                      {/* 5-Question Step Progress Capsules */}
                      <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-sky-100 shadow-sm">
                        <div className="flex items-center gap-1.5">
                          {quizQuestions.map((_, qIdx) => (
                            <span
                              key={qIdx}
                              className={`h-3 rounded-full transition-all ${
                                qIdx < quizIndex
                                  ? 'w-3 bg-emerald-500 shadow-2xs'
                                  : qIdx === quizIndex
                                  ? 'w-8 bg-gradient-to-r from-amber-400 to-orange-400 shadow-2xs'
                                  : 'w-3 bg-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="ml-1 text-xs sm:text-base font-black text-sky-900">
                          Câu {quizIndex + 1} / {quizQuestions.length}
                        </span>
                      </div>

                      <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 text-amber-950 border-2 border-white shadow-sm text-xs sm:text-sm font-black flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-800" />
                        <span>Story Game Show</span>
                      </span>
                    </div>

                    {/* Game Show Main Content: Animated Per-Question Stage */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={quizIndex}
                        initial={{ opacity: 0, x: 28 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -28 }}
                        transition={{ duration: 0.22 }}
                        className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center"
                      >
                        {/* LEFT SPOTLIGHT STAGE (4 cols): Illustrated Story Cast & Reaction */}
                        {(() => {
                          const visualMeta = getSceneVisualMeta(
                            quizIndex % Math.max(1, story.lines.length),
                            dayData
                          );
                          const castWords = visualMeta.words;
                          return (
                            <div className="lg:col-span-4 rounded-[28px] bg-gradient-to-br from-[#e0f2fe] via-[#f5f3ff] to-[#fef3c7] border-2 border-white shadow-[inset_0_3px_10px_rgba(255,255,255,0.95),0_10px_24px_rgba(2,132,199,0.12)] p-4 sm:p-5 flex flex-col items-center justify-center gap-3.5 relative overflow-hidden">
                              <span className="pointer-events-none absolute top-2.5 left-3.5 text-lg opacity-75 animate-pulse">
                                ✨
                              </span>
                              <span className="pointer-events-none absolute top-2.5 right-3.5 text-lg opacity-75 animate-pulse">
                                🌟
                              </span>

                              <div className="flex items-center justify-center gap-3">
                                {castWords.map((w, i) => (
                                  <motion.div
                                    key={`${quizIndex}-${w}`}
                                    animate={
                                      isAnswerCorrect === true
                                        ? { y: [0, -12, 0], scale: [1, 1.08, 1] }
                                        : isAnswerCorrect === false
                                        ? { rotate: [-4, 4, -4, 0] }
                                        : { y: i % 2 === 0 ? [0, -6, 0] : [-4, 4, -4] }
                                    }
                                    transition={{
                                      duration: isAnswerCorrect === true ? 0.65 : 2.8,
                                      repeat: isAnswerCorrect === null ? Infinity : 1,
                                      ease: 'easeInOut',
                                    }}
                                  >
                                    <GlareHover
                                      background="#ffffff"
                                      color="#ffffff"
                                      opacity={0.42}
                                      duration={500}
                                      className={`${
                                        castWords.length > 1
                                          ? 'w-24 h-24 sm:w-32 sm:h-32'
                                          : 'w-36 h-36 sm:w-44 sm:h-44'
                                      } rounded-[24px] border-[3px] border-white shadow-[0_8px_20px_rgba(2,132,199,0.15)] overflow-hidden`}
                                    >
                                      <PhonicsWordIllustration
                                        word={w}
                                        size={180}
                                        frameless
                                        className="w-full h-full"
                                      />
                                    </GlareHover>
                                  </motion.div>
                                ))}
                              </div>

                              <div
                                className={`px-4 py-1.5 rounded-full border-2 text-xs sm:text-sm font-black shadow-xs transition-colors text-center ${
                                  isAnswerCorrect === true
                                    ? 'bg-emerald-500 text-white border-emerald-200'
                                    : isAnswerCorrect === false
                                    ? 'bg-rose-500 text-white border-rose-200'
                                    : 'bg-white/95 text-sky-800 border-sky-100'
                                }`}
                              >
                                {isAnswerCorrect === true
                                  ? '🎉 Tuyệt vời quá!'
                                  : isAnswerCorrect === false
                                  ? '💡 Thử lại chút nữa nào!'
                                  : `🎧 Nghe câu hỏi ${quizIndex + 1} nhé!`}
                              </div>
                            </div>
                          );
                        })()}

                        {/* RIGHT ARENA (8 cols): Hero Question Banner + 4 Candy 3D Cards */}
                        <div className="lg:col-span-8 flex flex-col gap-4 sm:gap-5">
                          {/* Question Hero Box */}
                          <div className="w-full rounded-[26px] sm:rounded-[30px] bg-gradient-to-r from-white via-[#fffdf7] to-[#f0f9ff] border-2 border-amber-200/85 px-5 py-4 sm:px-7 sm:py-5 shadow-[0_6px_20px_rgba(245,158,11,0.10),inset_0_2px_6px_rgba(255,255,255,0.95)] flex items-center justify-between gap-4">
                            <h3 className="flex-1 text-2xl sm:text-3xl lg:text-[34px] font-black text-slate-800 leading-snug text-left">
                              {currentQuiz.question}
                            </h3>
                            <button
                              type="button"
                              onClick={() => {
                                playPopSound();
                                void playSpokenText(currentQuiz.question);
                              }}
                              className="group/qspk relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 cursor-pointer border-none bg-transparent p-0 outline-none"
                              title="Nghe lại câu hỏi"
                            >
                              <span className="pointer-events-none absolute inset-0 translate-y-[4.5px] rounded-2xl bg-[#b45309]" />
                              <span className="relative w-full h-full rounded-2xl bg-gradient-to-b from-[#fde047] via-[#fbbf24] to-[#f59e0b] border-2 border-[#fef08a] text-amber-950 flex items-center justify-center shadow-[inset_0_2px_2px_rgba(255,255,255,0.8)] transition-transform duration-100 -translate-y-[1px] group-hover/qspk:-translate-y-[2.5px] group-active/qspk:translate-y-[3px]">
                                <Volume2 className="w-7 h-7 stroke-[2.6]" />
                              </span>
                            </button>
                          </div>

                          {/* 2x2 Candy Pastel 3D Pushable Answer Cards */}
                          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                            {currentQuiz.options.map((opt, optIdx) => {
                              const isSelected = selectedAnswer === opt;
                              const isCorrectOpt = isSelected && isAnswerCorrect === true;
                              const isWrongOpt = isSelected && isAnswerCorrect === false;
                              const candyThemes = [
                                {
                                  surface:
                                    'bg-gradient-to-b from-[#f0f9ff] to-[#e0f2fe] hover:from-[#e0f2fe] hover:to-[#bae6fd] border-sky-200',
                                  edge: 'bg-[#38bdf8]',
                                  badge: 'bg-sky-500 text-white border-sky-300',
                                },
                                {
                                  surface:
                                    'bg-gradient-to-b from-[#fffbeb] to-[#fef3c7] hover:from-[#fef3c7] hover:to-[#fde68a] border-amber-200',
                                  edge: 'bg-[#f59e0b]',
                                  badge: 'bg-amber-500 text-white border-amber-300',
                                },
                                {
                                  surface:
                                    'bg-gradient-to-b from-[#fdf2f8] to-[#fce7f3] hover:from-[#fce7f3] hover:to-[#fbcfe8] border-pink-200',
                                  edge: 'bg-[#f472b6]',
                                  badge: 'bg-pink-500 text-white border-pink-300',
                                },
                                {
                                  surface:
                                    'bg-gradient-to-b from-[#ecfdf5] to-[#d1fae5] hover:from-[#d1fae5] hover:to-[#a7f3d0] border-emerald-200',
                                  edge: 'bg-[#34d399]',
                                  badge: 'bg-emerald-500 text-white border-emerald-300',
                                },
                              ];
                              const theme = candyThemes[optIdx % candyThemes.length];
                              const optLetters = ['A', 'B', 'C', 'D'];

                              return (
                                <motion.div
                                  key={opt}
                                  animate={
                                    isWrongOpt
                                      ? { x: [0, -10, 10, -7, 7, 0] }
                                      : isCorrectOpt
                                      ? { scale: 1.03 }
                                      : { scale: 1 }
                                  }
                                  transition={{ duration: 0.4 }}
                                >
                                  <CoolMode options={STORY_WORD_COOL_OPTIONS} className="w-full block">
                                    <button
                                      type="button"
                                      onClick={() => handleAnswerClick(opt)}
                                      disabled={selectedAnswer !== null && isAnswerCorrect === true}
                                      className="group/opt relative w-full cursor-pointer border-none bg-transparent p-0 outline-none text-left"
                                    >
                                      <span
                                        className={`pointer-events-none absolute inset-0 translate-y-[5px] rounded-[22px] ${
                                          isCorrectOpt
                                            ? 'bg-[#047857]'
                                            : isWrongOpt
                                            ? 'bg-[#be123c]'
                                            : theme.edge
                                        }`}
                                      />
                                      <GlareHover
                                        width="100%"
                                        background="transparent"
                                        color="#ffffff"
                                        opacity={0.45}
                                        duration={500}
                                        className="w-full rounded-[22px]"
                                      >
                                        <span
                                          className={`relative w-full px-5 py-4 sm:py-5 rounded-[22px] border-2 font-black text-lg sm:text-xl lg:text-2xl flex items-center justify-between gap-2.5 transition-transform duration-100 -translate-y-[1px] group-hover/opt:enabled:-translate-y-[2.5px] group-active/opt:enabled:translate-y-[3.5px] shadow-[inset_0_2px_2px_rgba(255,255,255,0.8)] ${
                                            isCorrectOpt
                                              ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 border-emerald-200 text-white shadow-md'
                                              : isWrongOpt
                                              ? 'bg-gradient-to-b from-rose-400 to-rose-600 border-rose-200 text-white'
                                              : `${theme.surface} text-slate-800`
                                          }`}
                                        >
                                          <span className="flex items-center gap-3 min-w-0">
                                            <span
                                              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-2 text-sm sm:text-base font-black flex items-center justify-center shrink-0 shadow-2xs ${
                                                isCorrectOpt || isWrongOpt
                                                  ? 'bg-white/25 text-white border-white/50'
                                                  : theme.badge
                                              }`}
                                            >
                                              {optLetters[optIdx] || optIdx + 1}
                                            </span>
                                            <span className="leading-snug">{opt}</span>
                                          </span>
                                          {isCorrectOpt && (
                                            <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7 text-white flex-shrink-0" />
                                          )}
                                        </span>
                                      </GlareHover>
                                    </button>
                                  </CoolMode>
                                </motion.div>
                              );
                            })}
                          </div>

                          {/* Praise + Bilingual Explanation Banner + Manual Next CTA */}
                          <AnimatePresence>
                            {isAnswerCorrect === true && (
                              <motion.div
                                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="w-full px-5 py-4 rounded-[22px] bg-gradient-to-r from-emerald-50 via-teal-50 to-amber-50 border-2 border-emerald-300 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left font-sans"
                              >
                                <div className="min-w-0">
                                  <p className="text-sm sm:text-base font-black text-emerald-700 mb-1 font-fredoka">
                                    🎉 Awesome! You got it right!
                                  </p>
                                  <p className="text-xs sm:text-sm font-bold text-slate-700">
                                    <span className="text-sky-700 font-black">[EN]</span>{' '}
                                    {parsedExplanation.en}
                                  </p>
                                  <p className="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
                                    <span className="text-emerald-700 font-black">[VI]</span>{' '}
                                    {parsedExplanation.vi}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={handleAdvanceQuiz}
                                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-fredoka font-black text-xs sm:text-sm shrink-0 cursor-pointer shadow-sm"
                                >
                                  {isLastQuiz ? 'Hoàn thành! 🏆' : 'Câu tiếp theo ➔'}
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </TextureCardStyled>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      ) : (
        /* ========================================================================= */
        /* 3. DESTINATION STATION CELEBRATION (+20 XP - Final Station Complete!)     */
        /* ========================================================================= */
        <main className="relative z-20 flex-1 w-full flex flex-col items-center justify-center px-4 pt-14 pb-6 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-white/95 backdrop-blur-md rounded-[34px] border-3 border-sky-300 p-7 sm:p-8 shadow-[0_10px_0_#7dd3fc,0_24px_50px_rgba(2,132,199,0.22)] flex flex-col items-center text-center animate-in zoom-in-95 font-fredoka overflow-hidden">
            <ShineBorder
              borderWidth={3}
              duration={12}
              shineColor={['#38BDF8', '#FBBF24', '#F472B6']}
            />

            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-white flex items-center justify-center text-4xl shadow-lg mb-4 animate-bounce border-3 border-white">
              🏆
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
              Chinh Phục Đích Đến Trạm 4!
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mb-5 font-sans">
              Bé đã đọc trọn vẹn câu chuyện <strong>&ldquo;{story.title}&rdquo;</strong> và trả lời xuất sắc câu hỏi đọc hiểu!
            </p>

            <div className="flex items-center gap-2.5 bg-amber-50 px-5 py-2.5 rounded-2xl border-2 border-amber-200 mb-6">
              <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
              <span className="font-black text-amber-700 text-lg">
                +20 XP &amp; Hoàn Thành Trạm Đích
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleReplayStory}
                className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-all cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Đọc lại truyện</span>
              </button>

              {onClose && (
                <CoolMode options={STORY_ACTION_COOL_OPTIONS} className="inline-flex">
                  <button
                    type="button"
                    onClick={onClose}
                    className="group/done relative inline-flex cursor-pointer border-none bg-transparent p-0 outline-none"
                  >
                    <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#0369a1]" />
                    <span className="relative px-6 py-2.5 rounded-full bg-gradient-to-b from-[#38bdf8] via-[#0ea5e9] to-[#0284c7] border-2 border-[#bae6fd] text-white font-black text-sm shadow-[inset_0_2px_2px_rgba(255,255,255,0.55)] transition-transform duration-100 -translate-y-[1px] group-hover/done:-translate-y-[2px] group-active/done:translate-y-[3px]">
                      Trở về Bản đồ ➔
                    </span>
                  </button>
                </CoolMode>
              )}
            </div>
          </div>
        </main>
      )}

      {/* ========================================================================= */}
      {/* 4. BOTTOM INTERACTIVE STORYBOOK DOCK (Pictured Pages + Prev/Next Turn!)   */}
      {/* ========================================================================= */}
      {mode === 'story' && (
        <footer className="relative z-20 w-full flex-shrink-0 px-3 pt-1 pb-3 sm:px-8 sm:pb-4 flex items-center justify-center">
          <div className="w-full max-w-3xl flex items-center justify-between gap-2 sm:gap-4 font-fredoka">
            {/* LEFT: 3D Prev Page */}
            <button
              type="button"
              onClick={() => {
                if (focusedSceneIndex > 0) {
                  const target = focusedSceneIndex - 1;
                  void handleReadLine(story.lines[target], target);
                }
              }}
              disabled={focusedSceneIndex === 0}
              className="group/prev relative inline-flex cursor-pointer select-none border-none bg-transparent p-0 outline-none disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
            >
              <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-2xl bg-[#94a3b8]" />
              <span className="relative inline-flex items-center gap-1 sm:gap-1.5 rounded-2xl bg-gradient-to-b from-white to-slate-100 border-2 border-white text-slate-700 px-3 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-black shadow-[inset_0_2px_2px_rgba(255,255,255,0.9)] transition-transform duration-100 -translate-y-[1px] group-hover/prev:enabled:-translate-y-[2px] group-active/prev:enabled:translate-y-[3px]">
                <ChevronLeft className="w-4 h-4 stroke-[2.8]" />
                <span>Trang trước</span>
              </span>
            </button>

            {/* CENTER: Magic UI Wave Dock of Illustrated Story Scenes */}
            <Dock
              iconDistance={125}
              direction="bottom"
              className="h-auto bg-white/90 backdrop-blur-md border-2 border-white rounded-[24px] px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_8px_24px_rgba(2,132,199,0.16),inset_0_2px_4px_rgba(255,255,255,0.95)] gap-2 sm:gap-3 overflow-visible"
            >
              {story.lines.map((line, idx) => {
                const isActivePage = idx === focusedSceneIndex;
                const isSeen = readLines.has(idx);
                const visual = getSceneVisualMeta(idx, dayData);
                const thumbWord = visual.words[0] || dayData.words[0]?.word || 'cat';

                return (
                  <DockWaveItem
                    key={idx}
                    maxScale={1.32}
                    maxLift={10}
                    className="flex items-center"
                  >
                    <button
                      type="button"
                      onClick={() => void handleReadLine(line, idx)}
                      className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 overflow-hidden transition-all cursor-pointer flex items-center justify-center p-1 ${
                        isActivePage
                          ? 'bg-sky-50 border-sky-400 ring-3 ring-amber-300/90 shadow-md'
                          : isSeen
                          ? 'bg-emerald-50 border-emerald-200 hover:border-sky-300'
                          : 'bg-white border-slate-200 hover:border-sky-300'
                      }`}
                      title={`Trang ${idx + 1}: ${visual.caption}`}
                    >
                      <div className="w-full h-full rounded-xl overflow-hidden">
                        <PhonicsWordIllustration
                          word={thumbWord}
                          size={48}
                          frameless
                          className="w-full h-full"
                        />
                      </div>
                      <span
                        className={`absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full text-[10px] font-black flex items-center justify-center border border-white ${
                          isActivePage
                            ? 'bg-sky-600 text-white'
                            : isSeen
                            ? 'bg-emerald-500 text-white'
                            : 'bg-slate-600/80 text-white'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </button>
                  </DockWaveItem>
                );
              })}
            </Dock>

            {/* RIGHT: 3D Next Page OR Glowing Quiz CTA on Final Page */}
            {focusedSceneIndex < story.lines.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  const target = focusedSceneIndex + 1;
                  void handleReadLine(story.lines[target], target);
                }}
                className="group/next relative inline-flex cursor-pointer select-none border-none bg-transparent p-0 outline-none flex-shrink-0"
              >
                <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-2xl bg-[#0369a1]" />
                <span className="relative inline-flex items-center gap-1 sm:gap-1.5 rounded-2xl bg-gradient-to-b from-[#38bdf8] via-[#0ea5e9] to-[#0284c7] border-2 border-[#bae6fd] text-white px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-black shadow-[inset_0_2px_2px_rgba(255,255,255,0.6)] transition-transform duration-100 -translate-y-[1px] group-hover/next:-translate-y-[2px] group-active/next:translate-y-[3px]">
                  <span>Trang sau</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.8]" />
                </span>
              </button>
            ) : (
              <CoolMode options={STORY_ACTION_COOL_OPTIONS} className="inline-flex">
                <button
                  type="button"
                  onClick={handleOpenQuiz}
                  className="group/next relative inline-flex cursor-pointer select-none border-none bg-transparent p-0 outline-none flex-shrink-0"
                >
                  <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-2xl bg-[#b45309]" />
                  <span className="relative inline-flex items-center gap-1 sm:gap-1.5 rounded-2xl bg-gradient-to-b from-[#fde047] via-[#fbbf24] to-[#f59e0b] border-2 border-[#fef9c3] text-amber-950 px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-black shadow-[inset_0_2px_2px_rgba(255,255,255,0.85)] transition-transform duration-100 -translate-y-[1px] group-hover/next:-translate-y-[2px] group-active/next:translate-y-[3px]">
                    <Sparkles className="w-4 h-4 text-amber-800" />
                    <span>Làm Quiz!</span>
                  </span>
                </button>
              </CoolMode>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}
