import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { auth } from '@/auth';
import { EMPTY_ADVENTURE_PROGRESS } from '@/lib/phonics-adventure';
import { getUserPhonicsAdventureProgress } from '@/lib/phonics-adventure-server';
import {
  PHONICS_GAME_BY_SLUG,
  PHONICS_PACK_BY_SLUG,
  buildPackSeoMetadata,
} from '@/lib/phonics-seo';
import { PhonicsAdventureClient } from '../../PhonicsAdventureClient';
import { PhonicsSeoSchema } from '../../_components/PhonicsSeoSchema';

interface PageProps {
  params: Promise<{ game: string; sound: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { game, sound } = await params;
  const gameMeta = PHONICS_GAME_BY_SLUG[game];
  const packEntry = PHONICS_PACK_BY_SLUG[sound];
  if (!gameMeta || !packEntry) return {};

  const seo = buildPackSeoMetadata(gameMeta, packEntry);
  const ogImageUrl = `https://dolcake.com/phonics/${gameMeta.slug}/opengraph-image`;

  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: seo.canonical,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      siteName: 'Dolcake',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${packEntry.pack.label} – ${gameMeta.titleEn}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [ogImageUrl],
    },
  };
}

export default async function PhonicsGameSoundPage({ params }: PageProps) {
  const { game, sound } = await params;
  const gameMeta = PHONICS_GAME_BY_SLUG[game];
  const packEntry = PHONICS_PACK_BY_SLUG[sound];
  if (!gameMeta || !packEntry) {
    notFound();
  }

  const session = await auth();
  const userId = session?.user?.id || null;
  const initialProgress = userId
    ? await getUserPhonicsAdventureProgress(userId)
    : EMPTY_ADVENTURE_PROGRESS;

  return (
    <>
      <PhonicsSeoSchema game={gameMeta} packEntry={packEntry} />
      <PhonicsAdventureClient
        isLoggedIn={Boolean(userId)}
        initialProgress={initialProgress}
        initialGameId={gameMeta.id}
        initialLevel={packEntry.pack.level}
        initialVowel={packEntry.pack.vowel}
        initialPackId={packEntry.pack.id}
        initialHasPickedPack={true}
      />
    </>
  );
}
