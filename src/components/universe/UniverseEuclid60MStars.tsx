import React, { useState } from 'react';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { SafeImage } from '../SafeImage';

export const UniverseEuclid60MStars: React.FC = () => {
  const [zoomStep, setZoomStep] = useState<number>(0);

  const EUCLID_STEPS = [
    {
      title: '1. 60 MILLION STARS IN ONE VIEW',
      scale: 'ESA Euclid Wide-Field Mosaic',
      desc: 'Euclid captured over 60 million individual stars in the crowded Milky Way central bulge in a single high-resolution survey dataset.',
      image: '/images/evolution/ch18-milky-way-spitzer.jpg',
      badge: 'ESA EUCLID 2026 RELEASE'
    },
    {
      title: '2. THE MILKY WAY GALAXY',
      scale: '100,000 Light-Years Diameter',
      desc: 'Our barred spiral galaxy disk containing 100 to 400 billion stars, dark matter halo, and central Sagittarius A* black hole.',
      image: '/images/evolution/ch18-milky-way-barred-spiral.jpg',
      badge: 'GALACTIC SCALE'
    },
    {
      title: '3. 900M+ CATALOGED GALAXIES',
      scale: '1,900+ Sq. Deg DR1 Foundation',
      desc: 'Euclid’s 2026 foundation release spans ~900 million galaxies and 160 million spectra to trace dark matter via weak gravitational lensing.',
      image: '/images/evolution/ch19-local-group-galactic-neighbours.jpg',
      badge: 'COSMIC STRUCTURE SURVEY'
    },
    {
      title: '4. OBSERVABLE UNIVERSE HORIZON',
      scale: '93 Billion Light-Years Comoving Diameter',
      desc: 'The complete observable volume containing an estimated 2 trillion galaxies across cosmic time back to the Big Bang.',
      image: '/images/evolution/ch10-hubble-deep-field.jpg',
      badge: 'COSMOLOGICAL HORIZON'
    }
  ];

  const current = EUCLID_STEPS[zoomStep];

  return (
    <section id="euclid-60m-stars-zoom" className="glass-panel p-5 sm:p-8 rounded-3xl border border-cyan-500/40 space-y-6 shadow-2xl transition-colors">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300">
            <Eye className="w-4 h-4 text-cyan-500" />
            <span>ESA EUCLID 2026 DEEP FIELD SURVEY</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white mt-1">
            HOW MUCH CAN ONE TELESCOPE SEE?
          </h2>
        </div>

        <span className="text-xs font-mono font-bold text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 px-3.5 py-1.5 rounded-xl border border-cyan-500/30 self-start sm:self-auto">
          Zoom Step {zoomStep + 1} of {EUCLID_STEPS.length}
        </span>
      </div>

      {/* Step Selector Ribbon */}
      <div className="flex flex-wrap gap-2 font-mono text-xs">
        {EUCLID_STEPS.map((s, idx) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setZoomStep(idx)}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono cursor-pointer transition-all ${
              zoomStep === idx
                ? 'bg-cyan-500/20 text-cyan-900 dark:text-cyan-200 border border-cyan-500/50 font-bold shadow-md'
                : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {s.title.split('.')[1]}
          </button>
        ))}
      </div>

      {/* Canvas Zoom Frame */}
      <div className="relative w-full h-[320px] sm:h-[420px] rounded-2xl border border-cyan-500/40 bg-slate-950 overflow-hidden shadow-2xl group">
        <SafeImage
          src={current.image}
          fallbackSrc="/images/evolution/ch10-hubble-deep-field.jpg"
          alt={current.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/25" />

        <div className="relative z-10 h-full p-4 sm:p-6 flex flex-col justify-between">
          {/* Top Badges */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-slate-950/85 text-cyan-200 border border-cyan-400/40 backdrop-blur-md">
              {current.badge}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-slate-950/85 text-purple-200 border border-purple-400/40 backdrop-blur-md">
              {current.scale}
            </span>
          </div>

          {/* Bottom Details Overlay */}
          <div className="space-y-1.5 max-w-2xl text-white font-mono px-8 sm:px-10">
            <h3 className="text-xl sm:text-3xl font-display font-extrabold drop-shadow">
              {current.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed drop-shadow">
              {current.desc}
            </p>
          </div>
        </div>

        {/* Controls Overlay */}
        <div className="absolute inset-y-0 inset-x-3 flex items-center justify-between pointer-events-none z-20">
          <button
            type="button"
            aria-label="Previous zoom step"
            onClick={() => setZoomStep((prev) => Math.max(0, prev - 1))}
            disabled={zoomStep === 0}
            className={`p-2.5 rounded-full backdrop-blur-md transition-all pointer-events-auto ${
              zoomStep === 0 ? 'opacity-30 cursor-not-allowed bg-slate-900/50 text-slate-400' : 'bg-slate-900/85 text-white hover:bg-cyan-500 hover:text-black'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next zoom step"
            onClick={() => setZoomStep((prev) => Math.min(EUCLID_STEPS.length - 1, prev + 1))}
            disabled={zoomStep === EUCLID_STEPS.length - 1}
            className={`p-2.5 rounded-full backdrop-blur-md transition-all pointer-events-auto ${
              zoomStep === EUCLID_STEPS.length - 1 ? 'opacity-30 cursor-not-allowed bg-slate-900/50 text-slate-400' : 'bg-slate-900/85 text-white hover:bg-cyan-500 hover:text-black'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

    </section>
  );
};
