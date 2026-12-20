import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { planetsData } from '../data/planetsData';
import { getPublicPlanets } from '../lib/api/publicApi';
import type { Planet } from '../types';
import { ArrowRight, Box, Disc, GitCompare, X } from 'lucide-react';
import { SolarSystemScaleDiagram } from '../components/diagrams/SolarSystemScaleDiagram';
import { ScienceMediaBadge, type ScienceMediaKind } from '../components/ScienceMediaBadge';
import { NASA3DViewer } from '../components/NASA3DViewer';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';

function mapMediaBadgeKind(planet: Planet): ScienceMediaKind {
  const mk = planet.mediaKind;
  if (mk === 'Real Spacecraft Photo' || mk === 'Telescope Photograph') return 'Real Photograph';
  if (mk === 'Processed Spacecraft Image' || mk === 'Radar-Derived Image') return 'Scientific Observation';
  if (mk === 'Artist Impression') return "Artist's Concept";
  if (planet.type === 'Dwarf Planet' && planet.id !== 'pluto' && planet.id !== 'ceres') {
    return "Artist's Concept";
  }
  return 'Scientific Observation';
}

function getMediaBadgeSourceLabel(planet: Planet): string {
  if (planet.mediaKind === 'Artist Impression') {
    return planet.id === 'haumea' ? 'Artist Impression · NASA' : 'Artist Impression · ESO';
  }
  if (planet.mediaKind === 'Real Spacecraft Photo') {
    return 'Real Photo · NASA/JPL';
  }
  if (planet.mediaKind === 'Telescope Photograph') {
    return 'Hubble Photo · NASA/ESA';
  }
  return 'Processed Image · NASA';
}

function mergePlanetWithBaseline(remote: Planet): Planet {
  const base = planetsData.find((b) => b.id.toLowerCase() === remote.id.toLowerCase());
  if (!base) return remote;
  return {
    ...base,
    ...remote,
    image: remote.image?.startsWith('/images/planets/') ? remote.image : base.image,
    heroImage: remote.heroImage?.startsWith('/images/planets/') ? remote.heroImage : base.heroImage,
    mediaKind: remote.mediaKind || base.mediaKind,
    mediaCredit: remote.mediaCredit || base.mediaCredit,
    solarOrder: remote.solarOrder ?? base.solarOrder,
    discoveryInfo: remote.discoveryInfo || base.discoveryInfo,
    ringsInfo: remote.ringsInfo || base.ringsInfo,
    interiorConfidence: remote.interiorConfidence || base.interiorConfidence,
    moonsUpdatedAt: remote.moonsUpdatedAt || base.moonsUpdatedAt,
    compositionLayers: remote.compositionLayers?.length ? remote.compositionLayers : base.compositionLayers,
    verifiedFacts: remote.verifiedFacts?.length ? remote.verifiedFacts : base.verifiedFacts,
    orbit: { ...base.orbit, ...remote.orbit },
    physical: { ...base.physical, ...remote.physical },
  };
}

export const PlanetsPage: React.FC = () => {
  const { t } = useTranslation(['planets', 'common']);
  const [planets, setPlanets] = useState<Planet[]>(planetsData);
  const [filterType, setFilterType] = useState<string>('All');
  const [active3DPlanet, setActive3DPlanet] = useState<Planet | null>(null);

  useEffect(() => {
    getPublicPlanets('All')
      .then((list) => {
        if (list.length > 0) {
          const merged = list.map(mergePlanetWithBaseline);
          const mergedIds = new Set(merged.map((m) => m.id.toLowerCase()));
          for (const base of planetsData) {
            if (!mergedIds.has(base.id.toLowerCase())) {
              merged.push(base);
            }
          }
          merged.sort((a, b) => (a.solarOrder ?? 99) - (b.solarOrder ?? 99));
          setPlanets(merged);
        }
      })
      .catch(() => {});
  }, []);

  const categories = useMemo(
    () => [
      { id: 'All', count: planets.length },
      { id: 'Terrestrial', count: planets.filter((p) => p.type === 'Terrestrial').length },
      { id: 'Gas Giant', count: planets.filter((p) => p.type === 'Gas Giant').length },
      { id: 'Ice Giant', count: planets.filter((p) => p.type === 'Ice Giant').length },
      { id: 'Dwarf Planet', count: planets.filter((p) => p.type === 'Dwarf Planet').length },
    ],
    [planets],
  );

  const filteredPlanets = useMemo(
    () => planets.filter((p) => (filterType === 'All' ? true : p.type === filterType)),
    [planets, filterType],
  );

  return (
    <div className="space-y-8 pb-8">
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="eyebrow">
            <Disc className="w-3.5 h-3.5" />
            <span>{t('planets:eyebrow')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
            {t('planets:title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
            {t('planets:subtitle')}
          </p>
        </div>

        <Link
          to="/planet-compare"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-sky-600 hover:bg-sky-500 text-white transition-colors shadow-sm self-start md:self-auto shrink-0"
        >
          <GitCompare className="w-4 h-4" />
          <span>{t('planets:compareCta')}</span>
        </Link>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={t('planets:title')}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={filterType === cat.id}
            onClick={() => setFilterType(cat.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-colors min-h-[38px] ${
              filterType === cat.id
                ? 'bg-sky-600 text-white font-bold shadow-sm'
                : 'glass-button text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t(`planets:filters.${cat.id}`, { defaultValue: cat.id })} ({cat.count})
          </button>
        ))}
      </div>

      {/* Planet Tiles Grid */}
      {filteredPlanets.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center space-y-3 border border-slate-200 dark:border-white/10">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {t('planets:emptyFilter', { filter: filterType })}
          </p>
          <button
            type="button"
            onClick={() => setFilterType('All')}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 text-white hover:bg-sky-500"
          >
            {t('planets:showAllWorlds')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPlanets.map((planet) => {
            const profilePath = planet.id === 'earth' ? '/earth' : `/planets/${planet.id}`;
            const localizedName = t(`planets:worlds.${planet.id}.name`, { defaultValue: planet.name });
            const localizedSub = t(`planets:worlds.${planet.id}.subtitle`, { defaultValue: planet.subtitle });
            const localizedDesc = t(`planets:worlds.${planet.id}.description`, { defaultValue: planet.summary });
            const localizedType = t(`planets:filters.${planet.type}`, { defaultValue: planet.type });
            const orderLabel =
              planet.type !== 'Dwarf Planet' && planet.solarOrder && planet.solarOrder <= 8
                ? t('planets:card.solarOrder', { order: planet.solarOrder })
                : t('planets:filters.Dwarf Planet');
            return (
              <article
                key={planet.id}
                className="glass-panel group rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 hover:border-sky-500/50 flex flex-col justify-between transition-colors"
              >
                {/* Top Planetary Visual Banner */}
                <div className="relative h-48 overflow-hidden bg-black">
                  <Link to={profilePath} className="block w-full h-full">
                    <SafeImage
                      src={planet.image}
                      fallbackSrc={DEFAULT_COSMIC_FALLBACK}
                      alt={`${localizedName} (${localizedType}) — ${planet.mediaCredit || 'NASA/ESA'}`}
                      loading="lazy"
                      className="w-full h-full object-contain p-3 sm:p-4 group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                  <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2 z-10">
                    <ScienceMediaBadge
                      kind={mapMediaBadgeKind(planet)}
                      source={getMediaBadgeSourceLabel(planet)}
                      compact
                    />
                    <button
                      type="button"
                      onClick={() => setActive3DPlanet(planet)}
                      className="flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-300 hover:text-white bg-slate-950/90 hover:bg-emerald-600 px-2.5 py-1 rounded-md border border-emerald-500/40 transition-colors min-h-[28px]"
                      aria-label={t('planets:modal3d.title', { name: localizedName })}
                    >
                      <Box className="w-3 h-3 text-emerald-400" />
                      <span>{t('planets:card.open3D')}</span>
                    </button>
                  </div>

                  <div className="absolute bottom-3 start-4 end-4 z-10 pointer-events-none">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-sky-300 transition-colors">
                        {localizedName}
                      </h2>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] font-mono text-slate-300 px-2 py-0.5 rounded bg-slate-950/80 border border-white/15 hidden sm:inline">
                          {orderLabel}
                        </span>
                        <span className="text-[10px] font-mono text-sky-300 px-2 py-0.5 rounded bg-slate-950/85 border border-sky-500/35">
                          {localizedType}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 font-sans line-clamp-1 mt-0.5">{localizedSub}</p>
                  </div>
                </div>

                {/* Telemetry & Actions */}
                <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed line-clamp-2">
                    {localizedDesc}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 text-xs font-mono p-3 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400">
                    <div className="min-w-0">
                      <span className="block text-[10px] text-slate-500 uppercase">
                        {t('planets:card.diameter')}
                      </span>
                      <strong dir="ltr" className="text-slate-900 dark:text-white break-words text-[11px] sm:text-xs">
                        {planet.physical.diameter}
                      </strong>
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] text-slate-500 uppercase">{t('planets:card.distance')}</span>
                      <strong dir="ltr" className="text-sky-700 dark:text-sky-300 break-words text-[11px] sm:text-xs">
                        {planet.orbit.distanceFromSun}
                      </strong>
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] text-slate-500 uppercase">{t('planets:card.dayLength')}</span>
                      <strong dir="ltr" className="text-slate-900 dark:text-white break-words text-[11px] sm:text-xs">
                        {planet.orbit.dayLength}
                      </strong>
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] text-slate-500 uppercase">{t('planets:card.moons')}</span>
                      <strong className="text-emerald-700 dark:text-emerald-300 text-[11px] sm:text-xs">
                        {planet.moonCount}
                        {planet.moonsUpdatedAt ? (
                          <span dir="ltr" className="block text-[9px] font-normal text-slate-500 dark:text-slate-400">
                            {planet.moonsUpdatedAt}
                          </span>
                        ) : null}
                      </strong>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-white/5">
                    <Link
                      to={profilePath}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-600 dark:text-sky-400 hover:text-sky-500 font-semibold py-1"
                    >
                      <span>{t('planets:card.inspectProfile')}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform rtl:rotate-180" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setActive3DPlanet(planet)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 transition-colors"
                    >
                      <Box className="w-3 h-3" />
                      <span>{t('common:actions.inspect3D')}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Comparative Planetary Interiors & Orbital Motion Diagram */}
      <SolarSystemScaleDiagram />

      {/* Interactive 3D Modal Viewer (Lazy-loaded on demand only) */}
      {active3DPlanet && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={t('planets:modal3d.title', {
            name: t(`planets:worlds.${active3DPlanet.id}.name`, { defaultValue: active3DPlanet.name }),
          })}
          onClick={() => setActive3DPlanet(null)}
        >
          <div
            className="w-full max-w-4xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                  {t(`planets:filters.${active3DPlanet.type}`, { defaultValue: active3DPlanet.type })}
                </span>
                <span className="text-slate-500">•</span>
                <h3 className="text-lg font-display font-bold text-white">
                  {t(`planets:worlds.${active3DPlanet.id}.name`, { defaultValue: active3DPlanet.name })}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to={active3DPlanet.id === 'earth' ? '/earth' : `/planets/${active3DPlanet.id}`}
                  onClick={() => setActive3DPlanet(null)}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-sky-600 hover:bg-sky-500 text-white"
                >
                  {t('common:actions.viewProfile')}
                </Link>
                <button
                  type="button"
                  onClick={() => setActive3DPlanet(null)}
                  className="p-2 rounded-lg bg-slate-900 border border-white/15 text-slate-300 hover:text-white"
                  aria-label={t('planets:modal3d.close')}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <NASA3DViewer
              planetId={active3DPlanet.id}
              title={t(`planets:worlds.${active3DPlanet.id}.name`, { defaultValue: active3DPlanet.name })}
            />
          </div>
        </div>
      )}
    </div>
  );
};
