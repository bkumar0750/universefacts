import React from 'react';
import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation(['species', 'common']);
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
            className="w-4 h-4 text-sky-600 dark:text-sky-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={t('species:searchPlaceholder')}
            aria-label={t('species:searchPlaceholder')}
            className="w-full ps-9 pe-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 outline-none focus:border-sky-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label={t('species:pagination.perPage')}
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="px-2.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 outline-none focus:border-sky-500"
          >
            <option value={20}>20 / {t('species:pagination.perPage')}</option>
            <option value={40}>40 / {t('species:pagination.perPage')}</option>
            <option value={250}>{t('common:actions.showAll')} ({totalShown})</option>
          </select>

          <button
            type="button"
            onClick={onRandomSpecies}
            disabled={randomLoading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-500/10 border border-amber-500/35 hover:bg-amber-500/15 transition-colors disabled:opacity-60"
          >
            <Shuffle className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>{randomLoading ? t('common:status.loading') : t('species:randomSpotlight.button')}</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-500/40 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>{t('species:filters.reset')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Row (All 11 categories compactly balanced) */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 uppercase tracking-wider font-semibold">
            <Filter className="w-3 h-3 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
            <span>{t('species:filters.category')} ({totalShown})</span>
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
            {t('species:categories.All')} ({totalCatalogCount})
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
                <span>{t(`species:categories.${cat}`, { defaultValue: cat })}</span>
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
          aria-label={t('species:filters.collection')}
          value={collectionTag}
          onChange={(e) => onCollectionTagChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          {DISCOVERY_COLLECTIONS.map((col) => (
            <option key={col.id} value={col.id}>
              {t('species:filters.collection')}: {col.id === 'All' ? t('species:filters.allCollections') : col.label}
            </option>
          ))}
        </select>

        <select
          aria-label={t('species:filters.habitat')}
          value={habitat}
          onChange={(e) => onHabitatChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="All">{t('species:filters.allHabitats')}</option>
          {SPECIES_HABITATS.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>

        <select
          aria-label={t('species:filters.continent')}
          value={continent}
          onChange={(e) => onContinentChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="All">{t('species:filters.allContinents')}</option>
          {SPECIES_CONTINENTS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          aria-label={t('species:filters.conservation')}
          value={conservationStatus}
          onChange={(e) => onConservationStatusChange(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="All">{t('species:filters.allStatuses')}</option>
          {CONSERVATION_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>

        <select
          aria-label={t('species:filters.sort')}
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="col-span-2 sm:col-span-1 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-sky-500"
        >
          <option value="featured">{t('species:sortOptions.featured')}</option>
          <option value="name-asc">{t('species:sortOptions.name-asc')}</option>
          <option value="name-desc">{t('species:sortOptions.name-desc')}</option>
          <option value="scientific-asc">Scientific (A–Z)</option>
          <option value="conservation">{t('species:sortOptions.endangered')}</option>
        </select>
      </div>
    </div>
  );
};
