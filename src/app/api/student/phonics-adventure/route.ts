import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import prisma from '@/lib/prisma';
import { EMPTY_ADVENTURE_PROGRESS } from '@/lib/phonics-adventure';
import {
  getPhonicsAdventureSettingKey,
  getUserPhonicsAdventureProgress,
  normalizeAdventureProgress,
} from '@/lib/phonics-adventure-server';

/**
 * Shared DB progress endpoint for ALL Phonics Adventure games at /phonics.
 * Uses SystemSetting (`phonics_adventure_progress:{userId}`) completely independent
 * from the 45-Day Phonics classroom progress (`phonics_45_progress:{userId}`).
 */
export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json(EMPTY_ADVENTURE_PROGRESS);
  }

  const progress = await getUserPhonicsAdventureProgress(session.user.id);
  return NextResponse.json(progress);
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const userId = session?.user?.id || null;
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const action = String(body?.action || '');

    if (action === 'completeRime') {
      const packId = String(body?.packId || '').trim().slice(0, 64);
      const starsDelta = Math.min(5, Math.max(1, Math.floor(Number(body?.stars || 1))));
      const wordsInput: string[] = Array.isArray(body?.words)
        ? body.words.filter((w: unknown): w is string => typeof w === 'string')
        : [];

      if (!packId) {
        return NextResponse.json({ error: 'packId is required' }, { status: 400 });
      }

      const current = await getUserPhonicsAdventureProgress(userId);
      const prevRime = current.completedRimes[packId];
      const nextCompletedRimes = {
        ...current.completedRimes,
        [packId]: {
          completedAt: new Date().toISOString(),
          starsEarned: (prevRime?.starsEarned || 0) + starsDelta,
        },
      };

      const unlockedSet = new Set(current.unlockedWords);
      for (const word of wordsInput) {
        const clean = word.toLowerCase().trim();
        if (clean) unlockedSet.add(clean);
      }

      const nextProgress = {
        stars: current.stars + starsDelta,
        completedRimes: nextCompletedRimes,
        unlockedWords: Array.from(unlockedSet),
      };

      await prisma.systemSetting.upsert({
        where: { key: getPhonicsAdventureSettingKey(userId) },
        update: { value: nextProgress as never },
        create: {
          key: getPhonicsAdventureSettingKey(userId),
          value: nextProgress as never,
        },
      });

      return NextResponse.json(nextProgress);
    }

    if (action === 'syncGuest') {
      const guest = normalizeAdventureProgress(body?.guestProgress);
      const current = await getUserPhonicsAdventureProgress(userId);

      const mergedRimes = { ...current.completedRimes };
      for (const [packId, rec] of Object.entries(guest.completedRimes)) {
        if (!mergedRimes[packId]) {
          mergedRimes[packId] = rec;
        }
      }

      const unlockedSet = new Set([...current.unlockedWords, ...guest.unlockedWords]);
      const nextProgress = {
        stars: Math.max(current.stars, guest.stars),
        completedRimes: mergedRimes,
        unlockedWords: Array.from(unlockedSet),
      };

      await prisma.systemSetting.upsert({
        where: { key: getPhonicsAdventureSettingKey(userId) },
        update: { value: nextProgress as never },
        create: {
          key: getPhonicsAdventureSettingKey(userId),
          value: nextProgress as never,
        },
      });

      return NextResponse.json(nextProgress);
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  } catch (err) {
    console.error('Phonics adventure update error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

