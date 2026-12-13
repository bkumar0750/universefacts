import React, { useState } from 'react';
import { ArrowRight, Compass, HelpCircle, Play, Telescope } from 'lucide-react';
import { GalaxySpiralIcon } from '../AstronomyIcons';

interface GalaxyHeroProps {
  onEnter?: () => void;
  onExploreMilkyWay?: () => void;
  onShowRandomFact?: () => void;
}

const SCALE_STEPS = [
  { name: 'Earth', scale: '12,742 km', desc: 'Planetary reference sphere' },
  { name: 'Solar System', scale: '100 AU', desc: 'Sun and heliosphere boundary' },
  { name: 'Milky Way', scale: '100,000 ly', desc: 'Barred spiral galaxy home' },
  { name: 'Local Group', scale: '10M ly', desc: '50+ gravitationally bound galaxies' },
  { name: 'Galaxy Clusters', scale: '100M ly', desc: 'Dark-matter-bound superstructures' },
  { name: 'Cosmic Web', scale: '1B ly', desc: 'Intergalactic filaments and voids' },
  { name: 'Observable Horizon', scale: '93B ly', desc: 'Comoving light sphere' },
];

export const GalaxyHero: React.FC<GalaxyHeroProps> = ({
  onEnter = () => document.getElementById('galaxy-explorer')?.scrollIntoView({ behavior: 'smooth' }),
  onExploreMilkyWay = () => document.getElementById('milky-way-cutaway')?.scrollIntoView({ behavior: 'smooth' }),
  onShowRandomFact = () => document.getElementById('galaxy-huge-facts')?.scrollIntoView({ behavior: 'smooth' }),
}) => {
  const [activeStep, setActiveStep] = useState<number>(2);
  const [isPlayingAnimation, setIsPlayingAnimation] = useState<boolean>(false);

  const handleRunAnimation = () => {
    setIsPlayingAnimation(true);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < SCALE_STEPS.length) {
        setActiveStep(step);
      } else {
        clearInterval(interval);
        setIsPlayingAnimation(false);
      }
    }, 650);
  };

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070d1b] p-6 sm:p-10 text-slate-900 dark:text-white space-y-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="eyebrow">
          <GalaxySpiralIcon className="w-3.5 h-3.5" />
          <span>Extragalactic Atlas</span>
        </div>

        <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
          Active Scale: <strong className="text-sky-700 dark:text-sky-300">{SCALE_STEPS[activeStep].scale}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.05]">
            Galaxies & Large-Scale Structure
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            From barred spiral disks and supermassive black hole cores to gravitational lensing halos and cosmic web filaments spanning hundreds of millions of light-years.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={onEnter}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white transition-colors inline-flex items-center gap-2"
            >
              <span>Explore Galaxies</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onExploreMilkyWay}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold glass-button text-slate-800 dark:text-slate-200 inline-flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
              <span>Milky Way Structure</span>
            </button>

            <button
              type="button"
              onClick={onShowRandomFact}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold glass-button text-slate-700 dark:text-slate-300 inline-flex items-center gap-2"
            >
              <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" strokeWidth={1.75} />
              <span>Key Phenomena</span>
            </button>
          </div>
        </div>

        {/* Scale Stepper Panel */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
              <Telescope className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
              Cosmic Scale Stepper
            </span>
            <button
              type="button"
              onClick={handleRunAnimation}
              disabled={isPlayingAnimation}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-semibold disabled:opacity-60"
            >
              <Play className="w-3 h-3" strokeWidth={1.75} />
              <span>{isPlayingAnimation ? 'Stepping…' : 'Animate'}</span>
            </button>
          </div>

          <div className="space-y-1.5 font-mono">
            {SCALE_STEPS.map((step, index) => (
              <button
                key={step.name}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`w-full px-3 py-2 rounded-lg text-left text-xs flex items-center justify-between border transition-colors ${
                  activeStep === index
                    ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/40'
                }`}
              >
                <span>{step.name}</span>
                <span className={activeStep === index ? 'text-sky-100' : 'text-slate-500'}>{step.scale}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
