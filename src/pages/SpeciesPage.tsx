import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Bird,
  BookOpen,
  Bug,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Copy,
  Database,
  Dna,
  ExternalLink,
  Fish,
  Footprints,
  Globe,
  Leaf,
  Loader2,
  Microscope,
  Search,
  ShieldAlert,
  ShieldCheck,
  Shuffle,
  Turtle,
  Waves,
  X,
} from 'lucide-react';
import {
  AMPHIBIA_BIOLOGY_NOTES,
  AMPHIBIA_CONSERVATION_NOTE,
  AMPHIBIA_ORDERS,
  AMPHIBIA_STATS,
} from '../data/amphibiaTaxonomy';
import {
  ARACHNIDA_CORE_RESOURCES,
  ARACHNIDA_DISCLAIMER,
  ARACHNIDA_ORDERS,
  ARACHNIDA_STATS_TABLE,
} from '../data/arachnidaTaxonomy';
import {
  AVIAN_CORE_RESOURCES,
  AVIAN_GLOBAL_STATS,
  INATPICK_R_SNIPPET,
  getBirdLifeFactsheetUrl,
  getMacaulayLibrarySearchUrl,
} from '../data/avianResources';
import {
  BIODUMPY_PYTHON_SNIPPET,
  FISHBASE_GLOBAL_STATS,
  FISH_CORE_RESOURCES,
  getFishBaseSummaryUrl,
  getIucnRedListSearchUrl,
} from '../data/fishResources';
import {
  FUNGI_GLOBAL_STATS,
  FUNGI_GROUPS,
  TOTAL_FUNGI_TAXA,
} from '../data/fungiTaxonomy';
import {
  INSECTS_GLOBAL_ESTIMATES,
  INSECT_CONFIRMED_ORDERS,
} from '../data/insectsTaxonomy';
import {
  DAILY_LIFE_ANIMALS_CLASSIFICATION,
  MAMMALS_CORE_RESOURCES,
  MAMMALS_GLOBAL_STATS,
  MAMMAL_GROUPS,
  TOTAL_MAMMAL_EXTRACTED_TAXA,
} from '../data/mammalsTaxonomy';
import {
  MARINE_ANIMALS_DISCLAIMER,
  MARINE_FISH_AND_COASTAL_TAXA,
  MARINE_FISH_ATTRIBUTION_NOTE,
  MARINE_INVERTEBRATE_PHYLA,
  MARINE_MAMMALS_GROUPS,
  MARINE_REPTILES_TAXA,
  TOTAL_MARINE_REFERENCE_SPECIES,
  type MarineNamedTaxon,
} from '../data/marineAnimalsTaxonomy';
import {
  MICROORGANISM_DISCLAIMER,
  MICROORGANISM_GROUPS,
  TOTAL_MICROORGANISM_TAXA,
} from '../data/microorganismsTaxonomy';
import {
  PLANTS_AUSTRALIAN_NATIVES,
  PLANTS_CORE_RESOURCES,
  PLANTS_DISCLAIMER,
  PLANTS_DISCREPANCY_NOTE,
  PLANTS_FAO_TOP_CROPS,
  PLANTS_STATS_TABLE,
  PLANTS_TROPICAL_AFRICAN,
  PLANTS_VEGETABLE_GRAIN_CROPS,
  TOTAL_PLANT_NAMED_TAXA,
  type PlantNamedTaxon,
} from '../data/plantsTaxonomy';
import { REPTILIA_ORDERS, TOTAL_REPTILIA_FAMILIES } from '../data/reptiliaTaxonomy';
import { SpeciesCard } from '../components/species/SpeciesCard';
import { SpeciesFilters } from '../components/species/SpeciesFilters';
import { getConservationBadgeStyle } from '../components/species/SpeciesBadgeHelpers';
import {
  getPublicSpeciesList,
  getRandomSpecies,
  searchLiveGlobalSpecies,
  type SpeciesListResponse,
} from '../lib/api/speciesApi';
import type { LiveTaxonSearchResult, SpeciesRecord } from '../types/species';

const PAGE_SIZE = 9;

export const SpeciesPage: React.FC = () => {
  const navigate = useNavigate();

  // Filter & pagination state
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [habitat, setHabitat] = useState('All');
  const [continent, setContinent] = useState('All');
  const [conservationStatus, setConservationStatus] = useState('All');
  const [collectionTag, setCollectionTag] = useState('All');
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(1);

  const [catalog, setCatalog] = useState<SpeciesListResponse | null>(null);
  const [spiceDirectory, setSpiceDirectory] = useState<SpeciesRecord[]>([]);
  const [showSpiceDirectory, setShowSpiceDirectory] = useState(false);
  const [reptileDirectory, setReptileDirectory] = useState<SpeciesRecord[]>([]);
  const [showReptiliaIndex, setShowReptiliaIndex] = useState(false);
  const [reptileOrderFilter, setReptileOrderFilter] = useState<string>('all');
  const [reptileFamilySearch, setReptileFamilySearch] = useState('');
  const [amphibianDirectory, setAmphibianDirectory] = useState<SpeciesRecord[]>([]);
  const [showAmphibiaIndex, setShowAmphibiaIndex] = useState(false);
  const [birdDirectory, setBirdDirectory] = useState<SpeciesRecord[]>([]);
  const [showBirdHub, setShowBirdHub] = useState(false);
  const [birdBuilderCommon, setBirdBuilderCommon] = useState("Montagu's Harrier");
  const [birdBuilderScientific, setBirdBuilderScientific] = useState('Circus pygargus');
  const [showInatpickCode, setShowInatpickCode] = useState(false);
  const [copiedBirdItem, setCopiedBirdItem] = useState<string | null>(null);
  const [fishDirectory, setFishDirectory] = useState<SpeciesRecord[]>([]);
  const [showFishHub, setShowFishHub] = useState(false);
  const [fishLookupSci, setFishLookupSci] = useState('Thunnus albacares');
  const [showBiodumpyCode, setShowBiodumpyCode] = useState(false);
  const [copiedFishItem, setCopiedFishItem] = useState<string | null>(null);
  const [microbeDirectory, setMicrobeDirectory] = useState<SpeciesRecord[]>([]);
  const [showMicrobeIndex, setShowMicrobeIndex] = useState(false);
  const [microbeGroupFilter, setMicrobeGroupFilter] = useState<string>('all');
  const [microbeSearch, setMicrobeSearch] = useState('');
  const [fungiDirectory, setFungiDirectory] = useState<SpeciesRecord[]>([]);
  const [showFungiIndex, setShowFungiIndex] = useState(false);
  const [fungiGroupFilter, setFungiGroupFilter] = useState<string>('all');
  const [fungiSearch, setFungiSearch] = useState('');
  const [marineDirectory, setMarineDirectory] = useState<SpeciesRecord[]>([]);
  const [showMarineIndex, setShowMarineIndex] = useState(false);
  const [marineSectionTab, setMarineSectionTab] = useState<'all' | 'mammals' | 'reptiles' | 'invertebrates' | 'fish'>('all');
  const [insectDirectory, setInsectDirectory] = useState<SpeciesRecord[]>([]);
  const [showInsectFramework, setShowInsectFramework] = useState(false);
  const [arachnidDirectory, setArachnidDirectory] = useState<SpeciesRecord[]>([]);
  const [showArachnidaHub, setShowArachnidaHub] = useState(false);
  const [copiedArachnidUrl, setCopiedArachnidUrl] = useState<string | null>(null);
  const [plantDirectory, setPlantDirectory] = useState<SpeciesRecord[]>([]);
  const [showPlantsHub, setShowPlantsHub] = useState(false);
  const [plantSectionTab, setPlantSectionTab] = useState<'all' | 'faostat' | 'crops' | 'australian' | 'african'>('all');
  const [plantSearch, setPlantSearch] = useState('');
  const [copiedPlantUrl, setCopiedPlantUrl] = useState<string | null>(null);
  const [mammalDirectory, setMammalDirectory] = useState<SpeciesRecord[]>([]);
  const [showMammalsHub, setShowMammalsHub] = useState(false);
  const [mammalGroupFilter, setMammalGroupFilter] = useState<string>('all');
  const [mammalSearch, setMammalSearch] = useState('');
  const [copiedMammalUrl, setCopiedMammalUrl] = useState<string | null>(null);
  const [showDailyAnimalsGuide, setShowDailyAnimalsGuide] = useState(true);
  const [dailyAnimalsSearch, setDailyAnimalsSearch] = useState('');
  const [dailyClassFilter, setDailyClassFilter] = useState('All');
  const [marineSearch, setMarineSearch] = useState('');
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
      limit: PAGE_SIZE,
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
  }, [category, habitat, continent, conservationStatus, collectionTag, debouncedQuery, sort, page]);

  useEffect(() => {
    let cancelled = false;
    getPublicSpeciesList({ tag: 'spice', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setSpiceDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error; main catalog handles feedback
      });
    getPublicSpeciesList({ category: 'Reptiles', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setReptileDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
      });
    getPublicSpeciesList({ category: 'Amphibians', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setAmphibianDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
      });
    getPublicSpeciesList({ category: 'Birds', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setBirdDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
      });
    getPublicSpeciesList({ category: 'Fish', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setFishDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
      });
    getPublicSpeciesList({ category: 'Microorganisms', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setMicrobeDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
      });
    getPublicSpeciesList({ category: 'Fungi', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setFungiDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
      });
    getPublicSpeciesList({ category: 'Marine Animals', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setMarineDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
      });
    getPublicSpeciesList({ category: 'Insects', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setInsectDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
      });
    getPublicSpeciesList({ category: 'Arachnids', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setArachnidDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
      });
    getPublicSpeciesList({ category: 'Plants', sort: 'name-asc', page: 1, limit: 100 })
      .then((res) => {
        if (!cancelled) setPlantDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
      });
    getPublicSpeciesList({ category: 'Mammals', sort: 'name-asc', page: 1, limit: 48 })
      .then((res) => {
        if (!cancelled) setMammalDirectory(res.items || []);
      })
      .catch(() => {
        // Ignore directory fetch error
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

  return (
    <div className="space-y-10 pb-16">
      {/* ── MUSEUM HERO ────────────────────────────────────────────────── */}
      <section className="pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4 min-w-0">
          <div className="eyebrow">
            <Dna className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Interactive Natural History Atlas</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-[1.08]">
            Species Explorer — Discover Life on Earth
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            Inspect Earth’s biological diversity across 11 taxonomic groups—from microscopic tardigrades and cyanobacteria to blue whales, giant redwoods, and hunting falcons. Every dossier separates measured sensory biology from unstudied traits and connects directly to live GBIF and iNaturalist global records.
          </p>

          {/* Quick Shelf Shortcuts */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {[
              { tag: 'All', label: 'Full Curated Catalog' },
              { tag: 'featured', label: 'Featured Flagships' },
              { tag: 'spice', label: `Botanical Spices (${spiceDirectory.length || 41})` },
              { tag: 'endangered', label: 'Imperiled Species' },
              { tag: 'fascinating', label: 'Extraordinary Senses' },
              { tag: 'rare', label: 'Rare & Endemic' },
            ].map((pill) => {
              const active = collectionTag === pill.tag;
              return (
                <button
                  key={pill.tag}
                  type="button"
                  onClick={() => {
                    setCollectionTag(pill.tag);
                    setPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-600 font-semibold'
                      : 'bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}

            <Link
              to="/evolution"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold text-sky-700 dark:text-sky-300 bg-sky-500/10 border border-sky-500/25 hover:bg-sky-500/15 transition-colors"
            >
              <span>Evolution Context</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        {/* Biodiversity Scope & Attribution Notice */}
        <aside className="lg:col-span-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 uppercase">
            <ShieldCheck className="w-4 h-4" strokeWidth={1.75} />
            <span>Scientific Transparency</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Earth hosts an estimated <strong className="text-slate-900 dark:text-white">~8.7 million</strong> eukaryotic species plus vast microbial diversity. This curated atlas features detailed scientific dossiers alongside live queries into millions of community & museum records.
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1 text-center font-mono">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-base font-bold text-sky-700 dark:text-sky-300 block">11 Groups</span>
              <span className="text-[10px] text-slate-500">Taxonomic Coverage</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-base font-bold text-emerald-700 dark:text-emerald-300 block">GBIF + iNat</span>
              <span className="text-[10px] text-slate-500">Live Global Links</span>
            </div>
          </div>
        </aside>
      </section>

      {/* ── RANDOM SPECIES SPOTLIGHT BANNER (WHEN TRIGGERED) ────────────── */}
      {spotlight && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-500/40 p-5 sm:p-6 shadow-md">
          <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-amber-700 dark:text-amber-300 uppercase">
              <Shuffle className="w-4 h-4" strokeWidth={1.75} />
              <span>Random Species Discovery</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRandomSpecies}
                className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                Next Random →
              </button>
              <button
                type="button"
                onClick={() => setSpotlight(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white"
                aria-label="Dismiss random species spotlight"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {spotlight.media[0] && (
              <div className="md:col-span-4 h-44 rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800">
                <img
                  src={spotlight.media[0].thumbnailUrl || spotlight.media[0].url}
                  alt={spotlight.commonName}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="md:col-span-8 space-y-2.5 min-w-0">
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
              <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                {spotlight.commonName}{' '}
                <span className="text-base font-mono italic font-normal text-slate-500 dark:text-slate-400">
                  ({spotlight.scientificName})
                </span>
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{spotlight.shortFact}</p>
              <button
                type="button"
                onClick={() => navigate(`/species/${spotlight.slug}`)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors"
              >
                <span>Open Full Species Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ── SEARCH & MULTI-FACET FILTERS ────────────────────────────────── */}
      <SpeciesFilters
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={(v) => {
          setCategory(v);
          setPage(1);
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
        categoryCounts={categoryCounts}
        totalShown={total}
        onReset={handleReset}
        onRandomSpecies={handleRandomSpecies}
        randomLoading={randomLoading}
      />

      {/* ── SPECIES GRID STATES (LOADING / ERROR / EMPTY / RESULTS) ─────── */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-96 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 animate-pulse"
            />
          ))}
        </div>
      ) : loadError ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-rose-500/30 p-8 text-center space-y-3">
          <AlertCircle className="w-7 h-7 text-rose-500 mx-auto" />
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{loadError}</p>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-sky-600"
          >
            Retry Catalog Load
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <Globe className="w-8 h-8 text-sky-500 mx-auto" />
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
            No curated species matched those filters
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Try clearing a filter below or query the live GBIF & iNaturalist registry directly for any species on Earth.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500"
          >
            Reset Curated Filters
          </button>
        </div>
      ) : (
        <section className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((species) => (
              <SpeciesCard key={species.slug} species={species} />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Showing page {page} of {totalPages} ({total} curated species)
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:border-sky-500/40"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>

                {Array.from({ length: totalPages }).map((_, idx) => {
                  const n = idx + 1;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      className={`w-8 h-8 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                        page === n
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
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 disabled:opacity-40 hover:border-sky-500/40"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      <hr className="section-divider" />

      {/* ── COMMON SPICES & SCIENTIFIC NAMES DIRECTORY ─────────────────── */}
      {spiceDirectory.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 uppercase">
                <Leaf className="w-4 h-4" strokeWidth={1.75} />
                <span>Botanical Reference Index</span>
              </div>
              <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
                Common Spices &amp; Scientific Names ({spiceDirectory.length} Curated Taxa)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Complete taxonomic cross-reference pairing Spices Board of India &amp; FAO/WHO Codex Alimentarius major spices with scientific binomials, plant families, and biological dossiers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCollectionTag('spice');
                  setCategory('Plants');
                  setPage(1);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 hover:bg-emerald-500/15 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Filter Cards to Spices</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSpiceDirectory((prev) => !prev)}
                aria-expanded={showSpiceDirectory}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
              >
                <span>{showSpiceDirectory ? 'Hide Reference Table' : 'Show Reference Table'}</span>
                {showSpiceDirectory ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {(showSpiceDirectory || collectionTag === 'spice') && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse data-table">
                <thead className="bg-slate-50 dark:bg-slate-950">
                  <tr>
                    <th>Common Name</th>
                    <th>Scientific Name</th>
                    <th className="hidden sm:table-cell">Family</th>
                    <th className="text-right">Dossier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900/50">
                  {spiceDirectory.map((sp) => (
                    <tr key={sp.slug} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="font-semibold text-slate-900 dark:text-white">{sp.commonName}</td>
                      <td className="font-mono italic text-sky-700 dark:text-sky-300">{sp.scientificName}</td>
                      <td className="hidden sm:table-cell font-mono text-xs text-slate-500 dark:text-slate-400">
                        {sp.taxonomy.family}
                      </td>
                      <td className="text-right">
                        <Link
                          to={`/species/${sp.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap"
                        >
                          <span>Inspect</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* ── REPTILIA — 4 LIVING ORDERS & 68 FAMILIES ATLAS ────────────── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-amber-700 dark:text-amber-400 uppercase">
              <Turtle className="w-4 h-4" strokeWidth={1.75} />
              <span>Reptilia Taxonomic Survey</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Reptilia — {REPTILIA_ORDERS.length} Living Orders ({TOTAL_REPTILIA_FAMILIES} Families)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Explore all 4 extant reptile orders (Testudines, Crocodilia, Squamata, Rhynchocephalia) and all 68 living families with direct links to curated dossiers or live GBIF/iNaturalist lookup.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Reptiles');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-500/10 border border-amber-500/25 hover:bg-amber-500/15 transition-colors"
            >
              <Turtle className="w-3.5 h-3.5" />
              <span>Filter Cards to Reptiles ({reptileDirectory.length || 12})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowReptiliaIndex((prev) => !prev)}
              aria-expanded={showReptiliaIndex || category === 'Reptiles'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>{showReptiliaIndex || category === 'Reptiles' ? 'Hide 68 Families' : 'Explore 68 Families'}</span>
              {showReptiliaIndex || category === 'Reptiles' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showReptiliaIndex || category === 'Reptiles') && (
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setReptileOrderFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    reptileOrderFilter === 'all'
                      ? 'bg-amber-600 text-white border-amber-600 font-semibold'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  All 4 Orders ({TOTAL_REPTILIA_FAMILIES})
                </button>
                {REPTILIA_ORDERS.map((ord) => (
                  <button
                    key={ord.id}
                    type="button"
                    onClick={() => setReptileOrderFilter(ord.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      reptileOrderFilter === ord.id
                        ? 'bg-amber-600 text-white border-amber-600 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {ord.number}. {ord.order} ({ord.families.length})
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={reptileFamilySearch}
                  onChange={(e) => setReptileFamilySearch(e.target.value)}
                  placeholder="Filter 68 families (e.g. Varanidae, tuatara)…"
                  aria-label="Filter reptile families"
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="space-y-4">
              {REPTILIA_ORDERS.filter((o) => reptileOrderFilter === 'all' || o.id === reptileOrderFilter).map((ord) => {
                const needle = reptileFamilySearch.trim().toLowerCase();
                const visibleFamilies = ord.families.filter(
                  (f) =>
                    !needle ||
                    f.family.toLowerCase().includes(needle) ||
                    f.commonGroup.toLowerCase().includes(needle) ||
                    ord.order.toLowerCase().includes(needle),
                );
                if (visibleFamilies.length === 0) return null;

                return (
                  <div
                    key={ord.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                          {ord.number}. {ord.label} — {ord.commonName}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{ord.summary}</p>
                      </div>
                      <span className="text-[11px] font-mono text-amber-700 dark:text-amber-300 font-semibold">
                        {visibleFamilies.length} {visibleFamilies.length === 1 ? 'family' : 'families'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {visibleFamilies.map((fam) => {
                        const curatedMatches = reptileDirectory.filter(
                          (sp) => sp.taxonomy.family.toLowerCase() === fam.family.toLowerCase(),
                        );
                        return (
                          <div
                            key={fam.family}
                            className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="font-mono text-xs font-bold text-slate-900 dark:text-white truncate">
                                {fam.family}
                              </p>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                {fam.commonGroup}
                              </p>
                            </div>

                            {curatedMatches.length > 0 ? (
                              <Link
                                to={`/species/${curatedMatches[0].slug}`}
                                className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[11px] font-mono font-semibold hover:bg-sky-500/20"
                                title={`Open ${curatedMatches[0].commonName} dossier`}
                              >
                                <span className="max-w-[90px] truncate">{curatedMatches[0].commonName}</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                                  void runLiveLookup(fam.family);
                                }}
                                className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold hover:bg-emerald-500/20"
                                title={`Search live iNaturalist & GBIF records for ${fam.family}`}
                              >
                                Lookup Live
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ── AMPHIBIA — 3 LIVING ORDERS (~9,064 SPECIES) ATLAS ─────────── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-cyan-700 dark:text-cyan-400 uppercase">
              <Footprints className="w-4 h-4" strokeWidth={1.75} />
              <span>Amphibia Biodiversity Overview</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Class Amphibia — 3 Living Orders ({AMPHIBIA_STATS.approxTotal} Species)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              AmphibiaWeb listed <strong className="text-slate-900 dark:text-white">{AMPHIBIA_STATS.amphibiaWebMid2026}</strong> species in mid-2026: {AMPHIBIA_STATS.anuraCount} frogs &amp; toads, {AMPHIBIA_STATS.caudataCount} salamanders &amp; newts, and {AMPHIBIA_STATS.gymnophionaCount} caecilians.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Amphibians');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-cyan-800 dark:text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 hover:bg-cyan-500/15 transition-colors"
            >
              <Footprints className="w-3.5 h-3.5" />
              <span>Filter Cards to Amphibians ({amphibianDirectory.length || 9})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAmphibiaIndex((prev) => !prev)}
              aria-expanded={showAmphibiaIndex || category === 'Amphibians'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>{showAmphibiaIndex || category === 'Amphibians' ? 'Hide Amphibian Orders' : 'Explore 3 Amphibian Orders'}</span>
              {showAmphibiaIndex || category === 'Amphibians' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showAmphibiaIndex || category === 'Amphibians') && (
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse data-table">
                <thead className="bg-slate-50 dark:bg-slate-950">
                  <tr>
                    <th>Order</th>
                    <th>Common Name</th>
                    <th>Species</th>
                    <th>Defining Traits</th>
                    <th>Curated Representatives</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900/50">
                  {AMPHIBIA_ORDERS.map((ord) => {
                    const orderKey = ord.searchOrder.toLowerCase();
                    const matches = amphibianDirectory.filter((sp) =>
                      sp.taxonomy.order.toLowerCase().includes(orderKey),
                    );
                    return (
                      <tr key={ord.id} className="align-top hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="font-mono font-bold text-slate-900 dark:text-white whitespace-nowrap">
                          {ord.order}
                        </td>
                        <td className="font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                          {ord.commonName}
                        </td>
                        <td className="font-mono text-cyan-700 dark:text-cyan-300 font-semibold whitespace-nowrap">
                          {ord.speciesCount}
                        </td>
                        <td className="text-xs text-slate-600 dark:text-slate-300 min-w-[220px]">
                          {ord.definingTraits}
                          <p className="text-[11px] font-mono text-slate-500 mt-1">
                            Examples: {ord.examples.join(', ')}
                          </p>
                        </td>
                        <td className="min-w-[190px]">
                          <div className="flex flex-wrap gap-1.5">
                            {matches.map((sp) => (
                              <Link
                                key={sp.slug}
                                to={`/species/${sp.slug}`}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[11px] font-mono font-semibold hover:bg-sky-500/20"
                              >
                                <span>{sp.commonName}</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
                <h3 className="text-xs font-mono font-bold uppercase text-cyan-700 dark:text-cyan-300">
                  Amphibian Biology &amp; Ecology
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {AMPHIBIA_BIOLOGY_NOTES.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl p-4 bg-rose-500/5 border border-rose-500/20 space-y-2">
                <h3 className="text-xs font-mono font-bold uppercase text-rose-700 dark:text-rose-300 inline-flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Global Conservation Alert</span>
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {AMPHIBIA_CONSERVATION_NOTE}
                </p>
                <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
                  {AMPHIBIA_STATS.milestoneNote}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ── AVES — GLOBAL BIRDS (11,227 IOC v15.2) PORTALS & LOOKUP ─────── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 dark:text-sky-400 uppercase">
              <Bird className="w-4 h-4" strokeWidth={1.75} />
              <span>Global Ornithology Hub · IOC {AVIAN_GLOBAL_STATS.iocVersion}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Global Birds Portal — {AVIAN_GLOBAL_STATS.iocSpeciesCount} Species (Checklists, Media &amp; BirdLife Factsheets)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              Because Earth hosts over {AVIAN_GLOBAL_STATS.iocSpeciesCount} bird species, explore curated dossiers alongside direct links to IOC World Bird List {AVIAN_GLOBAL_STATS.iocVersion}, Macaulay Library, BirdLife DataZone, BirdNET+ ({AVIAN_GLOBAL_STATS.birdNetSpeciesCount} taxa), and batch open-license iNaturalist tools.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Birds');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-sky-800 dark:text-sky-300 bg-sky-500/10 border border-sky-500/25 hover:bg-sky-500/15 transition-colors"
            >
              <Bird className="w-3.5 h-3.5" />
              <span>Filter Cards to Birds ({birdDirectory.length || 8})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowBirdHub((prev) => !prev)}
              aria-expanded={showBirdHub || category === 'Birds'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>{showBirdHub || category === 'Birds' ? 'Hide Global Bird Hub' : 'Explore Global Bird Hub'}</span>
              {showBirdHub || category === 'Birds' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showBirdHub || category === 'Birds') && (
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            {/* 4 Core Authoritative Resource Portals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {AVIAN_CORE_RESOURCES.map((res) => (
                <div
                  key={res.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                        {res.number}. {res.title}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
                        {res.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{res.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 font-semibold hover:underline"
                    >
                      <span>{res.actionLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(res.url);
                        setCopiedBirdItem(res.id);
                        setTimeout(() => setCopiedBirdItem(null), 1600);
                      }}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    >
                      {copiedBirdItem === res.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedBirdItem === res.id ? 'Copied URL' : 'Copy Link'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive BirdLife DataZone + Macaulay Direct Species Generator */}
            <div className="p-4 rounded-xl bg-sky-500/5 border border-sky-500/20 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold uppercase text-sky-700 dark:text-sky-300">
                  Direct BirdLife DataZone, Macaulay &amp; Live iNaturalist Lookup
                </span>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
                  {[
                    { c: "Montagu's Harrier", s: 'Circus pygargus' },
                    { c: 'Peregrine Falcon', s: 'Falco peregrinus' },
                    { c: 'Kākāpō', s: 'Strigops habroptilus' },
                    { c: 'Emperor Penguin', s: 'Aptenodytes forsteri' },
                  ].map((ex) => (
                    <button
                      key={ex.s}
                      type="button"
                      onClick={() => {
                        setBirdBuilderCommon(ex.c);
                        setBirdBuilderScientific(ex.s);
                      }}
                      className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-500/40"
                    >
                      {ex.s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={birdBuilderCommon}
                  onChange={(e) => setBirdBuilderCommon(e.target.value)}
                  placeholder="Common name (e.g. Montagu's Harrier)"
                  aria-label="Bird common name for lookup"
                  className="px-3 py-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs"
                />
                <input
                  type="text"
                  value={birdBuilderScientific}
                  onChange={(e) => setBirdBuilderScientific(e.target.value)}
                  placeholder="Scientific binomial (e.g. Circus pygargus)"
                  aria-label="Bird scientific name for lookup"
                  className="px-3 py-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs italic font-mono"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <a
                  href={getBirdLifeFactsheetUrl(birdBuilderCommon, birdBuilderScientific)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 font-semibold hover:bg-amber-600/25"
                >
                  <span>Open BirdLife Factsheet</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={getMacaulayLibrarySearchUrl(birdBuilderScientific || birdBuilderCommon)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 font-semibold hover:bg-emerald-600/25"
                >
                  <span>Search Macaulay Media</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                    void runLiveLookup(birdBuilderScientific || birdBuilderCommon);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-500"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Query iNaturalist &amp; GBIF Live</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowInatpickCode((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{showInatpickCode ? 'Hide R Batch Script' : 'Show R Batch Script (inatpick)'}</span>
                </button>
              </div>

              {showInatpickCode && (
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Batch Open-License iNaturalist Acquisition (R / inatpick)</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(INATPICK_R_SNIPPET);
                        setCopiedBirdItem('inatpick');
                        setTimeout(() => setCopiedBirdItem(null), 1600);
                      }}
                      className="inline-flex items-center gap-1 text-sky-400 hover:underline"
                    >
                      {copiedBirdItem === 'inatpick' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedBirdItem === 'inatpick' ? 'Copied' : 'Copy Code'}</span>
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-slate-200 overflow-x-auto leading-relaxed">
                    {INATPICK_R_SNIPPET}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* ── FISH — GLOBAL FISHBASE PORTAL (36,761 SPECIES) ──────────────── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-teal-700 dark:text-teal-400 uppercase">
              <Fish className="w-4 h-4" strokeWidth={1.75} />
              <span>Global Ichthyology Hub · {FISHBASE_GLOBAL_STATS.asOf}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Global Fish Portal — {FISHBASE_GLOBAL_STATS.speciesCount} Species (FishBase, GBIF &amp; IUCN)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              FishBase catalogs <strong className="text-slate-900 dark:text-white">{FISHBASE_GLOBAL_STATS.speciesCount}</strong> described fish species ({FISHBASE_GLOBAL_STATS.generaCount} genera, {FISHBASE_GLOBAL_STATS.familiesCount} families, {FISHBASE_GLOBAL_STATS.ordersCount} orders, {FISHBASE_GLOBAL_STATS.classesCount} classes), {FISHBASE_GLOBAL_STATS.imagesCount} images, and {FISHBASE_GLOBAL_STATS.commonNamesCount} common names across {FISHBASE_GLOBAL_STATS.languagesCount} languages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Fish');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-teal-800 dark:text-teal-300 bg-teal-500/10 border border-teal-500/25 hover:bg-teal-500/15 transition-colors"
            >
              <Fish className="w-3.5 h-3.5" />
              <span>Filter Cards to Fish ({fishDirectory.length || 8})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowFishHub((prev) => !prev)}
              aria-expanded={showFishHub || category === 'Fish'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>{showFishHub || category === 'Fish' ? 'Hide Global Fish Hub' : 'Explore Global Fish Hub'}</span>
              {showFishHub || category === 'Fish' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showFishHub || category === 'Fish') && (
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            {/* UN World Ocean Assessment & FishBase Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 text-center font-mono">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-base font-bold text-teal-700 dark:text-teal-300 block">
                  {FISHBASE_GLOBAL_STATS.speciesCount}
                </span>
                <span className="text-[10px] text-slate-500">FishBase Species (2026)</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-base font-bold text-sky-700 dark:text-sky-300 block">
                  {FISHBASE_GLOBAL_STATS.marineTeleostPct} ({FISHBASE_GLOBAL_STATS.marineTeleostCount})
                </span>
                <span className="text-[10px] text-slate-500">Marine Teleosts (UN 2024)</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-base font-bold text-amber-700 dark:text-amber-300 block">
                  {FISHBASE_GLOBAL_STATS.marineElasmobranchPct} ({FISHBASE_GLOBAL_STATS.marineElasmobranchCount})
                </span>
                <span className="text-[10px] text-slate-500">Sharks &amp; Rays (Elasmobranchii)</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-base font-bold text-emerald-700 dark:text-emerald-300 block">
                  {FISHBASE_GLOBAL_STATS.imagesCount}
                </span>
                <span className="text-[10px] text-slate-500">Images · 360 Languages</span>
              </div>
            </div>

            {/* 4 Copyable Acquisition Portals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {FISH_CORE_RESOURCES.map((res) => (
                <div
                  key={res.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                        {res.number}. {res.title}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
                        {res.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{res.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-teal-600 dark:text-teal-400 font-semibold hover:underline"
                    >
                      <span>{res.actionLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(res.url);
                        setCopiedFishItem(res.id);
                        setTimeout(() => setCopiedFishItem(null), 1600);
                      }}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    >
                      {copiedFishItem === res.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedFishItem === res.id ? 'Copied URL' : 'Copy Link'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive FishBase + IUCN + GBIF Lookup */}
            <div className="p-4 rounded-xl bg-teal-500/5 border border-teal-500/20 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold uppercase text-teal-700 dark:text-teal-300">
                  Direct FishBase, IUCN Red List &amp; Live GBIF Lookup
                </span>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
                  {['Thunnus albacares', 'Sardinops sagax', 'Gadus morhua', 'Latimeria chalumnae'].map((sci) => (
                    <button
                      key={sci}
                      type="button"
                      onClick={() => setFishLookupSci(sci)}
                      className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500/40"
                    >
                      {sci}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                value={fishLookupSci}
                onChange={(e) => setFishLookupSci(e.target.value)}
                placeholder="Enter fish scientific name (e.g. Thunnus albacares)"
                aria-label="Fish scientific name for FishBase and IUCN lookup"
                className="w-full sm:max-w-md px-3 py-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs italic font-mono"
              />

              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <a
                  href={getFishBaseSummaryUrl(fishLookupSci)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600/15 text-teal-800 dark:text-teal-300 border border-teal-500/30 font-semibold hover:bg-teal-600/25"
                >
                  <span>Open FishBase Summary</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={getIucnRedListSearchUrl(fishLookupSci)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600/15 text-rose-800 dark:text-rose-300 border border-rose-500/30 font-semibold hover:bg-rose-600/25"
                >
                  <span>Check IUCN Red List</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                    void runLiveLookup(fishLookupSci);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-500"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Query GBIF &amp; iNaturalist Live</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowBiodumpyCode((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{showBiodumpyCode ? 'Hide Python Script' : 'Show Python Batch Script (biodumpy)'}</span>
                </button>
              </div>

              {showBiodumpyCode && (
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Batch GBIF Fish Distribution Download (Python / biodumpy)</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(BIODUMPY_PYTHON_SNIPPET);
                        setCopiedFishItem('biodumpy');
                        setTimeout(() => setCopiedFishItem(null), 1600);
                      }}
                      className="inline-flex items-center gap-1 text-teal-400 hover:underline"
                    >
                      {copiedFishItem === 'biodumpy' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedFishItem === 'biodumpy' ? 'Copied' : 'Copy Code'}</span>
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-slate-200 overflow-x-auto leading-relaxed">
                    {BIODUMPY_PYTHON_SNIPPET}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* ── MICROORGANISMS — BACTERIA, ARCHAEA, PROTOZOA, FUNGI & ALGAE ── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-indigo-700 dark:text-indigo-400 uppercase">
              <Microscope className="w-4 h-4" strokeWidth={1.75} />
              <span>Microbial Diversity · Categorized Taxa</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Microorganisms Index — {TOTAL_MICROORGANISM_TAXA} Reference Taxa (Bacteria, Archaea, Protozoa, Fungi &amp; Algae)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              {MICROORGANISM_DISCLAIMER}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Microorganisms');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-indigo-800 dark:text-indigo-300 bg-indigo-500/10 border border-indigo-500/25 hover:bg-indigo-500/15 transition-colors"
            >
              <Microscope className="w-3.5 h-3.5" />
              <span>Filter Cards to Microorganisms ({microbeDirectory.length || 10})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMicrobeIndex((prev) => !prev)}
              aria-expanded={showMicrobeIndex || category === 'Microorganisms'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>
                {showMicrobeIndex || category === 'Microorganisms'
                  ? 'Hide Microorganisms Index'
                  : 'Explore Microorganisms Index'}
              </span>
              {showMicrobeIndex || category === 'Microorganisms' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showMicrobeIndex || category === 'Microorganisms') && (
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setMicrobeGroupFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    microbeGroupFilter === 'all'
                      ? 'bg-indigo-600 text-white border-indigo-600 font-semibold'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  All 4 Groups ({TOTAL_MICROORGANISM_TAXA})
                </button>
                {MICROORGANISM_GROUPS.map((grp) => (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => setMicrobeGroupFilter(grp.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      microbeGroupFilter === grp.id
                        ? 'bg-indigo-600 text-white border-indigo-600 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {grp.label} ({grp.entries.length})
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={microbeSearch}
                  onChange={(e) => setMicrobeSearch(e.target.value)}
                  placeholder="Filter Bacteria, Archaea, Protozoa…"
                  aria-label="Filter microorganisms index"
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-4">
              {MICROORGANISM_GROUPS.filter((g) => microbeGroupFilter === 'all' || g.id === microbeGroupFilter).map((grp) => {
                const needle = microbeSearch.trim().toLowerCase();
                const visibleEntries = grp.entries.filter(
                  (item) =>
                    !needle ||
                    item.scientificName.toLowerCase().includes(needle) ||
                    item.subgroup.toLowerCase().includes(needle) ||
                    (item.note || '').toLowerCase().includes(needle),
                );
                if (visibleEntries.length === 0) return null;

                return (
                  <div
                    key={grp.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                          {grp.label}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{grp.summary}</p>
                      </div>
                      <span className="text-[11px] font-mono text-indigo-700 dark:text-indigo-300 font-semibold">
                        {visibleEntries.length} taxa
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {visibleEntries.map((item) => {
                        const curatedMatch = [...microbeDirectory, ...spiceDirectory].find(
                          (sp) => sp.scientificName.toLowerCase() === item.scientificName.toLowerCase(),
                        ) || (catalog?.items || []).find(
                          (sp) => sp.scientificName.toLowerCase() === item.scientificName.toLowerCase(),
                        );

                        return (
                          <div
                            key={item.scientificName}
                            className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-2"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-mono italic text-xs font-bold text-slate-900 dark:text-white">
                                  {item.scientificName}
                                </span>
                                {item.pathogenic && (
                                  <span className="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-700 dark:text-rose-300 text-[9px] font-mono font-semibold border border-rose-500/20">
                                    Pathogen
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] font-mono text-indigo-700 dark:text-indigo-400">
                                {item.subgroup}
                              </p>
                              {item.note && (
                                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                                  {item.note}
                                </p>
                              )}
                            </div>

                            {curatedMatch ? (
                              <Link
                                to={`/species/${curatedMatch.slug}`}
                                className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[11px] font-mono font-semibold hover:bg-sky-500/20"
                              >
                                <span>Inspect</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                                  void runLiveLookup(item.scientificName.replace(/\s+subsp\..*|\s+f\. sp\..*|Candidatus\s+/gi, ''));
                                }}
                                className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold hover:bg-emerald-500/20"
                              >
                                Lookup Live
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ── KINGDOM FUNGI — 2024 OUTLINE & CATEGORIZED TAXA ──────────── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-amber-700 dark:text-amber-400 uppercase">
              <Leaf className="w-4 h-4" strokeWidth={1.75} />
              <span>Kingdom Fungi · {FUNGI_GLOBAL_STATS.outlineTitle}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Fungi Diversity &amp; Reference Index — {TOTAL_FUNGI_TAXA} Categorized Taxa
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              Includes {FUNGI_GLOBAL_STATS.phyla} phyla, {FUNGI_GLOBAL_STATS.classes} classes, {FUNGI_GLOBAL_STATS.families} families, {FUNGI_GLOBAL_STATS.genera} genera, and {FUNGI_GLOBAL_STATS.speciesEstimateA}–{FUNGI_GLOBAL_STATS.speciesEstimateB} described species ({FUNGI_GLOBAL_STATS.topTwoShare} in Ascomycota {FUNGI_GLOBAL_STATS.ascomycotaCount} + Basidiomycota {FUNGI_GLOBAL_STATS.basidiomycotaCount}). {FUNGI_GLOBAL_STATS.disclaimer}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Fungi');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-500/10 border border-amber-500/25 hover:bg-amber-500/15 transition-colors"
            >
              <Leaf className="w-3.5 h-3.5" />
              <span>Filter Cards to Fungi ({fungiDirectory.length || 9})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowFungiIndex((prev) => !prev)}
              aria-expanded={showFungiIndex || category === 'Fungi'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>
                {showFungiIndex || category === 'Fungi'
                  ? 'Hide Fungi Index'
                  : 'Explore Fungi Index'}
              </span>
              {showFungiIndex || category === 'Fungi' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showFungiIndex || category === 'Fungi') && (
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40">
                <p className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber-400">Phyla</p>
                <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{FUNGI_GLOBAL_STATS.phyla}</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40">
                <p className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber-400">Classes</p>
                <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{FUNGI_GLOBAL_STATS.classes}</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40">
                <p className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber-400">Families</p>
                <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{FUNGI_GLOBAL_STATS.families}</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40">
                <p className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber-400">Genera</p>
                <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{FUNGI_GLOBAL_STATS.genera}</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40">
                <p className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber-400">Ascomycota</p>
                <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{FUNGI_GLOBAL_STATS.ascomycotaCount}</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40">
                <p className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber-400">Basidiomycota</p>
                <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{FUNGI_GLOBAL_STATS.basidiomycotaCount}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setFungiGroupFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    fungiGroupFilter === 'all'
                      ? 'bg-amber-600 text-white border-amber-600 font-semibold'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  All 3 Groups ({TOTAL_FUNGI_TAXA})
                </button>
                {FUNGI_GROUPS.map((grp) => (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => setFungiGroupFilter(grp.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      fungiGroupFilter === grp.id
                        ? 'bg-amber-600 text-white border-amber-600 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {grp.label.split(' (')[0]} ({grp.entries.length})
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={fungiSearch}
                  onChange={(e) => setFungiSearch(e.target.value)}
                  placeholder="Filter mushrooms, lichens, rusts…"
                  aria-label="Filter fungi index"
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="space-y-4">
              {FUNGI_GROUPS.filter((g) => fungiGroupFilter === 'all' || g.id === fungiGroupFilter).map((grp) => {
                const needle = fungiSearch.trim().toLowerCase();
                const visibleEntries = grp.entries.filter(
                  (item) =>
                    !needle ||
                    item.scientificName.toLowerCase().includes(needle) ||
                    item.commonOrNote.toLowerCase().includes(needle) ||
                    item.phylumHint.toLowerCase().includes(needle),
                );
                if (visibleEntries.length === 0) return null;

                return (
                  <div
                    key={grp.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                          {grp.label}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{grp.summary}</p>
                      </div>
                      <span className="text-[11px] font-mono text-amber-700 dark:text-amber-300 font-semibold">
                        {visibleEntries.length} taxa
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {visibleEntries.map((item) => {
                        const sciLower = item.scientificName.toLowerCase();
                        const genusPrefix = sciLower.endsWith(' (genus)')
                          ? sciLower.replace(' (genus)', ' ')
                          : null;
                        const pool = [...fungiDirectory, ...(catalog?.items || [])];
                        const curatedMatch = pool.find((sp) => {
                          const spSci = sp.scientificName.toLowerCase();
                          return spSci === sciLower || (genusPrefix ? spSci.startsWith(genusPrefix) : false);
                        });

                        return (
                          <div
                            key={item.scientificName}
                            className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-2"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-mono italic text-xs font-bold text-slate-900 dark:text-white">
                                  {item.scientificName}
                                </span>
                                {item.endangered && (
                                  <span className="px-1.5 py-0.5 rounded bg-red-500/10 text-red-700 dark:text-red-300 text-[9px] font-mono font-semibold border border-red-500/20">
                                    Critically Endangered
                                  </span>
                                )}
                                {item.pathogen && (
                                  <span className="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-700 dark:text-rose-300 text-[9px] font-mono font-semibold border border-rose-500/20">
                                    Plant Pathogen
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-slate-600 dark:text-slate-400">
                                {item.commonOrNote !== '—' ? item.commonOrNote : `${item.phylumHint} taxon`} ·{' '}
                                <span className="font-mono text-amber-700 dark:text-amber-400">{item.phylumHint}</span>
                              </p>
                            </div>

                            {curatedMatch ? (
                              <Link
                                to={`/species/${curatedMatch.slug}`}
                                className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[11px] font-mono font-semibold hover:bg-sky-500/20"
                              >
                                <span>Inspect</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                                  void runLiveLookup(item.scientificName.replace(/\s*\(genus\)|\s+sp\./gi, ''));
                                }}
                                className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold hover:bg-emerald-500/20"
                              >
                                Lookup Live
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ── MARINE ANIMALS — NOAA, UN ATLAS, CITES & INVERTEBRATE PHYLA FRAMEWORK ── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 uppercase">
              <Waves className="w-4 h-4" strokeWidth={1.75} />
              <span>Ocean Biodiversity · NOAA · CITES · UN Atlas · Branch (2001)</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Marine Animals Taxonomic Framework ({TOTAL_MARINE_REFERENCE_SPECIES} Named Taxa + 9 Invertebrate Phyla)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              {MARINE_ANIMALS_DISCLAIMER}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Marine Animals');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-blue-800 dark:text-blue-300 bg-blue-500/10 border border-blue-500/25 hover:bg-blue-500/15 transition-colors"
            >
              <Waves className="w-3.5 h-3.5" />
              <span>Filter Cards to Marine Animals ({marineDirectory.length || 9})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMarineIndex((prev) => !prev)}
              aria-expanded={showMarineIndex || category === 'Marine Animals'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>
                {showMarineIndex || category === 'Marine Animals'
                  ? 'Hide Marine Framework'
                  : 'Explore Marine Framework'}
              </span>
              {showMarineIndex || category === 'Marine Animals' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showMarineIndex || category === 'Marine Animals') && (() => {
          const CURATED_MARINE_SLUG_FALLBACKS: Record<string, string> = {
            'balaenoptera musculus': 'blue-whale',
            'chelonia mydas': 'green-sea-turtle',
            'crocodylus porosus': 'saltwater-crocodile',
            'dermochelys coriacea': 'leatherback-sea-turtle',
            'octopus vulgaris': 'common-octopus',
          };
          const marinePool = [...marineDirectory, ...reptileDirectory, ...fishDirectory, ...(catalog?.items || [])];
          const needle = marineSearch.trim().toLowerCase();
          const filterTaxon = (t: MarineNamedTaxon) =>
            !needle ||
            t.commonName.toLowerCase().includes(needle) ||
            t.scientificName.toLowerCase().includes(needle) ||
            t.subgroup.toLowerCase().includes(needle) ||
            (t.note || '').toLowerCase().includes(needle);

          const renderTaxonAction = (sci: string) => {
            const match = marinePool.find((sp) => sp.scientificName.toLowerCase() === sci.toLowerCase());
            const slug = match?.slug || CURATED_MARINE_SLUG_FALLBACKS[sci.toLowerCase()];
            if (slug) {
              return (
                <Link
                  to={`/species/${slug}`}
                  className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[11px] font-mono font-semibold hover:bg-sky-500/20"
                >
                  <span>Inspect</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              );
            }
            return (
              <button
                type="button"
                onClick={() => {
                  document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                  void runLiveLookup(sci);
                }}
                className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold hover:bg-emerald-500/20"
              >
                Lookup Live
              </button>
            );
          };

          return (
            <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'All Marine Sections' },
                    { id: 'mammals', label: 'Marine Mammals (24)' },
                    { id: 'reptiles', label: 'Marine Reptiles (10)' },
                    { id: 'invertebrates', label: 'Invertebrates (9 Phyla)' },
                    { id: 'fish', label: 'Marine Fish & Mollusks (10)' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMarineSectionTab(tab.id as typeof marineSectionTab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        marineSectionTab === tab.id
                          ? 'bg-blue-600 text-white border-blue-600 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={marineSearch}
                    onChange={(e) => setMarineSearch(e.target.value)}
                    placeholder="Filter whales, sea turtles, phyla…"
                    aria-label="Filter marine animals framework"
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {(marineSectionTab === 'all' || marineSectionTab === 'mammals') && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      Marine Mammals (Cetaceans &amp; Pinnipeds — NOAA Fisheries &amp; CITES)
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Whales, dolphins, porpoises, fur seals, sea lions, and true seals tracked across ocean basins.
                    </p>
                  </div>
                  <div className="space-y-3">
                    {MARINE_MAMMALS_GROUPS.map((grp) => {
                      const items = grp.entries.filter(filterTaxon);
                      if (items.length === 0) return null;
                      return (
                        <div key={grp.id} className="space-y-2">
                          <h4 className="text-xs font-mono font-bold uppercase text-blue-700 dark:text-blue-400">
                            {grp.label} ({items.length})
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                            {items.map((item) => (
                              <div
                                key={item.scientificName}
                                className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.commonName}</p>
                                  <p className="text-[11px] font-mono italic text-slate-500 dark:text-slate-400 truncate">{item.scientificName}</p>
                                </div>
                                {renderTaxonAction(item.scientificName)}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {(marineSectionTab === 'all' || marineSectionTab === 'reptiles') && (() => {
                const items = MARINE_REPTILES_TAXA.filter(filterTaxon);
                if (items.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
                    <div>
                      <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        Marine Reptiles — All 7 Global Sea Turtles (UN Atlas of the Oceans) + Marine Iguana, Saltwater Crocodile &amp; ~55 Sea Snakes
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {items.map((item) => (
                        <div
                          key={item.scientificName}
                          className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <p className="text-xs font-semibold text-slate-900 dark:text-white">
                              {item.commonName}{' '}
                              <span className="font-mono italic font-normal text-slate-500 dark:text-slate-400">
                                ({item.scientificName})
                              </span>
                            </p>
                            {item.note && (
                              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">{item.note}</p>
                            )}
                          </div>
                          {renderTaxonAction(item.scientificName)}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {(marineSectionTab === 'all' || marineSectionTab === 'invertebrates') && (() => {
                const phyla = MARINE_INVERTEBRATE_PHYLA.filter(
                  (p) =>
                    !needle ||
                    p.phylum.toLowerCase().includes(needle) ||
                    p.representativeTaxa.toLowerCase().includes(needle) ||
                    p.notes.toLowerCase().includes(needle),
                );
                if (phyla.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
                    <div>
                      <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        Marine Invertebrates — 9 Major Phyla (Branch, 2001 &amp; NOAA)
                      </h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase text-slate-500">
                            <th className="py-2 px-3">Phylum</th>
                            <th className="py-2 px-3">Representative Taxa</th>
                            <th className="py-2 px-3">Notes</th>
                            <th className="py-2 px-3 text-right">Lookup</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                          {phyla.map((row) => (
                            <tr key={row.phylum} className="hover:bg-white/60 dark:hover:bg-slate-900/60">
                              <td className="py-2 px-3 font-mono font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.phylum}</td>
                              <td className="py-2 px-3 text-slate-700 dark:text-slate-300">{row.representativeTaxa}</td>
                              <td className="py-2 px-3 text-slate-600 dark:text-slate-400">{row.notes}</td>
                              <td className="py-2 px-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => {
                                    document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                                    void runLiveLookup(row.phylum.split(' ')[0]);
                                  }}
                                  className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold hover:bg-emerald-500/20"
                                >
                                  Lookup Live
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })()}

              {(marineSectionTab === 'all' || marineSectionTab === 'fish') && (() => {
                const items = MARINE_FISH_AND_COASTAL_TAXA.filter(filterTaxon);
                if (items.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
                    <div>
                      <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        Marine Fish &amp; Coastal Mollusks (Regional NOAA &amp; Turkish Marine Checklist Sample)
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {MARINE_FISH_ATTRIBUTION_NOTE}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {items.map((item) => (
                        <div
                          key={item.scientificName}
                          className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.commonName}</p>
                            <p className="text-[11px] font-mono italic text-slate-500 dark:text-slate-400 truncate">
                              {item.scientificName}
                              {item.note ? ` · ${item.note}` : ''}
                            </p>
                          </div>
                          {renderTaxonAction(item.scientificName)}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          );
        })()}
      </section>

      {/* ── CLASS INSECTA — 2026 PNAS/NATURE ESTIMATES & MAJOR ORDERS ──── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-lime-700 dark:text-lime-400 uppercase">
              <Bug className="w-4 h-4" strokeWidth={1.75} />
              <span>{INSECTS_GLOBAL_ESTIMATES.gbifBackbone} · PNAS &amp; Nature 2026</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Global Insect Diversity Estimates &amp; Major Confirmed Orders
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              {INSECTS_GLOBAL_ESTIMATES.disclaimer}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Insects');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-lime-800 dark:text-lime-300 bg-lime-500/10 border border-lime-500/25 hover:bg-lime-500/15 transition-colors"
            >
              <Bug className="w-3.5 h-3.5" />
              <span>Filter Cards to Insects ({insectDirectory.length || 7})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowInsectFramework((prev) => !prev)}
              aria-expanded={showInsectFramework || category === 'Insects'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>
                {showInsectFramework || category === 'Insects'
                  ? 'Hide Insects Data'
                  : 'Explore Insects Estimates & Orders'}
              </span>
              {showInsectFramework || category === 'Insects' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showInsectFramework || category === 'Insects') && (
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40 space-y-1">
                <p className="text-[10px] font-mono uppercase text-lime-700 dark:text-lime-400 font-semibold">Described Species</p>
                <p className="font-mono font-bold text-lg text-slate-900 dark:text-white">{INSECTS_GLOBAL_ESTIMATES.describedSpecies}</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">{INSECTS_GLOBAL_ESTIMATES.describedShare}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40 space-y-1">
                <p className="text-[10px] font-mono uppercase text-lime-700 dark:text-lime-400 font-semibold">PNAS 2026 DNA Barcoding</p>
                <p className="font-mono font-bold text-lg text-slate-900 dark:text-white">{INSECTS_GLOBAL_ESTIMATES.pnasMetrics.extrapolatedRange}</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Median {INSECTS_GLOBAL_ESTIMATES.pnasMetrics.medianEstimate} from {INSECTS_GLOBAL_ESTIMATES.pnasMetrics.barcodedSpecimens} Guanacaste specimens (up to {INSECTS_GLOBAL_ESTIMATES.pnasMetrics.upperStatisticalBound})
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40 space-y-1">
                <p className="text-[10px] font-mono uppercase text-lime-700 dark:text-lime-400 font-semibold">Nature 2026 Editorial</p>
                <p className="font-mono font-bold text-lg text-slate-900 dark:text-white">{INSECTS_GLOBAL_ESTIMATES.natureMetrics.recentAverage}</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Range {INSECTS_GLOBAL_ESTIMATES.natureMetrics.broadRange} (recent interval {INSECTS_GLOBAL_ESTIMATES.natureMetrics.confidenceBounds})
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40 space-y-1">
                <p className="text-[10px] font-mono uppercase text-lime-700 dark:text-lime-400 font-semibold">Prior Consensus Baseline</p>
                <p className="font-mono font-bold text-lg text-slate-900 dark:text-white">{INSECTS_GLOBAL_ESTIMATES.pnasMetrics.priorConsensus}</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">Revised sharply upward by tropical parasitoid wasp diversity</p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <p><strong>2026 PNAS Benchmark:</strong> {INSECTS_GLOBAL_ESTIMATES.pnasStudySummary}</p>
              <p><strong>2026 Nature Consensus:</strong> {INSECTS_GLOBAL_ESTIMATES.natureEditorialSummary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {INSECT_CONFIRMED_ORDERS.map((ord) => (
                <div
                  key={ord.order}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3"
                >
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      {ord.order} <span className="text-xs font-normal text-slate-500">({ord.commonGroups})</span>
                    </h3>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {ord.evidenceSummary}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    {ord.referenceTaxa.map((tax) => (
                      <div
                        key={tax.name}
                        className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-mono italic font-semibold text-slate-900 dark:text-white truncate">{tax.name}</p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{tax.roleOrSource}</p>
                        </div>
                        {tax.curatedSlug ? (
                          <Link
                            to={`/species/${tax.curatedSlug}`}
                            className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/20"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                              void runLiveLookup(tax.liveLookupTerm || tax.name);
                            }}
                            className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-500/20"
                          >
                            Lookup Live
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ── CLASS ARACHNIDA — WORLD ARACHNID CATALOG, COUNTS & 8 MAJOR ORDERS ── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-orange-700 dark:text-orange-400 uppercase">
              <ShieldAlert className="w-4 h-4" strokeWidth={1.75} />
              <span>Class Arachnida · World Arachnid Catalog (WAC) · GBIF · EOL</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Global Arachnid Counts, 8 Major Orders &amp; Acquisition Pathways
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              {ARACHNIDA_DISCLAIMER}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Arachnids');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-orange-800 dark:text-orange-300 bg-orange-500/10 border border-orange-500/25 hover:bg-orange-500/15 transition-colors"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Filter Cards to Arachnids ({arachnidDirectory.length || 8})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowArachnidaHub((prev) => !prev)}
              aria-expanded={showArachnidaHub || category === 'Arachnids'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>
                {showArachnidaHub || category === 'Arachnids'
                  ? 'Hide Arachnida Reference'
                  : 'Explore WAC Counts & 8 Orders'}
              </span>
              {showArachnidaHub || category === 'Arachnids' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showArachnidaHub || category === 'Arachnids') && (
          <div className="space-y-5 pt-2 border-t border-slate-200 dark:border-slate-800">
            {/* Multi-Source Statistical Comparison Table */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-2.5">
              <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Authoritative Global Arachnid Species Counts
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase text-slate-500">
                      <th className="py-2 px-3">Statistical Source</th>
                      <th className="py-2 px-3">Count</th>
                      <th className="py-2 px-3">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                    {ARACHNIDA_STATS_TABLE.map((row) => (
                      <tr key={row.source} className="hover:bg-white/60 dark:hover:bg-slate-900/60">
                        <td className="py-2 px-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{row.source}</td>
                        <td className="py-2 px-3 font-mono text-orange-700 dark:text-orange-300">{row.countSummary}</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 8 Major Orders */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  8 Major Arachnid Orders &amp; Defining Characteristics
                </h3>
                <span className="text-[11px] font-mono text-slate-500">Sources: Zoological Survey of India · ScienceDirect · WAC</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {ARACHNIDA_ORDERS.map((ord) => (
                  <div
                    key={ord.order}
                    className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-2.5"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono font-bold text-xs text-slate-900 dark:text-white">{ord.order}</span>
                        <span className="text-[11px] font-semibold text-orange-700 dark:text-orange-300">— {ord.commonName}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">{ord.characteristics}</p>
                    </div>
                    {ord.curatedSlug ? (
                      <Link
                        to={`/species/${ord.curatedSlug}`}
                        className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/20"
                      >
                        <span>Inspect</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                          void runLiveLookup(ord.liveLookupTerm || ord.order);
                        }}
                        className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-500/20"
                      >
                        Lookup Live
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Directly Copyable Resource Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {ARACHNIDA_CORE_RESOURCES.map((res) => (
                <div
                  key={res.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <span className="inline-block px-2 py-0.5 rounded bg-orange-500/10 text-orange-700 dark:text-orange-300 text-[10px] font-mono font-semibold">
                      {res.role}
                    </span>
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{res.title}</h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{res.description}</p>
                    <p className="text-[10px] font-mono text-slate-500 break-all pt-1">{res.url}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-sky-600 text-white text-[11px] font-semibold hover:opacity-90"
                    >
                      <span>Open Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(res.url);
                        setCopiedArachnidUrl(res.id);
                        setTimeout(() => setCopiedArachnidUrl(null), 1600);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300 hover:border-orange-500/40"
                    >
                      {copiedArachnidUrl === res.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedArachnidUrl === res.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ── KINGDOM PLANTAE — GLOBAL DIVERSITY, CROPS, AUSTRALIAN NATIVES & AFRICAN FLORA ── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-green-700 dark:text-green-400 uppercase">
              <Leaf className="w-4 h-4" strokeWidth={1.75} />
              <span>Kingdom Plantae · World Plants (2026) · POWO · Tropicos · FAOSTAT</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Global Plant Diversity (360,745+ Species) &amp; Flora Reference ({PLANTS_FAO_TOP_CROPS.length} FAOSTAT Crops + {TOTAL_PLANT_NAMED_TAXA} Named Taxa)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              {PLANTS_DISCLAIMER}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Plants');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-green-800 dark:text-green-300 bg-green-500/10 border border-green-500/25 hover:bg-green-500/15 transition-colors"
            >
              <Leaf className="w-3.5 h-3.5" />
              <span>Filter Cards to Plants ({plantDirectory.length || 49})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPlantsHub((prev) => !prev)}
              aria-expanded={showPlantsHub || (category === 'Plants' && collectionTag !== 'spice')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>
                {showPlantsHub || (category === 'Plants' && collectionTag !== 'spice')
                  ? 'Hide Plant Diversity & Flora'
                  : 'Explore Global Flora & Data'}
              </span>
              {showPlantsHub || (category === 'Plants' && collectionTag !== 'spice') ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showPlantsHub || (category === 'Plants' && collectionTag !== 'spice')) && (() => {
          const plantPool = [...plantDirectory, ...spiceDirectory, ...(catalog?.items || [])];
          const needle = plantSearch.trim().toLowerCase();
          const filterPlantTaxon = (item: PlantNamedTaxon) =>
            !needle ||
            (item.commonName || '').toLowerCase().includes(needle) ||
            item.scientificName.toLowerCase().includes(needle) ||
            item.familyOrNote.toLowerCase().includes(needle);

          const renderPlantAction = (sci: string, common?: string) => {
            const sciLow = sci.toLowerCase();
            const match = plantPool.find((sp) => {
              const s = sp.scientificName.toLowerCase();
              return (
                s === sciLow ||
                (sciLow.startsWith('capsicum') && s.startsWith('capsicum')) ||
                (sciLow === 'brassica oleracea var. italica' && s.startsWith('brassica'))
              );
            });
            if (match) {
              return (
                <Link
                  to={`/species/${match.slug}`}
                  className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/20"
                >
                  <span>Inspect</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              );
            }
            const lookupTarget = sci.replace(/\s+spp\.|\s+var\.\s+italica/gi, '');
            return (
              <button
                type="button"
                onClick={() => {
                  document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                  void runLiveLookup(lookupTarget || common || sci);
                }}
                className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-500/20"
              >
                Lookup Live
              </button>
            );
          };

          return (
            <div className="space-y-5 pt-2 border-t border-slate-200 dark:border-slate-800">
              {/* Authoritative Global Plant Diversity Table */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Global Plant Diversity Counts (2026)
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase text-slate-500">
                        <th className="py-2 px-3">Source</th>
                        <th className="py-2 px-3">Count</th>
                        <th className="py-2 px-3">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                      {PLANTS_STATS_TABLE.map((row) => (
                        <tr key={row.source} className="hover:bg-white/60 dark:hover:bg-slate-900/60">
                          <td className="py-2 px-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{row.source}</td>
                          <td className="py-2 px-3 font-mono text-green-700 dark:text-green-300">{row.count}</td>
                          <td className="py-2 px-3 text-slate-600 dark:text-slate-400">{row.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                  {PLANTS_DISCREPANCY_NOTE}
                </p>
              </div>

              {/* Filter Tabs + Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'All Plant Sets' },
                    { id: 'faostat', label: `FAOSTAT 2024 Crops (${PLANTS_FAO_TOP_CROPS.length})` },
                    { id: 'crops', label: `Vegetable/Grain Binomials (${PLANTS_VEGETABLE_GRAIN_CROPS.length})` },
                    { id: 'australian', label: `Australian Natives (${PLANTS_AUSTRALIAN_NATIVES.length})` },
                    { id: 'african', label: `Tropical African (${PLANTS_TROPICAL_AFRICAN.length})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPlantSectionTab(tab.id as typeof plantSectionTab)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        plantSectionTab === tab.id
                          ? 'bg-green-600 text-white border-green-600 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={plantSearch}
                    onChange={(e) => setPlantSearch(e.target.value)}
                    placeholder="Filter crops, Pisonia, Boerhavia…"
                    aria-label="Filter plant species reference"
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-green-500"
                  />
                </div>
              </div>

              {(plantSectionTab === 'all' || plantSectionTab === 'faostat') && (() => {
                const crops = PLANTS_FAO_TOP_CROPS.filter((c) => !needle || c.toLowerCase().includes(needle));
                if (crops.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-2.5">
                    <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      Major Global Crops — FAOSTAT 2024 Production Ranking ({crops.length})
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {crops.map((crop, idx) => (
                        <button
                          key={crop}
                          type="button"
                          onClick={() => {
                            document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                            void runLiveLookup(crop === 'Pepper (Piper)' ? 'Piper nigrum' : crop);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 hover:border-green-500/40 transition-colors"
                        >
                          <span className="font-mono text-[10px] text-slate-400 mr-1">#{idx + 1}</span>
                          {crop}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {(plantSectionTab === 'all' || plantSectionTab === 'crops') && (() => {
                const items = PLANTS_VEGETABLE_GRAIN_CROPS.filter(filterPlantTaxon);
                if (items.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
                    <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      Vegetable &amp; Grain Crops with Botanical Binomials ({items.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {items.map((item) => (
                        <div
                          key={`${item.commonName}-${item.scientificName}`}
                          className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.commonName}</p>
                            <p className="text-[11px] font-mono italic text-green-700 dark:text-green-400 truncate">{item.scientificName}</p>
                            <p className="text-[10px] text-slate-500 truncate">{item.familyOrNote}</p>
                          </div>
                          {renderPlantAction(item.scientificName, item.commonName)}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {(plantSectionTab === 'all' || plantSectionTab === 'australian') && (() => {
                const items = PLANTS_AUSTRALIAN_NATIVES.filter(filterPlantTaxon);
                if (items.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
                    <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      Australian Native &amp; Recorded Flora (Nyctaginaceae &amp; Lythraceae — {items.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {items.map((item) => (
                        <div
                          key={item.scientificName}
                          className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-mono italic font-semibold text-slate-900 dark:text-white truncate">{item.scientificName}</p>
                            <p className="text-[10px] text-slate-500 truncate">{item.familyOrNote}</p>
                          </div>
                          {renderPlantAction(item.scientificName)}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {(plantSectionTab === 'all' || plantSectionTab === 'african') && (() => {
                const items = PLANTS_TROPICAL_AFRICAN.filter(filterPlantTaxon);
                if (items.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3">
                    <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      Tropical African Flora (Smithsonian &amp; Tropicos Records — {items.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {items.map((item) => (
                        <div
                          key={item.scientificName}
                          className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-mono italic font-semibold text-slate-900 dark:text-white truncate">{item.scientificName}</p>
                            <p className="text-[10px] text-slate-500 truncate">{item.familyOrNote}</p>
                          </div>
                          {renderPlantAction(item.scientificName)}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Direct Core Botanical Portals */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {PLANTS_CORE_RESOURCES.map((res) => (
                  <div
                    key={res.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <span className="inline-block px-2 py-0.5 rounded bg-green-500/10 text-green-700 dark:text-green-300 text-[10px] font-mono font-semibold">
                        {res.role}
                      </span>
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{res.title}</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{res.description}</p>
                      <p className="text-[10px] font-mono text-slate-500 break-all pt-1">{res.url}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-sky-600 text-white text-[11px] font-semibold hover:opacity-90"
                      >
                        <span>Open Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(res.url);
                          setCopiedPlantUrl(res.id);
                          setTimeout(() => setCopiedPlantUrl(null), 1600);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300 hover:border-green-500/40"
                      >
                        {copiedPlantUrl === res.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedPlantUrl === res.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </section>

      {/* ── CLASS MAMMALIA — MAMMAL DIVERSITY DATABASE (6,836 SPECIES) ── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-rose-700 dark:text-rose-400 uppercase">
              <Globe className="w-4 h-4" strokeWidth={1.75} />
              <span>Class Mammalia · Mammal Diversity Database (MDD, {MAMMALS_GLOBAL_STATS.snapshotDate})</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Global Mammal Census ({MAMMALS_GLOBAL_STATS.totalSpecies} Species) &amp; {TOTAL_MAMMAL_EXTRACTED_TAXA} Reference Taxa
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              {MAMMALS_GLOBAL_STATS.disclaimer}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory('Mammals');
                setCollectionTag('All');
                setPage(1);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-800 dark:text-rose-300 bg-rose-500/10 border border-rose-500/25 hover:bg-rose-500/15 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Filter Cards to Mammals ({mammalDirectory.length || 21})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMammalsHub((prev) => !prev)}
              aria-expanded={showMammalsHub || category === 'Mammals'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
            >
              <span>
                {showMammalsHub || category === 'Mammals'
                  ? 'Hide Mammals Census & MDD'
                  : 'Explore MDD Census & Taxa'}
              </span>
              {showMammalsHub || category === 'Mammals' ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {(showMammalsHub || category === 'Mammals') && (() => {
          const mammalPool = [...mammalDirectory, ...marineDirectory, ...(catalog?.items || [])];
          const needle = mammalSearch.trim().toLowerCase();

          return (
            <div className="space-y-5 pt-2 border-t border-slate-200 dark:border-slate-800">
              {/* Sept 2025 ASM MDD Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
                  <p className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">MDD Total (Sept 2025)</p>
                  <p className="font-mono font-bold text-lg text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.totalSpecies}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
                  <p className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">Extant Species</p>
                  <p className="font-mono font-bold text-lg text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.extantSpecies}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
                  <p className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">Wild Extant Species</p>
                  <p className="font-mono font-bold text-lg text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.wildExtantSpecies}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
                  <p className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">Recently Extinct</p>
                  <p className="font-mono font-bold text-lg text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.recentlyExtinct}</p>
                </div>
              </div>

              {/* Filter Tabs & Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMammalGroupFilter('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      mammalGroupFilter === 'all'
                        ? 'bg-rose-600 text-white border-rose-600 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    All 5 Groups ({TOTAL_MAMMAL_EXTRACTED_TAXA})
                  </button>
                  {MAMMAL_GROUPS.map((grp) => (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => setMammalGroupFilter(grp.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        mammalGroupFilter === grp.id
                          ? 'bg-rose-600 text-white border-rose-600 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {grp.label.split(' (')[0]} ({grp.entries.length})
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={mammalSearch}
                    onChange={(e) => setMammalSearch(e.target.value)}
                    placeholder="Filter primates, rodents, bears…"
                    aria-label="Filter mammal taxonomy reference"
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {MAMMAL_GROUPS.filter((g) => mammalGroupFilter === 'all' || g.id === mammalGroupFilter).map((grp) => {
                  const visible = grp.entries.filter(
                    (e) =>
                      !needle ||
                      e.commonName.toLowerCase().includes(needle) ||
                      e.scientificName.toLowerCase().includes(needle) ||
                      e.group.toLowerCase().includes(needle),
                  );
                  if (visible.length === 0) return null;
                  return (
                    <div
                      key={grp.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                            {grp.label}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400">{grp.summary}</p>
                        </div>
                        <span className="text-[11px] font-mono text-rose-700 dark:text-rose-300 font-semibold">
                          {visible.length} taxa
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {visible.map((item) => {
                          const match = mammalPool.find(
                            (sp) => sp.scientificName.toLowerCase() === item.scientificName.toLowerCase(),
                          );
                          return (
                            <div
                              key={item.scientificName}
                              className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.commonName}</p>
                                <p className="text-[11px] font-mono italic text-slate-500 dark:text-slate-400 truncate">
                                  {item.scientificName}
                                </p>
                              </div>
                              {match ? (
                                <Link
                                  to={`/species/${match.slug}`}
                                  className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/20"
                                >
                                  <span>Inspect</span>
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                                    void runLiveLookup(item.scientificName);
                                  }}
                                  className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold hover:bg-emerald-500/20"
                                >
                                  Lookup Live
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Copyable MDD, iNaturalist & EOL Portals */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {MAMMALS_CORE_RESOURCES.map((res) => (
                  <div
                    key={res.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <span className="inline-block px-2 py-0.5 rounded bg-rose-500/10 text-rose-700 dark:text-rose-300 text-[10px] font-mono font-semibold">
                        {res.role}
                      </span>
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{res.title}</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{res.description}</p>
                      <p className="text-[10px] font-mono text-slate-500 break-all pt-1">{res.url}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-sky-600 text-white text-[11px] font-semibold hover:opacity-90"
                      >
                        <span>Open Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(res.url);
                          setCopiedMammalUrl(res.id);
                          setTimeout(() => setCopiedMammalUrl(null), 1600);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300 hover:border-rose-500/40"
                      >
                        {copiedMammalUrl === res.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedMammalUrl === res.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </section>

      {/* ── DAILY COMMON ANIMALS & THEIR SCIENTIFIC BIOLOGICAL CLASSES ────── */}
      <section className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 dark:text-sky-400 uppercase">
              <BookOpen className="w-4 h-4" strokeWidth={1.75} />
              <span>Everyday Animal Taxonomy Guide · {DAILY_LIFE_ANIMALS_CLASSIFICATION.length} Familiar Animals</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Daily Common Animals &amp; Their Correct Biological Classes
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              Quick scientific mapping of everyday species you encounter in daily life—from Humans, Lions, Dogs, Cows, Horses, Cats, and Kangaroos (Mammalia) to Reptiles, Amphibians, Fishes, Birds, Arachnids, Insects, Crustaceans, Mollusks, Echinoderms, and Annelids. Click any class pill to filter Species Explorer cards or inspect full dossiers.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowDailyAnimalsGuide((prev) => !prev)}
            aria-expanded={showDailyAnimalsGuide}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:opacity-90 transition-opacity"
          >
            <span>{showDailyAnimalsGuide ? 'Hide Daily Animals Table' : 'Show Daily Animals Table'}</span>
            {showDailyAnimalsGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {showDailyAnimalsGuide && (() => {
          const uniqueCategories = Array.from(new Set(DAILY_LIFE_ANIMALS_CLASSIFICATION.map((r) => r.speciesCategory)));
          const q = dailyAnimalsSearch.trim().toLowerCase();
          const filteredRows = DAILY_LIFE_ANIMALS_CLASSIFICATION.filter((row) => {
            const catOk = dailyClassFilter === 'All' || row.speciesCategory === dailyClassFilter;
            const searchOk =
              !q ||
              row.dailyName.toLowerCase().includes(q) ||
              row.belongsToClass.toLowerCase().includes(q) ||
              row.notes.toLowerCase().includes(q);
            return catOk && searchOk;
          });

          return (
            <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDailyClassFilter('All')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      dailyClassFilter === 'All'
                        ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    All Classes ({DAILY_LIFE_ANIMALS_CLASSIFICATION.length})
                  </button>
                  {uniqueCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setDailyClassFilter(cat)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        dailyClassFilter === cat
                          ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={dailyAnimalsSearch}
                    onChange={(e) => setDailyAnimalsSearch(e.target.value)}
                    placeholder="Find Human, Lion, Cow, Spider…"
                    aria-label="Search daily animals table"
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase text-slate-500 bg-white/70 dark:bg-slate-900/70">
                      <th className="py-2.5 px-3">Common Daily Animal</th>
                      <th className="py-2.5 px-3">Belongs to Biological Class</th>
                      <th className="py-2.5 px-3">Scientific Classification &amp; Key Traits</th>
                      <th className="py-2.5 px-3 text-right">Explore</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                    {filteredRows.map((row) => (
                      <tr key={row.dailyName} className="hover:bg-white/70 dark:hover:bg-slate-900/70">
                        <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{row.dailyName}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setCategory(row.speciesCategory);
                              setCollectionTag('All');
                              setPage(1);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            title={`Filter Species Explorer cards to ${row.speciesCategory}`}
                            className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20 font-mono text-[11px] font-semibold hover:bg-sky-500/20"
                          >
                            {row.belongsToClass}
                          </button>
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{row.notes}</td>
                        <td className="py-2.5 px-3 text-right whitespace-nowrap">
                          {row.curatedSlug ? (
                            <Link
                              to={`/species/${row.curatedSlug}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[11px] font-mono font-semibold hover:bg-sky-500/20"
                            >
                              <span>Inspect</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
                                void runLiveLookup(row.liveLookupTerm || row.dailyName);
                              }}
                              className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold hover:bg-emerald-500/20"
                            >
                              Lookup Live
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}
      </section>

      {/* ── LIVE GLOBAL BIODIVERSITY REGISTRY (GBIF + iNATURALIST PROXY) ──── */}
      <section id="live-global-species-lookup" className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 uppercase">
              <Database className="w-4 h-4" strokeWidth={1.75} />
              <span>Live External Biodiversity Lookup</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
              Search Any Species Globally (iNaturalist & GBIF)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              Looking for an organism outside the curated catalog? Query live iNaturalist taxa and the Global Biodiversity Information Facility backbone via our cached server proxy.
            </p>
          </div>
        </div>

        <form onSubmit={handleLiveSearchSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-2xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={liveQuery}
              onChange={(e) => setLiveQuery(e.target.value)}
              placeholder="Enter any species (e.g. Snow Leopard, Platypus, Venus' Flower Basket, Ginkgo)…"
              aria-label="Search live GBIF and iNaturalist taxa"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white outline-none focus:border-emerald-500"
            />
          </div>
          <button
            type="submit"
            disabled={liveLoading || liveQuery.trim().length < 2}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors disabled:opacity-50"
          >
            {liveLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Globe className="w-3.5 h-3.5" />}
            <span>Query Global Registries</span>
          </button>
        </form>

        {liveDegraded && (
          <p className="text-xs font-mono text-amber-700 dark:text-amber-300">
            One upstream registry timed out or rate-limited; showing available verified records cleanly.
          </p>
        )}

        {liveError && (
          <p className="text-xs font-mono text-rose-600 dark:text-rose-400">{liveError}</p>
        )}

        {!liveLoading && liveSearchedTerm && !liveError && liveResults.length === 0 && (
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            No live biodiversity matches returned for “{liveSearchedTerm}”.
          </p>
        )}

        {liveResults.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {liveResults.map((item) => (
              <div
                key={`${item.source}-${item.taxonId}`}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.commonName}
                      loading="lazy"
                      className="w-16 h-16 rounded-lg object-cover bg-slate-900 shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                  )}

                  <div className="min-w-0 space-y-0.5">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                      {item.source} · {item.rank}
                    </span>
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white truncate pt-0.5">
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
                      Open Curated Dossier →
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
                    <span>Official Record</span>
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
