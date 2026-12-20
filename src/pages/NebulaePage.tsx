import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { nebulaeData } from '../data/nebulaeData';
import { getPublicNebulae } from '../lib/api/publicApi';
import type { Nebula } from '../types';
import { Sparkles } from 'lucide-react';
import { SourceBadge } from '../components/SourceBadge';
import { NebulaSpectroscopyDiagram } from '../components/diagrams/CosmicAstrophysicsVisuals';
import { ScienceMediaBadge } from '../components/ScienceMediaBadge';
import { SafeImage } from '../components/SafeImage';
import { NebulaeFrontiersStudio } from '../components/deep-space/NebulaeFrontiersStudio';
import { RelatedContentSection } from '../components/RelatedContentSection';

export const NebulaePage: React.FC = () => {
  const { t } = useTranslation('deep-space');
  const [nebulae, setNebulae] = useState<Nebula[]>(nebulaeData);
  const [filterType, setFilterType] = useState<string>('All');

  useEffect(() => {
    getPublicNebulae().then(setNebulae).catch(() => { });
  }, []);

  const types = ['All', 'Emission', 'Planetary', 'Supernova Remnant'];

  const filteredNebulae = nebulae.filter((n) =>
    filterType === 'All' ? true : n.type === filterType
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="eyebrow">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t('nebulae.eyebrow')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('nebulae.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
          {t('nebulae.subtitle')}
        </p>
      </div>

      {/* Spectroscopy & Emission Physics Diagram */}
      <NebulaSpectroscopyDiagram />

      {/* Interactive 10-Frontier Nebulae Research Studio */}
      <NebulaeFrontiersStudio />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${filterType === type
              ? 'bg-sky-600 text-white font-bold'
              : 'bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-sky-500/40'
              }`}
          >
            {t(`nebulae.filters.${type}`, { defaultValue: type })} {type === 'All' ? `(${nebulae.length})` : ''}
          </button>
        ))}
      </div>

      {/* Nebulae Grid */}
      {filteredNebulae.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center space-y-3 border border-slate-200 dark:border-white/10">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {t('nebulae.emptyFilter', { filter: t(`nebulae.filters.${filterType}`, { defaultValue: filterType }) })}
          </p>
          <button
            type="button"
            onClick={() => setFilterType('All')}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 text-white hover:bg-sky-500"
          >
            {t('nebulae.showAllNebulae')}
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredNebulae.map((nebula) => (
          <div
            key={nebula.id}
            className="glass-panel rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between"
          >
            {nebula.image && (
              <div className="h-44 w-full relative overflow-hidden bg-slate-950">
                <SafeImage
                  src={nebula.image}
                  fallbackSrc="/images/evolution/ch15-orion-nebula.jpg"
                  alt={nebula.name}
                  loading="eager"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2 z-10">
                  <div className="rounded-full bg-slate-950/85">
                    <ScienceMediaBadge kind="Scientific Observation" source="Hubble / JWST" compact />
                  </div>
                  <span dir="ltr" className="text-[10px] font-mono text-white/95 bg-slate-950/85 px-2.5 py-0.5 rounded-md border border-white/15">
                    {nebula.distance}
                  </span>
                </div>
              </div>
            )}

            <div className="p-5 space-y-3.5 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">{nebula.name}</h3>
                  <span className="text-[10px] font-mono font-semibold text-sky-700 dark:text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/25">
                    {t(`nebulae.filters.${nebula.type}`, { defaultValue: nebula.type })}
                  </span>
                </div>
                <span className="text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold block mt-0.5">
                  {t('nebulae.constellation')}: {nebula.constellation}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-sans mt-2 leading-relaxed">
                  {nebula.description}
                </p>
              </div>

              <div className="text-xs font-mono pt-3 border-t border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400">
                {t('nebulae.physicalSpan')}: <strong dir="ltr" className="text-slate-900 dark:text-white">{nebula.size}</strong>
              </div>

              <SourceBadge sources={nebula.sources} />
            </div>
          </div>
        ))}
      </div>
      )}

      <RelatedContentSection
        prev={{ label: 'Stars & Stellar Evolution', sub: 'Spectral Classes & Protostars', path: '/stars' }}
        next={{ label: 'Galaxies & Extragalactic Atlas', sub: 'Spirals, Mergers & Deep Fields', path: '/galaxies' }}
        relatedPaths={['/stars', '/galaxies', '/black-holes']}
        heading="Explore Related Deep Space"
      />
    </div>
  );
};
