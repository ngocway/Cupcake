import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { auth } from '@/auth';
import { EMPTY_ADVENTURE_PROGRESS } from '@/lib/phonics-adventure';
import { getUserPhonicsAdventureProgress } from '@/lib/phonics-adventure-server';
import { PHONICS_GAME_BY_SLUG, PHONICS_GAME_SEO_LIST } from '@/lib/phonics-seo';
import { PhonicsAdventureClient } from '../PhonicsAdventureClient';
import { PhonicsSeoSchema } from '../_components/PhonicsSeoSchema';

interface PageProps {
  params: Promise<{ game: string }>;
}

export function generateStaticParams() {
  return PHONICS_GAME_SEO_LIST.map((g) => ({ game: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { game } = await params;
  const meta = PHONICS_GAME_BY_SLUG[game];
  if (!meta) return {};

  const canonical = `https://dolcake.com/phonics/${meta.slug}`;
  const ogImageUrl = `https://dolcake.com/phonics/${meta.slug}/opengraph-image`;
  return {
    title: {
      absolute: meta.seoTitle,
    },
    description: meta.seoDescription,
    keywords: meta.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: meta.seoTitle,
      description: meta.seoDescription,
      url: canonical,
      siteName: 'Dolcake',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${meta.titleEn} (${meta.titleVi}) – Dolcake Phonics Island`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.seoTitle,
      description: meta.seoDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function PhonicsGamePage({ params }: PageProps) {
  const { game } = await params;
  const meta = PHONICS_GAME_BY_SLUG[game];
  if (!meta) {
    notFound();
  }

  const session = await auth();
  const userId = session?.user?.id || null;
  const initialProgress = userId
    ? await getUserPhonicsAdventureProgress(userId)
    : EMPTY_ADVENTURE_PROGRESS;

  return (
    <>
      <PhonicsSeoSchema game={meta} />
      <PhonicsAdventureClient
        isLoggedIn={Boolean(userId)}
        initialProgress={initialProgress}
        initialGameId={meta.id}
        initialHasPickedPack={false}
      />
    </>
  );
}
