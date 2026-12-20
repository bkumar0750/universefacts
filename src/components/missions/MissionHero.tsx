import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Compass, Layers, Radio, Rocket, ShieldCheck } from 'lucide-react';

export const MissionHero: React.FC = () => {
  const { t } = useTranslation(['missions']);
  const [activeStep, setActiveStep] = useState<number>(0);

  const STEPS = [
    { title: '1. Assembly', desc: 'Ground engineering teams integrate scientific instruments, bus avionics, and launch vehicle interfaces.' },
    { title: '2. Launch', desc: 'Propulsion stages lift the spacecraft through the atmosphere and establish orbital insertion velocity.' },
    { title: '3. Separation', desc: 'Payload fairings jettison and upper stages place the craft onto its planned transfer trajectory.' },
    { title: '4. Cruise', desc: 'Interplanetary navigation uses gravity assists, deep-space tracking, and trajectory correction burns.' },
    { title: '5. Arrival', desc: 'Spacecraft execute orbit insertion, descent, soft landing, or Lagrange-point stationkeeping.' },
    { title: '6. Science Ops', desc: 'Spectrometers, cameras, and magnetometers transmit telemetry and peer-reviewed datasets to Earth.' },
  ];

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="rounded-2xl bg-white dark:bg-[#070d1b] text-slate-900 dark:text-white p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4 text-xs font-mono">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 font-semibold">
          <Rocket className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>{t('missions:eyebrow')}</span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>NASA / ISRO / ESA / JAXA / Commercial</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h1 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-[1.08]">
            {t('missions:title')}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {t('missions:subtitle')}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => scrollToId('mission-cards')}
              className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors inline-flex items-center gap-2"
            >
              <span>{t('missions:categories.ALL')}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => scrollToId('launch-watch-2026')}
              className="px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 border border-amber-500/35 text-xs font-semibold transition-colors"
            >
              2026 Launch Watch
            </button>
            <button
              type="button"
              onClick={() => scrollToId('isro-space-hub')}
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors"
            >
              ISRO Program Hub
            </button>
            <button
              type="button"
              onClick={() => scrollToId('spacecraft-3d-viewer')}
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
              <span>Spacecraft 3D Anatomy</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToId('mission-control-telemetry')}
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <Radio className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} />
              <span>Signal Telemetry</span>
            </button>
          </div>
        </div>

        {/* Mission Lifecycle Panel */}
        <div className="lg:col-span-5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
            <span>Mission Lifecycle Phases</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 font-mono">
            {STEPS.map((step, idx) => (
              <button
                key={step.title}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`px-2.5 py-2 rounded-lg border text-left text-[11px] transition-colors ${activeStep === idx
                  ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/40'
                  }`}
              >
                {step.title}
              </button>
            ))}
          </div>

          <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <span className="font-mono text-sky-700 dark:text-sky-400 font-semibold block mb-0.5">
              {STEPS[activeStep].title}
            </span>
            {STEPS[activeStep].desc}
          </div>
        </div>
      </div>
    </section>
  );
};
