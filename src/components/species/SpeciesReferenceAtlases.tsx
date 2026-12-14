import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bird,
  BookOpen,
  Bug,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Fish,
  Footprints,
  Globe,
  Leaf,
  Microscope,
  Search,
  ShieldAlert,
  Turtle,
  Waves,
} from 'lucide-react';
import {
  AMPHIBIA_BIOLOGY_NOTES,
  AMPHIBIA_CONSERVATION_NOTE,
  AMPHIBIA_ORDERS,
  AMPHIBIA_STATS,
} from '../../data/amphibiaTaxonomy';
import {
  ARACHNIDA_CORE_RESOURCES,
  ARACHNIDA_DISCLAIMER,
  ARACHNIDA_ORDERS,
  ARACHNIDA_STATS_TABLE,
} from '../../data/arachnidaTaxonomy';
import {
  AVIAN_CORE_RESOURCES,
  AVIAN_GLOBAL_STATS,
  INATPICK_R_SNIPPET,
  getBirdLifeFactsheetUrl,
  getMacaulayLibrarySearchUrl,
} from '../../data/avianResources';
import {
  BIODUMPY_PYTHON_SNIPPET,
  FISHBASE_GLOBAL_STATS,
  FISH_CORE_RESOURCES,
  getFishBaseSummaryUrl,
  getIucnRedListSearchUrl,
} from '../../data/fishResources';
import {
  FUNGI_GLOBAL_STATS,
  FUNGI_GROUPS,
  TOTAL_FUNGI_TAXA,
} from '../../data/fungiTaxonomy';
import {
  INSECTS_GLOBAL_ESTIMATES,
  INSECT_CONFIRMED_ORDERS,
} from '../../data/insectsTaxonomy';
import {
  DAILY_LIFE_ANIMALS_CLASSIFICATION,
  MAMMALS_CORE_RESOURCES,
  MAMMALS_GLOBAL_STATS,
  MAMMAL_GROUPS,
  TOTAL_MAMMAL_EXTRACTED_TAXA,
} from '../../data/mammalsTaxonomy';
import {
  MARINE_ANIMALS_DISCLAIMER,
  MARINE_FISH_AND_COASTAL_TAXA,
  MARINE_FISH_ATTRIBUTION_NOTE,
  MARINE_INVERTEBRATE_PHYLA,
  MARINE_MAMMALS_GROUPS,
  MARINE_REPTILES_TAXA,
  TOTAL_MARINE_REFERENCE_SPECIES,
  type MarineNamedTaxon,
} from '../../data/marineAnimalsTaxonomy';
import {
  MICROORGANISM_DISCLAIMER,
  MICROORGANISM_GROUPS,
  TOTAL_MICROORGANISM_TAXA,
} from '../../data/microorganismsTaxonomy';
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
} from '../../data/plantsTaxonomy';
import { REPTILIA_ORDERS, TOTAL_REPTILIA_FAMILIES } from '../../data/reptiliaTaxonomy';
import type { SpeciesRecord } from '../../types/species';

export type AtlasTabId =
  | 'daily'
  | 'spices'
  | 'mammals'
  | 'reptilia'
  | 'amphibia'
  | 'birds'
  | 'fish'
  | 'insects'
  | 'arachnids'
  | 'marine'
  | 'plants'
  | 'fungi'
  | 'microbes';

interface SpeciesReferenceAtlasesProps {
  activeTab: AtlasTabId;
  onTabChange: (tab: AtlasTabId) => void;
  onFilterCategory: (category: string, collection?: string) => void;
  onRunLiveLookup: (term: string) => void;
  catalogItems: SpeciesRecord[];
  spiceDirectory: SpeciesRecord[];
  reptileDirectory: SpeciesRecord[];
  amphibianDirectory: SpeciesRecord[];
  birdDirectory: SpeciesRecord[];
  fishDirectory: SpeciesRecord[];
  microbeDirectory: SpeciesRecord[];
  fungiDirectory: SpeciesRecord[];
  marineDirectory: SpeciesRecord[];
  insectDirectory: SpeciesRecord[];
  arachnidDirectory: SpeciesRecord[];
  plantDirectory: SpeciesRecord[];
  mammalDirectory: SpeciesRecord[];
}

export const SpeciesReferenceAtlases: React.FC<SpeciesReferenceAtlasesProps> = ({
  activeTab,
  onTabChange,
  onFilterCategory,
  onRunLiveLookup,
  catalogItems,
  spiceDirectory,
  reptileDirectory,
  amphibianDirectory,
  birdDirectory,
  fishDirectory,
  microbeDirectory,
  fungiDirectory,
  marineDirectory,
  insectDirectory,
  arachnidDirectory,
  plantDirectory,
  mammalDirectory,
}) => {
  const [dailyAnimalsSearch, setDailyAnimalsSearch] = useState('');
  const [dailyClassFilter, setDailyClassFilter] = useState('All');
  const [spiceSearch, setSpiceSearch] = useState('');
  const [reptileOrderFilter, setReptileOrderFilter] = useState('all');
  const [reptileFamilySearch, setReptileFamilySearch] = useState('');
  const [birdBuilderCommon, setBirdBuilderCommon] = useState("Montagu's Harrier");
  const [birdBuilderScientific, setBirdBuilderScientific] = useState('Circus pygargus');
  const [showInatpickCode, setShowInatpickCode] = useState(false);
  const [fishLookupSci, setFishLookupSci] = useState('Thunnus albacares');
  const [showBiodumpyCode, setShowBiodumpyCode] = useState(false);
  const [microbeGroupFilter, setMicrobeGroupFilter] = useState('all');
  const [microbeSearch, setMicrobeSearch] = useState('');
  const [fungiGroupFilter, setFungiGroupFilter] = useState('all');
  const [fungiSearch, setFungiSearch] = useState('');
  const [marineSectionTab, setMarineSectionTab] = useState<'all' | 'mammals' | 'reptiles' | 'invertebrates' | 'fish'>('all');
  const [marineSearch, setMarineSearch] = useState('');
  const [plantSectionTab, setPlantSectionTab] = useState<'all' | 'faostat' | 'crops' | 'australian' | 'african'>('all');
  const [plantSearch, setPlantSearch] = useState('');
  const [mammalGroupFilter, setMammalGroupFilter] = useState('all');
  const [mammalSearch, setMammalSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const triggerLive = (term: string) => {
    document.getElementById('live-global-species-lookup')?.scrollIntoView({ behavior: 'smooth' });
    onRunLiveLookup(term);
  };

  const tabs: { id: AtlasTabId; label: string; badge: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'daily', label: 'Daily Animals', badge: String(DAILY_LIFE_ANIMALS_CLASSIFICATION.length), icon: BookOpen },
    { id: 'spices', label: 'Botanical Spices', badge: String(spiceDirectory.length || 41), icon: Leaf },
    { id: 'mammals', label: 'Mammals', badge: MAMMALS_GLOBAL_STATS.totalSpecies, icon: Globe },
    { id: 'reptilia', label: 'Reptilia', badge: `${TOTAL_REPTILIA_FAMILIES} Fam`, icon: Turtle },
    { id: 'amphibia', label: 'Amphibia', badge: '3 Orders', icon: Footprints },
    { id: 'birds', label: 'Birds', badge: AVIAN_GLOBAL_STATS.iocSpeciesCount, icon: Bird },
    { id: 'fish', label: 'Fish', badge: FISHBASE_GLOBAL_STATS.speciesCount, icon: Fish },
    { id: 'insects', label: 'Insects', badge: '~20M Est', icon: Bug },
    { id: 'arachnids', label: 'Arachnids', badge: 'WAC 2026', icon: ShieldAlert },
    { id: 'marine', label: 'Marine', badge: `${TOTAL_MARINE_REFERENCE_SPECIES}+9`, icon: Waves },
    { id: 'plants', label: 'Plants', badge: '360k+', icon: Leaf },
    { id: 'fungi', label: 'Fungi', badge: String(TOTAL_FUNGI_TAXA), icon: Leaf },
    { id: 'microbes', label: 'Microbes', badge: String(TOTAL_MICROORGANISM_TAXA), icon: Microscope },
  ];

  return (
    <section
      id="taxonomic-reference-atlases"
      className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4"
    >
      {/* Compact Header & Tab Switcher */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white">
              Taxonomic Encyclopedias &amp; Global Biodiversity Registries
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400">
              Select any taxonomic domain below to inspect verified family directories, everyday species guides, global population estimates, and external research portals.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Taxonomic Reference Atlases">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors ${
                  isActive
                    ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900 dark:border-sky-600 font-semibold shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
                <span className={`text-[10px] font-mono ${isActive ? 'text-sky-200 dark:text-sky-100' : 'text-slate-400'}`}>
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Atlas Panel */}
      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-4">
        {/* 1. DAILY COMMON ANIMALS */}
        {activeTab === 'daily' && (() => {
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
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    Daily Common Animals &amp; Their Correct Biological Classes ({DAILY_LIFE_ANIMALS_CLASSIFICATION.length})
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Direct mapping of everyday animals (Human, Lion, Dog, Cow, Horse, Cat, Kangaroo, Reptilia, Amphibia, Fish, Aves, Arachnida, Insecta, Marine invertebrates) to scientific taxonomy.
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={dailyAnimalsSearch}
                    onChange={(e) => setDailyAnimalsSearch(e.target.value)}
                    placeholder="Find Human, Lion, Cow, Spider…"
                    aria-label="Search daily animals table"
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setDailyClassFilter('All')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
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
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                      dailyClassFilter === cat
                        ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase text-slate-500 bg-slate-50 dark:bg-slate-950">
                      <th className="py-2 px-3">Daily Animal</th>
                      <th className="py-2 px-3">Biological Class</th>
                      <th className="py-2 px-3">Scientific Classification &amp; Key Traits</th>
                      <th className="py-2 px-3 text-right">Explore</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                    {filteredRows.map((row) => (
                      <tr key={row.dailyName} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2 px-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{row.dailyName}</td>
                        <td className="py-2 px-3 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              onFilterCategory(row.speciesCategory);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20 font-mono text-[11px] font-semibold hover:bg-sky-500/20"
                          >
                            {row.belongsToClass}
                          </button>
                        </td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-300">{row.notes}</td>
                        <td className="py-2 px-3 text-right whitespace-nowrap">
                          {row.curatedSlug ? (
                            <Link
                              to={`/species/${row.curatedSlug}`}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[11px] font-mono font-semibold hover:bg-sky-500/20"
                            >
                              <span>Inspect</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={() => triggerLive(row.liveLookupTerm || row.dailyName)}
                              className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold hover:bg-emerald-500/20"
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

        {/* 2. BOTANICAL SPICES (41) */}
        {activeTab === 'spices' && (() => {
          const q = spiceSearch.trim().toLowerCase();
          const filteredSpices = spiceDirectory.filter(
            (sp) =>
              !q ||
              sp.commonName.toLowerCase().includes(q) ||
              sp.scientificName.toLowerCase().includes(q) ||
              sp.taxonomy.family.toLowerCase().includes(q),
          );
          return (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    Common Spices &amp; Scientific Names ({spiceDirectory.length || 41} Curated Taxa — Spices Board of India &amp; FAO/WHO Codex)
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    All {spiceDirectory.length || 41} culinary and botanical spice species managed in the catalog are browsable below or as cards in the grid above.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="search"
                    value={spiceSearch}
                    onChange={(e) => setSpiceSearch(e.target.value)}
                    placeholder="Filter spices or binomial…"
                    aria-label="Filter spices reference"
                    className="w-48 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      onFilterCategory('Plants', 'spice');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500"
                  >
                    Show All {spiceDirectory.length || 41} Spice Cards ↑
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse data-table text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950">
                    <tr>
                      <th>Common Name</th>
                      <th>Scientific Name</th>
                      <th className="hidden sm:table-cell">Family</th>
                      <th className="text-right">Dossier</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {filteredSpices.map((sp) => (
                      <tr key={sp.slug} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="font-semibold text-slate-900 dark:text-white">{sp.commonName}</td>
                        <td className="font-mono italic text-sky-700 dark:text-sky-300">{sp.scientificName}</td>
                        <td className="hidden sm:table-cell font-mono text-slate-500">{sp.taxonomy.family}</td>
                        <td className="text-right">
                          <Link
                            to={`/species/${sp.slug}`}
                            className="inline-flex items-center gap-1 font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap"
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
            </div>
          );
        })()}

        {/* 3. MAMMALS (6,836 MDD) */}
        {activeTab === 'mammals' && (() => {
          const mammalPool = [...mammalDirectory, ...marineDirectory, ...catalogItems];
          const needle = mammalSearch.trim().toLowerCase();
          return (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    Class Mammalia — Global Mammal Census ({MAMMALS_GLOBAL_STATS.totalSpecies} Species, {MAMMALS_GLOBAL_STATS.snapshotDate})
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{MAMMALS_GLOBAL_STATS.disclaimer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('Mammals');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-500"
                >
                  Filter Cards to Mammals ({mammalDirectory.length || 21}) ↑
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
                  <p className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">MDD Total (Sept 2025)</p>
                  <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.totalSpecies}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
                  <p className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">Extant Species</p>
                  <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.extantSpecies}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
                  <p className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">Wild Extant</p>
                  <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.wildExtantSpecies}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
                  <p className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-400">Recently Extinct</p>
                  <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{MAMMALS_GLOBAL_STATS.recentlyExtinct}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMammalGroupFilter('all')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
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
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                        mammalGroupFilter === grp.id
                          ? 'bg-rose-600 text-white border-rose-600 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {grp.label.split(' (')[0]} ({grp.entries.length})
                    </button>
                  ))}
                </div>
                <input
                  type="search"
                  value={mammalSearch}
                  onChange={(e) => setMammalSearch(e.target.value)}
                  placeholder="Filter primates, rodents, carnivores…"
                  aria-label="Filter mammal taxonomy reference"
                  className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:border-rose-500"
                />
              </div>

              <div className="space-y-3">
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
                    <div key={grp.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{grp.label}</h4>
                        <span className="text-[11px] font-mono text-rose-700 dark:text-rose-300">{visible.length} taxa</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                        {visible.map((item) => {
                          const match = mammalPool.find((sp) => sp.scientificName.toLowerCase() === item.scientificName.toLowerCase());
                          return (
                            <div
                              key={item.scientificName}
                              className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.commonName}</p>
                                <p className="text-[10px] font-mono italic text-slate-500 truncate">{item.scientificName}</p>
                              </div>
                              {match ? (
                                <Link
                                  to={`/species/${match.slug}`}
                                  className="shrink-0 inline-flex items-center gap-0.5 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/20"
                                >
                                  <span>Inspect</span>
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => triggerLive(item.scientificName)}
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {MAMMALS_CORE_RESOURCES.map((res) => (
                  <div key={res.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 flex flex-col justify-between gap-2">
                    <div className="space-y-1">
                      <span className="inline-block px-2 py-0.5 rounded bg-rose-500/10 text-rose-700 dark:text-rose-300 text-[10px] font-mono font-semibold">
                        {res.role}
                      </span>
                      <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{res.title}</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">{res.description}</p>
                      <p className="text-[10px] font-mono text-slate-500 break-all">{res.url}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a href={res.url} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-sky-600 text-white text-[11px] font-semibold">
                        <span>Open Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(res.id, res.url)}
                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono"
                      >
                        {copiedId === res.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === res.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* 4. REPTILIA (68 FAMILIES) */}
        {activeTab === 'reptilia' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Reptilia — {REPTILIA_ORDERS.length} Living Orders ({TOTAL_REPTILIA_FAMILIES} Families)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Testudines, Crocodilia, Squamata, and Rhynchocephalia across all 68 living families.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onFilterCategory('Reptiles');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-semibold hover:bg-amber-500"
              >
                Filter Cards to Reptiles ({reptileDirectory.length || 12}) ↑
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setReptileOrderFilter('all')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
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
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                      reptileOrderFilter === ord.id
                        ? 'bg-amber-600 text-white border-amber-600 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {ord.number}. {ord.order} ({ord.families.length})
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={reptileFamilySearch}
                onChange={(e) => setReptileFamilySearch(e.target.value)}
                placeholder="Filter 68 families…"
                aria-label="Filter reptile families"
                className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-3">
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
                  <div key={ord.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                        {ord.number}. {ord.label} — {ord.commonName}
                      </h4>
                      <span className="text-[11px] font-mono text-amber-700 dark:text-amber-300">{visibleFamilies.length} families</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                      {visibleFamilies.map((fam) => {
                        const match = [...reptileDirectory, ...catalogItems].find(
                          (sp) => sp.taxonomy.family.toLowerCase() === fam.family.toLowerCase(),
                        );
                        return (
                          <div
                            key={fam.family}
                            className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="font-mono text-xs font-bold text-slate-900 dark:text-white truncate">{fam.family}</p>
                              <p className="text-[10px] text-slate-500 truncate">{fam.commonGroup}</p>
                            </div>
                            {match ? (
                              <Link
                                to={`/species/${match.slug}`}
                                className="shrink-0 inline-flex items-center gap-0.5 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/20"
                              >
                                <span className="max-w-[76px] truncate">{match.commonName}</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            ) : (
                              <button
                                type="button"
                                onClick={() => triggerLive(fam.family)}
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
          </div>
        )}

        {/* 5. AMPHIBIA (3 ORDERS) */}
        {activeTab === 'amphibia' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Class Amphibia — 3 Living Orders ({AMPHIBIA_STATS.approxTotal} Species · AmphibiaWeb {AMPHIBIA_STATS.amphibiaWebMid2026})
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {AMPHIBIA_STATS.anuraCount} frogs &amp; toads · {AMPHIBIA_STATS.caudataCount} salamanders &amp; newts · {AMPHIBIA_STATS.gymnophionaCount} caecilians
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onFilterCategory('Amphibians');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-semibold hover:bg-cyan-500"
              >
                Filter Cards to Amphibians ({amphibianDirectory.length || 9}) ↑
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse data-table text-xs">
                <thead className="bg-slate-50 dark:bg-slate-950">
                  <tr>
                    <th>Order</th>
                    <th>Common Name</th>
                    <th>Species</th>
                    <th>Defining Traits</th>
                    <th>Curated Representatives</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {AMPHIBIA_ORDERS.map((ord) => {
                    const orderKey = ord.searchOrder.toLowerCase();
                    const matches = amphibianDirectory.filter((sp) => sp.taxonomy.order.toLowerCase().includes(orderKey));
                    return (
                      <tr key={ord.id} className="align-top">
                        <td className="font-mono font-bold text-slate-900 dark:text-white whitespace-nowrap">{ord.order}</td>
                        <td className="font-medium whitespace-nowrap">{ord.commonName}</td>
                        <td className="font-mono text-cyan-700 dark:text-cyan-300 font-semibold whitespace-nowrap">{ord.speciesCount}</td>
                        <td className="min-w-[200px]">
                          {ord.definingTraits}
                          <p className="text-[10px] font-mono text-slate-500 mt-1">Examples: {ord.examples.join(', ')}</p>
                        </td>
                        <td>
                          <div className="flex flex-wrap gap-1">
                            {matches.map((sp) => (
                              <Link
                                key={sp.slug}
                                to={`/species/${sp.slug}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold hover:bg-sky-500/20"
                              >
                                <span>{sp.commonName}</span>
                                <ArrowRight className="w-2.5 h-2.5" />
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl p-3 bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <h4 className="text-xs font-mono font-bold uppercase text-cyan-700 dark:text-cyan-300">Amphibian Biology &amp; Ecology</h4>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {AMPHIBIA_BIOLOGY_NOTES.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl p-3 bg-rose-500/5 border border-rose-500/20 space-y-1.5">
                <h4 className="text-xs font-mono font-bold uppercase text-rose-700 dark:text-rose-300 inline-flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Global Conservation Alert</span>
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300">{AMPHIBIA_CONSERVATION_NOTE}</p>
                <p className="text-xs font-mono text-slate-600 dark:text-slate-400">{AMPHIBIA_STATS.milestoneNote}</p>
              </div>
            </div>
          </div>
        )}

        {/* 6. BIRDS (11,227 IOC v15.2) */}
        {activeTab === 'birds' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Global Birds Portal — {AVIAN_GLOBAL_STATS.iocSpeciesCount} Species (IOC {AVIAN_GLOBAL_STATS.iocVersion} &amp; BirdNET+ {AVIAN_GLOBAL_STATS.birdNetSpeciesCount})
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Access authoritative avian checklists, Macaulay Library media, BirdLife DataZone factsheets, and open-licensed iNaturalist scripts.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onFilterCategory('Birds');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-500"
              >
                Filter Cards to Birds ({birdDirectory.length || 8}) ↑
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {AVIAN_CORE_RESOURCES.map((res) => (
                <div key={res.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                        {res.number}. {res.title}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300">{res.badge}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{res.description}</p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono">
                    <a href={res.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 font-semibold hover:underline">
                      <span>{res.actionLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button type="button" onClick={() => handleCopy(res.id, res.url)} className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:hover:text-white">
                      {copiedId === res.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === res.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-sky-500/5 border border-sky-500/20 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold uppercase text-sky-700 dark:text-sky-300">
                  Direct BirdLife DataZone &amp; Macaulay Library Builder
                </span>
                <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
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
                      className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    >
                      {ex.s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input type="text" value={birdBuilderCommon} onChange={(e) => setBirdBuilderCommon(e.target.value)} aria-label="Bird common name" className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs" />
                <input type="text" value={birdBuilderScientific} onChange={(e) => setBirdBuilderScientific(e.target.value)} aria-label="Bird scientific name" className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs italic font-mono" />
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <a href={getBirdLifeFactsheetUrl(birdBuilderCommon, birdBuilderScientific)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-600/15 text-amber-800 dark:text-amber-300 font-semibold">
                  <span>Open BirdLife Factsheet</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href={getMacaulayLibrarySearchUrl(birdBuilderScientific || birdBuilderCommon)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 font-semibold">
                  <span>Search Macaulay Media</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button type="button" onClick={() => triggerLive(birdBuilderScientific || birdBuilderCommon)} className="px-2.5 py-1.5 rounded-lg bg-sky-600 text-white font-semibold">
                  Query Live
                </button>
                <button type="button" onClick={() => setShowInatpickCode((p) => !p)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{showInatpickCode ? 'Hide R Script' : 'Show R Script (inatpick)'}</span>
                </button>
              </div>
              {showInatpickCode && (
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Batch iNaturalist Bird Photo Script (R / inatpick)</span>
                    <button type="button" onClick={() => handleCopy('inatpick', INATPICK_R_SNIPPET)} className="text-sky-400 hover:underline">
                      {copiedId === 'inatpick' ? 'Copied' : 'Copy Code'}
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-slate-200 overflow-x-auto">{INATPICK_R_SNIPPET}</pre>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 7. FISH (36,761 FISHBASE) */}
        {activeTab === 'fish' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Global Fish Portal — {FISHBASE_GLOBAL_STATS.speciesCount} Species (FishBase {FISHBASE_GLOBAL_STATS.asOf}, UN Ocean Assessment)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {FISHBASE_GLOBAL_STATS.generaCount} genera · {FISHBASE_GLOBAL_STATS.familiesCount} families · {FISHBASE_GLOBAL_STATS.imagesCount} images · {FISHBASE_GLOBAL_STATS.commonNamesCount} common names
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onFilterCategory('Fish');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-500"
              >
                Filter Cards to Fish ({fishDirectory.length || 9}) ↑
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-center font-mono">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-sm font-bold text-teal-700 dark:text-teal-300 block">{FISHBASE_GLOBAL_STATS.speciesCount}</span>
                <span className="text-[10px] text-slate-500">FishBase Species (2026)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-sm font-bold text-sky-700 dark:text-sky-300 block">{FISHBASE_GLOBAL_STATS.marineTeleostPct} ({FISHBASE_GLOBAL_STATS.marineTeleostCount})</span>
                <span className="text-[10px] text-slate-500">Marine Teleosts</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-sm font-bold text-amber-700 dark:text-amber-300 block">{FISHBASE_GLOBAL_STATS.marineElasmobranchPct} ({FISHBASE_GLOBAL_STATS.marineElasmobranchCount})</span>
                <span className="text-[10px] text-slate-500">Sharks &amp; Rays</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300 block">{FISHBASE_GLOBAL_STATS.imagesCount}</span>
                <span className="text-[10px] text-slate-500">Images · {FISHBASE_GLOBAL_STATS.languagesCount} Langs</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {FISH_CORE_RESOURCES.map((res) => (
                <div key={res.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{res.number}. {res.title}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/10 text-teal-700 dark:text-teal-300">{res.badge}</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{res.description}</p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono">
                    <a href={res.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-teal-600 dark:text-teal-400 font-semibold hover:underline">
                      <span>{res.actionLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button type="button" onClick={() => handleCopy(res.id, res.url)} className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:hover:text-white">
                      {copiedId === res.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === res.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-teal-500/5 border border-teal-500/20 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold uppercase text-teal-700 dark:text-teal-300">Direct FishBase &amp; IUCN Lookup</span>
                <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                  {['Thunnus albacares', 'Sardinops sagax', 'Gadus morhua', 'Latimeria chalumnae'].map((sci) => (
                    <button key={sci} type="button" onClick={() => setFishLookupSci(sci)} className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      {sci}
                    </button>
                  ))}
                </div>
              </div>
              <input type="text" value={fishLookupSci} onChange={(e) => setFishLookupSci(e.target.value)} aria-label="Fish scientific name" className="w-full sm:max-w-md px-3 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs italic font-mono" />
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <a href={getFishBaseSummaryUrl(fishLookupSci)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-600/15 text-teal-800 dark:text-teal-300 font-semibold">
                  <span>Open FishBase Summary</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href={getIucnRedListSearchUrl(fishLookupSci)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-600/15 text-rose-800 dark:text-rose-300 font-semibold">
                  <span>Check IUCN Red List</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button type="button" onClick={() => triggerLive(fishLookupSci)} className="px-2.5 py-1.5 rounded-lg bg-sky-600 text-white font-semibold">Query Live</button>
                <button type="button" onClick={() => setShowBiodumpyCode((p) => !p)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{showBiodumpyCode ? 'Hide Python Script' : 'Show Python (biodumpy)'}</span>
                </button>
              </div>
              {showBiodumpyCode && (
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Batch GBIF Fish Distribution (Python / biodumpy)</span>
                    <button type="button" onClick={() => handleCopy('biodumpy', BIODUMPY_PYTHON_SNIPPET)} className="text-teal-400 hover:underline">
                      {copiedId === 'biodumpy' ? 'Copied' : 'Copy Code'}
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-slate-200 overflow-x-auto">{BIODUMPY_PYTHON_SNIPPET}</pre>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 8. INSECTS (~20M EST.) */}
        {activeTab === 'insects' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  {INSECTS_GLOBAL_ESTIMATES.gbifBackbone} — 2026 PNAS &amp; Nature Global Estimates
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">{INSECTS_GLOBAL_ESTIMATES.disclaimer}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onFilterCategory('Insects');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-lg bg-lime-600 text-white text-xs font-semibold hover:bg-lime-500"
              >
                Filter Cards to Insects ({insectDirectory.length || 7}) ↑
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40">
                <p className="text-[10px] font-mono uppercase text-lime-700 dark:text-lime-400 font-semibold">Described Species</p>
                <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{INSECTS_GLOBAL_ESTIMATES.describedSpecies}</p>
                <p className="text-[10px] text-slate-600 dark:text-slate-400">{INSECTS_GLOBAL_ESTIMATES.describedShare}</p>
              </div>
              <div className="p-3 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40">
                <p className="text-[10px] font-mono uppercase text-lime-700 dark:text-lime-400 font-semibold">PNAS 2026 Barcoding</p>
                <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{INSECTS_GLOBAL_ESTIMATES.pnasMetrics.extrapolatedRange}</p>
                <p className="text-[10px] text-slate-600 dark:text-slate-400">Median {INSECTS_GLOBAL_ESTIMATES.pnasMetrics.medianEstimate} ({INSECTS_GLOBAL_ESTIMATES.pnasMetrics.barcodedSpecimens} Guanacaste)</p>
              </div>
              <div className="p-3 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40">
                <p className="text-[10px] font-mono uppercase text-lime-700 dark:text-lime-400 font-semibold">Nature 2026 Editorial</p>
                <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{INSECTS_GLOBAL_ESTIMATES.natureMetrics.recentAverage}</p>
                <p className="text-[10px] text-slate-600 dark:text-slate-400">Range {INSECTS_GLOBAL_ESTIMATES.natureMetrics.broadRange} ({INSECTS_GLOBAL_ESTIMATES.natureMetrics.confidenceBounds})</p>
              </div>
              <div className="p-3 rounded-xl bg-lime-50/70 dark:bg-lime-950/20 border border-lime-200/80 dark:border-lime-800/40">
                <p className="text-[10px] font-mono uppercase text-lime-700 dark:text-lime-400 font-semibold">Prior Consensus</p>
                <p className="font-mono font-bold text-base text-slate-900 dark:text-white">{INSECTS_GLOBAL_ESTIMATES.pnasMetrics.priorConsensus}</p>
                <p className="text-[10px] text-slate-600 dark:text-slate-400">Approaching {INSECTS_GLOBAL_ESTIMATES.pnasMetrics.upperStatisticalBound}</p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-3 text-xs text-slate-600 dark:text-slate-300 space-y-1">
              <p>{INSECTS_GLOBAL_ESTIMATES.pnasStudySummary}</p>
              <p>{INSECTS_GLOBAL_ESTIMATES.natureEditorialSummary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {INSECT_CONFIRMED_ORDERS.map((ord) => (
                <div key={ord.order} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2">
                  <div>
                    <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {ord.order} <span className="text-[11px] font-normal text-slate-500">({ord.commonGroups})</span>
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{ord.evidenceSummary}</p>
                  </div>
                  <div className="space-y-1.5">
                    {ord.referenceTaxa.map((tax) => (
                      <div key={tax.name} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-mono italic font-semibold text-slate-900 dark:text-white truncate">{tax.name}</p>
                          <p className="text-[10px] text-slate-500 truncate">{tax.roleOrSource}</p>
                        </div>
                        {tax.curatedSlug ? (
                          <Link to={`/species/${tax.curatedSlug}`} className="shrink-0 inline-flex items-center gap-0.5 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold">
                            <span>Inspect</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        ) : (
                          <button type="button" onClick={() => triggerLive(tax.liveLookupTerm || tax.name)} className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold">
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

        {/* 9. ARACHNIDS (WAC 2026) */}
        {activeTab === 'arachnids' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Class Arachnida — World Arachnid Catalog (WAC 2026), 8 Orders &amp; Portals
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">{ARACHNIDA_DISCLAIMER}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onFilterCategory('Arachnids');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-semibold hover:bg-orange-500"
              >
                Filter Cards to Arachnids ({arachnidDirectory.length || 8}) ↑
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase text-slate-500 bg-slate-50 dark:bg-slate-950">
                    <th className="py-2 px-3">Statistical Source</th>
                    <th className="py-2 px-3">Count</th>
                    <th className="py-2 px-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                  {ARACHNIDA_STATS_TABLE.map((row) => (
                    <tr key={row.source}>
                      <td className="py-2 px-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{row.source}</td>
                      <td className="py-2 px-3 font-mono text-orange-700 dark:text-orange-300">{row.countSummary}</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
              {ARACHNIDA_ORDERS.map((ord) => (
                <div key={ord.order} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono font-bold text-slate-900 dark:text-white">{ord.order}</div>
                    <div className="text-[11px] font-semibold text-orange-700 dark:text-orange-300">{ord.commonName}</div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{ord.characteristics}</p>
                  </div>
                  {ord.curatedSlug ? (
                    <Link to={`/species/${ord.curatedSlug}`} className="inline-flex items-center justify-end gap-1 text-[10px] font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline">
                      <span>Inspect Dossier</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {ARACHNIDA_CORE_RESOURCES.map((res) => (
                <div key={res.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 flex flex-col justify-between gap-2">
                  <div className="space-y-1">
                    <span className="inline-block px-2 py-0.5 rounded bg-orange-500/10 text-orange-700 dark:text-orange-300 text-[10px] font-mono font-semibold">{res.role}</span>
                    <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{res.title}</h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">{res.description}</p>
                    <p className="text-[10px] font-mono text-slate-500 break-all">{res.url}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a href={res.url} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-sky-600 text-white text-[11px] font-semibold">
                      <span>Open Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button type="button" onClick={() => handleCopy(res.id, res.url)} className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono">
                      {copiedId === res.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === res.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 10. MARINE ANIMALS */}
        {activeTab === 'marine' && (() => {
          const CURATED_MARINE_SLUG_FALLBACKS: Record<string, string> = {
            'balaenoptera musculus': 'blue-whale',
            'chelonia mydas': 'green-sea-turtle',
            'crocodylus porosus': 'saltwater-crocodile',
            'dermochelys coriacea': 'leatherback-sea-turtle',
            'octopus vulgaris': 'common-octopus',
          };
          const marinePool = [...marineDirectory, ...reptileDirectory, ...fishDirectory, ...catalogItems];
          const needle = marineSearch.trim().toLowerCase();
          const filterTaxon = (t: MarineNamedTaxon) =>
            !needle ||
            t.commonName.toLowerCase().includes(needle) ||
            t.scientificName.toLowerCase().includes(needle) ||
            t.subgroup.toLowerCase().includes(needle);
          const renderAction = (sci: string) => {
            const match = marinePool.find((sp) => sp.scientificName.toLowerCase() === sci.toLowerCase());
            const slug = match?.slug || CURATED_MARINE_SLUG_FALLBACKS[sci.toLowerCase()];
            return slug ? (
              <Link to={`/species/${slug}`} className="shrink-0 inline-flex items-center gap-0.5 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold">
                <span>Inspect</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            ) : (
              <button type="button" onClick={() => triggerLive(sci)} className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold">
                Lookup Live
              </button>
            );
          };

          return (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    Marine Animals Taxonomic Framework ({TOTAL_MARINE_REFERENCE_SPECIES} Named Taxa + 9 Invertebrate Phyla)
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{MARINE_ANIMALS_DISCLAIMER}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('Marine Animals');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500"
                >
                  Filter Cards to Marine ({marineDirectory.length || 19}) ↑
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'All Marine Sections' },
                    { id: 'mammals', label: 'Marine Mammals (24)' },
                    { id: 'reptiles', label: 'Marine Reptiles (10)' },
                    { id: 'invertebrates', label: 'Invertebrates (9 Phyla)' },
                    { id: 'fish', label: 'Fish & Mollusks (10)' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMarineSectionTab(tab.id as typeof marineSectionTab)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                        marineSectionTab === tab.id
                          ? 'bg-blue-600 text-white border-blue-600 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <input
                  type="search"
                  value={marineSearch}
                  onChange={(e) => setMarineSearch(e.target.value)}
                  placeholder="Filter whales, sea turtles, phyla…"
                  aria-label="Filter marine animals framework"
                  className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:border-blue-500"
                />
              </div>

              {(marineSectionTab === 'all' || marineSectionTab === 'mammals') &&
                MARINE_MAMMALS_GROUPS.map((grp) => {
                  const items = grp.entries.filter(filterTaxon);
                  if (items.length === 0) return null;
                  return (
                    <div key={grp.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2">
                      <h4 className="text-xs font-mono font-bold uppercase text-blue-700 dark:text-blue-400">
                        {grp.label} ({items.length})
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                        {items.map((item) => (
                          <div key={item.scientificName} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.commonName}</p>
                              <p className="text-[10px] font-mono italic text-slate-500 truncate">{item.scientificName}</p>
                            </div>
                            {renderAction(item.scientificName)}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}

              {(marineSectionTab === 'all' || marineSectionTab === 'reptiles') && (() => {
                const items = MARINE_REPTILES_TAXA.filter(filterTaxon);
                if (items.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2">
                    <h4 className="text-xs font-mono font-bold uppercase text-blue-700 dark:text-blue-400">
                      Marine Reptiles — 7 Sea Turtles (UN Atlas) + 3 Marine Reptiles ({items.length})
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {items.map((item) => (
                        <div key={item.scientificName} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.commonName}</p>
                            <p className="text-[10px] font-mono italic text-slate-500 truncate">{item.scientificName}</p>
                          </div>
                          {renderAction(item.scientificName)}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {(marineSectionTab === 'all' || marineSectionTab === 'invertebrates') && (() => {
                const phyla = MARINE_INVERTEBRATE_PHYLA.filter(
                  (p) => !needle || p.phylum.toLowerCase().includes(needle) || p.representativeTaxa.toLowerCase().includes(needle),
                );
                if (phyla.length === 0) return null;
                return (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase text-slate-500 bg-slate-50 dark:bg-slate-950">
                          <th className="py-2 px-3">Phylum</th>
                          <th className="py-2 px-3">Representative Taxa</th>
                          <th className="py-2 px-3">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                        {phyla.map((row) => (
                          <tr key={row.phylum}>
                            <td className="py-1.5 px-3 font-mono font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.phylum}</td>
                            <td className="py-1.5 px-3">{row.representativeTaxa}</td>
                            <td className="py-1.5 px-3 text-slate-600 dark:text-slate-400">{row.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()}

              {(marineSectionTab === 'all' || marineSectionTab === 'fish') && (() => {
                const items = MARINE_FISH_AND_COASTAL_TAXA.filter(filterTaxon);
                if (items.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-xs font-mono font-bold uppercase text-blue-700 dark:text-blue-400">
                        Marine Fish &amp; Coastal Mollusks ({items.length})
                      </h4>
                      <span className="text-[10px] text-slate-500">{MARINE_FISH_ATTRIBUTION_NOTE}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                      {items.map((item) => (
                        <div key={item.scientificName} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.commonName}</p>
                            <p className="text-[10px] font-mono italic text-slate-500 truncate">{item.scientificName}</p>
                          </div>
                          {renderAction(item.scientificName)}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          );
        })()}

        {/* 11. PLANTS (360k+ / POWO) */}
        {activeTab === 'plants' && (() => {
          const plantPool = [...plantDirectory, ...spiceDirectory, ...catalogItems];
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
            return match ? (
              <Link to={`/species/${match.slug}`} className="shrink-0 inline-flex items-center gap-0.5 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold">
                <span>Inspect</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => triggerLive(sci.replace(/\s+spp\.|\s+var\.\s+italica/gi, '') || common || sci)}
                className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold"
              >
                Lookup Live
              </button>
            );
          };

          return (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    Kingdom Plantae — Global Diversity (360,745+ Species) &amp; {TOTAL_PLANT_NAMED_TAXA} Reference Taxa
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{PLANTS_DISCLAIMER}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('Plants');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3 py-1.5 rounded-lg bg-green-600 text-white text-xs font-semibold hover:bg-green-500"
                >
                  Filter Cards to Plants ({plantDirectory.length || 49}) ↑
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono uppercase text-slate-500 bg-slate-50 dark:bg-slate-950">
                      <th className="py-2 px-3">Source</th>
                      <th className="py-2 px-3">Count</th>
                      <th className="py-2 px-3">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                    {PLANTS_STATS_TABLE.map((row) => (
                      <tr key={row.source}>
                        <td className="py-2 px-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{row.source}</td>
                        <td className="py-2 px-3 font-mono text-green-700 dark:text-green-300">{row.count}</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 p-2 rounded-lg border border-slate-200 dark:border-slate-800">
                {PLANTS_DISCREPANCY_NOTE}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'All Plant Sets' },
                    { id: 'faostat', label: `FAOSTAT 2024 (${PLANTS_FAO_TOP_CROPS.length})` },
                    { id: 'crops', label: `Crops (${PLANTS_VEGETABLE_GRAIN_CROPS.length})` },
                    { id: 'australian', label: `Australian Natives (${PLANTS_AUSTRALIAN_NATIVES.length})` },
                    { id: 'african', label: `Tropical African (${PLANTS_TROPICAL_AFRICAN.length})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPlantSectionTab(tab.id as typeof plantSectionTab)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                        plantSectionTab === tab.id
                          ? 'bg-green-600 text-white border-green-600 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <input
                  type="search"
                  value={plantSearch}
                  onChange={(e) => setPlantSearch(e.target.value)}
                  placeholder="Filter crops, Pisonia, Klainedoxa…"
                  aria-label="Filter plant species reference"
                  className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:border-green-500"
                />
              </div>

              {(plantSectionTab === 'all' || plantSectionTab === 'faostat') && (() => {
                const crops = PLANTS_FAO_TOP_CROPS.filter((c) => !needle || c.toLowerCase().includes(needle));
                if (crops.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2">
                    <h4 className="text-xs font-mono font-bold uppercase text-green-700 dark:text-green-400">
                      FAOSTAT 2024 Major Global Crops ({crops.length})
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {crops.map((crop, idx) => (
                        <button
                          key={crop}
                          type="button"
                          onClick={() => triggerLive(crop === 'Pepper (Piper)' ? 'Piper nigrum' : crop)}
                          className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] hover:border-green-500/40"
                        >
                          <span className="font-mono text-[10px] text-slate-400 mr-1">#{idx + 1}</span>
                          {crop}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {[
                { id: 'crops', title: 'Vegetable & Grain Binomials', items: PLANTS_VEGETABLE_GRAIN_CROPS },
                { id: 'australian', title: 'Australian Native Flora (Nyctaginaceae & Lythraceae)', items: PLANTS_AUSTRALIAN_NATIVES },
                { id: 'african', title: 'Tropical African Flora (Smithsonian & Tropicos)', items: PLANTS_TROPICAL_AFRICAN },
              ]
                .filter((blk) => plantSectionTab === 'all' || plantSectionTab === blk.id)
                .map((blk) => {
                  const visible = blk.items.filter(filterPlantTaxon);
                  if (visible.length === 0) return null;
                  return (
                    <div key={blk.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2">
                      <h4 className="text-xs font-mono font-bold uppercase text-green-700 dark:text-green-400">
                        {blk.title} ({visible.length})
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                        {visible.map((item) => (
                          <div key={`${item.commonName || ''}-${item.scientificName}`} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{item.commonName || item.scientificName}</p>
                              <p className="text-[10px] font-mono italic text-slate-500 truncate">{item.scientificName}</p>
                            </div>
                            {renderPlantAction(item.scientificName, item.commonName)}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {PLANTS_CORE_RESOURCES.map((res) => (
                  <div key={res.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 flex flex-col justify-between gap-2">
                    <div className="space-y-1">
                      <span className="inline-block px-2 py-0.5 rounded bg-green-500/10 text-green-700 dark:text-green-300 text-[10px] font-mono font-semibold">{res.role}</span>
                      <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{res.title}</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">{res.description}</p>
                      <p className="text-[10px] font-mono text-slate-500 break-all">{res.url}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a href={res.url} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 dark:bg-sky-600 text-white text-[11px] font-semibold">
                        <span>Open Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <button type="button" onClick={() => handleCopy(res.id, res.url)} className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono">
                        {copiedId === res.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === res.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* 12. FUNGI (2024 OUTLINE) */}
        {activeTab === 'fungi' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Kingdom Fungi — {FUNGI_GLOBAL_STATS.outlineTitle} ({TOTAL_FUNGI_TAXA} Categorized Taxa)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {FUNGI_GLOBAL_STATS.phyla} phyla, {FUNGI_GLOBAL_STATS.classes} classes, {FUNGI_GLOBAL_STATS.families} families, {FUNGI_GLOBAL_STATS.genera} genera, {FUNGI_GLOBAL_STATS.speciesEstimateA}–{FUNGI_GLOBAL_STATS.speciesEstimateB} species ({FUNGI_GLOBAL_STATS.topTwoShare} in Ascomycota &amp; Basidiomycota).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onFilterCategory('Fungi');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-semibold hover:bg-amber-500"
              >
                Filter Cards to Fungi ({fungiDirectory.length || 9}) ↑
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setFungiGroupFilter('all')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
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
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                      fungiGroupFilter === grp.id
                        ? 'bg-amber-600 text-white border-amber-600 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {grp.label.split(' (')[0]} ({grp.entries.length})
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={fungiSearch}
                onChange={(e) => setFungiSearch(e.target.value)}
                placeholder="Filter mushrooms, lichens, rusts…"
                aria-label="Filter fungi index"
                className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-3">
              {FUNGI_GROUPS.filter((g) => fungiGroupFilter === 'all' || g.id === fungiGroupFilter).map((grp) => {
                const needle = fungiSearch.trim().toLowerCase();
                const visible = grp.entries.filter(
                  (item) =>
                    !needle ||
                    item.scientificName.toLowerCase().includes(needle) ||
                    item.commonOrNote.toLowerCase().includes(needle),
                );
                if (visible.length === 0) return null;
                return (
                  <div key={grp.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{grp.label}</h4>
                      <span className="text-[11px] font-mono text-amber-700 dark:text-amber-300">{visible.length} taxa</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                      {visible.map((item) => {
                        const sciLower = item.scientificName.toLowerCase();
                        const genusPrefix = sciLower.endsWith(' (genus)') ? sciLower.replace(' (genus)', ' ') : null;
                        const match = [...fungiDirectory, ...catalogItems].find((sp) => {
                          const s = sp.scientificName.toLowerCase();
                          return s === sciLower || (genusPrefix ? s.startsWith(genusPrefix) : false);
                        });
                        return (
                          <div key={item.scientificName} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-mono italic font-semibold text-slate-900 dark:text-white truncate">{item.scientificName}</p>
                              <p className="text-[10px] text-slate-500 truncate">{item.commonOrNote !== '—' ? item.commonOrNote : item.phylumHint}</p>
                            </div>
                            {match ? (
                              <Link to={`/species/${match.slug}`} className="shrink-0 inline-flex items-center gap-0.5 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold">
                                <span>Inspect</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            ) : (
                              <button type="button" onClick={() => triggerLive(item.scientificName.replace(/\s*\(genus\)|\s+sp\./gi, ''))} className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold">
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

        {/* 13. MICROORGANISMS (48 TAXA) */}
        {activeTab === 'microbes' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Microorganisms Index — {TOTAL_MICROORGANISM_TAXA} Reference Taxa (Bacteria, Archaea, Protozoa, Fungi &amp; Algae)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">{MICROORGANISM_DISCLAIMER}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onFilterCategory('Microorganisms');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500"
              >
                Filter Cards to Microorganisms ({microbeDirectory.length || 9}) ↑
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setMicrobeGroupFilter('all')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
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
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
                      microbeGroupFilter === grp.id
                        ? 'bg-indigo-600 text-white border-indigo-600 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {grp.label} ({grp.entries.length})
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={microbeSearch}
                onChange={(e) => setMicrobeSearch(e.target.value)}
                placeholder="Filter Bacteria, Archaea, Protozoa…"
                aria-label="Filter microorganisms index"
                className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-3">
              {MICROORGANISM_GROUPS.filter((g) => microbeGroupFilter === 'all' || g.id === microbeGroupFilter).map((grp) => {
                const needle = microbeSearch.trim().toLowerCase();
                const visible = grp.entries.filter(
                  (item) =>
                    !needle ||
                    item.scientificName.toLowerCase().includes(needle) ||
                    item.subgroup.toLowerCase().includes(needle) ||
                    (item.note || '').toLowerCase().includes(needle),
                );
                if (visible.length === 0) return null;
                return (
                  <div key={grp.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{grp.label}</h4>
                      <span className="text-[11px] font-mono text-indigo-700 dark:text-indigo-300">{visible.length} taxa</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                      {visible.map((item) => {
                        const match = [...microbeDirectory, ...spiceDirectory, ...catalogItems].find(
                          (sp) => sp.scientificName.toLowerCase() === item.scientificName.toLowerCase(),
                        );
                        return (
                          <div key={item.scientificName} className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-mono italic font-semibold text-slate-900 dark:text-white truncate">{item.scientificName}</p>
                              <p className="text-[10px] text-slate-500 truncate">{item.note || item.subgroup}</p>
                            </div>
                            {match ? (
                              <Link to={`/species/${match.slug}`} className="shrink-0 inline-flex items-center gap-0.5 px-2 py-1 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-semibold">
                                <span>Inspect</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            ) : (
                              <button type="button" onClick={() => triggerLive(item.scientificName.replace(/\s+subsp\..*|\s+f\. sp\..*|Candidatus\s+/gi, ''))} className="shrink-0 px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold">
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
      </div>
    </section>
  );
};
