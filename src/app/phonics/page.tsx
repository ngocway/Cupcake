import React from 'react';
import type { Metadata } from 'next';
import { auth } from '@/auth';
import { EMPTY_ADVENTURE_PROGRESS } from '@/lib/phonics-adventure';
import { getUserPhonicsAdventureProgress } from '@/lib/phonics-adventure-server';
import { PhonicsAdventureClient } from './PhonicsAdventureClient';
import { PhonicsSeoSchema } from './_components/PhonicsSeoSchema';

export const metadata: Metadata = {
  title: {
    absolute: 'Phonics Island – 6 Free 3D Phonics Games for Kids | Dolcake',
  },
  description:
    'Play 6 free 3D Phonics games for ages 4–8 (635 words, 82 sounds). Bé học đánh vần & ghép vần tiếng Anh chuẩn Mỹ miễn phí.',
  keywords: [
    'phonics games for kids',
    'learn to read phonics',
    'cvc blending games',
    'phonics adventure',
    'kindergarten phonics',
    'học đánh vần tiếng anh cho bé',
    'game học phonics cho bé 5 tuổi',
    'ghép vần tiếng anh miễn phí',
    'tập đọc tiếng anh cho trẻ em',
    'dolcake phonics',
  ],
  alternates: {
    canonical: 'https://dolcake.com/phonics',
  },
  openGraph: {
    title: 'Phonics Island – 6 Free 3D Phonics Games for Kids | Dolcake',
    description:
      'Pick a 3D adventure game and master 635 English phonics words across Short Vowels, Digraphs, Blends & Magic E!',
    url: 'https://dolcake.com/phonics',
    siteName: 'Dolcake',
    images: [
      {
        url: 'https://dolcake.com/phonics/class-thumb-phonics-45.jpg',
        width: 1200,
        height: 675,
        alt: 'Dolcake Phonics Island – 6 Interactive 3D Phonics Games for Kids',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Phonics Island – 6 Free 3D Phonics Games | Dolcake',
    description:
      '6 free interactive 3D Phonics games helping ages 4–8 master 635 English words across 82 sounds.',
    images: ['https://dolcake.com/phonics/class-thumb-phonics-45.jpg'],
  },
};

export default async function PhonicsAdventurePage() {
  const session = await auth();
  const userId = session?.user?.id || null;
  const initialProgress = userId
    ? await getUserPhonicsAdventureProgress(userId)
    : EMPTY_ADVENTURE_PROGRESS;

  return (
    <>
      <PhonicsSeoSchema />
      <PhonicsAdventureClient
        isLoggedIn={Boolean(userId)}
        initialProgress={initialProgress}
      />
    </>
  );
}

