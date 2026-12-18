'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Eraser,
  Maximize,
  Minimize,
  Play,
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
  playToyBounceSound,
  playToyCarDriveSound,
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

export interface PhonicsCarTracingGameProps {
  dayData?: PhonicsDayData;
  onComplete: (xp: number) => void;
  isAlreadyCompleted?: boolean;
  onClose?: () => void;
  onSwitchToMonster?: () => void;
  onSwitchToBubbles?: () => void;
  isVi?: boolean;
  hideTopNav?: boolean;
}

interface TargetSlotDef {
  slotIdx: number;
  letter: string;
  phoneme: string;
  isVowel: boolean;
}

interface FieldTileDef {
  id: string;
  letter: string;
  phoneme: string;
  isVowel: boolean;
  x: number; // 0..1000 SVG coordinate
  y: number; // 0..560 SVG coordinate
}

interface Point2D {
  x: number;
  y: number;
}

const VB_W = 1000;
const VB_H = 560;
const CAR_START: Point2D = { x: 92, y: 292 };
const FINISH_FLAG: Point2D = { x: 904, y: 278 };

const VOWEL_TEAMS = new Set([
  'a', 'e', 'i', 'o', 'u', 'y',
  'ai', 'ay', 'ee', 'ea', 'ie', 'igh', 'oa', 'ow', 'oo',
  'ue', 'ew', 'ar', 'er', 'ir', 'or', 'ur', 'ou', 'oi', 'oy', 'au', 'aw',
]);

function isPhonicsVowelToken(token: string): boolean {
  const clean = token.toLowerCase().trim();
  return VOWEL_TEAMS.has(clean) || /^[aeiou]+$/.test(clean);
}

const DISTRACTOR_VOWELS = ['a', 'e', 'i', 'o', 'u'];
const DISTRACTOR_CONSONANTS = ['b', 'c', 'd', 'f', 'g', 'h', 'l', 'm', 'n', 'p', 'r', 's', 't'];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildTargetSlots(wordItem: PhonicsWordItem, fallbackVowel: string): TargetSlotDef[] {
  const parts = splitWordForBubbles(wordItem, fallbackVowel);
  const slots: TargetSlotDef[] = [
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
      isVowel: true, // Middle rime/vowel core highlighted as vowel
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

/**
 * Generates clean non-overlapping field positions left-to-right across 6 spacious lawn slots
 * so young children can easily steer smoothly from Start -> Target letters -> Finish Flag.
 */
function buildLawnTiles(slots: TargetSlotDef[], wordSeed: string): FieldTileDef[] {
  const usedLetters = new Set(slots.map((s) => s.letter.toLowerCase()));
  const availVowels = shuffleArray(DISTRACTOR_VOWELS.filter((v) => !usedLetters.has(v)));
  const availConsonants = shuffleArray(DISTRACTOR_CONSONANTS.filter((c) => !usedLetters.has(c)));

  const distractors: Array<{ letter: string; phoneme: string; isVowel: boolean }> = [];
  if (availVowels[0]) {
    distractors.push({ letter: availVowels[0], phoneme: availVowels[0], isVowel: true });
  }
  while (distractors.length < 2 && availConsonants.length > 0) {
    const c = availConsonants.shift()!;
    distractors.push({ letter: c, phoneme: c, isVowel: false });
  }

  // 3 columns x 2 rows in central safe zone [235..765] x [125..445]
  const colX = [265, 495, 725];
  const rowY = [150, 412];
  const jitter = () => (Math.random() - 0.5) * 44;

  // Target letters span columns cleanly (shuffled row top/bottom for variety)
  const targetRowChoices = shuffleArray([0, 1, Math.random() > 0.5 ? 0 : 1]);
  const occupiedSlots = new Set<string>();
  const tiles: FieldTileDef[] = [];

  slots.forEach((slot, idx) => {
    const colIdx = slots.length === 2 ? (idx === 0 ? 0 : 2) : idx;
    const rowIdx = targetRowChoices[idx] ?? 0;
    occupiedSlots.add(`${colIdx}-${rowIdx}`);
    tiles.push({
      id: `${wordSeed}-target-${idx}`,
      letter: slot.letter,
      phoneme: slot.phoneme,
      isVowel: slot.isVowel,
      x: Math.round(colX[colIdx] + jitter()),
      y: Math.round(rowY[rowIdx] + (Math.random() - 0.5) * 32),
    });
  });

  // Place distractors into open grid cells so nothing overlaps
  const openCells: Array<[number, number]> = [];
  for (let c = 0; c < 3; c++) {
    for (let r = 0; r < 2; r++) {
      if (!occupiedSlots.has(`${c}-${r}`)) {
        openCells.push([c, r]);
      }
    }
  }
  const shuffledCells = shuffleArray(openCells);
  distractors.forEach((d, idx) => {
    const cell = shuffledCells[idx];
    if (!cell) return;
    tiles.push({
      id: `${wordSeed}-dist-${idx}`,
      letter: d.letter,
      phoneme: d.phoneme,
      isVowel: d.isVowel,
      x: Math.round(colX[cell[0]] + jitter()),
      y: Math.round(rowY[cell[1]] + (Math.random() - 0.5) * 32),
    });
  });

  return tiles;
}

function buildSmoothSvgPath(pts: Point2D[]): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  let d = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const midX = (pts[i].x + pts[i + 1].x) / 2;
    const midY = (pts[i].y + pts[i + 1].y) / 2;
    d += ` Q ${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)} ${midX.toFixed(1)},${midY.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(1)},${last.y.toFixed(1)}`;
  return d;
}

function fireRacingConfetti(particleCount = 55) {
  try {
    confetti({
      particleCount,
      spread: 76,
      origin: { y: 0.45 },
      colors: ['#38bdf8', '#a855f7', '#fbbf24', '#34d399', '#fb7185'],
      zIndex: 9999,
    });
  } catch {
    triggerConfetti();
  }
}

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

/**
 * Draw-to-Blend Phonics Racing Game (Station 3):
 * Child draws a continuous trail from the 3D clay toy car -> through each letter tile
 * in spelling order -> onto the checkered finish flag.
 * On touching the finish flag, the car immediately drives along the drawn curve, picks up
 * each phoneme aloud, blends the whole word on arrival, and advances smoothly.
 */
export function PhonicsCarTracingGame({
  dayData = PHONICS_DAY_1_DATA,
  onComplete,
  isAlreadyCompleted = false,
  onClose,
  onSwitchToMonster,
  onSwitchToBubbles,
  isVi = true,
  hideTopNav = false,
}: PhonicsCarTracingGameProps) {
  const words = useMemo<PhonicsWordItem[]>(() => {
    const base = dayData.words || [];
    if (base.length > 0) return base;
    return PHONICS_DAY_1_DATA.words;
  }, [dayData]);

  const rootRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const runGenRef = useRef(0);
  const completedAwardedRef = useRef(false);
  const isDrawingRef = useRef(false);
  const pathRef = useRef<Point2D[]>([]);

  const [wordIndex, setWordIndex] = useState(0);
  const currentWord = words[wordIndex] || words[0];
  const fallbackVowel = dayData.vowel || 'a';
  const targetSlots = useMemo(
    () => buildTargetSlots(currentWord, fallbackVowel),
    [currentWord, fallbackVowel]
  );

  const [tiles, setTiles] = useState<FieldTileDef[]>(() =>
    buildLawnTiles(buildTargetSlots(words[0], fallbackVowel), `${words[0].word}-0`)
  );
  const [drawPath, setDrawPath] = useState<Point2D[]>([]);
  const [highlightedTileIds, setHighlightedTileIds] = useState<Set<string>>(() => new Set());
  const [collectedTileIds, setCollectedTileIds] = useState<Set<string>>(() => new Set());
  const [wrongTileId, setWrongTileId] = useState<string | null>(null);
  const [filledSlots, setFilledSlots] = useState<string[]>([]);

  const [carPos, setCarPos] = useState<Point2D>(CAR_START);
  const [carAngle, setCarAngle] = useState(0);
  const [isDriving, setIsDriving] = useState(false);
  const [isWordWon, setIsWordWon] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  const [completedWords, setCompletedWords] = useState<Set<string>>(() => new Set());
  const [isDoneAll, setIsDoneAll] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Preload 3D toy car image + Jolly Phonics audio
  useEffect(() => {
    const carImg = new window.Image();
    carImg.src = '/phonics/car/toy-car-topdown.png';

    const tokens = words.flatMap((w) => {
      const slots = buildTargetSlots(w, fallbackVowel);
      return [w.word, ...slots.map((s) => s.phoneme)];
    });
    preloadJollyPhonicsAudio(tokens);
  }, [words, fallbackVowel]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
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

  const clearDrawingState = useCallback(() => {
    runGenRef.current++;
    isDrawingRef.current = false;
    pathRef.current = [];
    setDrawPath([]);
    setHighlightedTileIds(new Set());
    setCollectedTileIds(new Set());
    setWrongTileId(null);
    setFilledSlots([]);
    setCarPos(CAR_START);
    setCarAngle(0);
    setIsDriving(false);
    setIsWordWon(false);
    setFeedbackBanner(null);
  }, []);

  const setupRound = useCallback(
    (idx: number) => {
      const targetWord = words[idx] || words[0];
      const nextSlots = buildTargetSlots(targetWord, fallbackVowel);
      clearDrawingState();
      setWordIndex(idx);
      setTiles(buildLawnTiles(nextSlots, `${targetWord.word}-${idx}-${Date.now()}`));
    },
    [words, fallbackVowel, clearDrawingState]
  );

  useEffect(() => {
    const gen = runGenRef;
    return () => {
      gen.current++;
    };
  }, []);

  // Execute smooth animated car drive along drawn trail upon touching the checkered flag
  const runCarAlongPath = useCallback(
    async (rawPath: Point2D[], currentTiles: FieldTileDef[]) => {
      if (rawPath.length < 2) return;
      const myGen = ++runGenRef.current;

      setIsDriving(true);
      setFeedbackBanner(null);
      setWrongTileId(null);
      setCollectedTileIds(new Set());
      setFilledSlots([]);
      playToyCarDriveSound();

      // Build uniform arc-length samples along drawn trail
      const segLens: number[] = [];
      let totalLen = 0;
      for (let i = 1; i < rawPath.length; i++) {
        const len = Math.hypot(
          rawPath[i].x - rawPath[i - 1].x,
          rawPath[i].y - rawPath[i - 1].y
        );
        segLens.push(len);
        totalLen += len;
      }

      if (totalLen < 40) {
        clearDrawingState();
        return;
      }

      // Steady kid-friendly pace so each phoneme speaks clearly without overlapping
      const durationMs = Math.min(4600, Math.max(2600, totalLen * 3.4));
      const startTime = performance.now();

      let smoothAngle = 0;

      const sampleAtProgress = (progress: number): { pt: Point2D; angle: number } => {
        const targetDist = Math.min(totalLen, Math.max(0, progress * totalLen));
        let acc = 0;
        for (let i = 0; i < segLens.length; i++) {
          const seg = segLens[i];
          if (acc + seg >= targetDist || i === segLens.length - 1) {
            const p0 = rawPath[i];
            const p1 = rawPath[i + 1];
            const ratio = seg > 0.001 ? Math.min(1, (targetDist - acc) / seg) : 0;
            const pt = {
              x: p0.x + (p1.x - p0.x) * ratio,
              y: p0.y + (p1.y - p0.y) * ratio,
            };
            // Smooth forward tangent over a small lookahead window
            const aheadIdx = Math.min(rawPath.length - 1, i + 3);
            const ref = rawPath[aheadIdx];
            const dx = ref.x - p0.x;
            const dy = ref.y - p0.y;
            const angle = Math.hypot(dx, dy) > 2 ? (Math.atan2(dy, dx) * 180) / Math.PI : smoothAngle;
            return { pt, angle };
          }
          acc += seg;
        }
        return { pt: rawPath[rawPath.length - 1], angle: smoothAngle };
      };

      const visitedIds = new Set<string>();
      const collectedLetters: string[] = [];

      const animateStep = (): Promise<'ok' | 'wrong' | 'cancelled'> =>
        new Promise((resolve) => {
          const tick = (now: number) => {
            if (runGenRef.current !== myGen) {
              resolve('cancelled');
              return;
            }
            const rawT = Math.min(1, (now - startTime) / durationMs);
            const { pt, angle } = sampleAtProgress(rawT);

            // Shortest angular interpolation so steering never snaps 360deg
            const diff = ((angle - smoothAngle + 540) % 360) - 180;
            smoothAngle += diff * 0.35;

            setCarPos(pt);
            setCarAngle(smoothAngle);

            // Hit-check tiles under car wheels
            for (const tile of currentTiles) {
              if (visitedIds.has(tile.id)) continue;
              const dist = Math.hypot(pt.x - tile.x, pt.y - tile.y);
              if (dist <= 62) {
                visitedIds.add(tile.id);
                const expectedIdx = collectedLetters.length;
                const expectedSlot = targetSlots[expectedIdx];

                if (
                  expectedSlot &&
                  tile.letter.toLowerCase() === expectedSlot.letter.toLowerCase()
                ) {
                  collectedLetters.push(expectedSlot.letter);
                  const nextSlots = [...collectedLetters];
                  setCollectedTileIds(new Set(visitedIds));
                  setFilledSlots(nextSlots);
                  playToyBounceSound();
                  void playLetterPhoneme(expectedSlot.phoneme);
                } else {
                  // Car hits a wrong distractor or out-of-order letter!
                  setWrongTileId(tile.id);
                  playWrongSound();
                  setFeedbackBanner(
                    isVi
                      ? 'Ôi nhầm chữ rồi! Bé hãy vẽ lại theo đúng thứ tự nhé!'
                      : 'Oops! Trace the letters in order!'
                  );
                  resolve('wrong');
                  return;
                }
              }
            }

            if (rawT < 1) {
              requestAnimationFrame(tick);
            } else {
              resolve('ok');
            }
          };
          requestAnimationFrame(tick);
        });

      const outcome = await animateStep();
      if (runGenRef.current !== myGen || outcome === 'cancelled') return;

      if (outcome === 'wrong') {
        await sleep(1100);
        if (runGenRef.current !== myGen) return;
        clearDrawingState();
        return;
      }

      // Check if child reached finish flag without collecting all required letters
      if (collectedLetters.length < targetSlots.length) {
        playWrongSound();
        setFeedbackBanner('Còn thiếu chữ ở ô trống kìa! Hãy lái xe đi qua đủ chữ nhé!');
        await sleep(1150);
        if (runGenRef.current !== myGen) return;
        clearDrawingState();
        return;
      }

      // Give the last picked phoneme time to finish cleanly before speaking full word
      await sleep(320);
      if (runGenRef.current !== myGen) return;

      // FULL SUCCESS AT FINISH LINE!
      setIsDriving(false);
      setIsWordWon(true);
      playCorrectSound();
      fireRacingConfetti(58);

      setCompletedWords((prev) => {
        const next = new Set(prev);
        next.add(currentWord.word);
        return next;
      });

      await sleep(380);
      if (runGenRef.current !== myGen) return;
      await playSpokenText(currentWord.word);
    },
    [targetSlots, currentWord.word, clearDrawingState, isVi]
  );

  // Convert pointer client coordinates to [0..VB_W, 0..VB_H] space
  const getNormalizedPoint = useCallback((clientX: number, clientY: number): Point2D | null => {
    const el = fieldRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const x = Math.max(0, Math.min(VB_W, ((clientX - rect.left) / rect.width) * VB_W));
    const y = Math.max(0, Math.min(VB_H, ((clientY - rect.top) / rect.height) * VB_H));
    return { x, y };
  }, []);

  const checkTouchAdditions = useCallback(
    (pt: Point2D) => {
      tiles.forEach((tile) => {
        if (Math.hypot(pt.x - tile.x, pt.y - tile.y) <= 58) {
          setHighlightedTileIds((prev) => {
            if (prev.has(tile.id)) return prev;
            const next = new Set(prev);
            next.add(tile.id);
            playPopSound();
            return next;
          });
        }
      });
    },
    [tiles]
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isDriving || isWordWon) return;
      const pt = getNormalizedPoint(e.clientX, e.clientY);
      if (!pt) return;

      const existing = pathRef.current;
      const distToStart = Math.hypot(pt.x - CAR_START.x, pt.y - CAR_START.y);
      const tail = existing[existing.length - 1];
      const distToTail = tail ? Math.hypot(pt.x - tail.x, pt.y - tail.y) : Infinity;

      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore on synthetic pointer events
      }

      if (existing.length > 2 && distToTail <= 115) {
        // Seamlessly continue incomplete line
        isDrawingRef.current = true;
        const next = [...existing, pt];
        pathRef.current = next;
        setDrawPath(next);
        checkTouchAdditions(pt);
      } else {
        // Start smooth path anchored cleanly at CAR_START without an acute kink
        if (distToStart <= 170 || existing.length === 0) {
          isDrawingRef.current = true;
          const seed = distToStart <= 42 ? [CAR_START] : [CAR_START, pt];
          pathRef.current = seed;
          setDrawPath(seed);
          setHighlightedTileIds(new Set());
          setWrongTileId(null);
          setFeedbackBanner(null);
          checkTouchAdditions(pt);
        }
      }
    },
    [isDriving, isWordWon, getNormalizedPoint, checkTouchAdditions]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDrawingRef.current || isDriving || isWordWon) return;
      const pt = getNormalizedPoint(e.clientX, e.clientY);
      if (!pt) return;

      const existing = pathRef.current;
      const last = existing[existing.length - 1];
      const minStep = existing.length <= 1 ? 16 : 9;
      if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) >= minStep) {
        const next = [...existing, pt];
        pathRef.current = next;
        setDrawPath(next);
        checkTouchAdditions(pt);

        // TYPE B BEHAVIOR: As soon as drawn path touches Finish Flag, car runs immediately!
        if (Math.hypot(pt.x - FINISH_FLAG.x, pt.y - FINISH_FLAG.y) <= 68) {
          isDrawingRef.current = false;
          const finishedPath = [...next, FINISH_FLAG];
          pathRef.current = finishedPath;
          setDrawPath(finishedPath);
          void runCarAlongPath(finishedPath, tiles);
        }
      }
    },
    [isDriving, isWordWon, getNormalizedPoint, checkTouchAdditions, tiles, runCarAlongPath]
  );

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    isDrawingRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
  }, []);

  const handleFinishWordOrNext = useCallback(() => {
    playPopSound();
    if (wordIndex < words.length - 1) {
      setupRound(wordIndex + 1);
      return;
    }
    const nextIdx = words.findIndex((w) => !completedWords.has(w.word));
    if (nextIdx !== -1) {
      setupRound(nextIdx);
      return;
    }

    setIsDoneAll(true);
    playCheerSound();
    fireRacingConfetti(90);
    if (!completedAwardedRef.current && !isAlreadyCompleted) {
      completedAwardedRef.current = true;
      onComplete(20);
    }
  }, [wordIndex, words, completedWords, setupRound, isAlreadyCompleted, onComplete]);

  const handleRestartAll = useCallback(() => {
    playPopSound();
    completedAwardedRef.current = false;
    setCompletedWords(new Set());
    setIsDoneAll(false);
    setupRound(0);
  }, [setupRound]);

  const pathD = useMemo(() => buildSmoothSvgPath(drawPath), [drawPath]);
  const allWordsDone = completedWords.size >= words.length;
  const meaningVi = formatShortMeaningVi(currentWord.meaningVi);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col overflow-hidden select-none bg-[radial-gradient(ellipse_at_top,#6ad14e_0%,#49ae35_55%,#2e8b28_100%)] text-slate-900"
    >
      {/* Enchanted Park Surround Decoration so Side Margins Feel Lively */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {/* Soft Sunlit Meadow Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[340px] rounded-full bg-amber-200/20 blur-3xl" />

        {/* Left & Right Park Bushes & Garden Blossoms */}
        <div className="hidden lg:flex flex-col justify-between py-24 pl-3 absolute inset-y-0 left-0 opacity-90">
          <div className="w-12 h-24 rounded-r-full bg-[#3d9c2a]/70 border-2 border-[#a3e635]/40 flex items-center justify-center text-2xl">🌳</div>
          <div className="w-10 h-16 rounded-r-full bg-[#3d9c2a]/60 border-2 border-[#a3e635]/40 flex items-center justify-center text-xl">🌼</div>
          <div className="w-12 h-24 rounded-r-full bg-[#3d9c2a]/70 border-2 border-[#a3e635]/40 flex items-center justify-center text-2xl">🌲</div>
        </div>
        <div className="hidden lg:flex flex-col justify-between py-24 pr-3 items-end absolute inset-y-0 right-0 opacity-90">
          <div className="w-12 h-24 rounded-l-full bg-[#3d9c2a]/70 border-2 border-[#a3e635]/40 flex items-center justify-center text-2xl">🌲</div>
          <div className="w-10 h-16 rounded-l-full bg-[#3d9c2a]/60 border-2 border-[#a3e635]/40 flex items-center justify-center text-xl">🌻</div>
          <div className="w-12 h-24 rounded-l-full bg-[#3d9c2a]/70 border-2 border-[#a3e635]/40 flex items-center justify-center text-2xl">🌳</div>
        </div>
      </div>

      {/* Clean Top Navigation Header */}
      <header className="relative z-30 w-full max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 pt-2.5 sm:pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {!hideTopNav && onClose && (
            <button
              type="button"
              onClick={() => {
                runGenRef.current++;
                onClose();
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 hover:bg-white text-emerald-900 font-fredoka font-bold text-xs sm:text-sm shadow-sm border border-white transition-all cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isVi ? 'Bản đồ' : 'Back'}</span>
            </button>
          )}

          {!hideTopNav && onSwitchToMonster && (
            <button
              type="button"
              onClick={() => {
                runGenRef.current++;
                playPopSound();
                onSwitchToMonster();
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/25 hover:bg-white/40 text-white font-fredoka font-bold text-xs sm:text-sm border border-white/50 backdrop-blur-sm transition-all cursor-pointer"
            >
              <span>👾</span>
              <span>{isVi ? 'Quái vật' : 'Momo'}</span>
            </button>
          )}

          {!hideTopNav && onSwitchToBubbles && (
            <button
              type="button"
              onClick={() => {
                runGenRef.current++;
                playPopSound();
                onSwitchToBubbles();
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/25 hover:bg-white/40 text-white font-fredoka font-bold text-xs sm:text-sm border border-white/50 backdrop-blur-sm transition-all cursor-pointer"
            >
              <span>🫧</span>
              <span>{isVi ? 'Bong bóng' : 'Bubbles'}</span>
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
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/25 hover:bg-white/40 text-white border border-white/50 flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {!isDoneAll ? (
        <main className="relative z-20 flex-1 min-h-0 w-full max-w-[1440px] mx-auto flex flex-col justify-between px-3 sm:px-6 py-2 overflow-hidden gap-2">
          {/* 2-COLUMN WORKSPACE: LEFT (Giant Illustration + Word Slots) | RIGHT (Full Park Track) */}
          <div className="flex-1 min-h-0 w-full flex flex-col lg:flex-row items-stretch justify-center gap-3 lg:gap-5">
            {/* LEFT COLUMN: Giant Scoreboard Card with Large Illustration + Huddling Slots */}
            <div className="w-full lg:w-[300px] xl:w-[340px] shrink-0 rounded-[30px] bg-gradient-to-b from-[#fffef7] via-[#fef9e7] to-[#fdecc8] border-4 border-[#f59e0b] shadow-[0_7px_0_#b45309,0_14px_28px_rgba(20,83,45,0.28)] px-4 py-3 lg:p-5 flex lg:flex-col items-center justify-between gap-3 lg:gap-4">
              {/* Giant Clickable Word Illustration + Golden Speaker Button */}
              <button
                type="button"
                onClick={() => void playSpokenText(currentWord.word)}
                className="group relative shrink-0 cursor-pointer border-none bg-transparent p-0 outline-none"
                title={isVi ? 'Bấm để nghe từ mục tiêu' : 'Tap to hear word'}
              >
                <motion.div
                  animate={isWordWon ? { scale: [1, 1.07, 1.02], rotate: [-3, 3, 0] } : {}}
                  transition={{ duration: 0.45 }}
                  className="w-24 h-24 sm:w-28 sm:h-28 lg:w-48 lg:h-48 xl:w-56 xl:h-56 rounded-3xl bg-white border-3 border-amber-300 shadow-inner flex items-center justify-center overflow-hidden group-hover:scale-[1.03] transition-transform"
                >
                  <PhonicsWordIllustration
                    word={currentWord.word}
                    size={208}
                    frameless
                    className="w-full h-full"
                  />
                </motion.div>

                <span
                  className="absolute -bottom-2 -right-2 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-amber-400 group-hover:bg-amber-300 text-slate-900 border-3 border-white shadow-[0_3px_0_#d97706] flex items-center justify-center active:scale-90 transition-all"
                  aria-label={isVi ? 'Nghe lại từ' : 'Listen again'}
                >
                  <Volume2 className="w-5 h-5 lg:w-6 lg:h-6 stroke-[2.7]" />
                </span>
              </button>

              {/* Middle/Bottom of Left Card: Target Blending Slots + Meaning + Subtle Legend */}
              <div className="flex-1 lg:flex-none lg:w-full flex flex-col items-center justify-center gap-2">
                <div
                  className={`flex items-center justify-center rounded-2xl transition-all duration-300 ${
                    isWordWon
                      ? 'gap-0.5 sm:gap-1 px-2.5 py-1 bg-amber-300/35 ring-2 ring-amber-400/70'
                      : 'gap-2 sm:gap-2.5'
                  }`}
                >
                  {targetSlots.map((slot, idx) => {
                    const filledLetter = filledSlots[idx];
                    return (
                      <motion.div
                        key={`${currentWord.word}-slot-${idx}`}
                        layout
                        animate={filledLetter ? { scale: [1, 1.15, 1] } : {}}
                        transition={{ duration: 0.28 }}
                        className={`w-13 h-13 sm:w-16 sm:h-16 lg:w-18 lg:h-18 rounded-2xl border-3 flex items-center justify-center font-fredoka font-black text-3xl sm:text-4xl lg:text-5xl transition-all ${
                          filledLetter
                            ? slot.isVowel
                              ? 'bg-[#faf5ff] border-[#a855f7] text-[#7e22ce] shadow-[0_4px_0_#a855f7]'
                              : 'bg-[#f0f9ff] border-[#0ea5e9] text-[#0369a1] shadow-[0_4px_0_#0284c7]'
                            : 'bg-white/95 border-amber-200 text-transparent shadow-inner'
                        }`}
                      >
                        {filledLetter || '_'}
                      </motion.div>
                    );
                  })}
                </div>

                {isWordWon && (isVi ? meaningVi : currentWord.ipa) && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm lg:text-base font-black text-emerald-700 text-center"
                  >
                    ✨ {isVi ? meaningVi : currentWord.ipa}
                  </motion.p>
                )}

                <div className="hidden lg:flex items-center justify-center gap-3 mt-1 bg-white/80 px-3.5 py-1.5 rounded-full border border-amber-200/80 text-[11px] font-bold text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-[#f0f9ff] border-2 border-[#0ea5e9]" />
                    {isVi ? 'Phụ âm' : 'Consonant'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-[#faf5ff] border-2 border-[#a855f7]" />
                    {isVi ? 'Nguyên âm' : 'Vowel'}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Spacious Lawn Race Park Playfield */}
            <div className="relative flex-1 min-h-0 flex items-center justify-center">
              <div
                ref={fieldRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{
                  touchAction: 'none',
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
                  backgroundSize: '5% 9%',
                }}
                className="relative w-full h-full min-h-[250px] max-h-[540px] rounded-[34px] bg-[#84db4c] border-[5px] border-[#fef3c7] shadow-[0_12px_0_#367d20,0_24px_50px_rgba(20,83,45,0.34)] overflow-hidden cursor-crosshair"
              >
              {/* Crisp Garden Corner Blooms & Fencing Trim */}
              <div className="pointer-events-none absolute top-2.5 left-4 text-xl opacity-90">🌼</div>
              <div className="pointer-events-none absolute bottom-2.5 left-6 text-xl opacity-90">🌱</div>
              <div className="pointer-events-none absolute top-2.5 right-5 text-xl opacity-90">🌸</div>
              <div className="pointer-events-none absolute bottom-2.5 right-6 text-xl opacity-90">🍀</div>

              {/* 3-Layer Toy Race Track SVG Trail */}
              <svg
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full z-10"
              >
                {pathD && (
                  <>
                    {/* Layer 1: Warm Cream Track Shoulder */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#fef9c3"
                      strokeOpacity="0.88"
                      strokeWidth="26"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Layer 2: Rich Violet Race Track */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#7e22ce"
                      strokeWidth="17"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Layer 3: Crisp White Dashed Road Center Line */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#ffffff"
                      strokeOpacity="0.92"
                      strokeWidth="3.2"
                      strokeDasharray="10 14"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                )}
              </svg>

              {/* Racing Start Pad with "START" Badge */}
              <div
                style={{
                  left: `${(CAR_START.x / VB_W) * 100}%`,
                  top: `${(CAR_START.y / VB_H) * 100}%`,
                }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-5 flex flex-col items-center"
              >
                <div className="w-22 h-22 sm:w-26 sm:h-26 rounded-3xl bg-white/30 border-3 border-white/85 shadow-inner flex items-end justify-center pb-1">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-fredoka font-black text-[10px] tracking-wider shadow-xs">
                    START ▶
                  </span>
                </div>
              </div>

              {/* Helper Pill above Finish Flag */}
              {drawPath.length === 0 && !isDriving && !isWordWon && (
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    left: `${(FINISH_FLAG.x / VB_W) * 100}%`,
                    top: `${((FINISH_FLAG.y - 84) / VB_H) * 100}%`,
                  }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20 px-3 py-1 rounded-full bg-white border-2 border-emerald-500 text-emerald-900 font-fredoka font-bold text-xs sm:text-sm whitespace-nowrap shadow-md"
                >
                  {isVi ? 'Vẽ tới đích! 🏁' : 'Trace to finish! 🏁'}
                </motion.div>
              )}

              {/* Checkered Finish Flag Tile */}
              <div
                style={{
                  left: `${(FINISH_FLAG.x / VB_W) * 100}%`,
                  top: `${(FINISH_FLAG.y / VB_H) * 100}%`,
                }}
                className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-15 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 border-white shadow-[0_6px_0_#334155,0_10px_20px_rgba(0,0,0,0.2)] overflow-hidden transition-transform ${
                  isWordWon ? 'scale-110 ring-4 ring-amber-300' : ''
                }`}
              >
                <div className="grid grid-cols-4 grid-rows-4 w-full h-full">
                  {Array.from({ length: 16 }).map((_, cellIdx) => {
                    const row = Math.floor(cellIdx / 4);
                    const col = cellIdx % 4;
                    const dark = (row + col) % 2 === 0;
                    return (
                      <div
                        key={cellIdx}
                        className={dark ? 'bg-slate-900' : 'bg-white'}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Letter Tiles on Lawn — Subtle Colored Border + Faint Breadcrumb After Pickup */}
              {tiles.map((tile) => {
                const isCollected = collectedTileIds.has(tile.id);
                const isHighlighted = highlightedTileIds.has(tile.id);
                const isWrong = wrongTileId === tile.id;

                return (
                  <motion.div
                    key={tile.id}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={
                      isWrong
                        ? { x: [-8, 8, -6, 6, 0], scale: 1.08, opacity: 1 }
                        : isCollected
                          ? { scale: 0.86, opacity: 0.38 }
                          : { scale: isHighlighted ? 1.08 : 1, opacity: 1 }
                    }
                    transition={{ duration: 0.24 }}
                    style={{
                      left: `${(tile.x / VB_W) * 100}%`,
                      top: `${(tile.y / VB_H) * 100}%`,
                    }}
                    className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-15 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-[3.5px] flex items-center justify-center font-fredoka font-black text-3xl sm:text-4xl transition-colors ${
                      isWrong
                        ? 'bg-rose-100 border-rose-500 text-rose-700 shadow-[0_6px_0_#e11d48]'
                        : tile.isVowel
                          ? `bg-[#fdf8ff] border-[#c084fc] text-[#7e22ce] shadow-[0_6px_0_#a855f7,0_10px_18px_rgba(15,23,42,0.16)] ${
                              isHighlighted && !isCollected ? 'ring-4 ring-purple-300' : ''
                            }`
                          : `bg-[#f4fbff] border-[#7dd3fc] text-[#0369a1] shadow-[0_6px_0_#0284c7,0_10px_18px_rgba(15,23,42,0.16)] ${
                              isHighlighted && !isCollected ? 'ring-4 ring-sky-300' : ''
                            }`
                    }`}
                  >
                    {tile.letter}
                    {isCollected && (
                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white text-white text-xs font-black flex items-center justify-center shadow-sm">
                        ✓
                      </span>
                    )}
                  </motion.div>
                );
              })}

              {/* 3D Top-Down Clay Toy Racing Car + Animated Exhaust Smoke Puffs */}
              <div
                style={{
                  left: `${(carPos.x / VB_W) * 100}%`,
                  top: `${(carPos.y / VB_H) * 100}%`,
                  transform: `translate(-50%, -50%) rotate(${carAngle}deg)`,
                }}
                className="pointer-events-none absolute z-25 w-20 h-14 sm:w-26 sm:h-18 flex items-center justify-center"
              >
                {isDriving && (
                  <>
                    <motion.span
                      animate={{ opacity: [0.85, 0], scale: [0.4, 1.4], x: [-8, -28] }}
                      transition={{ duration: 0.35, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute left-0 w-4 h-4 rounded-full bg-white/90"
                    />
                    <motion.span
                      animate={{ opacity: [0.7, 0], scale: [0.3, 1.2], x: [-6, -24], y: [2, -6] }}
                      transition={{ duration: 0.35, delay: 0.16, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute left-0 w-3.5 h-3.5 rounded-full bg-amber-100/90"
                    />
                  </>
                )}

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/phonics/car/toy-car-topdown.png"
                  alt="Xe đua ghép vần 3D"
                  draggable={false}
                  className="w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(15,23,42,0.34)]"
                />
              </div>

              {/* Gentle Inline Banner for Misses */}
              <AnimatePresence>
                {feedbackBanner && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-30 px-5 py-2 rounded-full bg-rose-500 text-white font-fredoka font-black text-sm sm:text-base shadow-lg border-2 border-white whitespace-nowrap"
                  >
                    {feedbackBanner}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Corner Field Controls ONLY for Incomplete Drawing (Clear / Run) */}
              {drawPath.length > 0 && !isDriving && !isWordWon && (
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  className="absolute bottom-3 right-3 z-30 flex items-center gap-2"
                >
                  <button
                    type="button"
                    onClick={() => {
                      playPopSound();
                      clearDrawingState();
                    }}
                    className="w-11 h-11 rounded-full bg-white/95 hover:bg-white text-slate-700 border-2 border-slate-200 shadow-md flex items-center justify-center cursor-pointer active:scale-90 transition-all"
                    title={isVi ? 'Xóa nét vẽ lại' : 'Clear drawing'}
                  >
                    <Eraser className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playPopSound();
                      void runCarAlongPath([...drawPath, FINISH_FLAG], tiles);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 border-2 border-white font-fredoka font-black text-sm shadow-md cursor-pointer active:scale-95 transition-all"
                  >
                    <Play className="w-4 h-4 fill-slate-900" />
                    <span>{isVi ? 'Chạy!' : 'Go!'}</span>
                  </button>
                </div>
              )}
            </div>
            </div>
          </div>

          {/* Bottom Dock: Centered "Từ tiếp theo ->" Above Clean Word Pills Bar */}
          <div className="relative z-30 flex flex-col items-center gap-2 shrink-0 pb-1">
            <div className="min-h-[44px] flex items-center justify-center">
              <AnimatePresence>
                {isWordWon && (
                  <motion.button
                    key={`car-next-${wordIndex}`}
                    type="button"
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    onClick={handleFinishWordOrNext}
                    className="group/next relative inline-flex cursor-pointer border-none bg-transparent p-0 outline-none"
                  >
                    <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#b45309]" />
                    <span className="relative inline-flex items-center gap-2 px-7 py-2 rounded-full bg-gradient-to-b from-[#fbbf24] via-[#f59e0b] to-[#d97706] border-2 border-[#fef08a] text-slate-950 font-fredoka font-black text-base sm:text-lg shadow-[inset_0_2px_2px_rgba(255,255,255,0.55)] transition-transform duration-100 -translate-y-[1px] group-hover/next:-translate-y-[2px] group-active/next:translate-y-[3px]">
                      <span>
                        {allWordsDone
                          ? isVi
                            ? 'Nhận +20 XP 🏆'
                            : 'Finish! 🏆'
                          : isVi
                            ? 'Từ tiếp theo'
                            : 'Next Word'}
                      </span>
                      {!allWordsDone && <ArrowRight className="w-5 h-5 stroke-[3]" />}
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
                    className={`px-4 py-1 sm:px-4.5 sm:py-1.5 rounded-full font-fredoka font-black text-xs sm:text-sm border-2 transition-all cursor-pointer active:scale-95 ${
                      active
                        ? 'bg-amber-300 text-slate-900 border-white scale-108 shadow-md'
                        : done
                          ? 'bg-emerald-800 text-white border-emerald-200 shadow-xs'
                          : 'bg-white/95 hover:bg-white text-emerald-950 border-white shadow-xs'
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
        /* CELEBRATION SCREEN (+20 XP) */
        <main className="relative z-20 flex-1 w-full flex flex-col items-center justify-center px-4 py-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-white/95 backdrop-blur-md rounded-[34px] border-3 border-emerald-200 p-6 sm:p-8 shadow-[0_12px_0_#047857,0_24px_50px_rgba(6,78,59,0.3)] flex flex-col items-center text-center animate-in zoom-in-95 font-fredoka overflow-hidden">
            <ShineBorder
              borderWidth={3}
              duration={12}
              shineColor={['#34D399', '#38BDF8', '#FBBF24']}
            />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-36 h-24 mb-3 flex items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/phonics/car/toy-car-topdown.png"
                alt="Tay đua xuất sắc"
                className="w-full h-full object-contain drop-shadow-md"
              />
            </motion.div>

            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
              {isVi ? 'Tay Đua Ghép Vần Cừ Khôi!' : 'Awesome Phonics Racer!'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mb-5 font-sans">
              {isVi ? (
                <>
                  Bé đã lái xe về đích hoàn thành trọn vẹn{' '}
                  <strong>
                    {words.length}/{words.length} từ ({dayData.title})
                  </strong>
                  !
                </>
              ) : (
                <>
                  You raced to the finish for all{' '}
                  <strong>
                    {words.length}/{words.length} words ({dayData.title})
                  </strong>
                  !
                </>
              )}
            </p>

            <div className="flex items-center gap-2.5 bg-amber-50 px-5 py-2.5 rounded-2xl border-2 border-amber-200 mb-6">
              <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
              <span className="font-black text-amber-700 text-lg">
                {isVi ? '+20 XP & Hoàn Thành Trạm 3' : 'Great Racing! +1 Star'}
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

              {onSwitchToMonster && (
                <button
                  type="button"
                  onClick={() => {
                    playPopSound();
                    onSwitchToMonster();
                  }}
                  className="px-5 py-2.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-amber-200 font-extrabold text-sm transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <span>👾</span>
                  <span>{isVi ? 'Thử Quái Vật' : 'Try Momo'}</span>
                </button>
              )}

              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="group/done relative inline-flex cursor-pointer border-none bg-transparent p-0 outline-none"
                >
                  <span className="pointer-events-none absolute inset-0 translate-y-[4px] rounded-full bg-[#047857]" />
                  <span className="relative px-6 py-2.5 rounded-full bg-gradient-to-b from-[#34d399] via-[#10b981] to-[#059669] border-2 border-[#a7f3d0] text-white font-black text-sm shadow-[inset_0_2px_2px_rgba(255,255,255,0.55)] transition-transform duration-100 -translate-y-[1px] group-hover/done:-translate-y-[2px] group-active/done:translate-y-[3px]">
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
