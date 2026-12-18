import { MetadataRoute } from "next";
import prisma from "@/lib/prisma";
import { GRAMMAR_TOPICS } from "@/lib/grammar-taxonomy";
import { PHONICS_GAME_SEO_LIST, PHONICS_PACK_SEO_ENTRIES } from "@/lib/phonics-seo";

export const revalidate = 3600; // Cache and refresh sitemap every 1 hour

// Slug patterns that indicate test/draft/demo content – exclude from sitemap
const EXCLUDED_SLUG_PATTERNS = [
  /^bai-hoc-moi/,        // "bài học mới" test lessons
  /^bai-tap-moi/,        // "bài tập mới" test exercises
  /demo/i,               // demo content
  /ban-sao$/,            // "bản sao" = copies
  /test/i,               // test content
];

function isExcludedSlug(slug: string): boolean {
  return EXCLUDED_SLUG_PATTERNS.some((pattern) => pattern.test(slug));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [lessons, assignments, gameTopics] = await Promise.all([
    prisma.lesson.findMany({
      where: { deletedAt: null, isBlocked: false, slug: { not: null } },
      select: { id: true, slug: true, title: true, updatedAt: true, thumbnail: true },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.assignment.findMany({
      where: { deletedAt: null, isBlocked: false, status: "PUBLIC", slug: { not: null } },
      select: { id: true, slug: true, title: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.matchWordTopic.findMany({
      where: {
        name: { not: "" },
        items: { some: {} },
      },
      select: { id: true, slug: true, name: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    }),
  ]);

  const publishedLessons = lessons.filter((l) => {
    if (!l.slug) return false;
    if (isExcludedSlug(l.slug)) return false;
    if (!l.title || l.title.length < 5) return false;
    return true;
  });

  const publishedAssignments = assignments.filter((a) => {
    if (!a.slug) return false;
    if (isExcludedSlug(a.slug)) return false;
    if (!a.title || a.title.length < 5) return false;
    return true;
  });

  const publishedGames = gameTopics.filter((g) => {
    const slugOrId = g.slug || g.id;
    if (!slugOrId) return false;
    if (isExcludedSlug(slugOrId)) return false;
    if (!g.name || g.name.length < 3) return false;
    return true;
  });

  const lessonUrls: MetadataRoute.Sitemap = publishedLessons.map((l) => ({
    url: `https://dolcake.com/public/lessons/${l.slug ?? l.id}`,
    lastModified: l.updatedAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const assignmentUrls: MetadataRoute.Sitemap = publishedAssignments.map((a) => ({
    url: `https://dolcake.com/public/assignments/${a.slug ?? a.id}`,
    lastModified: a.updatedAt,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const gameUrls: MetadataRoute.Sitemap = publishedGames.map((g) => ({
    url: `https://dolcake.com/public/games/${g.slug ?? g.id}`,
    lastModified: g.updatedAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Grammar pages — generated from taxonomy, priority 0.9 (SEO landing pages)
  const latestGrammarDate = await prisma.assignment.findFirst({
    where: { status: "PUBLIC", deletedAt: null, grammarLesson: { not: null } },
    orderBy: { updatedAt: "desc" },
    select: { updatedAt: true },
  });
  const grammarLastMod = latestGrammarDate?.updatedAt ?? new Date("2026-07-20");

  const grammarUrls: MetadataRoute.Sitemap = GRAMMAR_TOPICS.flatMap((topic) =>
    topic.lessons.map((lesson) => ({
      url: `https://dolcake.com/grammar/${topic.id}/${lesson.id}`,
      lastModified: grammarLastMod,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    }))
  );

  // Exercise landing pages (/exercises/[level]/[topic]) — only for groups that have public exercises
  const exercises = await prisma.assignment.findMany({
    where: {
      materialType: "EXERCISE",
      status: "PUBLIC",
      deletedAt: null,
      isBlocked: false,
      grammarTopic: { not: null },
      level: { not: null },
    },
    select: {
      level: true,
      grammarTopic: true,
      updatedAt: true,
    },
  });

  const exerciseGroupsMap = new Map<string, { level: string; topic: string; lastModified: Date }>();
  for (const ex of exercises) {
    if (!ex.level || !ex.grammarTopic) continue;
    const key = `${ex.level.toLowerCase()}:${ex.grammarTopic.toLowerCase()}`;
    const existing = exerciseGroupsMap.get(key);
    if (!existing || ex.updatedAt > existing.lastModified) {
      exerciseGroupsMap.set(key, {
        level: ex.level.toLowerCase(),
        topic: ex.grammarTopic.toLowerCase(),
        lastModified: ex.updatedAt,
      });
    }
  }

  const exerciseUrls: MetadataRoute.Sitemap = Array.from(exerciseGroupsMap.values()).map((g) => ({
    url: `https://dolcake.com/exercises/${g.level}/${g.topic}`,
    lastModified: g.lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const allDates = [
    ...publishedLessons.map((l) => l.updatedAt),
    ...publishedAssignments.map((a) => a.updatedAt),
    ...publishedGames.map((g) => g.updatedAt),
  ];
  const latestUpdate = allDates.length > 0
    ? allDates.reduce((a, b) => (a > b ? a : b))
    : new Date("2026-07-20");

  const phonicsGameUrls: MetadataRoute.Sitemap = PHONICS_GAME_SEO_LIST.map((game) => ({
    url: `https://dolcake.com/phonics/${game.slug}`,
    lastModified: latestUpdate,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const phonicsSoundUrls: MetadataRoute.Sitemap = PHONICS_GAME_SEO_LIST.flatMap((game) =>
    PHONICS_PACK_SEO_ENTRIES.map((entry) => ({
      url: `https://dolcake.com/phonics/${game.slug}/${entry.slug}`,
      lastModified: latestUpdate,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }))
  );

  return [
    { url: "https://dolcake.com", lastModified: latestUpdate, changeFrequency: "daily", priority: 1 },
    { url: "https://dolcake.com/phonics", lastModified: latestUpdate, changeFrequency: "weekly", priority: 0.95 },
    { url: "https://dolcake.com/teacher", lastModified: latestUpdate, changeFrequency: "weekly", priority: 0.9 },
    { url: "https://dolcake.com/classes/phonics-45-days", lastModified: latestUpdate, changeFrequency: "weekly", priority: 0.9 },
    { url: "https://dolcake.com/classes/master-english-grammar-45-days", lastModified: latestUpdate, changeFrequency: "weekly", priority: 0.9 },
    { url: "https://dolcake.com/classes/tiny-vocab-45-days", lastModified: latestUpdate, changeFrequency: "weekly", priority: 0.9 },
    { url: "https://dolcake.com/guides/global-success", lastModified: latestUpdate, changeFrequency: "monthly", priority: 0.8 },
    { url: "https://dolcake.com/flashcards", lastModified: latestUpdate, changeFrequency: "weekly", priority: 0.7 },
    ...phonicsGameUrls,
    ...phonicsSoundUrls,
    ...grammarUrls,
    ...exerciseUrls,
    ...lessonUrls,
    ...assignmentUrls,
    ...gameUrls,
  ];
}
