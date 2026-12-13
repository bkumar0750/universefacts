import React, { useState } from 'react';
import { BookOpen, ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { ALL_SOURCES } from '../data/sources';
import type { SourceCategory } from '../data/sources';

const CATEGORIES: SourceCategory[] = [
  'Space Agency',
  'Astronomy Database',
  'Earth Data',
  'Observatory',
  'Scientific Authority',
];

export const SourcesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SourceCategory | 'All'>('All');
  const [query, setQuery] = useState('');

  const filtered = ALL_SOURCES.filter((s) => {
    const matchCat = activeCategory === 'All' || s.category === activeCategory;
    const matchQ =
      !query ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.shortName.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div className="space-y-3">
        <div className="eyebrow">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Scientific Transparency</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
          Data &amp; Source Directory
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Every fact, coordinate, and spacecraft specification on UniverseFacts is sourced from authoritative scientific institutions. Browse all institutional archives, observatories, and image providers below.
        </p>
        <div className="scientific-disclaimer max-w-2xl">
          <p className="text-xs text-amber-900 dark:text-amber-200 font-sans leading-relaxed">
            <strong>Attribution Notice:</strong> Media and telemetry adhere to each organization’s usage policy. NASA materials are generally public domain; ESA/Hubble and EHT assets require attribution; ISRO content follows ISRO publication guidelines.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search institutional sources…"
            className="w-full rounded-xl pl-9 pr-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-500 outline-none focus:border-sky-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['All', ...CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
                activeCategory === cat
                  ? 'bg-sky-600 text-white'
                  : 'bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Source Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((source) => (
          <div key={source.id} className="glass-panel rounded-2xl p-5 space-y-3.5 flex flex-col">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-700 dark:text-sky-300 font-mono font-bold text-xs flex-shrink-0">
                {source.shortName.slice(0, 4)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2 flex-wrap">
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{source.shortName}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {source.category}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono truncate">{source.name}</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed flex-1">{source.description}</p>

            <div className="space-y-1">
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-semibold">Used For</p>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{source.whatWeUseItFor}</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {source.dataTypes.map((dt) => (
                <span key={dt} className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20 text-sky-700 dark:text-sky-300">
                  {dt}
                </span>
              ))}
            </div>

            <a
              href={source.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full px-3.5 py-2 rounded-xl glass-button text-xs font-mono font-semibold text-sky-700 dark:text-sky-300 transition-colors"
            >
              <span>Visit Official Archive</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>

      {/* Attribution Standards */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
        <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <span>Our Attribution &amp; Evidence Standards</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
          <div className="space-y-1.5">
            <div className="font-mono font-semibold text-sky-700 dark:text-sky-400 uppercase tracking-wider">Imagery</div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">Photographs and telescope observations are clearly distinguished from simulations, scientific illustrations, and artist’s concepts with original provenance links.</p>
          </div>
          <div className="space-y-1.5">
            <div className="font-mono font-semibold text-sky-700 dark:text-sky-400 uppercase tracking-wider">Measurements</div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">Physical parameters carry institutional attribution and confidence classifications (Observed, Measured, Estimated, or Unknown/Not well studied).</p>
          </div>
          <div className="space-y-1.5">
            <div className="font-mono font-semibold text-sky-700 dark:text-sky-400 uppercase tracking-wider">Hypotheses</div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">Speculative physics models—such as multiverse proposals—are explicitly separated from empirically verified observations.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
