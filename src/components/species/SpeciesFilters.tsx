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
  pageSize: number;
  onPageSizeChange: (val: number) => void;
  categoryCounts: Record<string, number>;
  totalShown: number;
  totalCatalogCount: number;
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
  pageSize,
  onPageSizeChange,
  categoryCounts,
  totalShown,
  totalCatalogCount,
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
    <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-3.5 sm:p-4 space-y-3">
      {/* Top Search & Actions Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
        <div className="relative flex-1 min-w-0">
          <Search
            className="w-4 h-4 text-sky-600 dark:text-sky-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search common name, binomial, spice, or family (e.g. Tiger, Piper nigrum, Lion)…"
            aria-label="Search curated species catalog"
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 outline-none focus:border-sky-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Species per page"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="px-2.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 outline-none focus:border-sky-500"
          >
            <option value={20}>20 / page (4×5)</option>
            <option value={40}>40 / page</option>
            <option value={250}>Show All ({totalShown})</option>
          </select>

          <button
            type="button"
            onClick={onRandomSpecies}
            disabled={randomLoading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-500/10 border border-amber-500/35 hover:bg-amber-500/15 transition-colors disabled:opacity-60"
          >
            <Shuffle className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>{randomLoading ? 'Picking…' : 'Random'}</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Row (All 11 categories compactly balanced) */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 uppercase tracking-wider font-semibold">
            <Filter className="w-3 h-3 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
            <span>Taxonomic Groups ({totalShown} matched)</span>
          </span>
          <span className="hidden sm:inline text-[10px]">
            4 per row · {pageSize >= 200 ? 'Showing all entries' : `${pageSize} per page`}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onCategoryChange('All')}
            className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors ${
              category === 'All'
                ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
            }`}
          >
            All ({totalCatalogCount})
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
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
                }`}
              >
                <IconComp className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                <span>{cat === 'Microorganisms' ? 'Microbes' : cat === 'Marine Animals' ? 'Marine' : cat}</span>
                <span className={`text-[10px] font-mono ${active ? 'text-sky-100' : 'text-slate-400'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collections + Facet Selects */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        <select
          aria-label="Filter by collection"
          value={collectionTag}
          onChange={(e) => onCollectionTagChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          {DISCOVERY_COLLECTIONS.map((col) => (
            <option key={col.id} value={col.id}>
              Collection: {col.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by habitat"
          value={habitat}
          onChange={(e) => onHabitatChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="All">Habitat: All Ecosystems</option>
          {SPECIES_HABITATS.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by continent"
          value={continent}
          onChange={(e) => onContinentChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="All">Region: All Continents</option>
          {SPECIES_CONTINENTS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by IUCN conservation status"
          value={conservationStatus}
          onChange={(e) => onConservationStatusChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="All">IUCN Status: Any</option>
          {CONSERVATION_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort species"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="col-span-2 sm:col-span-1 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="featured">Sort: Featured First</option>
          <option value="name-asc">Sort: Name (A → Z)</option>
          <option value="name-desc">Sort: Name (Z → A)</option>
          <option value="scientific-asc">Sort: Scientific (A → Z)</option>
          <option value="conservation">Sort: Most Threatened</option>
        </select>
      </div>
    </div>
  );
};
