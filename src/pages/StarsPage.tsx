import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { starsData } from '../data/starsData';
import { getPublicStars } from '../lib/api/publicApi';
import type { Star } from '../types';
import { Clock, Sun } from 'lucide-react';
import { SourceBadge } from '../components/SourceBadge';
import { StellarHREvolutionDiagram } from '../components/diagrams/StellarHREvolutionDiagram';
import { StarsFrontiersStudio } from '../components/stars/StarsFrontiersStudio';
import { ScienceMediaBadge } from '../components/ScienceMediaBadge';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';
import { RelatedContentSection } from '../components/RelatedContentSection';

export const StarsPage: React.FC = () => {
  const { t } = useTranslation('deep-space');
  const [stars, setStars] = useState<Star[]>(starsData);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTimelineStep, setActiveTimelineStep] = useState<number>(0);

  useEffect(() => {
    getPublicStars()
      .then((list) => {
        if (list.length > 0) setStars(list);
      })
      .catch(() => { });
  }, []);

  const starTypes = ['All', 'Yellow Star', 'Red Dwarf', 'Supergiant', 'Blue Giant', 'Neutron Star'];

  const filteredStars = stars.filter((s) =>
    selectedCategory === 'All' ? true : s.type === selectedCategory
  );

  const stageKeys = ['1', '2', '3', '4', '5'] as const;

  return (
    <div className="space-y-6 pb-6">
      {/* Header */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-white/10 space-y-4">
        <div className="space-y-2">
          <div className="eyebrow">
            <Sun className="w-3.5 h-3.5" />
            <span>{t('stars.eyebrow')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
            {t('stars.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
            {t('stars.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-200 dark:border-white/10 font-mono">
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10">
            <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">2026 Research</div>
            <div className="text-sm font-bold text-slate-900 dark:text-amber-300">10 Frontiers</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10">
            <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">Gaia DR4</div>
            <div className="text-sm font-bold text-slate-900 dark:text-sky-300">28M+ Binaries</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10">
            <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">Pop III ("Hebe")</div>
            <div className="text-sm font-bold text-slate-900 dark:text-emerald-300">&gt;100 M☉</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10">
            <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">Catalog Profiles</div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">{stars.length} Benchmark Stars</div>
          </div>
        </div>
      </div>

      {/* Interactive 10 Stellar Frontiers & Animated Physics Studio */}
      <StarsFrontiersStudio />

      {/* Interactive Hertzsprung–Russell Diagram & Fusion Chain */}
      <StellarHREvolutionDiagram />

      {/* Interactive Life Cycle Stepper */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
        <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <span>{t('stars.lifecycleTitle')}</span>
        </h2>

        <div className="flex flex-wrap gap-2">
          {stageKeys.map((key, idx) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTimelineStep(idx)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer ${activeTimelineStep === idx
                ? 'bg-amber-500 text-slate-950 font-bold border border-amber-400 shadow-sm'
                : 'glass-button text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
            >
              {t(`stars.stages.${key}.title`)}
            </button>
          ))}
        </div>

        <div className="p-4 rounded-xl border border-amber-500/25 bg-amber-500/5 space-y-1.5">
          <h3 className="text-base font-display font-bold text-amber-800 dark:text-amber-300">
            {t(`stars.stages.${stageKeys[activeTimelineStep]}.title`)}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-sans leading-relaxed">
            {t(`stars.stages.${stageKeys[activeTimelineStep]}.desc`)}
          </p>
        </div>
      </section>

      {/* Star Type Filters */}
      <div className="flex flex-wrap gap-2">
        {starTypes.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${selectedCategory === cat
              ? 'bg-sky-600 text-white font-bold'
              : 'glass-button text-slate-700 dark:text-slate-300'
              }`}
          >
            {t(`stars.filters.${cat}`, { defaultValue: cat })} {cat === 'All' ? `(${stars.length})` : ''}
          </button>
        ))}
      </div>

      {/* Featured Stars Grid */}
      {filteredStars.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center space-y-3 border border-slate-200 dark:border-white/10">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {t('stars.emptyFilter', { filter: t(`stars.filters.${selectedCategory}`, { defaultValue: selectedCategory }) })}
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 text-white hover:bg-sky-500"
          >
            {t('stars.showAllStars')}
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredStars.map((star) => (
          <div
            key={star.id}
            className="glass-panel rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between"
          >
            {star.image && (
              <div className="h-44 w-full relative overflow-hidden bg-slate-950">
                <SafeImage
                  src={star.image}
                  fallbackSrc={DEFAULT_COSMIC_FALLBACK}
                  alt={star.name}
                  loading="eager"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2 z-10">
                  <div className="rounded-full bg-slate-950/85 shrink-0">
                    <ScienceMediaBadge kind="Scientific Observation" source="ESA / NASA" compact />
                  </div>
                  <span dir="ltr" className="text-[10px] font-mono text-white/95 bg-slate-950/85 px-2.5 py-0.5 rounded-md border border-white/15 truncate max-w-[52%]">
                    {star.distanceFromEarth}
                  </span>
                </div>
              </div>
            )}

            <div className="p-5 space-y-3.5 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">{star.name}</h3>
                  <span className="text-[10px] font-mono text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/25 font-semibold">
                    {t(`stars.filters.${star.type}`, { defaultValue: star.type })}
                  </span>
                </div>
                <span className="text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold block mt-0.5">
                  {t('nebulae.constellation')}: {star.constellation}
                </span>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-sans mt-2 leading-relaxed">
                  {star.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-3 border-t border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400">
                <div>{t('stars.metrics.mass')}: <strong dir="ltr" className="text-slate-900 dark:text-white">{star.mass}</strong></div>
                <div>{t('stars.metrics.temperature')}: <strong dir="ltr" className="text-amber-700 dark:text-amber-300">{star.temperature}</strong></div>
              </div>

              <SourceBadge sources={star.sources} />
            </div>
          </div>
        ))}
      </div>
      )}

      <RelatedContentSection
        prev={{ label: 'Exoplanets', sub: 'Worlds Beyond the Sun', path: '/exoplanets' }}
        next={{ label: 'Nebulae', sub: 'Star-Forming Nurseries', path: '/nebulae' }}
        relatedPaths={['/solar-system', '/nebulae', '/black-holes']}
      />
    </div>
  );
};
