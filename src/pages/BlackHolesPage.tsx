import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { blackHolesData } from '../data/blackHolesData';
import { getPublicBlackHoles } from '../lib/api/publicApi';
import type { BlackHole } from '../types';
import { BlackHoleVisualizer } from '../components/BlackHoleVisualizer';
import { BlackHoleLensingDiagram } from '../components/diagrams/CosmicAstrophysicsVisuals';
import { Flame } from 'lucide-react';
import { SourceBadge } from '../components/SourceBadge';
import { ScienceMediaBadge } from '../components/ScienceMediaBadge';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';
import { BlackHolesFrontiersStudio } from '../components/deep-space/BlackHolesFrontiersStudio';
import { RelatedContentSection } from '../components/RelatedContentSection';

export const BlackHolesPage: React.FC = () => {
  const { t } = useTranslation('black-holes');
  const [blackHoles, setBlackHoles] = useState<BlackHole[]>(blackHolesData);

  useEffect(() => {
    getPublicBlackHoles().then(setBlackHoles);
  }, []);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="eyebrow">
          <Flame className="w-3.5 h-3.5" />
          <span>{t('eyebrow')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
          {t('title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
          {t('subtitle')}
        </p>
      </div>

      {/* Gravitational Lensing, Photon Ring & Horizon Comparison Schematic */}
      <BlackHoleLensingDiagram />

      {/* Interactive 10-Frontier Relativity & Horizon Research Studio */}
      <BlackHolesFrontiersStudio />

      {/* Interactive Black Hole Structure Visualizer */}
      <BlackHoleVisualizer />

      {/* Famous Cataloged & Imaged Black Holes */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
          {t('catalogTitle')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {blackHoles.map((bh) => {
            const isEhtReal = /m87|sagittarius/i.test(bh.name);
            return (
              <div
                key={bh.id}
                className="glass-panel rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between"
              >
                {bh.image && (
                  <div className="h-44 w-full relative overflow-hidden bg-slate-950">
                    <SafeImage
                      src={bh.image}
                      fallbackSrc={DEFAULT_COSMIC_FALLBACK}
                      alt={`${bh.name} — ${bh.type}`}
                      loading="eager"
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    <div className="absolute top-3 start-3 end-3 flex items-center justify-between gap-2 z-10">
                      <div className="rounded-full bg-slate-950/85">
                        <ScienceMediaBadge
                          kind={isEhtReal ? 'Scientific Observation' : "Artist's Concept"}
                          source={isEhtReal ? t('ehtSource') : t('simSource')}
                          compact
                        />
                      </div>
                      <span dir="ltr" className="text-[10px] font-mono text-white/95 bg-slate-950/85 px-2.5 py-0.5 rounded-md border border-white/15">
                        {bh.distanceFromEarth}
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-5 space-y-3.5 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">{bh.name}</h3>
                      <span className="text-[10px] font-mono font-semibold text-sky-700 dark:text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/25">
                        {bh.type}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-sky-600 dark:text-sky-400 block mt-0.5 font-semibold">{bh.location}</span>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-sans mt-2 leading-relaxed">
                      {bh.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-3 border-t border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400">
                    <div>{t('metrics.mass')}: <strong dir="ltr" className="text-slate-900 dark:text-white">{bh.mass}</strong></div>
                    <div>{t('metrics.horizon')}: <strong dir="ltr" className="text-sky-700 dark:text-sky-300">{bh.eventHorizonRadius}</strong></div>
                  </div>

                  <SourceBadge sources={bh.sources} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <RelatedContentSection
        prev={{ label: 'Nebulae & Stellar Nurseries', sub: 'Ionized Shells & Protostars', path: '/nebulae' }}
        next={{ label: 'Multiverse Hypotheses', sub: 'CMB Bounds & Quantum Worlds', path: '/multiverse' }}
        relatedPaths={['/galaxies', '/nebulae', '/universe']}
        heading="Explore Related Deep Space"
      />
    </div>
  );
};
