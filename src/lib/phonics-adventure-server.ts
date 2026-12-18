import prisma from '@/lib/prisma';
import {
  EMPTY_ADVENTURE_PROGRESS,
  type PhonicsAdventureCompletedRime,
  type PhonicsAdventureProgress,
} from './phonics-adventure';

export function getPhonicsAdventureSettingKey(userId: string): string {
  return `phonics_adventure_progress:${userId}`;
}

export function normalizeAdventureProgress(raw: unknown): PhonicsAdventureProgress {
  if (!raw || typeof raw !== 'object') {
    return { ...EMPTY_ADVENTURE_PROGRESS };
  }
  const data = raw as Record<string, unknown>;
  const stars =
    typeof data.stars === 'number' && Number.isFinite(data.stars) && data.stars >= 0
      ? Math.floor(data.stars)
      : 0;

  const completedRimes: Record<string, PhonicsAdventureCompletedRime> = {};
  if (data.completedRimes && typeof data.completedRimes === 'object') {
    for (const [k, v] of Object.entries(data.completedRimes as Record<string, unknown>)) {
      if (v && typeof v === 'object') {
        const rec = v as Record<string, unknown>;
        completedRimes[k] = {
          completedAt:
            typeof rec.completedAt === 'string'
              ? rec.completedAt
              : new Date().toISOString(),
          starsEarned:
            typeof rec.starsEarned === 'number' && Number.isFinite(rec.starsEarned)
              ? Math.max(1, Math.floor(rec.starsEarned))
              : 1,
        };
      }
    }
  }

  const unlockedWords = Array.isArray(data.unlockedWords)
    ? Array.from(
        new Set(
          data.unlockedWords
            .filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
            .map((w) => w.toLowerCase().trim())
        )
      )
    : [];

  return { stars, completedRimes, unlockedWords };
}

export async function getUserPhonicsAdventureProgress(
  userId: string
): Promise<PhonicsAdventureProgress> {
  try {
    const setting = await prisma.systemSetting.findUnique({
      where: { key: getPhonicsAdventureSettingKey(userId) },
    });
    if (setting?.value) {
      return normalizeAdventureProgress(setting.value);
    }
  } catch (err) {
    console.error('Failed to read phonics_adventure_progress:', err);
  }
  return { ...EMPTY_ADVENTURE_PROGRESS };
}

