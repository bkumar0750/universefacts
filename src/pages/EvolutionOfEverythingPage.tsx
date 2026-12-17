import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Dna,
  History,
  LayoutGrid,
  List as ListIcon,
  Map as MapIcon,
  RotateCcw,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import { EVOLUTION_100_ROADMAP_OUTLINE } from '../data/evolutionChapters';
import {
  getEvolutionStoryOverview,
  getRandomEvolutionChapter,
  loadLocalEvolutionProgress,
  saveLocalEvolutionProgress,
  syncRemoteChapterProgress,
} from '../lib/api/evolutionStoryApi';
import type { EvolutionChapter, EvolutionEra, LocalEvolutionProgress } from '../types/evolution';

const FALLBACK_IMG = '/images/diversity-of-life-evolution.jpg';

type ViewMode = 'grid' | 'list' | 'roadmap';

const SHORT_ERA_LABELS: Record<number, string> = {
  1: '01. Beginning of Everything',
  2: '02. Stars & Galaxies',
  3: '03. Solar System & Earth',
  4: '04. Origin of Life',
  5: '05. Evolution of Life',
  6: '06. Age of Dinosaurs',
  7: '07. Human Evolution',
  8: '08. Rise of Civilizations',
  9: '09. Science & Industry',
  10: '10. Modern World & Beyond',
};

function formatShortEraLabel(era: EvolutionEra): string {
  if (SHORT_ERA_LABELS[era.eraNumber]) return SHORT_ERA_LABELS[era.eraNumber];
  const cleaned = era.title.replace(/^\d+\.\s*/, '');
  const parts = cleaned.split(':');
  return `${String(era.eraNumber).padStart(2, '0')}. ${parts[0].trim()}`;
}

interface ChapterItemProps {
  chapter: EvolutionChapter;
  isBookmarked: boolean;
  isDone: boolean;
  onToggleBookmark: (ch: EvolutionChapter, e: React.MouseEvent) => void;
}

const CompactChapterGridCard: React.FC<ChapterItemProps> = ({
  chapter,
  isBookmarked,
  isDone,
  onToggleBookmark,
}) => (
  <Link
    to={`/evolution-of-everything/${chapter.slug}`}
    className="group rounded-xl overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-sky-500/60 dark:hover:border-sky-500/50 shadow-2xs hover:shadow-md transition-all motion-reduce:transition-none flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 min-w-0"
  >
    <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-950 overflow-hidden shrink-0">
      <img
        src={chapter.heroImage || FALLBACK_IMG}
        alt={chapter.heroImageAlt || chapter.title}
        loading="lazy"
        decoding="async"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
        }}
        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300 motion-reduce:transition-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-slate-950/35 pointer-events-none" />

      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
        <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-sky-600 text-white shadow-xs">
          Ch. {chapter.chapterNumber}
        </span>
        {isDone && (
          <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-emerald-600 text-white inline-flex items-center gap-1 shadow-xs">
            <CheckCircle2 className="w-3 h-3" />
            <span>Read</span>
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={(e) => onToggleBookmark(chapter, e)}
        aria-label={isBookmarked ? `Remove bookmark for ${chapter.title}` : `Bookmark ${chapter.title}`}
        className={`absolute top-2.5 right-2.5 p-1.5 rounded-lg border transition-colors ${
          isBookmarked
            ? 'bg-amber-500 text-white border-amber-400'
            : 'bg-slate-950/65 text-slate-100 border-white/20 hover:bg-slate-900'
        }`}
      >
        <Bookmark className="w-3.5 h-3.5" />
      </button>

      <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-2 text-[10px] font-mono text-slate-100">
        <span className="truncate">{chapter.timePeriod}</span>
        <span className="inline-flex items-center gap-1 shrink-0 text-sky-200">
          <Clock className="w-3 h-3" />
          {chapter.estimatedReadMinutes}m
        </span>
      </div>
    </div>

    <div className="p-3 space-y-1 flex-1 flex flex-col min-w-0">
      <span className="text-[10px] font-mono uppercase tracking-wider text-sky-700 dark:text-sky-400 font-semibold truncate">
        {chapter.eraTitle}
      </span>
      <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug line-clamp-2">
        {chapter.title}
      </h3>
      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
        {chapter.shortDescription || chapter.subtitle}
      </p>
    </div>
  </Link>
);

const CompactChapterListRow: React.FC<ChapterItemProps> = ({
  chapter,
  isBookmarked,
  isDone,
  onToggleBookmark,
}) => (
  <Link
    to={`/evolution-of-everything/${chapter.slug}`}
    className="group rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-sky-500/60 dark:hover:border-sky-500/50 p-2.5 sm:p-3 transition-colors flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 min-w-0"
  >
    <div className="relative w-24 sm:w-28 aspect-[16/10] rounded-lg bg-slate-100 dark:bg-slate-950 overflow-hidden shrink-0 border border-slate-200/70 dark:border-slate-800">
      <img
        src={chapter.heroImage || FALLBACK_IMG}
        alt={chapter.heroImageAlt || chapter.title}
        loading="lazy"
        decoding="async"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
        }}
        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300 motion-reduce:transition-none"
      />
      <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-sky-600 text-white">
        {String(chapter.chapterNumber).padStart(2, '0')}
      </span>
    </div>

    <div className="min-w-0 flex-1 space-y-1">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center flex-wrap gap-1.5 min-w-0 text-[10px] font-mono">
          <span className="text-sky-700 dark:text-sky-400 font-semibold truncate max-w-[160px] sm:max-w-none">
            {chapter.eraTitle}
          </span>
          <span className="text-slate-400 hidden sm:inline">·</span>
          <span className="text-slate-500 dark:text-slate-400 truncate max-w-[140px] sm:max-w-[200px]">
            {chapter.timePeriod}
          </span>
          {isDone && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold">
              <CheckCircle2 className="w-2.5 h-2.5" /> Read
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => onToggleBookmark(chapter, e)}
          aria-label={isBookmarked ? `Remove bookmark for ${chapter.title}` : `Bookmark ${chapter.title}`}
          className={`p-1 rounded-md border shrink-0 transition-colors ${
            isBookmarked
              ? 'bg-amber-500 text-white border-amber-500'
              : 'bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
          }`}
        >
          <Bookmark className="w-3 h-3" />
        </button>
      </div>

      <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug line-clamp-1">
        {chapter.chapterNumber}. {chapter.title}
      </h3>

      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-snug">
        {chapter.shortDescription || chapter.subtitle}
      </p>
    </div>
  </Link>
);

export const EvolutionOfEverythingPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAllRoute = location.pathname === '/evolution-of-everything/all';
  const indexSectionRef = useRef<HTMLElement | null>(null);

  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQ, setDebouncedQ] = useState('');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const [eras, setEras] = useState<EvolutionEra[]>([]);
  const [allChapters, setAllChapters] = useState<EvolutionChapter[]>([]);
  const [totalPublished, setTotalPublished] = useState(0);
  const [loading, setLoading] = useState(true);
  const [randomLoading, setRandomLoading] = useState(false);

  const [progress, setProgress] = useState<LocalEvolutionProgress>(() => loadLocalEvolutionProgress());

  useEffect(() => {
    document.title = isAllRoute
      ? 'All 100 Chapters — Evolution of Everything | UniverseFacts'
      : 'Evolution of Everything | 13.8 Billion Years Documentary | UniverseFacts';
  }, [isAllRoute]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(searchQuery.trim().toLowerCase()), 120);
    return () => clearTimeout(t);
  }, [searchQuery]);

  // Fetch complete catalog once so searching, era switching, and bookmark filters are instant (zero flicker)
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getEvolutionStoryOverview('all', '')
      .then((res) => {
        if (!cancelled) {
          setEras(res.eras);
          setAllChapters(res.chapters);
          setTotalPublished(res.totalPublished);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const displayedChapters = useMemo(() => {
    const rawNumMatch = debouncedQ.replace(/^(ch\.?\s*|chapter\s*|#)/i, '').trim();
    const isNumericQuery = /^\d+$/.test(rawNumMatch);

    return allChapters.filter((ch) => {
      if (selectedEra !== 'all' && ch.eraId !== selectedEra) return false;
      if (bookmarksOnly && !progress.bookmarks.includes(ch.slug)) return false;
      if (!debouncedQ) return true;
      if (isNumericQuery && String(ch.chapterNumber) === rawNumMatch) return true;
      return (
        ch.title.toLowerCase().includes(debouncedQ) ||
        ch.subtitle.toLowerCase().includes(debouncedQ) ||
        ch.shortDescription.toLowerCase().includes(debouncedQ) ||
        ch.timePeriod.toLowerCase().includes(debouncedQ) ||
        (ch.eraTitle || '').toLowerCase().includes(debouncedQ) ||
        String(ch.chapterNumber).includes(debouncedQ)
      );
    });
  }, [allChapters, selectedEra, bookmarksOnly, progress.bookmarks, debouncedQ]);

  const groupedByEra = useMemo(() => {
    const map = new Map<string, EvolutionChapter[]>();
    for (const ch of displayedChapters) {
      const list = map.get(ch.eraId) || [];
      list.push(ch);
      map.set(ch.eraId, list);
    }
    const ordered: { era: EvolutionEra; chapters: EvolutionChapter[] }[] = [];
    for (const era of eras) {
      const list = map.get(era.id);
      if (list && list.length > 0) {
        ordered.push({ era, chapters: list });
        map.delete(era.id);
      }
    }
    return ordered;
  }, [displayedChapters, eras]);

  const continueChapter = useMemo(() => {
    if (!progress.lastChapterSlug) return null;
    return allChapters.find((c) => c.slug === progress.lastChapterSlug) || null;
  }, [allChapters, progress.lastChapterSlug]);

  const slugByChapterNumber = useMemo(() => {
    const m = new Map<number, string>();
    for (const ch of allChapters) m.set(ch.chapterNumber, ch.slug);
    return m;
  }, [allChapters]);

  const hasActiveFilters = selectedEra !== 'all' || Boolean(debouncedQ) || bookmarksOnly;

  const clearFilters = useCallback(() => {
    setSelectedEra('all');
    setSearchQuery('');
    setDebouncedQ('');
    setBookmarksOnly(false);
  }, []);

  const handleSelectEra = (eraId: string) => {
    setSelectedEra(eraId);
    if (viewMode === 'roadmap') setViewMode('grid');
    requestAnimationFrame(() => {
      indexSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const scrollToEraAnchor = (eraId: string) => {
    const el = document.getElementById(`era-sec-${eraId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleBookmark = useCallback(
    (ch: EvolutionChapter, e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const isMarked = progress.bookmarks.includes(ch.slug);
      const nextBookmarks = isMarked
        ? progress.bookmarks.filter((s) => s !== ch.slug)
        : [...progress.bookmarks, ch.slug];
      const nextState: LocalEvolutionProgress = { ...progress, bookmarks: nextBookmarks };
      setProgress(nextState);
      saveLocalEvolutionProgress(nextState);
      void syncRemoteChapterProgress(
        ch.id,
        progress.scrollProgressBySlug[ch.slug] || 0,
        !isMarked,
        progress.completedChapters.includes(ch.slug),
      );
    },
    [progress],
  );

  const handleRandomChapter = async () => {
    setRandomLoading(true);
    try {
      const picked = await getRandomEvolutionChapter(progress.recentlyViewed);
      navigate(`/evolution-of-everything/${picked.slug}`);
    } finally {
      setRandomLoading(false);
    }
  };

  const completedCount = progress.completedChapters.length;
  const completionPct =
    totalPublished > 0 ? Math.min(100, Math.round((completedCount / totalPublished) * 100)) : 0;

  return (
    <div className="space-y-4 sm:space-y-5 pb-10">
      {/* ── COMPACT LUMINOUS EDITORIAL HEADER ──────────────────────────────── */}
      <section className="rounded-xl overflow-hidden bg-gradient-to-br from-white via-sky-50/90 to-indigo-50/80 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-xs text-slate-900 dark:text-white relative">
        <div
          className="absolute inset-0 opacity-[0.05] dark:opacity-20 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: "url('/images/evolution/ch10-hubble-deep-field.jpg')" }}
        />

        <div className="relative z-10 bg-gradient-to-r from-white/90 via-sky-50/85 to-indigo-50/75 dark:from-slate-950/95 dark:via-slate-900/90 dark:to-slate-900/80 p-4 sm:p-5 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-8 space-y-2.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-100/90 dark:bg-sky-500/15 border border-sky-300/70 dark:border-sky-400/30 text-[10px] sm:text-[11px] font-mono font-semibold text-sky-800 dark:text-sky-300 uppercase tracking-wider">
              <BookOpen className="w-3 h-3 shrink-0" />
              <span>13.8B-Year Documentary · 10 Eras · {totalPublished || 100} Chapters</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
              Evolution of Everything{isAllRoute ? ' — All Chapters' : ''}
            </h1>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 max-w-3xl leading-relaxed">
              Explore cosmic inflation, stars, Earth’s oceans, life’s origins, dinosaurs, humanity, and modern science across 100 chronological chapters.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {allChapters[0] && (
                <Link
                  to={`/evolution-of-everything/${continueChapter?.slug || allChapters[0].slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <span>
                    {continueChapter
                      ? `Continue Ch. ${continueChapter.chapterNumber}`
                      : 'Start Chapter 1'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}

              <button
                type="button"
                onClick={handleRandomChapter}
                disabled={randomLoading}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/95 hover:bg-sky-50 dark:bg-white/10 dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-xs font-semibold text-slate-800 dark:text-white transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                <span>{randomLoading ? 'Picking…' : 'Random Chapter'}</span>
              </button>

              <Link
                to="/evolution"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/90 hover:bg-emerald-50/70 dark:bg-slate-950/80 border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
              >
                <Dna className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Overview</span>
              </Link>
            </div>
          </div>

          {/* Compact Atlas Progress Strip */}
          <aside className="lg:col-span-4 rounded-xl bg-white/95 dark:bg-slate-950/90 border border-sky-200/80 dark:border-white/10 p-3.5 space-y-2.5 shadow-2xs min-w-0">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-sky-700 dark:text-sky-400 font-bold uppercase tracking-wider">
                Atlas Progress
              </span>
              <span className="text-slate-700 dark:text-slate-300 font-semibold">
                {completionPct}% Read
              </span>
            </div>

            <div className="h-1.5 rounded-full bg-sky-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
              <div className="py-1.5 px-1 rounded-lg bg-sky-50/80 dark:bg-slate-900 border border-sky-100 dark:border-white/10">
                <span className="text-sm font-bold text-slate-900 dark:text-white block leading-tight">
                  {totalPublished}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">Chapters</span>
              </div>
              <div className="py-1.5 px-1 rounded-lg bg-emerald-50/80 dark:bg-slate-900 border border-emerald-100 dark:border-white/10">
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 block leading-tight">
                  {completedCount}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">Completed</span>
              </div>
              <div className="py-1.5 px-1 rounded-lg bg-amber-50/80 dark:bg-slate-900 border border-amber-100 dark:border-white/10">
                <span className="text-sm font-bold text-amber-600 dark:text-amber-400 block leading-tight">
                  {progress.bookmarks.length}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">Saved</span>
              </div>
            </div>

            {progress.recentlyViewed.length > 0 && (
              <div className="pt-1.5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-1">
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                  <History className="w-3 h-3" /> Recent:
                </span>
                {progress.recentlyViewed.slice(0, 2).map((slug) => (
                  <Link
                    key={slug}
                    to={`/evolution-of-everything/${slug}`}
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-50 hover:bg-sky-100 dark:bg-white/10 dark:hover:bg-sky-500/20 text-sky-800 dark:text-sky-200 border border-sky-200/70 dark:border-transparent truncate max-w-[125px]"
                  >
                    {slug.replace(/^ch-\d+-/, '').replace(/-/g, ' ')}
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* ── SEARCH, FILTERS & ERA NAVIGATION BAR ────────────────────────────── */}
      <section className="rounded-xl bg-white dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 p-3 sm:p-4 space-y-3 shadow-2xs">
        <div className="flex flex-col lg:flex-row gap-2.5 items-stretch lg:items-center justify-between">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-sky-600 dark:text-sky-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, chapter # (e.g. 12), era, or keyword..."
              aria-label="Search chapters"
              className="w-full h-10 pl-9 pr-9 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setBookmarksOnly((b) => !b)}
              className={`inline-flex items-center gap-1.5 h-10 px-3 rounded-lg text-xs font-semibold border transition-colors ${
                bookmarksOnly
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-400'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved ({progress.bookmarks.length})</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 h-10 px-3 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:border-sky-500"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}

            <div className="inline-flex h-10 rounded-lg border border-slate-200 dark:border-slate-800 p-0.5 bg-slate-50 dark:bg-slate-950">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1 px-2.5 rounded-md text-xs font-semibold transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Chapters ({displayedChapters.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="Compact list view"
                className={`inline-flex items-center gap-1 px-2.5 rounded-md text-xs font-semibold transition-colors ${
                  viewMode === 'list'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <ListIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">List</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('roadmap')}
                className={`inline-flex items-center gap-1 px-2.5 rounded-md text-xs font-semibold transition-colors ${
                  viewMode === 'roadmap'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">100-Chapter Roadmap</span>
                <span className="sm:hidden">Roadmap</span>
              </button>
            </div>
          </div>
        </div>

        {/* Era Navigation Pills: horizontal scroll on mobile, clean wrapped grid on md+ */}
        <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-0.5 md:pb-0">
          <button
            type="button"
            onClick={() => setSelectedEra('all')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors shrink-0 ${
              selectedEra === 'all'
                ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900 dark:border-sky-600'
                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/50'
            }`}
          >
            All 10 Eras ({totalPublished})
          </button>
          {eras.map((era) => {
            const active = selectedEra === era.id || selectedEra === era.slug;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => handleSelectEra(era.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors shrink-0 ${
                  active
                    ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
                }`}
              >
                {formatShortEraLabel(era)}{' '}
                <span className="font-mono text-[10px] opacity-80">({era.publishedChapters ?? 0})</span>
              </button>
            );
          })}
        </div>

        {/* Compact Status & Quick Section Jump Strip */}
        {viewMode !== 'roadmap' && !loading && (
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span>
              Showing <strong className="text-slate-900 dark:text-white">{displayedChapters.length}</strong> of{' '}
              <strong className="text-slate-900 dark:text-white">{totalPublished}</strong> chapters
            </span>

            {selectedEra === 'all' && groupedByEra.length > 1 && (
              <div className="flex items-center gap-1 overflow-x-auto max-w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <span className="text-[10px] uppercase tracking-wider shrink-0 mr-1">Jump to Era:</span>
                {groupedByEra.map(({ era }) => (
                  <button
                    key={era.id}
                    type="button"
                    onClick={() => scrollToEraAnchor(era.id)}
                    className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-500/20 text-slate-700 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-300 transition-colors shrink-0"
                    title={era.title}
                  >
                    {String(era.eraNumber).padStart(2, '0')}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {viewMode === 'roadmap' ? (
        /* ── 10-ERA / 100-CHAPTER MASTER OUTLINE ──────────────────────────── */
        <section className="space-y-3">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              100-Chapter Master Cosmic &amp; Biological Outline
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Complete 10-era index covering chapters 1–100. Select any chapter to open interactive reading mode.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {EVOLUTION_100_ROADMAP_OUTLINE.map((part) => {
              const matchingEra = eras.find((e) => e.id === part.eraId || e.eraNumber === part.eraNumber);
              return (
                <div
                  key={part.eraId}
                  className="rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                        Era {String(part.eraNumber).padStart(2, '0')} · {part.range}
                      </span>
                      <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                        {matchingEra?.title || part.eraId}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectEra(part.eraId)}
                      className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline shrink-0"
                    >
                      Filter Era ({part.plannedMilestones.length}) →
                    </button>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {part.plannedMilestones.map((m) => {
                      const numMatch = m.match(/^(\d+)\./);
                      const num = numMatch ? Number(numMatch[1]) : 0;
                      const slug = slugByChapterNumber.get(num);
                      return (
                        <li key={m} className="flex items-center gap-2 min-w-0">
                          <Compass className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                          {slug ? (
                            <Link
                              to={`/evolution-of-everything/${slug}`}
                              className="truncate hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                            >
                              {m}
                            </Link>
                          ) : (
                            <span className="truncate">{m}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        /* ── ERA-GROUPED COMPACT CHAPTER DIRECTORY ───────────────────────── */
        <section ref={indexSectionRef} id="chapters-section" className="space-y-6 scroll-mt-24">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-60 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 animate-pulse"
                />
              ))}
            </div>
          ) : displayedChapters.length === 0 ? (
            <div className="rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
              <BookOpen className="w-8 h-8 text-sky-500 mx-auto" />
              <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
                No chapters matched your filters
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                Try searching by chapter number (e.g. &ldquo;12&rdquo; or &ldquo;95&rdquo;), topic keyword, or clearing active era/bookmark filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors"
              >
                Show All {totalPublished} Chapters
              </button>
            </div>
          ) : (
            groupedByEra.map(({ era, chapters: eraChapters }) => (
              <div
                key={era.id}
                id={`era-sec-${era.id}`}
                className="space-y-3 scroll-mt-24"
              >
                {/* Compact Era Divider Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={era.heroImage || FALLBACK_IMG}
                      alt={era.title}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
                      }}
                      className="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center flex-wrap gap-1.5">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                          {era.chapterRange}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">·</span>
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                          {era.timeSpan}
                        </span>
                      </div>
                      <h2 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-tight truncate">
                        {era.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {eraChapters.length} chapter{eraChapters.length === 1 ? '' : 's'}
                    </span>
                    {selectedEra === 'all' && (
                      <button
                        type="button"
                        onClick={() => handleSelectEra(era.id)}
                        className="text-[11px] font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                      >
                        Isolate Era →
                      </button>
                    )}
                  </div>
                </div>

                {viewMode === 'list' ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                    {eraChapters.map((ch) => (
                      <CompactChapterListRow
                        key={ch.id}
                        chapter={ch}
                        isBookmarked={progress.bookmarks.includes(ch.slug)}
                        isDone={progress.completedChapters.includes(ch.slug)}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                    {eraChapters.map((ch) => (
                      <CompactChapterGridCard
                        key={ch.id}
                        chapter={ch}
                        isBookmarked={progress.bookmarks.includes(ch.slug)}
                        isDone={progress.completedChapters.includes(ch.slug)}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
};
