import { apiUrl } from '../runtime';
import { EVOLUTION_ERAS_DATA } from '../../data/evolutionEras';
import { EVOLUTION_CHAPTERS_DATA } from '../../data/evolutionChapters';
import type { EvolutionChapter, EvolutionEra, LocalEvolutionProgress } from '../../types/evolution';

const STORAGE_PROGRESS_KEY = 'uf_evolution_story_progress_v1';
const STORAGE_VISITOR_KEY = 'uf_evolution_visitor_id_v1';

export function getOrCreateVisitorId(): string {
  try {
    let existing = window.localStorage.getItem(STORAGE_VISITOR_KEY);
    if (!existing) {
      existing =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `v-${Math.random().toString(36).slice(2)}-${Date.now()}`;
      window.localStorage.setItem(STORAGE_VISITOR_KEY, existing);
    }
    return existing;
  } catch {
    return 'local-reader';
  }
}

export function loadLocalEvolutionProgress(): LocalEvolutionProgress {
  const fallback: LocalEvolutionProgress = {
    lastChapterSlug: null,
    bookmarks: [],
    completedChapters: [],
    recentlyViewed: [],
    scrollProgressBySlug: {},
    quizScoresBySlug: {},
  };
  try {
    const raw = window.localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<LocalEvolutionProgress>;
    return {
      lastChapterSlug: typeof parsed.lastChapterSlug === 'string' ? parsed.lastChapterSlug : null,
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      recentlyViewed: Array.isArray(parsed.recentlyViewed) ? parsed.recentlyViewed : [],
      scrollProgressBySlug:
        parsed.scrollProgressBySlug && typeof parsed.scrollProgressBySlug === 'object'
          ? parsed.scrollProgressBySlug
          : {},
      quizScoresBySlug:
        parsed.quizScoresBySlug && typeof parsed.quizScoresBySlug === 'object'
          ? parsed.quizScoresBySlug
          : {},
    };
  } catch {
    return fallback;
  }
}

export function saveLocalEvolutionProgress(next: LocalEvolutionProgress): void {
  try {
    window.localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

export interface EvolutionStoryOverviewResponse {
  eras: EvolutionEra[];
  chapters: EvolutionChapter[];
  totalPublished: number;
}

export interface EvolutionChapterDetailResponse {
  chapter: EvolutionChapter;
  era: EvolutionEra | null;
  prevChapter: EvolutionChapter | null;
  nextChapter: EvolutionChapter | null;
  relatedChapters: EvolutionChapter[];
  totalChapters: number;
  chapterIndex: number;
}

function buildStaticOverview(era = 'all', q = ''): EvolutionStoryOverviewResponse {
  const eraLower = era.trim().toLowerCase();
  const qLower = q.trim().toLowerCase();
  const eraMap = new Map(EVOLUTION_ERAS_DATA.map((e) => [e.id, e]));
  const counts = new Map<string, number>();

  for (const ch of EVOLUTION_CHAPTERS_DATA) {
    if (ch.status === 'published') {
      counts.set(ch.eraId, (counts.get(ch.eraId) || 0) + 1);
    }
  }

  const eras = EVOLUTION_ERAS_DATA.map((e) => ({
    ...e,
    publishedChapters: counts.get(e.id) || 0,
  }));

  const chapters = EVOLUTION_CHAPTERS_DATA.filter((ch) => {
    const parentEra = eraMap.get(ch.eraId);
    const eraOk =
      !eraLower ||
      eraLower === 'all' ||
      ch.eraId.toLowerCase() === eraLower ||
      parentEra?.slug.toLowerCase() === eraLower;
    const qOk =
      !qLower ||
      ch.title.toLowerCase().includes(qLower) ||
      ch.subtitle.toLowerCase().includes(qLower) ||
      ch.shortDescription.toLowerCase().includes(qLower) ||
      ch.timePeriod.toLowerCase().includes(qLower) ||
      String(ch.chapterNumber) === qLower;
    return ch.status === 'published' && eraOk && qOk;
  })
    .sort((a, b) => a.sortOrder - b.sortOrder || a.chapterNumber - b.chapterNumber)
    .map((ch) => ({
      ...ch,
      eraTitle: eraMap.get(ch.eraId)?.title || '',
      eraNumber: eraMap.get(ch.eraId)?.eraNumber ?? 1,
    }));

  return { eras, chapters, totalPublished: EVOLUTION_CHAPTERS_DATA.length };
}

export async function getEvolutionStoryOverview(era = 'all', q = ''): Promise<EvolutionStoryOverviewResponse> {
  try {
    const sp = new URLSearchParams();
    if (era && era !== 'all') sp.set('era', era);
    if (q.trim()) sp.set('q', q.trim());
    const res = await fetch(apiUrl(`/api/public/evolution-of-everything/overview?${sp.toString()}`));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as EvolutionStoryOverviewResponse;
    if (!Array.isArray(data.eras) || data.eras.length === 0) {
      return buildStaticOverview(era, q);
    }
    return data;
  } catch {
    return buildStaticOverview(era, q);
  }
}

export async function getEvolutionChapterDetail(slug: string): Promise<EvolutionChapterDetailResponse | null> {
  try {
    const res = await fetch(apiUrl(`/api/public/evolution-of-everything/chapters/${encodeURIComponent(slug)}`));
    if (res.status === 404) {
      // Check static dataset cleanly only if API didn't know it, otherwise null
      const staticMatch = EVOLUTION_CHAPTERS_DATA.find(
        (c) => c.slug.toLowerCase() === slug.toLowerCase() || c.id.toLowerCase() === slug.toLowerCase(),
      );
      if (!staticMatch) return null;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as EvolutionChapterDetailResponse;
  } catch {
    const sorted = [...EVOLUTION_CHAPTERS_DATA].sort(
      (a, b) => a.sortOrder - b.sortOrder || a.chapterNumber - b.chapterNumber,
    );
    const idx = sorted.findIndex(
      (c) => c.slug.toLowerCase() === slug.toLowerCase() || c.id.toLowerCase() === slug.toLowerCase(),
    );
    if (idx < 0) return null;
    const chapter = sorted[idx];
    const era = EVOLUTION_ERAS_DATA.find((e) => e.id === chapter.eraId) || null;
    const relatedChapters = (chapter.relatedChapterSlugs || [])
      .map((rel) => sorted.find((c) => c.slug === rel || c.id === rel))
      .filter((c): c is EvolutionChapter => Boolean(c));

    return {
      chapter: { ...chapter, eraTitle: era?.title || '', eraNumber: era?.eraNumber ?? 1 },
      era,
      prevChapter: idx > 0 ? sorted[idx - 1] : null,
      nextChapter: idx < sorted.length - 1 ? sorted[idx + 1] : null,
      relatedChapters,
      totalChapters: sorted.length,
      chapterIndex: idx + 1,
    };
  }
}

export async function getRandomEvolutionChapter(excludeSlugs: string[] = []): Promise<EvolutionChapter> {
  try {
    const sp = excludeSlugs.length > 0 ? `?exclude=${encodeURIComponent(excludeSlugs.join(','))}` : '';
    const res = await fetch(apiUrl(`/api/public/evolution-of-everything/random${sp}`));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { chapter: EvolutionChapter };
    return data.chapter;
  } catch {
    const excluded = new Set(excludeSlugs.map((s) => s.toLowerCase()));
    const pool = EVOLUTION_CHAPTERS_DATA.filter((c) => !excluded.has(c.slug.toLowerCase()));
    const list = pool.length > 0 ? pool : EVOLUTION_CHAPTERS_DATA;
    return list[Math.floor(Math.random() * list.length)];
  }
}

export async function trackChapterEngagement(slug: string, action: 'view' | 'complete'): Promise<void> {
  try {
    await fetch(apiUrl(`/api/public/evolution-of-everything/chapters/${encodeURIComponent(slug)}/track`), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    });
  } catch {
    // non-fatal telemetry fallback
  }
}

export async function syncRemoteChapterProgress(
  chapterId: string,
  progressPercent: number,
  bookmarked: boolean,
  completed: boolean,
): Promise<void> {
  try {
    await fetch(apiUrl('/api/public/evolution-of-everything/progress'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Visitor-Id': getOrCreateVisitorId(),
      },
      body: JSON.stringify({ chapterId, progressPercent, bookmarked, completed }),
    });
  } catch {
    // offline/static fallback relies cleanly on localStorage
  }
}
