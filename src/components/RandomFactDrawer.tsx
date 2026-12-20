import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BookOpen, Check, ChevronLeft, ChevronRight, Copy, ExternalLink, Shuffle, X } from 'lucide-react';
import { randomFacts } from '../data/randomFacts';
import { getPublicFacts, getRandomPublicFact, type PublicFact } from '../lib/api/publicApi';

interface RandomFactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RandomFactDrawer: React.FC<RandomFactDrawerProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation('common');
  const [facts, setFacts] = useState<PublicFact[]>(randomFacts);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const seenIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!isOpen) return;
    getPublicFacts('All')
      .then((list) => {
        if (list.length > 0) setFacts(list);
      })
      .catch(() => { });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(facts.map((f) => f.category)));
    return ['All', ...cats.sort()];
  }, [facts]);

  const filteredFacts = useMemo(() => {
    if (selectedCategory === 'All') return facts;
    return facts.filter((f) => f.category === selectedCategory);
  }, [facts, selectedCategory]);

  if (!isOpen) return null;

  const safeIndex = filteredFacts.length > 0 ? currentIndex % filteredFacts.length : 0;
  const currentFact = filteredFacts[safeIndex] || filteredFacts[0];

  const handleNext = () => {
    if (filteredFacts.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % filteredFacts.length);
  };

  const handlePrev = () => {
    if (filteredFacts.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + filteredFacts.length) % filteredFacts.length);
  };

  const handleRandomize = async () => {
    if (filteredFacts.length <= 1) return;
    if (currentFact) seenIdsRef.current.add(currentFact.id);

    const unseen = filteredFacts.filter((f) => !seenIdsRef.current.has(f.id));
    if (unseen.length === 0) {
      seenIdsRef.current.clear();
      if (currentFact) seenIdsRef.current.add(currentFact.id);
    }

    try {
      const picked = await getRandomPublicFact(selectedCategory, Array.from(seenIdsRef.current));
      const idx = filteredFacts.findIndex((f) => f.id === picked.id);
      if (idx >= 0) {
        seenIdsRef.current.add(picked.id);
        setCurrentIndex(idx);
        return;
      }
    } catch {
      // fall through to local pick
    }

    const pool = filteredFacts.filter((f) => !seenIdsRef.current.has(f.id));
    const candidates = pool.length > 0 ? pool : filteredFacts.filter((f) => f.id !== currentFact?.id);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || filteredFacts[0];
    seenIdsRef.current.add(chosen.id);
    const idx = filteredFacts.findIndex((f) => f.id === chosen.id);
    setCurrentIndex(idx >= 0 ? idx : 0);
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
    seenIdsRef.current.clear();
  };

  const handleCopy = () => {
    if (!currentFact) return;
    const textToCopy = `"${currentFact.fact}" — Source: ${currentFact.source.name} (${currentFact.source.url})`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in" role="dialog" aria-modal="true" aria-label={t('randomDrawer.title')}>
      <div className="w-full max-w-xl max-h-[90dvh] overflow-y-auto bg-white dark:bg-[#080e1d] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-2xl relative space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-600 dark:text-amber-400">
              <BookOpen className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {t('randomDrawer.title')}
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {t('randomDrawer.subtitle', { count: filteredFacts.length })}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
            aria-label={t('actions.close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-mono">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-all ${selectedCategory === cat
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10'
                }`}
            >
              {cat === 'All' ? t('randomDrawer.allCategory') : cat}
            </button>
          ))}
        </div>

        {/* Fact Card */}
        {currentFact ? (
          <div className="glass-card rounded-xl p-5 border border-amber-500/20 bg-amber-500/5 relative space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold border border-amber-500/30">
                {currentFact.category}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {t('randomDrawer.factCounter', { current: safeIndex + 1, total: filteredFacts.length })}
              </span>
            </div>

            <blockquote className="text-lg sm:text-xl font-display font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
              "{currentFact.fact}"
            </blockquote>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-white/10 text-xs font-mono">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="text-slate-500 dark:text-slate-400">{t('media.sourceLabel')}:</span>
                <a
                  href={currentFact.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-600 dark:text-cyan-400 hover:underline font-bold flex items-center gap-1"
                >
                  <span>{currentFact.source.name}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors py-1 px-2 rounded-lg"
                title={t('actions.copy')}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t('actions.copied') : t('actions.copy')}</span>
              </button>
            </div>
          </div>
        ) : (
          <p className="text-center text-xs text-slate-500 py-8">{t('randomDrawer.noFactsCategory')}</p>
        )}

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/20 transition-all"
              title={t('randomDrawer.previousFact')}
              aria-label={t('randomDrawer.previousFact')}
            >
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/20 transition-all"
              title={t('randomDrawer.nextFact')}
              aria-label={t('randomDrawer.nextFact')}
            >
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
            <Link
              to="/facts"
              onClick={onClose}
              className="text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:underline ms-2"
            >
              {t('actions.viewAll')} →
            </Link>
          </div>

          <button
            onClick={handleRandomize}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-all shadow-md active:scale-95 text-xs font-mono"
          >
            <Shuffle className="w-4 h-4" />
            <span>{t('randomDrawer.shuffleFact')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
