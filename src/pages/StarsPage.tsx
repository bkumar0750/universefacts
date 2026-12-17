import React, { useEffect, useState } from 'react';
import { starsData } from '../data/starsData';
import { getPublicStars } from '../lib/api/publicApi';
import type { Star } from '../types';
import { Clock, Sun } from 'lucide-react';
import { SourceBadge } from '../components/SourceBadge';
import { StellarHREvolutionDiagram } from '../components/diagrams/StellarHREvolutionDiagram';
import { ScienceMediaBadge } from '../components/ScienceMediaBadge';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../components/SafeImage';

export const StarsPage: React.FC = () => {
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

  const starTypes = ['All', 'Yellow Star', 'Red Dwarf', 'Supergiant', 'Blue Giant', 'White Dwarf', 'Neutron Star'];

  const filteredStars = stars.filter((s) =>
    selectedCategory === 'All' ? true : s.type === selectedCategory
  );

  const stellarEvolutionSteps = [
    { title: '1. Stellar Nursery / Protostar Nebula', desc: 'Gravitational collapse of an interstellar giant molecular hydrogen cloud creates a hot, dense protostellar core.' },
    { title: '2. Main Sequence Fusion', desc: 'Core hydrogen fuses into helium via the proton–proton chain or CNO cycle at temperatures exceeding 10 million Kelvin.' },
    { title: '3. Red Giant / Supergiant Phase', desc: 'Core hydrogen depletes; outer envelopes expand dramatically while core helium fuses into carbon and oxygen.' },
    { title: '4. Supernova or Planetary Nebula', desc: 'Massive stars undergo core-collapse supernova; Sun-like stars shed ionized envelopes into planetary nebulae.' },
    { title: '5. Stellar Remnant', desc: 'Degenerate core stabilizes as a White Dwarf, Neutron Star (pulsar), or relativistic Black Hole.' },
  ];

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="eyebrow">
          <Sun className="w-3.5 h-3.5" />
          <span>STELLAR ASTROPHYSICS &amp; EVOLUTION</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
          Stars &amp; Stellar Evolution
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
          From long-lived M-dwarf stars burning hydrogen for trillions of years to luminous blue giants and red supergiants that forge carbon, oxygen, and iron before exploding as supernovae.
        </p>
      </div>

      {/* Interactive Hertzsprung–Russell Diagram & Fusion Chain */}
      <StellarHREvolutionDiagram />

      {/* Interactive Life Cycle Stepper */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
        <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <span>Five Stages of Stellar Life</span>
        </h2>

        <div className="flex flex-wrap gap-2">
          {stellarEvolutionSteps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTimelineStep(idx)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${activeTimelineStep === idx
                ? 'bg-amber-600 text-white font-bold'
                : 'glass-button text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
            >
              {step.title}
            </button>
          ))}
        </div>

        <div className="p-4 rounded-xl border border-amber-500/25 bg-amber-500/5 space-y-1.5">
          <h3 className="text-base font-display font-bold text-amber-800 dark:text-amber-300">
            {stellarEvolutionSteps[activeTimelineStep].title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-sans leading-relaxed">
            {stellarEvolutionSteps[activeTimelineStep].desc}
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
            {cat} {cat === 'All' ? `(${stars.length})` : ''}
          </button>
        ))}
      </div>

      {/* Featured Stars Grid */}
      {filteredStars.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center space-y-3 border border-slate-200 dark:border-white/10">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            No stars matched "{selectedCategory}".
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 text-white hover:bg-sky-500"
          >
            Show All Stars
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
                  loading="lazy"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                  <ScienceMediaBadge kind="Scientific Observation" source="ESA / NASA" compact />
                  <span className="text-[10px] font-mono text-white/95 bg-slate-950/85 px-2.5 py-0.5 rounded-md border border-white/15">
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
                    {star.type}
                  </span>
                </div>
                <span className="text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold block mt-0.5">
                  Constellation: {star.constellation}
                </span>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-sans mt-2 leading-relaxed">
                  {star.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-3 border-t border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400">
                <div>Mass: <strong className="text-slate-900 dark:text-white">{star.mass}</strong></div>
                <div>Temp: <strong className="text-amber-700 dark:text-amber-300">{star.temperature}</strong></div>
              </div>

              <SourceBadge sources={star.sources} />
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
};
