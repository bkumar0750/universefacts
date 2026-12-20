import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { planetsData } from '../data/planetsData';
import { PLANET_IMAGES } from '../data/sources';
import { getPublicPlanet } from '../lib/api/publicApi';
import type { Planet } from '../types';
import { SourceBadge, ConfidenceBadge } from '../components/ImageWithAttribution';
import { ScienceMediaBadge, type ScienceMediaKind } from '../components/ScienceMediaBadge';
import { NASA3DViewer } from '../components/NASA3DViewer';
import { RelatedContentSection } from '../components/RelatedContentSection';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';
import { useCosmosObject } from '../lib/api/cosmos';
import {
  ArrowLeft,
  Camera,
  Compass,
  Disc,
  ExternalLink,
  Globe,
  Layers,
  Moon,
  Rocket,
  ShieldCheck,
} from 'lucide-react';

function mapDetailMediaBadge(planet: Planet): { kind: ScienceMediaKind; label: string } {
  if (planet.mediaKind === 'Artist Impression') {
    return { kind: "Artist's Concept", label: planet.mediaCredit || 'Scientific Artist Impression' };
  }
  if (planet.mediaKind === 'Real Spacecraft Photo') {
    return { kind: 'Real Photograph', label: planet.mediaCredit || 'NASA/JPL' };
  }
  if (planet.mediaKind === 'Telescope Photograph') {
    return { kind: 'Real Photograph', label: planet.mediaCredit || 'NASA/ESA Hubble' };
  }
  return { kind: 'Scientific Observation', label: planet.mediaCredit || 'NASA/JPL' };
}

function mergeWithBaseline(remote: Planet, baseline: Planet | null): Planet {
  if (!baseline) return remote;
  return {
    ...baseline,
    ...remote,
    image: remote.image?.startsWith('/images/planets/') ? remote.image : baseline.image,
    heroImage: remote.heroImage?.startsWith('/images/planets/') ? remote.heroImage : baseline.heroImage,
    solarOrder: remote.solarOrder ?? baseline.solarOrder,
    mediaKind: remote.mediaKind || baseline.mediaKind,
    mediaCredit: remote.mediaCredit || baseline.mediaCredit,
    discoveryInfo: remote.discoveryInfo || baseline.discoveryInfo,
    ringsInfo: remote.ringsInfo || baseline.ringsInfo,
    interiorConfidence: remote.interiorConfidence || baseline.interiorConfidence,
    moonsUpdatedAt: remote.moonsUpdatedAt || baseline.moonsUpdatedAt,
    compositionLayers: remote.compositionLayers?.length ? remote.compositionLayers : baseline.compositionLayers,
    moons: remote.moons?.length ? remote.moons : baseline.moons,
    notableMissions: remote.notableMissions?.length ? remote.notableMissions : baseline.notableMissions,
    verifiedFacts: remote.verifiedFacts?.length ? remote.verifiedFacts : baseline.verifiedFacts,
    sources: remote.sources?.length ? remote.sources : baseline.sources,
    physical: { ...baseline.physical, ...remote.physical },
    orbit: { ...baseline.orbit, ...remote.orbit },
    atmosphere: {
      ...baseline.atmosphere,
      ...remote.atmosphere,
      composition: remote.atmosphere?.composition?.length ? remote.atmosphere.composition : baseline.atmosphere.composition,
    },
    surface: {
      ...baseline.surface,
      ...remote.surface,
      features: remote.surface?.features?.length ? remote.surface.features : baseline.surface.features,
    },
  };
}

export const PlanetDetailPage: React.FC = () => {
  const { t } = useTranslation(['planets', 'common']);
  const { planetId } = useParams<{ planetId: string }>();
  const navigate = useNavigate();

  const id = planetId || 'earth';
  const baseline = planetsData.find((p) => p.id.toLowerCase() === id.toLowerCase()) || null;
  const [planet, setPlanet] = useState<Planet | null>(baseline);
  const [loading, setLoading] = useState(!baseline);
  const { data: cosmosData } = useCosmosObject('planet', id);

  useEffect(() => {
    const nextBaseline = planetsData.find((p) => p.id.toLowerCase() === id.toLowerCase()) || null;
    setPlanet(nextBaseline);
    setLoading(!nextBaseline);
    let active = true;
    getPublicPlanet(id)
      .then((res) => {
        if (active && res) setPlanet(mergeWithBaseline(res, nextBaseline));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading && !planet) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-xs font-mono text-slate-500">
        {t('common:status.loading')}
      </div>
    );
  }

  if (!planet) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white">{t('planets:detail.notFound')}</h1>
        <button
          type="button"
          onClick={() => navigate('/planets')}
          className="px-6 py-2.5 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs"
        >
          {t('planets:detail.backToPlanets')}
        </button>
      </div>
    );
  }

  const imageRegistryEntry = PLANET_IMAGES[planet.id.toLowerCase()];
  const mediaBadge = mapDetailMediaBadge(planet);
  const layers = planet.compositionLayers || [];
  const isInferredInterior =
    planet.interiorConfidence === 'Inferred Interior Model' ||
    planet.interiorConfidence === 'Gravity & Magnetic Models';
  const worldKey = planet.id.toLowerCase();
  const displayName = t(`planets:worlds.${worldKey}.name`, { defaultValue: planet.name });
  const displaySubtitle = t(`planets:worlds.${worldKey}.subtitle`, { defaultValue: planet.subtitle });
  const displaySummary = t(`planets:worlds.${worldKey}.description`, { defaultValue: planet.summary });

  return (
    <div className="space-y-8 sm:space-y-10 pb-12">
      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate('/planets')}
        className="inline-flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:underline transition-colors"
      >
        <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
        <span>{t('planets:detail.backToPlanets')}</span>
      </button>

      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-black border border-slate-200 dark:border-slate-800 p-6 sm:p-8 min-h-[310px] flex flex-col justify-end">
        <SafeImage
          src={planet.heroImage || planet.image}
          fallbackSrc={DEFAULT_COSMIC_FALLBACK}
          alt={`${displayName} — ${mediaBadge.label}`}
          className="absolute inset-0 w-full h-full object-contain sm:object-right rtl:sm:object-left p-4 opacity-55 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020408] via-[#020408]/75 to-transparent sm:bg-gradient-to-r rtl:sm:bg-gradient-to-l sm:from-[#020408] sm:via-[#020408]/75 sm:to-transparent pointer-events-none" />

        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 border border-cyan-500/40 text-cyan-300">
              {t(`planets:filters.${planet.type}`, { defaultValue: planet.type })}
              {planet.type !== 'Dwarf Planet' && planet.solarOrder
                ? ` · ${t('planets:card.solarOrder', { order: planet.solarOrder })}`
                : ''}
            </span>
            <ScienceMediaBadge kind={mediaBadge.kind} source={mediaBadge.label} compact />
            <span className="text-[10px] font-mono text-slate-400">
              {planet.lastUpdated || '2026-12-17'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight">
            {displayName}
          </h1>

          <p className="text-sm sm:text-lg text-slate-200 font-sans leading-relaxed">
            {displaySubtitle}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {planet.sources.map((s) => (
              <SourceBadge key={s.url} name={s.name} url={s.url} />
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 3D WebGL Model */}
      <NASA3DViewer planetId={planet.id} title={displayName} />

      {/* 1. OVERVIEW & DISCOVERY */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-cyan-500" />
            <span>{t('planets:detail.overview')}</span>
          </h2>
          {planet.solarOrder && planet.type !== 'Dwarf Planet' && (
            <span className="text-xs font-mono text-sky-700 dark:text-sky-300 bg-sky-500/10 px-2.5 py-1 rounded-lg border border-sky-500/20">
              {t('planets:card.solarOrder', { order: planet.solarOrder })}
            </span>
          )}
        </div>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
          {displaySummary}
        </p>
        {planet.discoveryInfo && (
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
            <Compass className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-mono font-bold text-slate-900 dark:text-white block mb-0.5">
                {t('planets:detail.labels.discovery')}
              </span>
              <span>{planet.discoveryInfo}</span>
            </div>
          </div>
        )}
      </section>

      {/* 2 & 3. PHYSICAL & ORBITAL DYNAMICS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Physical Characteristics */}
        <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-2">
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">{t('planets:detail.physical')}</h2>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">NASA Fact Sheets / JPL</span>
          </div>

          <div className="space-y-3 text-xs font-mono">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.diameter')}</span>
                <ConfidenceBadge status={planet.id === 'haumea' || planet.id === 'makemake' ? 'Estimated' : 'Measured'} />
              </div>
              <strong className="text-slate-900 dark:text-white text-sm text-end">{planet.physical.diameter}</strong>
            </div>

            {planet.physical.axialDimensions && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.diameter')} (3D)</span>
                  <ConfidenceBadge status="Estimated" />
                </div>
                <strong className="text-indigo-700 dark:text-indigo-300 text-xs text-end">{planet.physical.axialDimensions}</strong>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.mass')}</span>
                <ConfidenceBadge status={planet.id === 'makemake' ? 'Estimated' : 'Measured'} />
              </div>
              <strong className="text-cyan-700 dark:text-cyan-300 text-sm text-end">{planet.physical.mass}</strong>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.gravity')}</span>
                <ConfidenceBadge status={planet.type === 'Dwarf Planet' && planet.id !== 'pluto' && planet.id !== 'ceres' ? 'Estimated' : 'Measured'} />
              </div>
              <strong className="text-emerald-700 dark:text-emerald-300 text-sm text-end">{planet.physical.gravity}</strong>
            </div>

            {planet.physical.density && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.density')}</span>
                  <ConfidenceBadge status={planet.id === 'makemake' || planet.id === 'haumea' ? 'Estimated' : 'Measured'} />
                </div>
                <strong className="text-slate-900 dark:text-white text-sm text-end">{planet.physical.density}</strong>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.temperature')}</span>
                <ConfidenceBadge status="Observed" />
              </div>
              <strong className="text-amber-700 dark:text-amber-300 text-xs sm:text-sm text-end">{planet.physical.averageTemp}</strong>
            </div>

            {planet.physical.escapeVelocity && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.escapeVelocity')}</span>
                  <ConfidenceBadge status="Measured" />
                </div>
                <strong className="text-purple-700 dark:text-purple-300 text-sm text-end">{planet.physical.escapeVelocity}</strong>
              </div>
            )}
          </div>
        </div>

        {/* Orbital & Rotational Characteristics */}
        <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-2">
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">{t('planets:detail.orbital')}</h2>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">Mean Solar Ephemeris</span>
          </div>

          <div className="space-y-3 text-xs font-mono">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.distanceFromSun')}</span>
                <ConfidenceBadge status="Measured" />
              </div>
              <strong className="text-slate-900 dark:text-white text-sm text-end">{planet.orbit.distanceFromSun}</strong>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.orbitalPeriod')}</span>
                <ConfidenceBadge status="Measured" />
              </div>
              <strong className="text-cyan-700 dark:text-cyan-300 text-sm text-end">{planet.orbit.orbitalPeriod}</strong>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.rotationPeriod')}</span>
                <ConfidenceBadge status="Measured" />
              </div>
              <strong className="text-emerald-700 dark:text-emerald-300 text-sm text-end">{planet.orbit.dayLength}</strong>
            </div>

            {planet.orbit.solarDayLength && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.solarDay')}</span>
                  <ConfidenceBadge status="Measured" />
                </div>
                <strong className="text-emerald-600 dark:text-emerald-200 text-xs text-end">{planet.orbit.solarDayLength}</strong>
              </div>
            )}

            {planet.orbit.orbitalSpeed && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
                <span className="text-slate-500 dark:text-slate-400">Mean Orbital Speed</span>
                <strong className="text-slate-900 dark:text-white text-sm text-end">{planet.orbit.orbitalSpeed}</strong>
              </div>
            )}

            {planet.orbit.eccentricity && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
                <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.eccentricity')}</span>
                <strong className="text-slate-900 dark:text-white text-sm text-end">{planet.orbit.eccentricity}</strong>
              </div>
            )}

            {planet.orbit.axialTilt && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 pb-2">
                <span className="text-slate-500 dark:text-slate-400">{t('planets:detail.labels.axialTilt')}</span>
                <strong className="text-amber-700 dark:text-amber-300 text-sm text-end">{planet.orbit.axialTilt}</strong>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4 & 5. ATMOSPHERE & SURFACE GEOLOGY */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-3">
          <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">{t('planets:detail.atmosphere')}</h2>
          {planet.atmosphere.pressure && (
            <p className="text-[11px] font-mono text-sky-700 dark:text-sky-300">
              {t('planets:detail.labels.pressure')}: {planet.atmosphere.pressure}
            </p>
          )}
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
            {planet.atmosphere.description}
          </p>
          <div className="space-y-1.5 pt-2">
            {planet.atmosphere.composition.map((gas, i) => (
              <div key={i} className="text-xs font-mono text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/20">
                {gas}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-3">
          <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">{t('planets:detail.surface')}</h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
            {planet.surface.geology}
          </p>
          <div className="space-y-1.5 pt-2">
            {planet.surface.features.map((feat, i) => (
              <div key={i} className="text-xs font-mono text-purple-700 dark:text-purple-300 bg-purple-500/10 px-3 py-1.5 rounded-lg border border-purple-500/20">
                {feat}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERIOR CROSS-SECTION */}
      {layers.length > 0 && (
        <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-3">
            <div>
              <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-500" />
                <span>{t('planets:detail.interior')}</span>
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {isInferredInterior
                  ? 'Layers below represent best-supported geophysical interior models inferred from gravity harmonics, density, and magnetic telemetry—not direct drilling.'
                  : 'Constrained by seismic wave inversions, orbital gravity moments, and crustal observations.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <ConfidenceBadge status={planet.interiorConfidence === 'Direct / Seismic & Gravity' ? 'Measured' : 'Modelled'} />
              <ScienceMediaBadge kind="Scientific Illustration" source={planet.interiorConfidence || 'Planetary Model'} compact />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Concentric SVG Cross-Section */}
            <div className="lg:col-span-4 rounded-2xl bg-slate-950 border border-slate-800 p-6 flex flex-col items-center justify-center">
              <svg
                viewBox="0 0 200 200"
                className="w-44 h-44 sm:w-48 sm:h-48"
                role="img"
                aria-label={`${planet.name} interior cross-section illustration`}
              >
                {layers.map((layer, index) => {
                  const maxRadius = 86;
                  const step = (maxRadius - 24) / Math.max(1, layers.length - 1 || 1);
                  const r = Math.max(20, maxRadius - index * step);
                  return (
                    <circle
                      key={layer.name}
                      cx="100"
                      cy="100"
                      r={r}
                      fill={layer.color}
                      stroke="#0f172a"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>
              <span className="text-[11px] font-mono text-slate-400 mt-3 text-center">
                {planet.interiorConfidence || 'Inferred Interior Model'}
              </span>
            </div>

            {/* Layer Breakdown Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {layers.map((layer) => (
                <div
                  key={layer.name}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full shrink-0 border border-white/20" style={{ backgroundColor: layer.color }} />
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">{layer.name}</h3>
                  </div>
                  <p className="text-[11px] font-mono text-sky-700 dark:text-sky-300">{layer.depth}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{layer.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7, 8 & 9. MOONS, RINGS & EXPLORATION MISSIONS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Moon className="w-4 h-4 text-emerald-500" />
              <span>{t('planets:detail.moons')} ({planet.moonCount})</span>
            </h2>
            {planet.moonsUpdatedAt && (
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{planet.moonsUpdatedAt}</span>
            )}
          </div>
          {planet.moons.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {planet.moons.map((m) => (
                <span key={m} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                  {m}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">No known natural satellites confirmed.</p>
          )}
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-3">
          <h2 className="text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Disc className="w-4 h-4 text-amber-500" />
            <span>{t('planets:detail.rings')}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {planet.ringsInfo || 'No planetary ring system detected.'}
          </p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-3">
          <h2 className="text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Rocket className="w-4 h-4 text-cyan-500" />
            <span>{t('planets:detail.missions')}</span>
          </h2>
          {planet.notableMissions.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {planet.notableMissions.map((mission) => (
                <span key={mission} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                  {mission}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">Observed remotely via Earth/space observatories and stellar occultations.</p>
          )}
        </div>
      </section>

      {/* 10. LIVE NASA IMAGE GALLERY */}
      {cosmosData && cosmosData.nasaLibraryImages.length > 0 && (
        <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-cyan-500" />
              <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                Official NASA Imagery Archive ({planet.name})
              </h2>
            </div>
            <a
              href={`https://images.nasa.gov/search-results?q=${encodeURIComponent(planet.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
            >
              NASA Image Library ↗
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cosmosData.nasaLibraryImages.map((img) => (
              <div key={img.id} className="glass-card rounded-xl overflow-hidden flex flex-col group border border-slate-200 dark:border-white/10">
                <div className="aspect-video relative overflow-hidden bg-slate-950">
                  <SafeImage
                    src={img.imageUrl}
                    fallbackSrc={DEFAULT_COSMIC_FALLBACK}
                    alt={img.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3 flex items-end">
                    <p className="text-[11px] text-slate-200 line-clamp-2">{img.description}</p>
                  </div>
                </div>

                <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                  <h3 className="font-display font-semibold text-xs text-slate-900 dark:text-white line-clamp-1">{img.title}</h3>

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-white/10">
                    <span>Credit: {img.sourceName}</span>
                    <a
                      href={img.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-0.5"
                    >
                      View Original <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 11 & 12. SCIENTIFIC DISCOVERIES, FACTS & REFERENCES */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-cyan-500" />
          <span>{t('planets:detail.verifiedFacts')} ({planet.verifiedFacts.length})</span>
        </h2>

        <div className="space-y-3">
          {planet.verifiedFacts.map((vf, idx) => (
            <div key={idx} className="glass-panel p-4 rounded-xl border border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4">
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-sans leading-relaxed">
                {vf.fact}
              </p>
              <a
                href={vf.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-cyan-700 dark:text-cyan-400 hover:underline whitespace-nowrap shrink-0"
              >
                Source: {vf.source.name} ↗
              </a>
            </div>
          ))}
        </div>

        {/* Image Credit & Primary References */}
        <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div>
            <span className="font-semibold text-slate-700 dark:text-slate-300">Primary Image Credit: </span>
            <span>{imageRegistryEntry?.credit || planet.mediaCredit || 'NASA/JPL-Caltech'}</span>
            {imageRegistryEntry?.license ? ` (${imageRegistryEntry.license})` : ''}
          </div>
          {imageRegistryEntry?.originalUrl && (
            <a
              href={imageRegistryEntry.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Original Agency Record</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </section>

      {(() => {
        const idx = planetsData.findIndex((p) => p.id.toLowerCase() === id.toLowerCase());
        const prevItem = idx > 0 ? planetsData[idx - 1] : null;
        const nextItem = idx >= 0 && idx < planetsData.length - 1 ? planetsData[idx + 1] : null;
        return (
          <RelatedContentSection
            prev={prevItem ? { label: prevItem.name, sub: prevItem.type, path: prevItem.id === 'earth' ? '/earth' : `/planets/${prevItem.id}` } : null}
            next={nextItem ? { label: nextItem.name, sub: nextItem.type, path: nextItem.id === 'earth' ? '/earth' : `/planets/${nextItem.id}` } : null}
            relatedPaths={['/planets', '/solar-system', '/planet-compare']}
            heading="Continue Exploring the Solar System"
          />
        );
      })()}
    </div>
  );
};
