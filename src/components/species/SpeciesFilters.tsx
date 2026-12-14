import React from 'react';
import { Filter, RotateCcw, Search, Shuffle } from 'lucide-react';
import {
  CONSERVATION_STATUSES,
  SPECIES_CATEGORIES,
  SPECIES_CONTINENTS,
  SPECIES_HABITATS,
} from '../../data/speciesData';
import { CATEGORY_ICONS } from './SpeciesBadgeHelpers';

interface SpeciesFiltersProps {
  query: string;
  onQueryChange: (val: string) => void;
  category: string;
  onCategoryChange: (val: string) => void;
  habitat: string;
  onHabitatChange: (val: string) => void;
  continent: string;
  onContinentChange: (val: string) => void;
  conservationStatus: string;
  onConservationStatusChange: (val: string) => void;
  collectionTag: string;
  onCollectionTagChange: (val: string) => void;
  sort: string;
  onSortChange: (val: string) => void;
  categoryCounts: Record<string, number>;
  totalShown: number;
  onReset: () => void;
  onRandomSpecies: () => void;
  randomLoading?: boolean;
}

const DISCOVERY_COLLECTIONS = [
  { id: 'All', label: 'All Curated' },
  { id: 'featured', label: 'Featured' },
  { id: 'spice', label: 'Spices & Aromatic Plants' },
  { id: 'fascinating', label: 'Fascinating Biology' },
  { id: 'endangered', label: 'Endangered & Imperiled' },
  { id: 'rare', label: 'Rare & Endemic' },
];

export const SpeciesFilters: React.FC<SpeciesFiltersProps> = ({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  habitat,
  onHabitatChange,
  continent,
  onContinentChange,
  conservationStatus,
  onConservationStatusChange,
  collectionTag,
  onCollectionTagChange,
  sort,
  onSortChange,
  categoryCounts,
  totalShown,
  onReset,
  onRandomSpecies,
  randomLoading = false,
}) => {
  const hasActiveFilters =
    Boolean(query.trim()) ||
    category !== 'All' ||
    habitat !== 'All' ||
    continent !== 'All' ||
    conservationStatus !== 'All' ||
    collectionTag !== 'All' ||
    sort !== 'featured';

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
      {/* Top Search & Actions Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 min-w-0">
          <Search
            className="w-4 h-4 text-sky-600 dark:text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by common name, scientific name, spice, or family (e.g. Tiger, Piper nigrum, Vanilla)…"
            aria-label="Search curated species catalog"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 outline-none focus:border-sky-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onRandomSpecies}
            disabled={randomLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-500/10 border border-amber-500/35 hover:bg-amber-500/15 transition-colors disabled:opacity-60"
          >
            <Shuffle className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>{randomLoading ? 'Picking…' : 'Random Species'}</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Row (All 11 categories) */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 uppercase tracking-wider font-semibold">
            <Filter className="w-3 h-3 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
            <span>Taxonomic Group ({totalShown} shown)</span>
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onCategoryChange('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              category === 'All'
                ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
            }`}
          >
            All Groups
          </button>

          {SPECIES_CATEGORIES.map((cat) => {
            const IconComp = CATEGORY_ICONS[cat];
            const active = category === cat;
            const count = categoryCounts[cat] ?? 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
                }`}
              >
                <IconComp className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                <span>{cat}</span>
                <span className={`text-[10px] font-mono ${active ? 'text-sky-100' : 'text-slate-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collections + Facet Selects */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {/* Curated Highlight Collection */}
        <select
          aria-label="Filter by collection"
          value={collectionTag}
          onChange={(e) => onCollectionTagChange(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          {DISCOVERY_COLLECTIONS.map((col) => (
            <option key={col.id} value={col.id}>
              Collection: {col.label}
            </option>
          ))}
        </select>

        {/* Habitat Filter */}
        <select
          aria-label="Filter by habitat"
          value={habitat}
          onChange={(e) => onHabitatChange(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="All">Habitat: All Ecosystems</option>
          {SPECIES_HABITATS.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>

        {/* Continent Filter */}
        <select
          aria-label="Filter by continent"
          value={continent}
          onChange={(e) => onContinentChange(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="All">Region: All Continents</option>
          {SPECIES_CONTINENTS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Conservation Filter */}
        <select
          aria-label="Filter by IUCN conservation status"
          value={conservationStatus}
          onChange={(e) => onConservationStatusChange(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="All">IUCN Status: Any</option>
          {CONSERVATION_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        {/* Sort */}
        <select
          aria-label="Sort species"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="featured">Sort: Featured First</option>
          <option value="name-asc">Sort: Common Name (A → Z)</option>
          <option value="name-desc">Sort: Common Name (Z → A)</option>
          <option value="scientific-asc">Sort: Scientific Name (A → Z)</option>
          <option value="conservation">Sort: Most Threatened First</option>
        </select>
      </div>
    </div>
  );
};
