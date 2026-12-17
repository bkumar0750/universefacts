import React, { useState } from 'react';
import { ChevronDown, Compass, Filter } from 'lucide-react';

export type KnowledgeFilter = 'ALL' | 'KNOWN' | 'INFERRED' | 'MODEL' | 'UNKNOWN' | 'SPECULATIVE';

interface UniverseMasterNavProps {
  activeFilter: KnowledgeFilter;
  onFilterChange: (filter: KnowledgeFilter) => void;
}

export const NAV_TOPICS = [
  { id: 'universe-hero-cinematic', label: 'Cosmic Address', category: 'General' },
  { id: 'observable-vs-entire', label: 'Observable Universe', category: 'Scale' },
  { id: 'scale-explorer', label: 'Cosmic Scale', category: 'Scale' },
  { id: 'age-and-cosmic-calendar', label: '13.8 Billion Years', category: 'Time' },
  { id: 'big-bang-and-inflation', label: 'Big Bang', category: 'Origin' },
  { id: 'big-bang-and-inflation', label: 'Cosmic Inflation', category: 'Origin' },
  { id: 'big-bang-and-inflation', label: 'Primordial Elements', category: 'Origin' },
  { id: 'cmb-and-dark-ages', label: 'Cosmic Microwave Background', category: 'Early Universe' },
  { id: 'cmb-and-dark-ages', label: 'Cosmic Dark Ages', category: 'Early Universe' },
  { id: 'cmb-and-dark-ages', label: 'First Stars', category: 'Early Universe' },
  { id: 'cmb-and-dark-ages', label: 'First Galaxies', category: 'Early Universe' },
  { id: 'little-red-dots-mystery', label: 'Little Red Dots', category: 'Mysteries' },
  { id: 'euclid-60m-stars-zoom', label: 'Euclid Survey', category: 'Observatories' },
  { id: 'cosmic-web-and-voids', label: 'Cosmic Web', category: 'Structure' },
  { id: 'cosmic-web-and-voids', label: 'Cosmic Voids', category: 'Structure' },
  { id: 'dark-matter-energy-hubble-tension', label: 'Dark Matter', category: 'Dark Universe' },
  { id: 'dark-matter-energy-hubble-tension', label: 'Dark Energy', category: 'Dark Universe' },
  { id: 'dark-matter-energy-hubble-tension', label: 'Hubble Tension', category: 'Dark Universe' },
  { id: 'cmb-and-dark-ages', label: 'Reionization', category: 'Early Universe' },
  { id: 'live-research-radar', label: 'JWST', category: 'Observatories' },
  { id: 'live-research-radar', label: 'Hubble', category: 'Observatories' },
  { id: 'live-research-radar', label: 'Euclid', category: 'Observatories' },
  { id: 'live-research-radar', label: 'Roman Space Telescope', category: 'Observatories' },
  { id: 'multi-messenger-lab', label: 'Gravitational Waves', category: 'Messengers' },
  { id: 'multi-messenger-lab', label: 'Neutrinos', category: 'Messengers' },
  { id: 'multi-messenger-lab', label: 'Cosmic Rays', category: 'Messengers' },
  { id: 'extreme-and-strange', label: 'Black Holes', category: 'Phenomena' },
  { id: 'extreme-and-strange', label: 'Supernovae', category: 'Phenomena' },
  { id: 'big-bang-and-inflation', label: 'Cosmic Chemistry', category: 'Origin' },
  { id: 'multi-messenger-lab', label: 'Multi-Messenger Astronomy', category: 'Messengers' },
  { id: 'age-and-cosmic-calendar', label: 'Cosmic Time Machine', category: 'Time' },
  { id: 'cosmic-future-and-footer', label: 'Future Universe', category: 'Future' },
  { id: 'cosmic-future-and-footer', label: 'Multiverse', category: 'Future' },
  { id: 'extreme-and-strange', label: 'Extreme Records', category: 'Mysteries' },
  { id: 'open-questions-and-mythbuster', label: 'Myth vs Reality', category: 'Science Trust' },
  { id: 'live-research-radar', label: 'Research Radar', category: 'Radar' },
  { id: 'open-questions-and-mythbuster', label: 'What We Know', category: 'Science Trust' },
  { id: 'open-questions-and-mythbuster', label: 'Open Questions', category: 'Science Trust' },
];

export const UniverseMasterNav: React.FC<UniverseMasterNavProps> = ({
  activeFilter,
  onFilterChange,
}) => {
  const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false);

  const scrollToTopic = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpenMenu(false);
  };

  const filterOptions: { id: KnowledgeFilter; label: string; desc: string; dot: string }[] = [
    { id: 'ALL', label: 'All Topics', desc: 'Show complete cosmic atlas without filtering.', dot: 'bg-slate-400' },
    { id: 'KNOWN', label: 'Observed', desc: 'Empirically observed physical measurements.', dot: 'bg-sky-500' },
    { id: 'INFERRED', label: 'Inferred', desc: 'Deduced via indirect observational evidence.', dot: 'bg-indigo-500' },
    { id: 'MODEL', label: 'Model', desc: 'Cosmological frameworks & numerical simulations.', dot: 'bg-amber-500' },
    { id: 'UNKNOWN', label: 'Open Question', desc: 'Active unresolved astrophysical problems.', dot: 'bg-rose-500' },
    { id: 'SPECULATIVE', label: 'Theoretical', desc: 'Hypotheses without current observational confirmation.', dot: 'bg-slate-500' },
  ];

  return (
    <div className="sticky top-16 z-40 w-full rounded-xl p-3 sm:p-3.5 border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#070d1b]/95 backdrop-blur-md shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpenMenu(!isOpenMenu)}
            className="px-3.5 py-2 rounded-lg bg-sky-500/10 hover:bg-sky-500/15 text-sky-800 dark:text-sky-300 border border-sky-500/30 font-mono text-xs font-semibold transition-colors inline-flex items-center gap-2"
          >
            <Compass className="w-4 h-4" strokeWidth={1.75} />
            <span>Cosmology Topics ({NAV_TOPICS.length})</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isOpenMenu ? 'rotate-180' : ''}`} strokeWidth={1.75} />
          </button>

          {isOpenMenu && (
            <div className="absolute left-0 mt-2 w-[min(22rem,calc(100vw-2rem))] sm:w-96 max-h-96 overflow-y-auto rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 shadow-xl z-50 space-y-2 text-xs">
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-1.5">
                Jump to Topic
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {NAV_TOPICS.map((topic, idx) => (
                  <button
                    key={`${topic.label}-${idx}`}
                    type="button"
                    onClick={() => scrollToTopic(topic.id)}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-300 text-left transition-colors truncate"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-mono text-[11px] mr-1">
            <Filter className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Confidence:</span>
          </span>

          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onFilterChange(opt.id)}
              title={opt.desc}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] border transition-colors ${
                activeFilter === opt.id
                  ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                  : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/40'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${activeFilter === opt.id ? 'bg-white' : opt.dot}`} />
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
