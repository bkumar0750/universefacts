import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Search, Shuffle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getPublicFacts, getRandomPublicFact, type PublicFact } from '../lib/api/publicApi';

export const FactsPage: React.FC = () => {
  const { t } = useTranslation(['facts', 'common']);
  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get('highlight');

  const [facts, setFacts] = useState<PublicFact[]>([]);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [spotlight, setSpotlight] = useState<PublicFact | null>(null);

  useEffect(() => {
    setLoading(true);
    getPublicFacts('All', '')
      .then((list) => {
        setFacts(list);
        if (highlightId) {
          const found = list.find((f) => f.id === highlightId);
          if (found) setSpotlight(found);
        }
      })
      .finally(() => setLoading(false));
  }, [highlightId]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(facts.map((f) => f.category)));
    return ['All', ...unique.sort()];
  }, [facts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return facts.filter((f) => {
      const catOk = category === 'All' || f.category === category;
      const qOk =
        !q ||
        f.fact.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.source.name.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [facts, category, query]);

  const handleShuffle = async () => {
    const next = await getRandomPublicFact(category, spotlight ? [spotlight.id] : []);
    setSpotlight(next);
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="eyebrow">
            <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>{t('facts:eyebrow')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
            {t('facts:title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            {t('facts:subtitle')}
          </p>
        </div>

        <button
          onClick={handleShuffle}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold bg-amber-600 hover:bg-amber-500 text-white shadow-sm self-start md:self-auto"
        >
          <Shuffle className="w-4 h-4" />
          <span>{t('facts:spotlightBtn')}</span>
        </button>
      </div>

      {spotlight && (
        <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-amber-500/35 bg-amber-500/5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 font-bold border border-amber-500/30">
              {t('facts:spotlightPrefix')} • {spotlight.category}
            </span>
            <a
              href={spotlight.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1 font-bold"
            >
              <span>{spotlight.source.name}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <blockquote className="text-xl sm:text-2xl font-display font-semibold text-slate-900 dark:text-white leading-relaxed">
            "{spotlight.fact}"
          </blockquote>
        </div>
      )}

      {/* Search & Category Filters */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('facts:searchPlaceholder')}
            className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${category === cat
                ? 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-500/50 font-bold'
                : 'glass-button text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
            >
              {cat === 'All' ? t('facts:allCategory') : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Facts Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-44 rounded-2xl bg-slate-200 dark:bg-slate-800/60" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center space-y-2">
          <p className="font-display font-bold text-lg text-slate-900 dark:text-white">{t('facts:noMatchesTitle')}</p>
          <p className="text-xs text-slate-500">{t('facts:noMatchesDesc')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="glass-panel rounded-2xl p-6 border border-slate-200 dark:border-white/10 flex flex-col justify-between space-y-4 hover:border-cyan-500/40 transition-colors"
            >
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25">
                  {item.category}
                </span>
                <p className="text-sm text-slate-800 dark:text-slate-200 font-sans leading-relaxed">
                  {item.fact}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-500">{t('facts:sourceLabel')}</span>
                <a
                  href={item.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-600 dark:text-cyan-400 hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>{item.source.name}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
