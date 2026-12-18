import React from 'react';
import type { Metadata } from 'next';
import { auth } from '@/auth';
import { EMPTY_ADVENTURE_PROGRESS } from '@/lib/phonics-adventure';
import { getUserPhonicsAdventureProgress } from '@/lib/phonics-adventure-server';
import { PhonicsAdventureClient } from './PhonicsAdventureClient';
import { PhonicsSeoSchema } from './_components/PhonicsSeoSchema';

export const metadata: Metadata = {
  title: {
    absolute: 'Phonics Island – 6 Free 3D Phonics Games for Kids | Học Đánh Vần Tiếng Anh | Dolcake',
  },
  description:
    'Play 6 free interactive 3D Phonics games for ages 5–6: Bird Wire Blending, Gold Hammer Smash, Letter Race Car, Hungry Momo, Crystal Bubbles & Lightning Hunt. Bé học đánh vần & ghép vần tiếng Anh chuẩn Mỹ (82+ vần CVC, Digraphs, Magic E).',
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
    languages: {
      en: 'https://dolcake.com/phonics',
      vi: 'https://dolcake.com/phonics',
    },
  },
  openGraph: {
    title: 'Phonics Island – 3D Phonics Adventure Games | Học Đánh Vần Tiếng Anh | Dolcake',
    description:
      'Pick a 3D adventure game and master 360+ English phonics words across Short Vowels, Digraphs, Blends & Magic E!',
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
    title: 'Phonics Island – 3D Adventure Phonics Games | Dolcake',
    description:
      '6 interactive 3D Phonics games helping ages 5–6 master English sounds playfully (82+ sound families).',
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

