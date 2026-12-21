import React from 'react';
import Link from 'next/link';
import {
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

  const ogImageUrl = game
    ? `${baseUrl}/phonics/${game.slug}/opengraph-image`
    : `${baseUrl}/phonics/class-thumb-phonics-45.jpg`;

  const appSchema = {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'LearningResource'],
    name:
      game && packEntry
        ? `${game.titleEn}: ${packEntry.pack.label} Phonics (${game.titleVi})`
        : game
          ? `${game.titleEn} (${game.titleVi}) – Phonics Game`
          : 'Phonics Island – 6 Interactive 3D Phonics Games (Học Đánh Vần Tiếng Anh)',
    description:
      game && packEntry
        ? `Practice ${packEntry.pack.label} (${packEntry.pack.words.map((w) => w.word).join(', ')}) in ${game.titleEn} (${game.titleVi}). Free interactive English phonics game for ages 4–8.`
        : game
          ? game.seoDescription
          : '6 free 3D interactive phonics adventure games covering 82 sound families & 635 English words across Short Vowels, Digraphs, Blends, Magic E, Vowel Teams & Bossy R.',
    url: currentUrl,
    image: ogImageUrl,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web Browser',
    inLanguage: ['en', 'vi'],
    isAccessibleForFree: true,
    educationalLevel: 'Preschool & Early Primary (Ages 4–8)',
    typicalAgeRange: '4-8',
    learningResourceType: 'Interactive Phonics Game',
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

      {/* Semantic H1 & Route-Scoped Links (Preserves clean zero-text Cách B UI visually) */}
      <section aria-label="Phonics curriculum and game summary" className="sr-only">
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
              : 'Explore 6 interactive 3D Phonics games covering 635 words across 82 sound families (Short Vowels, Digraphs, Blends, Magic E, Vowel Teams & Bossy R) for ages 4–8.'}
        </p>

        {packEntry && (
          <>
            <ul>
              {packEntry.pack.words.map((w) => (
                <li key={w.word}>
                  {w.word} ({w.ipa}) – {w.meaningVi}: {w.exampleSentence}
                </li>
              ))}
            </ul>
            {game && (
              <nav aria-label="Phonics Breadcrumb Links">
                <Link href="/phonics">Phonics Island</Link>
                <Link href={`/phonics/${game.slug}`}>{game.titleEn}</Link>
              </nav>
            )}
          </>
        )}

        {game && !packEntry && (
          <nav aria-label={`${game.titleEn} Sound Families`}>
            <ul>
              {PHONICS_PACK_SEO_ENTRIES.map((entry) => (
                <li key={entry.slug}>
                  <Link href={`/phonics/${game.slug}/${entry.slug}`}>
                    {entry.pack.label} ({entry.levelTitleEn}):{' '}
                    {entry.pack.words.map((w) => w.word).join(', ')}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </section>
    </>
  );
}
