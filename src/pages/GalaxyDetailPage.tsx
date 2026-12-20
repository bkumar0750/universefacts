import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { galaxiesData } from '../data/galaxiesData';
import { getPublicGalaxy } from '../lib/api/publicApi';
import type { Galaxy } from '../types';
import { ArrowLeft, ZoomIn } from 'lucide-react';
import { SourceBadge } from '../components/SourceBadge';
import { RelatedContentSection } from '../components/RelatedContentSection';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';

export const GalaxyDetailPage: React.FC = () => {
  const { t } = useTranslation('deep-space');
  const { galaxyId } = useParams<{ galaxyId: string }>();
  const navigate = useNavigate();

  const id = galaxyId || 'milky-way';
  const baseline = galaxiesData.find((g) => g.id.toLowerCase() === id.toLowerCase()) || null;
  const [galaxy, setGalaxy] = useState<(Galaxy & { constellation?: string; centralBlackHole?: string | null }) | null>(baseline);
  const [loading, setLoading] = useState(!baseline);
  const [zoomStep, setZoomStep] = useState<number>(0);

  useEffect(() => {
    let active = true;
    getPublicGalaxy(id)
      .then((res) => {
        if (active && res) setGalaxy(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading && !galaxy) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-xs font-mono text-slate-500">
        {t('galaxies.loading')}
      </div>
    );
  }

  if (!galaxy) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-4">
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white">{t('galaxies.notFound')}</h1>
        <button
          onClick={() => navigate('/galaxies')}
          className="px-6 py-2.5 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs shadow-lg"
        >
          {t('galaxies.backToGalaxies')}
        </button>
      </div>
    );
  }

  const zoomSteps = [
    { title: '1. Planet Earth', scale: '12,742 km', desc: 'Our blue home planet orbiting a single star inside the Orion-Cygnus spur.' },
    { title: '2. Solar System', scale: '100 AU (~15 billion km)', desc: 'Sun + 8 major planets + Kuiper Belt orbiting the Galactic Center every 230M years.' },
    { title: '3. Local Stellar Neighborhood', scale: '30 Light Years', desc: 'Solar neighborhood including Alpha Centauri (4.2 ly), Sirius, Vega, and Proxima.' },
    { title: `4. ${galaxy.name}`, scale: galaxy.diameter, desc: galaxy.description },
  ];

  return (
    <div className="space-y-10 pb-12">
      <button
        onClick={() => navigate('/galaxies')}
        className="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 hover:underline transition-colors"
      >
        <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
        <span>{t('galaxies.backToGalaxies')}</span>
      </button>

      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-5 relative overflow-hidden">
        {galaxy.image && (
          <div className="h-56 sm:h-72 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 relative overflow-hidden bg-slate-950">
            <SafeImage src={galaxy.image} fallbackSrc={DEFAULT_COSMIC_FALLBACK} alt={galaxy.name} className="w-full h-full object-cover opacity-85" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/15 border border-cyan-500/35 text-cyan-700 dark:text-cyan-300">
            {galaxy.type} GALAXY
          </span>
          <SourceBadge sources={galaxy.sources} />
        </div>

        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white">
          {galaxy.name}
        </h1>

        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
          {galaxy.description}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono pt-4 border-t border-slate-200 dark:border-white/10">
          <div>
            <span className="text-slate-500 block text-[10px]">{t('galaxies.metrics.distance')}</span>
            <strong dir="ltr" className="text-slate-900 dark:text-white">{galaxy.distance}</strong>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">{t('galaxies.metrics.diameter')}</span>
            <strong dir="ltr" className="text-cyan-700 dark:text-cyan-300">{galaxy.diameter}</strong>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">{t('galaxies.metrics.stars')}</span>
            <strong dir="ltr" className="text-amber-700 dark:text-amber-300">{galaxy.starCountEstimate}</strong>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">{t('galaxies.metrics.centralBlackHole')}</span>
            <strong className="text-purple-700 dark:text-purple-300">
              {galaxy.centralBlackHole || galaxy.constellation || 'Galactic Nucleus'}
            </strong>
          </div>
        </div>
      </div>

      {/* ZOOMABLE SCALE MAP */}
      <section className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ZoomIn className="w-5 h-5 text-cyan-500" />
            <span>Zoomable Cosmic Perspective Map</span>
          </h2>
          <span className="text-xs font-mono text-cyan-600 dark:text-cyan-300">Click steps to zoom outwards</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {zoomSteps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setZoomStep(idx)}
              className={`p-3 rounded-xl text-left text-xs font-mono transition-all ${zoomStep === idx
                ? 'bg-cyan-500/20 text-cyan-800 dark:text-cyan-300 border border-cyan-500/50 shadow-md font-bold'
                : 'glass-button text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
            >
              <div className="text-[10px] text-slate-500 dark:text-slate-400">{step.scale}</div>
              <div className="font-bold text-slate-900 dark:text-white text-xs mt-0.5">{step.title}</div>
            </button>
          ))}
        </div>

        <div className="relative w-full min-h-[240px] bg-slate-950 rounded-xl border border-white/10 flex items-center justify-center p-6 text-center overflow-hidden">
          <div className="max-w-xl space-y-3 z-10">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
              Scale Level {zoomStep + 1} / 4 • {zoomSteps[zoomStep].scale}
            </span>
            <h3 className="text-2xl font-display font-bold text-white">{zoomSteps[zoomStep].title}</h3>
            <p className="text-sm text-slate-300 font-sans leading-relaxed">{zoomSteps[zoomStep].desc}</p>
          </div>
        </div>
      </section>

      {/* NOTABLE FEATURES */}
      {galaxy.notableFeatures && galaxy.notableFeatures.length > 0 && (
        <section className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">Notable Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {galaxy.notableFeatures.map((feat, idx) => (
              <div key={idx} className="glass-card p-4 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-mono text-cyan-700 dark:text-cyan-300">
                • {feat}
              </div>
            ))}
          </div>
        </section>
      )}

      {(() => {
        const idx = galaxiesData.findIndex((g) => g.id.toLowerCase() === id.toLowerCase());
        const prevItem = idx > 0 ? galaxiesData[idx - 1] : null;
        const nextItem = idx >= 0 && idx < galaxiesData.length - 1 ? galaxiesData[idx + 1] : null;
        return (
          <RelatedContentSection
            prev={prevItem ? { label: prevItem.name, sub: prevItem.type, path: `/galaxies/${prevItem.id}` } : null}
            next={nextItem ? { label: nextItem.name, sub: nextItem.type, path: `/galaxies/${nextItem.id}` } : null}
            relatedPaths={['/universe', '/black-holes', '/stars']}
            heading="Related Extragalactic Destinations"
          />
        );
      })()}
    </div>
  );
};
