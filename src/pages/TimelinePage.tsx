import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Layers,
  Microscope,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { timelineData } from '../data/timelineData';
import { getPublicTimeline } from '../lib/api/publicApi';
import type { TimelineEvent } from '../types';
import { SourceBadge } from '../components/SourceBadge';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';

const CATEGORY_BADGE_COLORS: Record<string, string> = {
  Cosmic: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/35',
  Stellar: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35',
  Planetary: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/35',
  Biological: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35',
  'Human Spaceflight': 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/35',
};

export const TimelinePage: React.FC = () => {
  const { t } = useTranslation('deep-space');
  const shouldReduceMotion = useReducedMotion();
  const [events, setEvents] = useState<TimelineEvent[]>(timelineData);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedEventId, setSelectedEventId] = useState<string>(timelineData[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    getPublicTimeline().then((list) => {
      if (list.length > 0) {
        setEvents(list);
        setSelectedEventId((curr) => (list.some((e) => e.id === curr) ? curr : list[0].id));
      }
    });
  }, []);

  const categories = ['All', 'Cosmic', 'Stellar', 'Planetary', 'Biological', 'Human Spaceflight'];

  const filteredEvents = useMemo(
    () => (activeCategory === 'All' ? events : events.filter((e) => e.category === activeCategory)),
    [events, activeCategory],
  );

  // Ensure selected event stays within the active filtered view
  const selectedIndex = useMemo(() => {
    const idx = filteredEvents.findIndex((e) => e.id === selectedEventId);
    return idx >= 0 ? idx : 0;
  }, [filteredEvents, selectedEventId]);

  const selectedEvent = filteredEvents[selectedIndex] || events[0];

  // Auto-play cosmic epoch walkthrough
  useEffect(() => {
    if (!isPlaying || filteredEvents.length <= 1) return;
    const timer = window.setInterval(() => {
      setSelectedEventId((curr) => {
        const idx = filteredEvents.findIndex((e) => e.id === curr);
        const nextIdx = idx < 0 || idx >= filteredEvents.length - 1 ? 0 : idx + 1;
        return filteredEvents[nextIdx].id;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, filteredEvents]);

  const goPrev = () => {
    if (filteredEvents.length === 0) return;
    const prevIdx = selectedIndex <= 0 ? filteredEvents.length - 1 : selectedIndex - 1;
    setSelectedEventId(filteredEvents[prevIdx].id);
  };

  const goNext = () => {
    if (filteredEvents.length === 0) return;
    const nextIdx = selectedIndex >= filteredEvents.length - 1 ? 0 : selectedIndex + 1;
    setSelectedEventId(filteredEvents[nextIdx].id);
  };

  const progressPct =
    filteredEvents.length > 1 ? Math.round((selectedIndex / (filteredEvents.length - 1)) * 100) : 100;

  return (
    <div className="space-y-6 pb-10">
      {/* Header & Interactive Epoch Playback Bar */}
      <section className="glass-panel rounded-2xl border border-slate-200 dark:border-white/10 p-5 sm:p-6 space-y-5 relative overflow-hidden">
        {/* Subtle Animated Orbital Glow */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.36, 0.22] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 -end-24 w-72 h-72 rounded-full bg-gradient-to-br from-sky-500/20 via-indigo-500/15 to-amber-500/15 blur-3xl"
          />
        )}

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="eyebrow">
              <Clock className="w-3.5 h-3.5" />
              <span>{t('timeline.eyebrow')}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
              {t('timeline.title')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
              {t('timeline.subtitle')}
            </p>
          </div>

          {/* Animated Epoch Player Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                isPlaying
                  ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                  : 'bg-sky-600 hover:bg-sky-500 text-white border-sky-600 shadow-sm'
              }`}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? t('timeline.pauseTour') : t('timeline.playTour')}</span>
            </button>

            <div className="inline-flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
              <button
                type="button"
                onClick={goPrev}
                aria-label={t('timeline.prevMilestone')}
                title={t('timeline.prevMilestone')}
                className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <span className="px-2 text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300">
                {t('timeline.stepCounter', { current: selectedIndex + 1, total: filteredEvents.length })}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label={t('timeline.nextMilestone')}
                title={t('timeline.nextMilestone')}
                className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
              >
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>

        {/* Animated Cosmic Progression Track & Dots */}
        <div className="relative z-10 pt-1 space-y-2">
          <div className="relative h-2 rounded-full bg-slate-200 dark:bg-slate-800/90 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-amber-500"
              animate={{ width: `${Math.max(4, progressPct)}%` }}
              transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>
          <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1">
            {filteredEvents.map((evt, i) => {
              const active = evt.id === selectedEvent.id;
              return (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setSelectedEventId(evt.id);
                  }}
                  title={`${evt.timeAgo} — ${evt.title}`}
                  aria-label={`${evt.timeAgo}: ${evt.title}`}
                  className={`group flex flex-col items-center gap-1 min-w-[20px] py-0.5 transition-transform ${
                    active ? 'scale-110' : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full border transition-all ${
                      active
                        ? 'bg-amber-500 border-amber-300 ring-4 ring-amber-500/20'
                        : i < selectedIndex
                          ? 'bg-sky-500 border-sky-400'
                          : 'bg-slate-300 dark:bg-slate-700 border-slate-400 dark:border-slate-600'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const count = cat === 'All' ? events.length : events.filter((e) => e.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveCategory(cat);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
                activeCategory === cat
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'glass-button text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t(`timeline.categories.${cat}`, { defaultValue: cat })} ({count})
            </button>
          );
        })}
      </div>

      {/* Interactive Timeline Master–Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Chronological Spine List */}
        <div className="lg:col-span-5 relative space-y-2.5 max-h-[72vh] overflow-y-auto pe-1.5">
          {filteredEvents.map((evt, index) => {
            const isSelected = selectedEvent.id === evt.id;
            const badgeStyle =
              CATEGORY_BADGE_COLORS[evt.category] ||
              'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30';
            return (
              <motion.button
                key={evt.id}
                type="button"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.22, delay: shouldReduceMotion ? 0 : Math.min(index * 0.03, 0.3) }}
                onClick={() => {
                  setIsPlaying(false);
                  setSelectedEventId(evt.id);
                }}
                className={`w-full p-3.5 rounded-xl text-start border transition-all relative ${
                  isSelected
                    ? 'bg-amber-500/12 border-amber-500/60 shadow-sm'
                    : 'glass-panel border-slate-200 dark:border-white/10 hover:border-sky-500/45'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span dir="ltr" className="text-amber-700 dark:text-amber-400 font-bold truncate">
                    {evt.timeAgo}
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] border font-semibold shrink-0 ${badgeStyle}`}>
                    {t(`timeline.categories.${evt.category}`, { defaultValue: evt.category })}
                  </span>
                </div>

                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-1.5 leading-snug">
                  {evt.title}
                </h3>

                {evt.redshiftOrConstraint && (
                  <p dir="ltr" className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-1 truncate">
                    {evt.redshiftOrConstraint}
                  </p>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Right: Animated Epoch Dossier */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.article
              key={selectedEvent.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: 'easeOut' }}
              className="glass-panel rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-lg lg:sticky lg:top-24"
            >
              {selectedEvent.image && (
                <div className="relative h-48 sm:h-56 bg-slate-950 overflow-hidden">
                  <SafeImage
                    src={selectedEvent.image}
                    fallbackSrc={DEFAULT_COSMIC_FALLBACK}
                    alt={selectedEvent.title}
                    className="w-full h-full object-cover object-center opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                  <div className="absolute top-3 start-3 end-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold text-amber-200 bg-slate-950/85 px-3 py-1 rounded-full border border-amber-500/40 backdrop-blur-xs">
                      {t(`timeline.categories.${selectedEvent.category}`, { defaultValue: selectedEvent.category })} ·{' '}
                      {t('timeline.statusLabel')}: {selectedEvent.status}
                    </span>
                    <span dir="ltr" className="text-[11px] font-mono text-sky-200 bg-slate-950/85 px-3 py-1 rounded-full border border-sky-400/35 backdrop-blur-xs">
                      {selectedEvent.timeAgo}
                    </span>
                  </div>
                  {selectedEvent.era && (
                    <div className="absolute bottom-3 start-4 end-4 flex items-center gap-1.5 text-xs font-mono text-slate-200">
                      <Compass className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span className="truncate">{t('timeline.eraLabel')}: {selectedEvent.era}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="p-5 sm:p-6 space-y-4">
                {!selectedEvent.image && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
                    <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                      {t(`timeline.categories.${selectedEvent.category}`, { defaultValue: selectedEvent.category })} ·{' '}
                      {t('timeline.statusLabel')}: {selectedEvent.status}
                    </span>
                    <span dir="ltr" className="text-xs font-mono text-slate-500 dark:text-slate-400 font-semibold">
                      {selectedEvent.timeAgo}
                    </span>
                  </div>
                )}

                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
                    {selectedEvent.title}
                  </h2>

                  {selectedEvent.redshiftOrConstraint && (
                    <div
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-500/25 text-[11px] font-mono font-semibold text-sky-800 dark:text-sky-300"
                    >
                      <Sparkles className="w-3 h-3 text-sky-500 shrink-0" />
                      <span>{t('timeline.constraintLabel')}: {selectedEvent.redshiftOrConstraint}</span>
                    </div>
                  )}
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-200 font-sans leading-relaxed">
                  {selectedEvent.description}
                </p>

                {/* Key Chronological Stages & Sub-Milestones */}
                {selectedEvent.milestones && selectedEvent.milestones.length > 0 && (
                  <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-slate-950/60 p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-700 dark:text-amber-400 uppercase">
                      <Layers className="w-3.5 h-3.5 shrink-0" />
                      <span>{t('timeline.milestonesTitle')}</span>
                    </div>
                    <ul className="space-y-2">
                      {selectedEvent.milestones.map((step, idx) => (
                        <motion.li
                          key={step}
                          initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.2,
                            delay: shouldReduceMotion ? 0 : idx * 0.06,
                          }}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                          <span>{step}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Observational & Radiometric Evidence */}
                {selectedEvent.keyEvidence && (
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                      <Microscope className="w-3.5 h-3.5 shrink-0" />
                      <span>{t('timeline.evidenceTitle')}</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {selectedEvent.keyEvidence}
                    </p>
                  </div>
                )}

                {/* Cosmic Significance */}
                <div className="glass-panel p-4 rounded-xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-900/60 space-y-1">
                  <span className="text-xs font-mono text-cyan-700 dark:text-cyan-400 font-bold uppercase">
                    {t('timeline.significance')}
                  </span>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
                    {selectedEvent.significance}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <SourceBadge sources={selectedEvent.sources} />
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold glass-button text-slate-700 dark:text-slate-200 inline-flex items-center gap-1"
                    >
                      <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                      <span>{t('timeline.prevMilestone')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-sky-600 hover:bg-sky-500 text-white inline-flex items-center gap-1"
                    >
                      <span>{t('timeline.nextMilestone')}</span>
                      <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
