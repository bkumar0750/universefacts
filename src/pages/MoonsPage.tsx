import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { moonsData } from '../data/moonsData';
import { getPublicMoons } from '../lib/api/publicApi';
import type { Moon } from '../types';
import { Moon as MoonIcon } from 'lucide-react';
import { SourceBadge } from '../components/SourceBadge';
import { MoonScaleDiagram } from '../components/diagrams/CosmicAstrophysicsVisuals';
import { ScienceMediaBadge } from '../components/ScienceMediaBadge';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';

export const MoonsPage: React.FC = () => {
  const { t } = useTranslation('deep-space');
  const [moons, setMoons] = useState<Moon[]>(moonsData);
  const [selectedParent, setSelectedParent] = useState<string>('All');

  useEffect(() => {
    getPublicMoons().then(setMoons).catch(() => { });
  }, []);

  const parentPlanets = ['All', 'Earth', 'Jupiter', 'Saturn', 'Neptune', 'Mars', 'Pluto'];

  const filteredMoons = moons.filter((m) =>
    selectedParent === 'All' ? true : m.parentPlanet === selectedParent
  );

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="eyebrow">
          <MoonIcon className="w-3.5 h-3.5" />
          <span>{t('moons.eyebrow')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('moons.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
          {t('moons.subtitle')}
        </p>
      </div>

      {/* Comparative Moon Scale & Ocean Worlds Diagram */}
      <MoonScaleDiagram moons={moons} />

      {/* Parent Planet Filter */}
      <div className="flex flex-wrap gap-2">
        {parentPlanets.map((parent) => (
          <button
            key={parent}
            onClick={() => setSelectedParent(parent)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${selectedParent === parent
              ? 'bg-sky-600 text-white font-bold'
              : 'bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
              }`}
          >
            {t(`moons.parents.${parent}`, { defaultValue: parent })} {parent === 'All' ? `(${moons.length})` : ''}
          </button>
        ))}
      </div>

      {/* Moons Grid */}
      {filteredMoons.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center space-y-3 border border-slate-200 dark:border-white/10">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {t('moons.emptyFilter', { filter: t(`moons.parents.${selectedParent}`, { defaultValue: selectedParent }) })}
          </p>
          <button
            type="button"
            onClick={() => setSelectedParent('All')}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 text-white hover:bg-sky-500"
          >
            {t('moons.showAllMoons')}
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMoons.map((moon) => (
          <div
            key={moon.id}
            className="glass-panel rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between bg-white/90 dark:bg-slate-900/70"
          >
            {moon.image && (
              <div className="relative h-40 bg-slate-950 overflow-hidden">
                <SafeImage
                  src={moon.image}
                  fallbackSrc={DEFAULT_COSMIC_FALLBACK}
                  alt={`${moon.name} — ${moon.parentPlanet}`}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono text-sky-300 font-bold bg-slate-950/85 px-2.5 py-0.5 rounded-md border border-sky-500/35">
                    {t(`moons.parents.${moon.parentPlanet}`, { defaultValue: moon.parentPlanet })}
                  </span>
                  <ScienceMediaBadge kind="Real Photograph" source="NASA JPL" compact />
                </div>
              </div>
            )}

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">{moon.name}</h3>
                  <span dir="ltr" className="text-xs font-mono text-sky-700 dark:text-sky-300 font-semibold">{moon.diameter}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-sans mt-1.5 leading-relaxed">
                  {moon.description}
                </p>
              </div>

              {(moon.orbitalPeriod || moon.distanceFromParent) && (
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div>
                    <span className="text-slate-500 block text-[10px]">{t('moons.orbitPeriod')}</span>
                    <strong dir="ltr" className="text-slate-900 dark:text-white">{moon.orbitalPeriod || t('moons.measuredFallback')}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">{t('moons.orbitRadius')}</span>
                    <strong dir="ltr" className="text-slate-900 dark:text-white">{moon.distanceFromParent || t('moons.measuredFallback')}</strong>
                  </div>
                </div>
              )}

              <div className="p-3 rounded-xl border border-amber-500/20 bg-amber-500/5 space-y-1">
                <span className="text-[10px] font-mono text-amber-700 dark:text-amber-400 font-bold uppercase">Key Discovery</span>
                <p className="text-xs font-sans text-slate-800 dark:text-slate-200 leading-relaxed">{moon.keyDiscovery}</p>
              </div>

              <SourceBadge sources={moon.sources} />
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
};
