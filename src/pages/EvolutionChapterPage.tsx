import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  List,
  X,
} from 'lucide-react';
import { EvolutionChapterRenderer } from '../components/evolution/EvolutionChapterRenderer';
import {
  getEvolutionChapterDetail,
  getEvolutionStoryOverview,
  loadLocalEvolutionProgress,
  saveLocalEvolutionProgress,
  syncRemoteChapterProgress,
  trackChapterEngagement,
} from '../lib/api/evolutionStoryApi';
import type { EvolutionChapter, EvolutionEra, LocalEvolutionProgress } from '../types/evolution';

export const EvolutionChapterPage: React.FC = () => {
  const { t } = useTranslation(['evolution', 'common']);
  const { chapterSlug = '' } = useParams<{ chapterSlug: string }>();
  const navigate = useNavigate();

  const [chapter, setChapter] = useState<EvolutionChapter | null>(null);
  const [era, setEra] = useState<EvolutionEra | null>(null);
  const [prevChapter, setPrevChapter] = useState<EvolutionChapter | null>(null);
  const [nextChapter, setNextChapter] = useState<EvolutionChapter | null>(null);
  const [relatedChapters, setRelatedChapters] = useState<EvolutionChapter[]>([]);
  const [totalChapters, setTotalChapters] = useState(0);
  const [chapterIndex, setChapterIndex] = useState(1);

  const [allChaptersMenu, setAllChaptersMenu] = useState<EvolutionChapter[]>([]);
  const [selectorOpen, setSelectorOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  const [progress, setProgress] = useState<LocalEvolutionProgress>(() => loadLocalEvolutionProgress());

  // Non-intrusive horizontal swipe gesture refs
  const touchStartRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const trackedCompletionRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    getEvolutionStoryOverview('all', '')
      .then((res) => setAllChaptersMenu(res.chapters))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!chapterSlug) return;
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    setScrollPct(0);
    window.scrollTo({ top: 0, behavior: 'auto' });

    getEvolutionChapterDetail(chapterSlug)
      .then((data) => {
        if (cancelled) return;
        if (!data) {
          setNotFound(true);
          setChapter(null);
          return;
        }
        setChapter(data.chapter);
        setEra(data.era);
        setPrevChapter(data.prevChapter);
        setNextChapter(data.nextChapter);
        setRelatedChapters(data.relatedChapters || []);
        setTotalChapters(data.totalChapters);
        setChapterIndex(data.chapterIndex);

        document.title =
          data.chapter.seoTitle ||
          `Chapter ${data.chapter.chapterNumber}: ${data.chapter.title} | Evolution of Everything`;

        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta && (data.chapter.seoDescription || data.chapter.shortDescription)) {
          descMeta.setAttribute('content', data.chapter.seoDescription || data.chapter.shortDescription);
        }

        const current = loadLocalEvolutionProgress();
        const nextRecent = [
          data.chapter.slug,
          ...current.recentlyViewed.filter((s) => s !== data.chapter.slug),
        ].slice(0, 8);
        const updatedProgress: LocalEvolutionProgress = {
          ...current,
          lastChapterSlug: data.chapter.slug,
          recentlyViewed: nextRecent,
        };
        setProgress(updatedProgress);
        saveLocalEvolutionProgress(updatedProgress);

        void trackChapterEngagement(data.chapter.slug, 'view');
        void syncRemoteChapterProgress(
          data.chapter.id,
          updatedProgress.scrollProgressBySlug[data.chapter.slug] || 10,
          updatedProgress.bookmarks.includes(data.chapter.slug),
          updatedProgress.completedChapters.includes(data.chapter.slug),
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [chapterSlug]);

  const markChapterCompleted = useCallback(
    (ch: EvolutionChapter) => {
      const current = loadLocalEvolutionProgress();
      const alreadyCompleted = current.completedChapters.includes(ch.slug);
      const nextCompleted = alreadyCompleted
        ? current.completedChapters
        : [...current.completedChapters, ch.slug];
      const nextState: LocalEvolutionProgress = {
        ...current,
        completedChapters: nextCompleted,
        scrollProgressBySlug: { ...current.scrollProgressBySlug, [ch.slug]: 100 },
      };
      setProgress(nextState);
      saveLocalEvolutionProgress(nextState);

      if (!alreadyCompleted && !trackedCompletionRef.current.has(ch.slug)) {
        trackedCompletionRef.current.add(ch.slug);
        void trackChapterEngagement(ch.slug, 'complete');
      }
      void syncRemoteChapterProgress(ch.id, 100, current.bookmarks.includes(ch.slug), true);
    },
    [],
  );

  // Scroll reading progress + completion threshold (>= 85% scroll)
  useEffect(() => {
    if (!chapter) return;
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 100) {
        setScrollPct(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      setScrollPct(pct);
      if (pct >= 85) {
        markChapterCompleted(chapter);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [chapter, markChapterCompleted]);

  // Desktop Left / Right keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'Escape' && selectorOpen) {
        setSelectorOpen(false);
        return;
      }
      if (e.key === 'ArrowLeft' && prevChapter) {
        navigate(`/evolution-of-everything/${prevChapter.slug}`);
      } else if (e.key === 'ArrowRight' && nextChapter) {
        navigate(`/evolution-of-everything/${nextChapter.slug}`);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prevChapter, nextChapter, selectorOpen, navigate]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY, t: Date.now() };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;
    const end = e.changedTouches[0];
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    const dt = Date.now() - start.t;

    // Activate ONLY on clear deliberate horizontal swipes so normal vertical scrolling never triggers
    if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 2.2 && dt < 650) {
      if (dx < 0 && nextChapter) {
        navigate(`/evolution-of-everything/${nextChapter.slug}`);
      } else if (dx > 0 && prevChapter) {
        navigate(`/evolution-of-everything/${prevChapter.slug}`);
      }
    }
  };

  const toggleBookmark = () => {
    if (!chapter) return;
    const isMarked = progress.bookmarks.includes(chapter.slug);
    const nextBookmarks = isMarked
      ? progress.bookmarks.filter((s) => s !== chapter.slug)
      : [...progress.bookmarks, chapter.slug];
    const nextState: LocalEvolutionProgress = { ...progress, bookmarks: nextBookmarks };
    setProgress(nextState);
    saveLocalEvolutionProgress(nextState);
    void syncRemoteChapterProgress(
      chapter.id,
      scrollPct,
      !isMarked,
      progress.completedChapters.includes(chapter.slug),
    );
  };

  const handleQuizComplete = (score: number, total: number) => {
    if (!chapter) return;
    const current = loadLocalEvolutionProgress();
    const nextState: LocalEvolutionProgress = {
      ...current,
      quizScoresBySlug: { ...current.quizScoresBySlug, [chapter.slug]: { score, total } },
    };
    setProgress(nextState);
    saveLocalEvolutionProgress(nextState);
    markChapterCompleted(chapter);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-16 animate-pulse">
        <div className="h-12 rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-80 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-32 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (notFound || !chapter) {
    return (
      <div className="max-w-2xl mx-auto my-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
        <BookOpen className="w-10 h-10 text-sky-500 mx-auto" />
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          {t('evolution:story.detail.notFound')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {chapterSlug}
        </p>
        <Link
          to="/evolution-of-everything"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t('evolution:story.detail.backToStory')}</span>
        </Link>
      </div>
    );
  }

  const isBookmarked = progress.bookmarks.includes(chapter.slug);
  const isCompleted = progress.completedChapters.includes(chapter.slug);

  return (
    <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} className="space-y-8 pb-16">
      {/* ── STICKY READER CONTROL BAR + SCROLL PROGRESS ────────────────────── */}
      <div className="sticky top-[70px] z-30 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              to="/evolution-of-everything"
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
              aria-label={t('evolution:story.detail.backToStory')}
              title={t('evolution:story.detail.backToStory')}
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            </Link>
            <button
              type="button"
              onClick={() => setSelectorOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono font-semibold text-slate-800 dark:text-slate-100 truncate max-w-[200px] sm:max-w-xs"
            >
              <List className="w-3.5 h-3.5 text-sky-500 shrink-0" />
              <span className="truncate">
                {t('evolution:story.chapterShort', { number: chapter.chapterNumber })} ({chapterIndex}/{totalChapters || allChaptersMenu.length || 1})
              </span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleBookmark}
              aria-label={isBookmarked ? t('evolution:story.bookmarkRemove') : t('evolution:story.bookmarkAdd')}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                isBookmarked
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isBookmarked ? t('evolution:story.bookmarkRemove') : t('evolution:story.bookmarkAdd')}</span>
            </button>

            {isCompleted && (
              <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{t('evolution:story.detail.completed')}</span>
              </span>
            )}

            <div className="flex items-center gap-1 ps-1">
              <button
                type="button"
                disabled={!prevChapter}
                onClick={() => prevChapter && navigate(`/evolution-of-everything/${prevChapter.slug}`)}
                aria-label={t('evolution:story.detail.previousChapter')}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-35 text-slate-800 dark:text-slate-100"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                disabled={!nextChapter}
                onClick={() => nextChapter && navigate(`/evolution-of-everything/${nextChapter.slug}`)}
                aria-label={t('evolution:story.detail.nextChapter')}
                className="p-2 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-35 text-white"
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>

        {/* Reading Progress Bar */}
        <div className="h-1 bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-150"
            style={{ width: `${scrollPct}%` }}
            aria-label={`Reading progress ${scrollPct}%`}
          />
        </div>
      </div>

      {/* ── MAIN CHAPTER CONTENT ───────────────────────────────────────────── */}
      <EvolutionChapterRenderer
        chapter={chapter}
        era={era}
        onQuizComplete={handleQuizComplete}
      />

      {/* ── ENGAGING NEXT CHAPTER PREVIEW + PREV / NEXT NAVIGATION ─────────── */}
      <div className="max-w-4xl mx-auto space-y-6 pt-4 border-t border-slate-200 dark:border-slate-800">
        {chapter.nextPreviewHook && nextChapter && (
          <div className="rounded-2xl bg-gradient-to-br from-sky-50 via-white to-indigo-50/90 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 border border-sky-200 dark:border-sky-500/30 p-6 sm:p-8 text-slate-900 dark:text-white space-y-4 shadow-xs">
            <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-sky-700 dark:text-sky-400">
              Up Next · Chapter {nextChapter.chapterNumber}
            </span>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed max-w-3xl">
              {chapter.nextPreviewHook}
            </p>
            <Link
              to={`/evolution-of-everything/${nextChapter.slug}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-lg transition-colors"
            >
              <span>{t('evolution:story.detail.nextChapter')}: {nextChapter.title}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        )}

        {/* Touch-friendly Prev & Next Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {prevChapter ? (
            <Link
              to={`/evolution-of-everything/${prevChapter.slug}`}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 flex items-center gap-3 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-sky-500 shrink-0 rtl:rotate-180" />
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">
                  {t('evolution:story.detail.previousChapter')} · {t('evolution:story.chapterShort', { number: prevChapter.chapterNumber })}
                </span>
                <span className="font-display font-bold text-sm text-slate-900 dark:text-white truncate block">
                  {prevChapter.title}
                </span>
              </div>
            </Link>
          ) : (
            <div className="p-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-400 flex items-center">
              {t('evolution:story.title')}
            </div>
          )}

          {nextChapter ? (
            <Link
              to={`/evolution-of-everything/${nextChapter.slug}`}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 flex items-center justify-between gap-3 text-end transition-colors"
            >
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-mono uppercase text-sky-600 dark:text-sky-400 block font-semibold">
                  {t('evolution:story.detail.nextChapter')} · {t('evolution:story.chapterShort', { number: nextChapter.chapterNumber })}
                </span>
                <span className="font-display font-bold text-sm text-slate-900 dark:text-white truncate block">
                  {nextChapter.title}
                </span>
              </div>
              <ChevronRight className="w-5 h-5 text-sky-500 shrink-0 rtl:rotate-180" />
            </Link>
          ) : (
            <Link
              to="/evolution-of-everything"
              className="p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 flex items-center justify-end gap-2 text-xs font-mono font-semibold text-sky-600 dark:text-sky-400"
            >
              <span>{t('evolution:story.detail.backToStory')}</span>
            </Link>
          )}
        </div>

        {/* Navigation Hint */}
        <p className="text-center text-[11px] font-mono text-slate-500 dark:text-slate-400">
          Desktop: press ← / → arrow keys · Mobile: swipe horizontally between chapters
        </p>

        {/* Related Chapters */}
        {relatedChapters.length > 0 && (
          <section className="space-y-3 pt-2">
            <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
              Related Chapters
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedChapters.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/evolution-of-everything/${rel.slug}`}
                  className="p-4 rounded-xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 space-y-1 transition-colors"
                >
                  <span className="text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400">
                    Chapter {rel.chapterNumber} · {rel.timePeriod}
                  </span>
                  <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">{rel.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{rel.shortDescription}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ── CHAPTER SELECTOR SIDEBAR MODAL ─────────────────────────────────── */}
      {selectorOpen && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-sm flex justify-start"
          onClick={() => setSelectorOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Chapter Index Selector"
        >
          <aside
            className="w-full max-w-sm bg-white dark:bg-slate-950 h-full border-r border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  Evolution of Everything
                </h2>
                <p className="text-[11px] font-mono text-slate-500">
                  {allChaptersMenu.length} published chapters
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectorOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white"
                aria-label="Close chapter selector"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
              {allChaptersMenu.map((item) => {
                const isCurrent = item.slug === chapter.slug;
                const readDone = progress.completedChapters.includes(item.slug);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectorOpen(false);
                      navigate(`/evolution-of-everything/${item.slug}`);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors flex items-start justify-between gap-2 ${
                      isCurrent
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`text-[10px] font-mono font-bold block ${
                          isCurrent ? 'text-sky-100' : 'text-sky-600 dark:text-sky-400'
                        }`}
                      >
                        Ch. {item.chapterNumber} · {item.timePeriod}
                      </span>
                      <span className="text-xs font-display font-semibold block truncate">{item.title}</span>
                    </div>
                    {readDone && (
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${isCurrent ? 'text-white' : 'text-emerald-500'}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
