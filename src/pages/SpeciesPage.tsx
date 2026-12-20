import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Database,
  Dna,
  ExternalLink,
  Globe,
  Loader2,
  Search,
  ShieldCheck,
  Shuffle,
  X,
} from 'lucide-react';
import { SpeciesCard } from '../components/species/SpeciesCard';
import { SpeciesFilters } from '../components/species/SpeciesFilters';
import { SafeImage } from '../components/SafeImage';
import { getConservationBadgeStyle } from '../components/species/SpeciesBadgeHelpers';
import { SpeciesReferenceAtlases, type AtlasTabId } from '../components/species/SpeciesReferenceAtlases';
import {
  getPublicSpeciesList,
  getRandomSpecies,
  searchLiveGlobalSpecies,
  type SpeciesListResponse,
} from '../lib/api/speciesApi';
import type { LiveTaxonSearchResult, SpeciesRecord } from '../types/species';

const DEFAULT_PAGE_SIZE = 20;

const CATEGORY_TO_ATLAS_TAB: Record<string, AtlasTabId> = {
  Mammals: 'mammals',
  Birds: 'birds',
  Reptiles: 'reptilia',
  Amphibians: 'amphibia',
  Fish: 'fish',
  Insects: 'insects',
  Arachnids: 'arachnids',
  'Marine Animals': 'marine',
  Plants: 'plants',
  Fungi: 'fungi',
  Microorganisms: 'microbes',
};

export const SpeciesPage: React.FC = () => {
  const { t } = useTranslation(['species', 'common']);
  const navigate = useNavigate();

  // Filter & pagination state (default 20 = 4 columns x 5 rows on desktop)
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [habitat, setHabitat] = useState('All');
  const [continent, setContinent] = useState('All');
  const [conservationStatus, setConservationStatus] = useState('All');
  const [collectionTag, setCollectionTag] = useState('All');
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  // Unified taxonomic reference atlas active tab
  const [activeAtlasTab, setActiveAtlasTab] = useState<AtlasTabId>('daily');

  const [catalog, setCatalog] = useState<SpeciesListResponse | null>(null);
  const [spiceDirectory, setSpiceDirectory] = useState<SpeciesRecord[]>([]);
  const [reptileDirectory, setReptileDirectory] = useState<SpeciesRecord[]>([]);
  const [amphibianDirectory, setAmphibianDirectory] = useState<SpeciesRecord[]>([]);
  const [birdDirectory, setBirdDirectory] = useState<SpeciesRecord[]>([]);
  const [fishDirectory, setFishDirectory] = useState<SpeciesRecord[]>([]);
  const [microbeDirectory, setMicrobeDirectory] = useState<SpeciesRecord[]>([]);
  const [fungiDirectory, setFungiDirectory] = useState<SpeciesRecord[]>([]);
  const [marineDirectory, setMarineDirectory] = useState<SpeciesRecord[]>([]);
  const [insectDirectory, setInsectDirectory] = useState<SpeciesRecord[]>([]);
  const [arachnidDirectory, setArachnidDirectory] = useState<SpeciesRecord[]>([]);
  const [plantDirectory, setPlantDirectory] = useState<SpeciesRecord[]>([]);
  const [mammalDirectory, setMammalDirectory] = useState<SpeciesRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Random spotlight
  const [spotlight, setSpotlight] = useState<SpeciesRecord | null>(null);
  const [seenSlugs, setSeenSlugs] = useState<string[]>([]);
  const [randomLoading, setRandomLoading] = useState(false);

  // Live GBIF + iNaturalist global search
  const [liveQuery, setLiveQuery] = useState('');
  const [liveResults, setLiveResults] = useState<LiveTaxonSearchResult[]>([]);
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [liveDegraded, setLiveDegraded] = useState(false);
  const [liveSearchedTerm, setLiveSearchedTerm] = useState('');

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 200);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);

    getPublicSpeciesList({
      category,
      habitat,
      continent,
      conservationStatus,
      tag: collectionTag,
      q: debouncedQuery,
      sort,
      page,
      limit: pageSize,
    })
      .then((res) => {
        if (!cancelled) setCatalog(res);
      })
      .catch(() => {
        if (!cancelled) setLoadError('Unable to load the Species catalog right now.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category, habitat, continent, conservationStatus, collectionTag, debouncedQuery, sort, page, pageSize]);

  useEffect(() => {
    let cancelled = false;
    getPublicSpeciesList({ sort: 'name-asc', page: 1, limit: 250 })
      .then((res) => {
        if (cancelled) return;
        const all = res.items || [];
        const hasCat = (s: SpeciesRecord, cat: string) =>
          s.category === cat || Boolean(s.secondaryCategories?.includes(cat as SpeciesRecord['category']));

        setSpiceDirectory(all.filter((s) => s.tags.includes('spice')));
        setReptileDirectory(all.filter((s) => hasCat(s, 'Reptiles')));
        setAmphibianDirectory(all.filter((s) => hasCat(s, 'Amphibians')));
        setBirdDirectory(all.filter((s) => hasCat(s, 'Birds')));
        setFishDirectory(all.filter((s) => hasCat(s, 'Fish')));
        setMicrobeDirectory(all.filter((s) => hasCat(s, 'Microorganisms')));
        setFungiDirectory(all.filter((s) => hasCat(s, 'Fungi')));
        setMarineDirectory(all.filter((s) => hasCat(s, 'Marine Animals')));
        setInsectDirectory(all.filter((s) => hasCat(s, 'Insects')));
        setArachnidDirectory(all.filter((s) => hasCat(s, 'Arachnids')));
        setPlantDirectory(all.filter((s) => hasCat(s, 'Plants')));
        setMammalDirectory(all.filter((s) => hasCat(s, 'Mammals')));
      })
      .catch(() => {
        // Ignore secondary directory fetch error; main catalog handles feedback
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleReset = () => {
    setQuery('');
    setDebouncedQuery('');
    setCategory('All');
    setHabitat('All');
    setContinent('All');
    setConservationStatus('All');
    setCollectionTag('All');
    setSort('featured');
    setPageSize(DEFAULT_PAGE_SIZE);
    setPage(1);
  };

  const handleShowAllSpecies = () => {
    setQuery('');
    setDebouncedQuery('');
    setCategory('All');
    setHabitat('All');
    setContinent('All');
    setConservationStatus('All');
    setCollectionTag('All');
    setPageSize(250);
    setPage(1);
  };

  const handleRandomSpecies = async () => {
    setRandomLoading(true);
    try {
      const picked = await getRandomSpecies(category, seenSlugs);
      setSpotlight(picked);
      setSeenSlugs((prev) => [...prev.slice(-14), picked.slug]);
    } finally {
      setRandomLoading(false);
    }
  };

  const runLiveLookup = async (term: string) => {
    const trimmed = term.trim();
    if (trimmed.length < 2) return;
    setLiveQuery(trimmed);
    setLiveLoading(true);
    setLiveError(null);
    setLiveDegraded(false);
    setLiveSearchedTerm(trimmed);
    try {
      const data = await searchLiveGlobalSpecies(trimmed, 9);
      setLiveResults(data.results);
      setLiveDegraded(data.degraded);
    } catch {
      setLiveError('Live GBIF & iNaturalist registries are temporarily unreachable or rate-limited.');
      setLiveResults([]);
    } finally {
      setLiveLoading(false);
    }
  };

  const handleLiveSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await runLiveLookup(liveQuery);
  };

  const items = catalog?.items || [];
  const total = catalog?.total ?? 0;
  const totalPages = catalog?.totalPages ?? 1;
  const categoryCounts = catalog?.categoryCounts || {};
  const totalCatalogCount =
    Object.values(categoryCounts).reduce((acc, n) => acc + Number(n || 0), 0) || total;

  return (
    <div className="space-y-5 pb-12">
      {/* ── COMPACT NATURAL HISTORY HERO ─────────────────────────────────── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-8 flex flex-col justify-between space-y-3 min-w-0">
          <div className="space-y-2">
            <div className="eyebrow">
              <Dna className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>{t('species:eyebrow')}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              {t('species:title')}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
              {t('species:subtitle')}
            </p>
          </div>

          {/* Quick Shelf Shortcuts */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {[
              { id: 'all-20', tag: 'All', limit: DEFAULT_PAGE_SIZE, label: 'Full Catalog (20/pg)' },
              { id: 'featured', tag: 'featured', limit: DEFAULT_PAGE_SIZE, label: 'Featured' },
              { id: 'spice', tag: 'spice', limit: 250, label: `All Spices (${spiceDirectory.length || 41})` },
              { id: 'endangered', tag: 'endangered', limit: DEFAULT_PAGE_SIZE, label: 'Imperiled' },
              { id: 'fascinating', tag: 'fascinating', limit: DEFAULT_PAGE_SIZE, label: 'Extraordinary Senses' },
              { id: 'rare', tag: 'rare', limit: DEFAULT_PAGE_SIZE, label: 'Rare & Endemic' },
            ].map((pill) => {
              const active =
                pill.id === 'all-20'
                  ? collectionTag === 'All' && pageSize === DEFAULT_PAGE_SIZE
                  : collectionTag === pill.tag;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => {
                    if (pill.id === 'spice') {
                      setCategory('All');
                      setActiveAtlasTab('spices');
                    }
                    setCollectionTag(pill.tag);
                    setPageSize(pill.limit);
                    setPage(1);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${active
                    ? 'bg-emerald-600 text-white border-emerald-600 font-semibold'
                    : 'bg-slate-50 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40'
                    }`}
                >
                  {pill.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleShowAllSpecies}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-colors ${collectionTag === 'All' && category === 'All' && pageSize >= 250
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25 hover:bg-sky-500/15'
                }`}
            >
              {t('common:actions.showAll')} ({totalCatalogCount || total})
            </button>

            <Link
              to="/evolution"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold text-sky-700 dark:text-sky-300 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 transition-colors"
            >
              <span>Evolution</span>
              <ArrowRight className="w-3 h-3 rtl:rotate-180" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        {/* Biodiversity Scope & Attribution Card (equal height) */}
        <aside className="lg:col-span-4 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400 uppercase">
              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Scientific Transparency</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Earth hosts an estimated <strong className="text-slate-900 dark:text-white">~8.7 million</strong> eukaryotic species plus vast microbial diversity. Every card below maps directly to admin-published records.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center font-mono">
            <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-sm font-bold text-slate-900 dark:text-white block">
                {totalCatalogCount || '144'}
              </span>
              <span className="text-[10px] text-slate-500">Published</span>
            </div>
            <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-sm font-bold text-sky-700 dark:text-sky-300 block">11</span>
              <span className="text-[10px] text-slate-500">Groups</span>
            </div>
            <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300 block">GBIF</span>
              <span className="text-[10px] text-slate-500">+ iNat API</span>
            </div>
          </div>
        </aside>
      </section>

      {/* ── RANDOM SPECIES SPOTLIGHT BANNER (WHEN TRIGGERED) ────────────── */}
      {spotlight && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-500/40 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-amber-700 dark:text-amber-300 uppercase">
              <Shuffle className="w-4 h-4" strokeWidth={1.75} />
              <span>{t('species:randomSpotlight.badge')}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRandomSpecies}
                className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                {t('species:randomSpotlight.button')}
              </button>
              <button
                type="button"
                onClick={() => setSpotlight(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white"
                aria-label={t('species:randomSpotlight.close')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {spotlight.media[0] && (
              <div className="md:col-span-4 h-40 rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800">
                <SafeImage
                  src={spotlight.media[0].thumbnailUrl || spotlight.media[0].url}
                  fallbackSrc={spotlight.media[0].url}
                  alt={spotlight.commonName}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="md:col-span-8 space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-sky-700 dark:text-sky-300 font-semibold">
                  {spotlight.category}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${getConservationBadgeStyle(
                    spotlight.conservation.code,
                  )}`}
                >
                  {spotlight.conservation.code} · {spotlight.conservation.status}
                </span>
              </div>
              <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                {spotlight.commonName}{' '}
                <span className="text-sm font-mono italic font-normal text-slate-500 dark:text-slate-400">
                  ({spotlight.scientificName})
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {spotlight.shortFact}
              </p>
              <button
                type="button"
                onClick={() => navigate(`/species/${spotlight.slug}`)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors"
              >
                <span>Open Full Species Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ── COMPACT SEARCH & MULTI-FACET FILTERS ────────────────────────── */}
      <SpeciesFilters
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={(v) => {
          setCategory(v);
          setPage(1);
          if (v !== 'All' && CATEGORY_TO_ATLAS_TAB[v]) {
            setActiveAtlasTab(CATEGORY_TO_ATLAS_TAB[v]);
          }
        }}
        habitat={habitat}
        onHabitatChange={(v) => {
          setHabitat(v);
          setPage(1);
        }}
        continent={continent}
        onContinentChange={(v) => {
          setContinent(v);
          setPage(1);
        }}
        conservationStatus={conservationStatus}
        onConservationStatusChange={(v) => {
          setConservationStatus(v);
          setPage(1);
        }}
        collectionTag={collectionTag}
        onCollectionTagChange={(v) => {
          setCollectionTag(v);
          setPage(1);
        }}
        sort={sort}
        onSortChange={(v) => {
          setSort(v);
          setPage(1);
        }}
        pageSize={pageSize}
        onPageSizeChange={(val) => {
          setPageSize(val);
          setPage(1);
        }}
        categoryCounts={categoryCounts}
        totalShown={total}
        totalCatalogCount={totalCatalogCount}
        onReset={handleReset}
        onRandomSpecies={handleRandomSpecies}
        randomLoading={randomLoading}
      />

      {/* ── SPECIES GRID STATES (4-COLUMN x 5-ROW = 20 CARDS/PAGE) ──────── */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {Array.from({ length: Math.min(pageSize, 20) }).map((_, idx) => (
            <div
              key={idx}
              className="h-[272px] rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 animate-pulse"
            />
          ))}
        </div>
      ) : loadError ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-rose-500/30 p-6 text-center space-y-2.5">
          <AlertCircle className="w-7 h-7 text-rose-500 mx-auto" />
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{loadError || t('species:loadError')}</p>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-sky-600"
          >
            {t('common:actions.retry')}
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2.5">
          <Globe className="w-7 h-7 text-sky-500 mx-auto" />
          <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
            {t('species:emptyState')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            {t('species:liveSearch.subtitle')}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500"
          >
            {t('species:filters.reset')}
          </button>
        </div>
      ) : (
        <section id="species-catalog-grid" className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {items.map((species) => (
              <SpeciesCard key={species.slug} species={species} />
            ))}
          </div>

          {/* Pagination & View Summary */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-slate-200 dark:border-slate-800">
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {t('species:pagination.showing', {
                from: items.length ? (page - 1) * pageSize + 1 : 0,
                to: (page - 1) * pageSize + items.length,
                total,
              })}{' '}
              · {t('species:pagination.page', { current: page, pages: totalPages })}
            </span>

            {totalPages > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:border-sky-500/40"
                >
                  <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                  <span>{t('species:pagination.prev')}</span>
                </button>

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const n = idx + 1;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      className={`w-9 h-9 rounded-lg text-xs font-mono font-semibold border transition-colors ${page === n
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
                        }`}
                    >
                      {n}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:border-sky-500/40"
                >
                  <span>{t('species:pagination.next')}</span>
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── UNIFIED TAXONOMIC REFERENCE ATLASES (13 TABS, ZERO GAPS) ──── */}
      <SpeciesReferenceAtlases
        activeTab={activeAtlasTab}
        onTabChange={setActiveAtlasTab}
        onFilterCategory={(cat, col) => {
          setCategory(cat);
          setCollectionTag(col || 'All');
          setPage(1);
        }}
        onRunLiveLookup={runLiveLookup}
        catalogItems={items}
        spiceDirectory={spiceDirectory}
        reptileDirectory={reptileDirectory}
        amphibianDirectory={amphibianDirectory}
        birdDirectory={birdDirectory}
        fishDirectory={fishDirectory}
        microbeDirectory={microbeDirectory}
        fungiDirectory={fungiDirectory}
        marineDirectory={marineDirectory}
        insectDirectory={insectDirectory}
        arachnidDirectory={arachnidDirectory}
        plantDirectory={plantDirectory}
        mammalDirectory={mammalDirectory}
      />

      {/* ── LIVE GLOBAL BIODIVERSITY REGISTRY (GBIF + iNATURALIST PROXY) ──── */}
      <section
        id="live-global-species-lookup"
        className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-4"
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 uppercase">
            <Database className="w-4 h-4" strokeWidth={1.75} />
            <span>{t('species:liveSearch.eyebrow')}</span>
          </div>
          <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
            {t('species:liveSearch.title')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            {t('species:liveSearch.subtitle')}
          </p>
        </div>

        <form onSubmit={handleLiveSearchSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-2xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={liveQuery}
              onChange={(e) => setLiveQuery(e.target.value)}
              placeholder={t('species:liveSearch.placeholder')}
              aria-label={t('species:liveSearch.placeholder')}
              className="w-full ps-10 pe-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white outline-none focus:border-emerald-500"
            />
          </div>
          <button
            type="submit"
            disabled={liveLoading || liveQuery.trim().length < 2}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors disabled:opacity-50"
          >
            {liveLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Globe className="w-3.5 h-3.5" />}
            <span>{liveLoading ? t('species:liveSearch.searching') : t('species:liveSearch.button')}</span>
          </button>
        </form>

        {liveDegraded && (
          <p className="text-xs font-mono text-amber-700 dark:text-amber-300">
            {t('species:liveSearch.degradedNotice')}
          </p>
        )}

        {liveError && <p className="text-xs font-mono text-rose-600 dark:text-rose-400">{liveError}</p>}

        {!liveLoading && liveSearchedTerm && !liveError && liveResults.length === 0 && (
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            No live biodiversity matches returned for “{liveSearchedTerm}”.
          </p>
        )}

        {liveResults.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
            {liveResults.map((item) => (
              <div
                key={`${item.source}-${item.taxonId}`}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start gap-2.5">
                  {item.imageUrl ? (
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.commonName}
                      loading="lazy"
                      className="w-14 h-14 rounded-lg object-cover bg-slate-900 shrink-0"
                      renderFallback={() => (
                        <div className="w-14 h-14 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 shrink-0">
                          <Globe className="w-5 h-5" />
                        </div>
                      )}
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                  )}

                  <div className="min-w-0 space-y-0.5">
                    <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                      {item.source} · {item.rank}
                    </span>
                    <h3 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate pt-0.5">
                      {item.commonName}
                    </h3>
                    <p className="text-[11px] font-mono italic text-slate-500 dark:text-slate-400 truncate">
                      {item.scientificName}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">{item.taxonomySummary}</p>
                  </div>
                </div>

                {item.attribution && (
                  <p className="text-[10px] font-mono text-slate-500 truncate">
                    Credit: {item.attribution} {item.license ? `(${item.license.toUpperCase()})` : ''}
                  </p>
                )}

                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] font-mono">
                  {item.matchedCuratedSlug ? (
                    <Link
                      to={`/species/${item.matchedCuratedSlug}`}
                      className="text-sky-600 dark:text-sky-400 font-semibold hover:underline"
                    >
                      Open Dossier →
                    </Link>
                  ) : (
                    <span className="text-slate-400">
                      {typeof item.observationsCount === 'number'
                        ? `${item.observationsCount.toLocaleString()} obs.`
                        : 'Global Taxon'}
                    </span>
                  )}

                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Official</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
