import React from 'react';
import Link from 'next/link';
import {
  PHONICS_GAME_SEO_LIST,
  PHONICS_PACK_SEO_ENTRIES,
  type PhonicsGameSeoMeta,
  type PhonicsPackSeoEntry,
} from '@/lib/phonics-seo';

interface Props {
  game?: PhonicsGameSeoMeta;
  packEntry?: PhonicsPackSeoEntry;
}

export function PhonicsSeoSchema({ game, packEntry }: Props) {
  const baseUrl = 'https://dolcake.com';
  const currentUrl =
    game && packEntry
      ? `${baseUrl}/phonics/${game.slug}/${packEntry.slug}`
      : game
        ? `${baseUrl}/phonics/${game.slug}`
        : `${baseUrl}/phonics`;

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: baseUrl,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Phonics Island',
      item: `${baseUrl}/phonics`,
    },
    ...(game
      ? [
          {
            '@type': 'ListItem',
            position: 3,
            name: `${game.titleEn} (${game.titleVi})`,
            item: `${baseUrl}/phonics/${game.slug}`,
          },
        ]
      : []),
    ...(game && packEntry
      ? [
          {
            '@type': 'ListItem',
            position: 4,
            name: `${packEntry.pack.label} Phonics`,
            item: currentUrl,
          },
        ]
      : []),
  ];

  const appSchema = {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'LearningResource', 'VideoGame'],
    name:
      game && packEntry
        ? `${game.titleEn}: ${packEntry.pack.label} Phonics (${game.titleVi})`
        : game
          ? `${game.titleEn} (${game.titleVi}) – Phonics Game`
          : 'Phonics Island – 6 Interactive 3D Phonics Games (Học Đánh Vần Tiếng Anh)',
    description:
      game && packEntry
        ? `Practice ${packEntry.pack.label} (${packEntry.pack.words.map((w) => w.word).join(', ')}) in ${game.titleEn} (${game.titleVi}). Free interactive English phonics game for ages 5–8.`
        : game
          ? game.seoDescription
          : '6 free 3D interactive phonics adventure games covering 82 sound families & 635 English words across Short Vowels, Digraphs, Blends, Magic E, Vowel Teams & Bossy R.',
    url: currentUrl,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web Browser',
    inLanguage: ['en', 'vi'],
    isAccessibleForFree: true,
    educationalLevel: 'Preschool & Early Primary (Ages 4–8)',
    learningResourceType: 'Interactive Phonics Game',
    playMode: 'SinglePlayer',
    gamePlatform: 'Web Browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    provider: {
      '@type': 'Organization',
      name: 'Dolcake',
      url: baseUrl,
    },
    ...(packEntry
      ? {
          teaches: packEntry.pack.words.map((w) => `${w.word} (${w.ipa})`),
        }
      : {}),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What ages are Dolcake Phonics Island games designed for?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Phonics Island is crafted for children ages 4–8 (Kindergarten to Grade 2 / Mầm non & Tiểu học) to practice blending, listening, and reading 635 English phonics words across 82 word families.',
        },
      },
      {
        '@type': 'Question',
        name: 'Bé 5–6 tuổi học những âm nào trên Phonics Island?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bé được học miễn phí đầy đủ 3 cấp độ: Level 1 Short Vowels (A, E, I, O, U), Level 2 Digraphs & Blends (sh, ch, th, wh, bl, cl, gl, pl, br, cr, dr, gr), và Level 3 Magic E, Vowel Teams & Bossy R qua 6 trò chơi 3D tương tác.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are all 6 phonics games free to play without an account?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! Kids can play all 6 phonics games and all 82 sound packs for free right in the browser, with optional login to save stars and sticker progress.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Semantic Crawl-Only Structure (Preserves clean zero-text Cách B UI visually) */}
      <section aria-label="Phonics curriculum and game navigation" className="sr-only">
        <h1>
          {game && packEntry
            ? `${packEntry.pack.label} Phonics Game – ${game.titleEn} (${game.titleVi})`
            : game
              ? `${game.titleEn} (${game.titleVi}) – Interactive 3D Phonics Game for Kids`
              : 'Phonics Island – Free 3D Phonics Adventure Games for Kids | Game Học Đánh Vần Tiếng Anh'}
        </h1>
        <p>
          {game && packEntry
            ? `Learn and practice ${packEntry.pack.label} words (${packEntry.pack.words.map((w) => `${w.word} ${w.ipa}`).join(', ')}) in ${game.titleEn} (${game.titleVi}).`
            : game
              ? game.seoDescription
              : 'Explore 6 interactive 3D Phonics games covering Short Vowels, Digraphs, Blends, Magic E, Vowel Teams & Bossy R for children ages 4–8.'}
        </p>

        {packEntry && (
          <ul>
            {packEntry.pack.words.map((w) => (
              <li key={w.word}>
                {w.word} ({w.ipa}) – {w.meaningVi}: {w.exampleSentence}
              </li>
            ))}
          </ul>
        )}

        <nav aria-label="Phonics Games">
          <ul>
            <li>
              <Link href="/phonics">Phonics Island Hub (6 Games)</Link>
            </li>
            {PHONICS_GAME_SEO_LIST.map((g) => (
              <li key={g.id}>
                <Link href={`/phonics/${g.slug}`}>
                  {g.titleEn} – {g.titleVi}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Phonics Sound Families">
          <ul>
            {PHONICS_PACK_SEO_ENTRIES.map((entry) => {
              const targetGame = game || PHONICS_GAME_SEO_LIST[0];
              return (
                <li key={entry.slug}>
                  <Link href={`/phonics/${targetGame.slug}/${entry.slug}`}>
                    {entry.pack.label} ({entry.levelTitleEn}):{' '}
                    {entry.pack.words.map((w) => w.word).join(', ')}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </section>
    </>
  );
}
