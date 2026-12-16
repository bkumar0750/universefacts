import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Dna,
  History,
  Layers,
  Map as MapIcon,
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

export const EvolutionOfEverythingPage: React.FC = () => {
  const navigate = useNavigate();

  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQ, setDebouncedQ] = useState('');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'chapters' | 'roadmap'>('chapters');

  const [eras, setEras] = useState<EvolutionEra[]>([]);
  const [chapters, setChapters] = useState<EvolutionChapter[]>([]);
  const [totalPublished, setTotalPublished] = useState(0);
  const [loading, setLoading] = useState(true);
  const [randomLoading, setRandomLoading] = useState(false);

  const [progress, setProgress] = useState<LocalEvolutionProgress>(() => loadLocalEvolutionProgress());

  useEffect(() => {
    document.title = 'Evolution of Everything | 13.8 Billion Years Documentary | UniverseFacts';
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(searchQuery), 200);
    return () => clearTimeout(t);
  }, [searchQuery]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getEvolutionStoryOverview(selectedEra, debouncedQ)
      .then((res) => {
        if (!cancelled) {
          setEras(res.eras);
          setChapters(res.chapters);
          setTotalPublished(res.totalPublished);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedEra, debouncedQ]);

  const displayedChapters = useMemo(() => {
    if (!bookmarksOnly) return chapters;
    return chapters.filter((c) => progress.bookmarks.includes(c.slug));
  }, [chapters, bookmarksOnly, progress.bookmarks]);

  const continueChapter = useMemo(() => {
    if (!progress.lastChapterSlug) return null;
    return chapters.find((c) => c.slug === progress.lastChapterSlug) || null;
  }, [chapters, progress.lastChapterSlug]);

  const toggleBookmark = (ch: EvolutionChapter, e: React.MouseEvent) => {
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
  };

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
    <div className="space-y-8 pb-16">
      {/* ── LUMINOUS DOCUMENTARY HERO ──────────────────────────────────────── */}
      <section className="rounded-2xl overflow-hidden bg-gradient-to-br from-white via-sky-50/95 to-indigo-50/90 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 border border-sky-200/80 dark:border-slate-800 shadow-sm text-slate-900 dark:text-white relative">
        <div
          className="absolute inset-0 opacity-[0.06] dark:opacity-30 bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: "url('/images/evolution/ch10-hubble-deep-field.jpg')",
          }}
        />
        <div className="relative z-10 bg-gradient-to-r from-white/90 via-sky-50/85 to-indigo-50/80 dark:from-slate-950 dark:via-slate-950/90 dark:to-slate-950/75 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100/90 dark:bg-sky-500/15 border border-sky-300/80 dark:border-sky-400/30 text-[11px] font-mono font-semibold text-sky-800 dark:text-sky-300 uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Interactive Science Documentary · 10 Eras</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Evolution of Everything
            </h1>

            <p className="text-sm sm:text-lg text-slate-700 dark:text-slate-200 max-w-3xl leading-relaxed">
              From the birth of the universe to the world we live in today. Explore 13.8 billion years of cosmic, geological, biological, human, and scientific history chapter by chapter.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {chapters[0] && (
                <Link
                  to={`/evolution-of-everything/${continueChapter?.slug || chapters[0].slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-sky-600/20 transition-colors"
                >
                  <span>
                    {continueChapter
                      ? `Continue: Ch. ${continueChapter.chapterNumber}`
                      : 'Start Chapter 1'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}

              <button
                type="button"
                onClick={handleRandomChapter}
                disabled={randomLoading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/95 hover:bg-sky-50 dark:bg-white/10 dark:hover:bg-white/15 border border-slate-200 dark:border-white/15 text-xs sm:text-sm font-semibold text-slate-800 dark:text-white shadow-xs transition-colors"
              >
                <Shuffle className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                <span>{randomLoading ? 'Picking…' : 'Random Discovery'}</span>
              </button>

              <Link
                to="/evolution"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/90 hover:bg-emerald-50/70 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white shadow-xs transition-colors"
              >
                <Dna className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Back to Evolution Overview</span>
              </Link>
            </div>
          </div>

          {/* Reader Progress Dashboard Card */}
          <aside className="lg:col-span-4 rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-sky-200/80 dark:border-white/10 shadow-sm p-5 space-y-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-sky-700 dark:text-sky-400 font-bold uppercase tracking-wider">Your Atlas Progress</span>
              <span className="text-slate-600 dark:text-slate-300 font-semibold">{completionPct}% Complete</span>
            </div>

            <div className="h-2 rounded-full bg-sky-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="p-2 rounded-lg bg-sky-50/75 dark:bg-slate-950 border border-sky-100 dark:border-white/10">
                <span className="text-base font-bold text-slate-900 dark:text-white block">{totalPublished}</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">Published</span>
              </div>
              <div className="p-2 rounded-lg bg-emerald-50/75 dark:bg-slate-950 border border-emerald-100 dark:border-white/10">
                <span className="text-base font-bold text-emerald-600 dark:text-emerald-400 block">{completedCount}</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">Completed</span>
              </div>
              <div className="p-2 rounded-lg bg-amber-50/75 dark:bg-slate-950 border border-amber-100 dark:border-white/10">
                <span className="text-base font-bold text-amber-600 dark:text-amber-400 block">{progress.bookmarks.length}</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">Bookmarks</span>
              </div>
            </div>

            {progress.recentlyViewed.length > 0 && (
              <div className="pt-2 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 inline-flex items-center gap-1 mr-1">
                  <History className="w-3 h-3" /> Recent:
                </span>
                {progress.recentlyViewed.slice(0, 3).map((slug) => (
                  <Link
                    key={slug}
                    to={`/evolution-of-everything/${slug}`}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-50 hover:bg-sky-100 dark:bg-white/10 dark:hover:bg-sky-500/20 text-sky-800 dark:text-sky-200 border border-sky-200/70 dark:border-transparent truncate max-w-[140px]"
                  >
                    {slug.replace(/^ch-\d+-/, '').replace(/-/g, ' ')}
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* ── SEARCH, BOOKMARKS & MODE CONTROLS ──────────────────────────────── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-sky-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapters by topic, era, milestone, or chapter # (e.g. Homo sapiens, CMB, LUCA)…"
              aria-label="Search Evolution of Everything chapters"
              className="w-full pl-10 pr-8 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white outline-none focus:border-sky-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-800 dark:hover:text-white"
                aria-label="Clear chapter search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setBookmarksOnly((b) => !b)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                bookmarksOnly
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Bookmarks ({progress.bookmarks.length})</span>
            </button>

            <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 p-0.5 bg-slate-50 dark:bg-slate-950">
              <button
                type="button"
                onClick={() => setViewMode('chapters')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  viewMode === 'chapters'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Chapters ({displayedChapters.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('roadmap')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  viewMode === 'roadmap'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>100-Chapter Roadmap</span>
              </button>
            </div>
          </div>
        </div>

        {/* 10 Major Eras Quick Filter Ribbon */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedEra('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors ${
              selectedEra === 'all'
                ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900 dark:border-sky-600'
                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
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
                onClick={() => setSelectedEra(era.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors ${
                  active
                    ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
                }`}
              >
                {era.title} <span className="font-mono text-[10px] opacity-80">({era.publishedChapters ?? 0})</span>
              </button>
            );
          })}
        </div>
      </section>

      {viewMode === 'roadmap' ? (
        /* ── 10-ERA / 100-CHAPTER MASTER OUTLINE ──────────────────────────── */
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                100-Chapter Master Cosmic &amp; Biological Outline
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Built cleanly for 100+ non-repetitive chapters staged across 10 major eras. Published chapters link directly into interactive reading mode.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EVOLUTION_100_ROADMAP_OUTLINE.map((part) => {
              const matchingEra = eras.find((e) => e.id === part.eraId);
              const publishedInEra = chapters.filter((c) => c.eraId === part.eraId);
              return (
                <div
                  key={part.eraId}
                  className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono font-bold text-sky-600 dark:text-sky-400">
                        {part.range} · {matchingEra?.timeSpan || ''}
                      </span>
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                        {matchingEra?.title || `Era ${part.eraNumber}`}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedEra(part.eraId);
                        setViewMode('chapters');
                      }}
                      className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline shrink-0"
                    >
                      Open Era ({publishedInEra.length}) →
                    </button>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {part.plannedMilestones.map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <Compass className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        /* ── PUBLISHED CHAPTERS GRID & ERA CARDS ─────────────────────────── */
        <>
          {selectedEra === 'all' && !debouncedQ && !bookmarksOnly && eras.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Explore by Era (13.8 Billion Years)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {eras.map((era) => (
                  <button
                    key={era.id}
                    type="button"
                    onClick={() => setSelectedEra(era.id)}
                    className="group text-left rounded-xl overflow-hidden bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/50 transition-colors flex flex-col"
                  >
                    <div className="h-24 bg-slate-950 relative overflow-hidden">
                      <img
                        src={era.heroImage || FALLBACK_IMG}
                        alt={era.title}
                        loading="lazy"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
                        }}
                        className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                      <span className="absolute bottom-2 left-2.5 text-[10px] font-mono font-bold text-sky-300">
                        {era.chapterRange}
                      </span>
                    </div>
                    <div className="p-3 space-y-1 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                          {era.title}
                        </h3>
                        <p className="text-[10px] font-mono text-slate-500 mt-0.5">{era.timeSpan}</p>
                      </div>
                      <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-semibold pt-1">
                        {era.publishedChapters ?? 0} chapter{(era.publishedChapters ?? 0) === 1 ? '' : 's'} ready →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Chapters List */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {selectedEra === 'all'
                  ? 'All Documentary Chapters'
                  : eras.find((e) => e.id === selectedEra)?.title || 'Filtered Chapters'}
              </h2>
              <span className="text-xs font-mono text-slate-500">{displayedChapters.length} chapters shown</span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-72 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 animate-pulse"
                  />
                ))}
              </div>
            ) : displayedChapters.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-sky-500 mx-auto" />
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  No chapters matched that filter
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEra('all');
                    setSearchQuery('');
                    setBookmarksOnly(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold"
                >
                  Show All Chapters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayedChapters.map((ch) => {
                  const isBookmarked = progress.bookmarks.includes(ch.slug);
                  const isDone = progress.completedChapters.includes(ch.slug);
                  return (
                    <Link
                      key={ch.id}
                      to={`/evolution-of-everything/${ch.slug}`}
                      className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-sky-500/50 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-44 bg-slate-950 overflow-hidden">
                          <img
                            src={ch.heroImage || FALLBACK_IMG}
                            alt={ch.heroImageAlt || ch.title}
                            loading="lazy"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                          <div className="absolute top-3 left-3 flex items-center gap-1.5">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-sky-600 text-white">
                              Ch. {ch.chapterNumber}
                            </span>
                            {isDone && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-600 text-white inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Read
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={(e) => toggleBookmark(ch, e)}
                            aria-label={isBookmarked ? `Remove bookmark for ${ch.title}` : `Bookmark ${ch.title}`}
                            className={`absolute top-3 right-3 p-1.5 rounded-lg border transition-colors ${
                              isBookmarked
                                ? 'bg-amber-500 text-white border-amber-400'
                                : 'bg-slate-950/70 text-slate-200 border-white/15 hover:bg-slate-900'
                            }`}
                          >
                            <Bookmark className="w-3.5 h-3.5" />
                          </button>
                          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-slate-200">
                            <span className="truncate">{ch.timePeriod}</span>
                            <span className="inline-flex items-center gap-1 shrink-0">
                              <Clock className="w-3 h-3 text-sky-400" /> {ch.estimatedReadMinutes}m
                            </span>
                          </div>
                        </div>

                        <div className="p-4 space-y-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 font-semibold block truncate">
                            {ch.eraTitle}
                          </span>
                          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug">
                            {ch.title}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                            {ch.shortDescription || ch.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold">
                        <span>Read Documentary Chapter</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};
