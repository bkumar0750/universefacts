import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Dna,
  ExternalLink,
  HeartPulse,
  Ruler,
  ShieldAlert,
  ShieldCheck,
  Utensils,
  Zap,
} from 'lucide-react';
import { speciesData } from '../data/speciesData';
import { getBirdLifeFactsheetUrl, getMacaulayLibrarySearchUrl } from '../data/avianResources';
import { getFishBaseSummaryUrl, getIucnRedListSearchUrl } from '../data/fishResources';
import { getPublicSpeciesBySlug, getSpeciesLiveEnrichment } from '../lib/api/speciesApi';
import { CATEGORY_ICONS, getConfidenceBadgeStyle, getConservationBadgeStyle } from '../components/species/SpeciesBadgeHelpers';
import { SpeciesDistributionMap } from '../components/species/SpeciesDistributionMap';
import { SpeciesGallery } from '../components/species/SpeciesGallery';
import { SpeciesSensesSection } from '../components/species/SpeciesSensesSection';
import { SpeciesAnatomyDiagram } from '../components/diagrams/SpeciesAnatomyDiagram';
import { RelatedContentSection } from '../components/RelatedContentSection';
import type { LiveSpeciesEnrichment, SpeciesRecord } from '../types/species';

export const SpeciesDetailPage: React.FC = () => {
  const { t } = useTranslation(['species', 'common']);
  const { slug } = useParams<{ slug: string }>();
  const [species, setSpecies] = useState<SpeciesRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [liveData, setLiveData] = useState<LiveSpeciesEnrichment | null>(null);
  const [loadingLive, setLoadingLive] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoading(true);
    setLiveData(null);

    getPublicSpeciesBySlug(slug)
      .then((found) => {
        if (cancelled) return;
        setSpecies(found);
        if (found) {
          document.title = `${found.commonName} (${found.scientificName}) Facts, Habitat & Senses | Universe Facts`;
          setLoadingLive(true);
          getSpeciesLiveEnrichment(found.slug, found)
            .then((enrich) => {
              if (!cancelled && enrich) setLiveData(enrich);
            })
            .finally(() => {
              if (!cancelled) setLoadingLive(false);
            });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="py-12 space-y-6 animate-pulse">
        <div className="h-5 w-40 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-12 w-2/3 rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-96 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (!species) {
    return (
      <div className="py-16 text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          {t('species:detail.notFound')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          {slug}
        </p>
        <Link
          to="/species"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t('species:detail.backToSpecies')}</span>
        </Link>
      </div>
    );
  }

  const CategoryIcon = CATEGORY_ICONS[species.category];
  const related = speciesData
    .filter((s) => s.slug !== species.slug && s.category === species.category)
    .slice(0, 3);

  const taxonomyRows = [
    ['Kingdom', species.taxonomy.kingdom],
    ['Phylum', species.taxonomy.phylum],
    ['Class', species.taxonomy.class],
    ['Order', species.taxonomy.order],
    ['Family', species.taxonomy.family],
    ['Genus', species.taxonomy.genus],
    ['Species', species.taxonomy.species],
  ];

  return (
    <div className="space-y-8 pb-8">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <Link
          to="/species"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={1.75} />
          <span>{t('species:detail.backToSpecies')}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {liveData?.inaturalist.observationsCount !== null && liveData?.inaturalist.observationsCount !== undefined && (
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
              {t('species:detail.observations', { count: liveData.inaturalist.observationsCount })}
            </span>
          )}
          <span
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border ${getConservationBadgeStyle(
              species.conservation.code,
            )}`}
          >
            IUCN: {species.conservation.status} ({species.conservation.code})
          </span>
        </div>
      </div>

      {/* ── A. BASIC INFORMATION & VERIFIED GALLERY ────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5 min-w-0">
          <div className="eyebrow">
            <CategoryIcon className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>
              {t(`species:categories.${species.category}`, { defaultValue: species.category })}
              {species.secondaryCategories?.length ? ` · ${species.secondaryCategories.join(', ')}` : ''}
            </span>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
              {species.commonName}
            </h1>
            <p className="text-lg font-mono italic text-sky-700 dark:text-sky-300">{species.scientificName}</p>
            {species.alternativeNames.length > 0 && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('species:detail.alsoKnownAs')}: {species.alternativeNames.join(' · ')}
              </p>
            )}
          </div>

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
            {species.description}
          </p>

          {/* Scientific Taxonomy Table */}
          <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 uppercase">
              <Dna className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
              <span>{t('species:detail.taxonomy')}</span>
            </div>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
              {taxonomyRows.map(([rank, val]) => (
                <div key={rank} className="px-4 py-2 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <dt className="font-mono text-slate-500 dark:text-slate-400">{rank}</dt>
                  <dd
                    className={`font-medium text-slate-900 dark:text-white ${rank === 'Genus' || rank === 'Species' ? 'italic font-mono' : ''
                      }`}
                  >
                    {val}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Discovery & Naming History */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="text-[11px] font-mono font-semibold uppercase text-sky-700 dark:text-sky-400">
              {t('species:detail.discoveryHistory')}
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{species.discoveryHistory}</p>
          </div>
        </div>

        {/* Multi-Photo Gallery */}
        <div className="lg:col-span-7 min-w-0">
          <SpeciesGallery
            key={species.slug}
            commonName={species.commonName}
            scientificName={species.scientificName}
            curatedMedia={species.media}
            livePhotos={liveData?.inaturalist.photos}
            loadingLive={loadingLive}
          />
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── B. PHYSICAL CHARACTERISTICS ──────────────────────────────────── */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-semibold">
            Morphology & Biometrics
          </p>
          <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
            <Ruler className="w-5 h-5 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} />
            <span>Physical Characteristics</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            ['Average Size', species.physical.averageSize],
            ['Maximum Recorded Size', species.physical.maxRecordedSize],
            ['Average Weight', species.physical.averageWeight],
            ['Maximum Recorded Weight', species.physical.maxRecordedWeight],
            ['Lifespan', species.physical.lifespan],
            ['Sexual Dimorphism', species.physical.sexualDimorphism],
          ].map(([label, val]) => (
            <div
              key={label}
              className="p-4 rounded-xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-1"
            >
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase">{label}</span>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-snug">{val}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Body Structure</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{species.physical.bodyStructure}</p>
          </div>
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Color & Appearance</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{species.physical.colorAndAppearance}</p>
          </div>
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Key Physical Adaptations</h3>
            <ul className="space-y-1">
              {species.physical.specialAdaptations.map((ad) => (
                <li key={ad} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
                  <span className="text-emerald-500 mt-0.5">•</span>
                  <span>{ad}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── C. SENSES & ABILITIES (HIGHLIGHT SECTION) ────────────────────── */}
      <SpeciesAnatomyDiagram species={species} />
      <SpeciesSensesSection senses={species.senses} />

      <hr className="section-divider" />

      {/* ── D. SPECIAL ABILITIES & BIOLOGICAL SURVIVAL ───────────────────── */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-mono text-amber-600 dark:text-amber-400 uppercase tracking-wider font-semibold">
            Biomechanics & Survival Toolkit
          </p>
          <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-600 dark:text-amber-400" strokeWidth={1.75} />
            <span>Special Abilities & Adaptations</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Speed & Locomotion</h3>
            <p className="text-xs font-mono text-sky-700 dark:text-sky-300 font-semibold">
              {species.specialAbilities.speedAndMovement}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {species.specialAbilities.locomotionModes.map((mode) => (
                <span
                  key={mode}
                  className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-700 dark:text-slate-300"
                >
                  {mode}
                </span>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Camouflage, Venom & Repair</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Camouflage:</strong> {species.specialAbilities.camouflageAndMimicry}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Regeneration:</strong> {species.specialAbilities.regeneration}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Venom / Toxins:</strong> {species.specialAbilities.venomOrPoison}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
              Strategy, Cognition & Defense
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Survival Strategy:</strong>{' '}
              {species.specialAbilities.huntingOrSurvivalStrategies}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Problem Solving:</strong>{' '}
              {species.specialAbilities.intelligenceAndProblemSolving}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            ['Defense Mechanisms', species.specialAbilities.defenseMechanisms],
            ['Communication Channels', species.specialAbilities.communicationMethods],
            ['Unique Evolutionary Traits', species.specialAbilities.uniqueAdaptations],
          ].map(([heading, items]) => (
            <div
              key={heading as string}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800 space-y-2"
            >
              <span className="text-[11px] font-mono font-semibold uppercase text-slate-600 dark:text-slate-400">
                {heading as string}
              </span>
              <ul className="space-y-1">
                {(items as string[]).map((item) => (
                  <li key={item} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1.5">
                    <span className="text-amber-500 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── E. HABITAT & DISTRIBUTION + LIVE GBIF MAP ────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div>
            <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-semibold">
              Ecology & Geography
            </p>
            <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} />
              <span>Habitat & Distribution</span>
            </h2>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 space-y-3 text-xs">
            <div>
              <span className="font-mono text-slate-500 uppercase block">Primary Habitat</span>
              <p className="text-slate-800 dark:text-slate-200 font-medium mt-0.5">{species.habitat.primaryHabitat}</p>
            </div>
            <div>
              <span className="font-mono text-slate-500 uppercase block">Native Geographical Range</span>
              <p className="text-slate-700 dark:text-slate-300 mt-0.5">{species.habitat.nativeRange}</p>
            </div>
            <div>
              <span className="font-mono text-slate-500 uppercase block">Climate Preference</span>
              <p className="text-slate-700 dark:text-slate-300 mt-0.5">{species.habitat.climatePreferences}</p>
            </div>
            <div>
              <span className="font-mono text-slate-500 uppercase block">Ecological Role</span>
              <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">{species.habitat.ecologicalRole}</p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {species.habitat.continents.map((cont) => (
                <span
                  key={cont}
                  className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 font-mono text-[11px]"
                >
                  {cont}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SpeciesDistributionMap species={species} liveData={liveData} />
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── F. DIET & BEHAVIOR + G. CONSERVATION ─────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Diet & Behaviour */}
        <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <Utensils className="w-5 h-5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
              <span>Diet & Behaviour</span>
            </h2>
            <span className="px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/25 font-mono text-xs font-semibold">
              {species.dietAndBehavior.feedingType}
            </span>
          </div>

          <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <div>
              <strong className="text-slate-900 dark:text-white block">Primary Food Sources:</strong>
              <span>{species.dietAndBehavior.foodSources.join(' · ')}</span>
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white block">Feeding Mechanics:</strong>
              <span>{species.dietAndBehavior.feedingBehavior}</span>
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white block">Natural Predators & Threats:</strong>
              <span>{species.dietAndBehavior.predatorsAndThreats}</span>
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white block">Social Structure:</strong>
              <span>{species.dietAndBehavior.socialStructure}</span>
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white block">Reproduction & Life Cycle:</strong>
              <span>{species.dietAndBehavior.reproductionAndLifeCycle}</span>
            </div>
            <div>
              <strong className="text-slate-900 dark:text-white block">Migration & Seasonality:</strong>
              <span>{species.dietAndBehavior.migrationAndSeasonality}</span>
            </div>
          </div>
        </div>

        {/* Conservation */}
        <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <HeartPulse className="w-5 h-5 text-rose-500" strokeWidth={1.75} />
              <span>Conservation Status</span>
            </h2>
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${getConservationBadgeStyle(
                species.conservation.code,
              )}`}
            >
              {species.conservation.code} · {species.conservation.status}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1 text-xs">
            <span className="font-mono text-[11px] uppercase text-slate-500">Population Assessment</span>
            <p className="font-semibold text-slate-900 dark:text-white">{species.conservation.populationEstimate}</p>
            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Date: {species.conservation.estimateDate} · Source: {species.conservation.populationSource}
            </p>
          </div>

          <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
            <div>
              <strong className="text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                <span>Major Threats:</span>
              </strong>
              <ul className="mt-1 space-y-1">
                {species.conservation.majorThreats.map((t) => (
                  <li key={t}>• {t}</li>
                ))}
              </ul>
            </div>

            <div>
              <strong className="text-slate-900 dark:text-white block">Habitat Loss & Climate Impact:</strong>
              <span>{species.conservation.habitatAndClimateImpact}</span>
            </div>

            <div>
              <strong className="text-slate-900 dark:text-white block">Active Conservation Measures:</strong>
              <ul className="mt-1 space-y-1">
                {species.conservation.conservationEfforts.map((effort) => (
                  <li key={effort}>• {effort}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── H. VERIFIED AMAZING FACTS & SCIENTIFIC REFERENCES ────────────── */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-mono text-amber-600 dark:text-amber-400 uppercase tracking-wider font-semibold">
              Verified Biological Findings
            </p>
            <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400" strokeWidth={1.75} />
              <span>Scientifically Verified Facts About {species.commonName}</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {species.amazingFacts.map((item, idx) => (
            <article
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-slate-500">FACT 0{idx + 1}</span>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getConfidenceBadgeStyle(item.status)}`}
                >
                  {item.status}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{item.fact}</p>
              <span className="text-[11px] font-mono text-sky-700 dark:text-sky-400 border-t border-slate-100 dark:border-slate-800/80 pt-2">
                Source: {item.source}
              </span>
            </article>
          ))}
        </div>

        {/* Scientific References */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} />
            <span>Primary Taxonomic & Literature References</span>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-mono">
            {species.references.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                <span>{ref.title}</span>
                <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
              </a>
            ))}
            {species.category === 'Birds' && (
              <>
                <a
                  href={getMacaulayLibrarySearchUrl(species.scientificName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>Macaulay Library Archive</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                </a>
                <a
                  href={getBirdLifeFactsheetUrl(species.commonName, species.scientificName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-700 dark:text-amber-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>BirdLife DataZone</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                </a>
              </>
            )}
            {species.category === 'Fish' && (
              <>
                <a
                  href={getFishBaseSummaryUrl(species.scientificName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>FishBase Portal</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                </a>
                <a
                  href={getIucnRedListSearchUrl(species.scientificName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-700 dark:text-rose-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>IUCN Red List</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Related Species */}
      {related.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-500" />
            <span>More in {species.category}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/species/${rel.slug}`}
                className="p-4 rounded-xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/45 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                    {rel.commonName}
                  </p>
                  <p className="text-[11px] font-mono italic text-slate-500 truncate">{rel.scientificName}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-500 shrink-0 rtl:rotate-180" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {(() => {
        const idx = speciesData.findIndex((s) => s.slug.toLowerCase() === (species.slug || '').toLowerCase());
        const prevItem = idx > 0 ? speciesData[idx - 1] : null;
        const nextItem = idx >= 0 && idx < speciesData.length - 1 ? speciesData[idx + 1] : null;
        return (
          <RelatedContentSection
            prev={prevItem ? { label: prevItem.commonName, sub: prevItem.scientificName, path: `/species/${prevItem.slug}` } : null}
            next={nextItem ? { label: nextItem.commonName, sub: nextItem.scientificName, path: `/species/${nextItem.slug}` } : null}
            relatedPaths={['/evolution', '/earth', '/facts']}
            heading="Related Life & Earth Science"
          />
        );
      })()}
    </div>
  );
};
