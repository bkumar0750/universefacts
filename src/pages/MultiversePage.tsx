import React from 'react';
import { useTranslation } from 'react-i18next';
import { multiverseData } from '../data/multiverseData';
import { AlertTriangle, Layers } from 'lucide-react';
import { SourceBadge } from '../components/SourceBadge';
import { ScienceMediaBadge } from '../components/ScienceMediaBadge';
import { MultiverseFrontiersStudio } from '../components/deep-space/MultiverseFrontiersStudio';
import { RelatedContentSection } from '../components/RelatedContentSection';

export const MultiversePage: React.FC = () => {
  const { t } = useTranslation('deep-space');
  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="eyebrow">
          <Layers className="w-3.5 h-3.5" />
          <span>{t('multiverse.eyebrow')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
          {t('multiverse.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
          {t('multiverse.subtitle')}
        </p>
      </div>

      {/* Scientific Rigor Disclaimer Banner */}
      <div className="scientific-disclaimer flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h2 className="font-display font-bold text-sm text-amber-900 dark:text-amber-300">
            {t('multiverse.disclaimerTitle')}
          </h2>
          <p className="text-xs font-sans text-slate-700 dark:text-slate-200 leading-relaxed">
            {t('multiverse.disclaimerBody')}
          </p>
        </div>
      </div>

      {/* Theoretical Horizon & Bubble Nucleation Diagram */}
      <section className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
            {t('multiverse.diagramTitle')}
          </h2>
          <ScienceMediaBadge kind="Scientific Illustration" source="Theoretical Cosmology" className="!bg-slate-900 text-sky-200" />
        </div>
        <div className="rounded-xl bg-slate-950 border border-slate-800 p-4">
          <svg viewBox="0 0 540 150" className="w-full h-auto" role="img" aria-label="Schematic contrast between our 93-billion-light-year causal observable universe and hypothetical inflationary pocket universes">
            <rect x="8" y="8" width="524" height="134" rx="12" fill="#020617" stroke="#1e293b" />
            <circle cx="110" cy="75" r="46" fill="#0ea5e9" fillOpacity="0.16" stroke="#38bdf8" strokeDasharray="4 3" strokeWidth="1.5" />
            <circle cx="110" cy="75" r="5" fill="#fbbf24" />
            <text x="166" y="64" fill="#7dd3fc" fontSize="10" fontFamily="monospace" fontWeight="bold">Our Observable Horizon (93B ly)</text>
            <text x="166" y="80" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">Light limit since Big Bang recombination</text>

            <circle cx="430" cy="52" r="28" fill="#1e293b" fillOpacity="0.55" stroke="#64748b" strokeDasharray="3 3" />
            <circle cx="485" cy="94" r="24" fill="#1e293b" fillOpacity="0.55" stroke="#64748b" strokeDasharray="3 3" />
            <text x="385" y="128" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">Causally Unobservable Models</text>
          </svg>
        </div>
      </section>

      {/* Interactive 5-Frontier Empirical & Theoretical Multiverse Studio */}
      <MultiverseFrontiersStudio />

      {/* Multiverse Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {multiverseData.map((item) => (
          <div
            key={item.id}
            className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-amber-800 dark:text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/30">
                  {item.status}
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{item.category}</span>
              </div>

              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">{item.name}</h3>
              <div className="text-xs font-mono text-sky-700 dark:text-sky-400 font-semibold">
                {t('multiverse.proponents')}: {item.proponent}
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed pt-1">
                {item.coreConcept}
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-white/10 text-xs font-sans">
              <div>
                <strong className="text-emerald-700 dark:text-emerald-400 font-mono block text-[11px] uppercase">
                  {t('multiverse.keyArguments')}
                </strong>
                <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-1 mt-1">
                  {item.keyArguments.map((arg, i) => (
                    <li key={i}>{arg}</li>
                  ))}
                </ul>
              </div>

              <div>
                <strong className="text-amber-700 dark:text-amber-400 font-mono block text-[11px] uppercase">
                  {t('multiverse.scientificCritiques')}
                </strong>
                <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 space-y-1 mt-1">
                  {item.scientificCritiques.map((crit, i) => (
                    <li key={i}>{crit}</li>
                  ))}
                </ul>
              </div>
            </div>

            <SourceBadge sources={item.sources} />
          </div>
        ))}
      </div>

      <RelatedContentSection
        prev={{ label: 'Observable Universe', sub: '13.8B-yr Cosmic Horizon', path: '/universe' }}
        next={{ label: 'Black Holes Archive', sub: 'Event Horizons & Relativistic Jets', path: '/black-holes' }}
        relatedPaths={['/universe', '/black-holes', '/galaxies']}
        heading="Explore Related Deep Space"
      />
    </div>
  );
};
