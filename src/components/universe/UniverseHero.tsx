import React, { useState } from 'react';
import { ArrowRight, Compass, HelpCircle, Telescope } from 'lucide-react';

export const UniverseHero: React.FC = () => {
  const [zoomStep, setZoomStep] = useState<number>(0);
  const [isZooming, setIsZooming] = useState<boolean>(false);

  const HERO_ZOOM_STEPS = [
    { label: 'Earth', scale: '12,742 km', desc: 'Planetary reference surface' },
    { label: 'Earth-Moon', scale: '384,400 km', desc: 'Mean orbital separation' },
    { label: 'Solar System', scale: '100 AU (~15B km)', desc: 'Heliospheric boundary' },
    { label: 'Milky Way', scale: '100,000 ly', desc: 'Barred spiral disk' },
    { label: 'Local Group', scale: '10M ly', desc: 'Bound galaxy cluster' },
    { label: 'Virgo Basin', scale: '100M ly', desc: 'Supercluster filament' },
    { label: 'Cosmic Web', scale: '1B ly', desc: 'Baryon & dark-matter filaments' },
    { label: 'Observable Universe', scale: '93B ly', desc: 'Comoving particle horizon' },
  ];

  const handleTakeJourney = () => {
    setIsZooming(true);
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step < HERO_ZOOM_STEPS.length) {
        setZoomStep(step);
      } else {
        clearInterval(interval);
        setIsZooming(false);
      }
    }, 650);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="universe-hero-cinematic"
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070d1b] text-slate-900 dark:text-white p-6 sm:p-10 space-y-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="eyebrow">
          <Telescope className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Cosmology & Observable Universe</span>
        </div>
        <div className="text-xs font-mono text-slate-600 dark:text-slate-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Standard Model: ΛCDM Cosmology</span>
        </div>
      </div>

      <div className="space-y-4 max-w-3xl">
        <p className="text-xs font-mono text-sky-700 dark:text-sky-400 uppercase tracking-wider font-semibold">
          Active Horizon: {HERO_ZOOM_STEPS[zoomStep].label} ({HERO_ZOOM_STEPS[zoomStep].scale})
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.05]">
          The Observable Universe
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed border-l-2 border-sky-500/40 pl-4">
          Measurements from Planck, Hubble, JWST, and Euclid constrain the age, expansion rate, and composition of the cosmos—alongside open questions in dark matter and dark energy.
        </p>
      </div>

      {/* Interactive Scale Bar */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 font-mono text-xs space-y-2.5">
        <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 text-[11px]">
          <span>Planetary Scale</span>
          <span className="text-sky-700 dark:text-sky-400 font-semibold">{HERO_ZOOM_STEPS[zoomStep].desc}</span>
          <span>Particle Horizon</span>
        </div>
        <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-sky-600 dark:bg-sky-400 rounded-full transition-all duration-300"
            style={{ width: `${((zoomStep + 1) / HERO_ZOOM_STEPS.length) * 100}%` }}
          />
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {HERO_ZOOM_STEPS.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setZoomStep(idx)}
              className={`px-2.5 py-1 rounded-md text-[11px] transition-colors ${
                zoomStep === idx
                  ? 'bg-sky-600 text-white font-semibold'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => scrollToSection('scale-explorer')}
          className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs transition-colors inline-flex items-center gap-2"
        >
          <span>Explore Cosmic Scale</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={handleTakeJourney}
          disabled={isZooming}
          className="px-5 py-2.5 rounded-xl glass-button text-slate-800 dark:text-slate-200 font-semibold text-xs transition-colors inline-flex items-center gap-2 disabled:opacity-60"
        >
          <Compass className="w-4 h-4 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
          <span>{isZooming ? 'Stepping Scales…' : 'Animate Scale Ladder'}</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('open-questions-and-mythbuster')}
          className="px-4 py-2.5 rounded-xl glass-button text-slate-700 dark:text-slate-300 font-semibold text-xs transition-colors inline-flex items-center gap-2"
        >
          <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" strokeWidth={1.75} />
          <span>Open Questions</span>
        </button>
      </div>
    </section>
  );
};
