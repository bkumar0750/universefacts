import React, { useState } from 'react';
import { Orbit, Pause, Play } from 'lucide-react';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

interface InteriorModel {
  id: 'terrestrial' | 'gas' | 'ice' | 'dwarf';
  title: string;
  examples: string;
  layers: { name: string; color: string; r: number; note: string }[];
}

const INTERIOR_MODELS: InteriorModel[] = [
  {
    id: 'terrestrial',
    title: 'Terrestrial Rocky Worlds',
    examples: 'Mercury, Venus, Earth, Mars',
    layers: [
      { name: 'Silicate Crust', color: '#38bdf8', r: 72, note: 'Rigid rocky crust (basalt / granite)' },
      { name: 'Silicate Mantle', color: '#ea580c', r: 58, note: 'Magnesium-iron silicate convection mantle' },
      { name: 'Iron-Nickel Core', color: '#facc15', r: 30, note: 'High-density metallic Fe-Ni core (partially molten)' },
    ],
  },
  {
    id: 'gas',
    title: 'Gas Giants',
    examples: 'Jupiter, Saturn',
    layers: [
      { name: 'Molecular H₂ / He Atmosphere', color: '#fdba74', r: 72, note: 'Banded ammonia clouds & supersonic jet streams' },
      { name: 'Liquid Metallic Hydrogen', color: '#60a5fa', r: 54, note: 'Ionized conductive hydrogen generating colossal magnetic fields' },
      { name: 'Dilute Rock-Ice Core', color: '#e2e8f0', r: 20, note: 'Dense high-pressure mixture of silicates, metals & ices' },
    ],
  },
  {
    id: 'ice',
    title: 'Ice Giants',
    examples: 'Uranus, Neptune',
    layers: [
      { name: 'H₂, He, Methane Envelope', color: '#22d3ee', r: 72, note: 'Methane absorbs red wavelengths creating cyan-blue hue' },
      { name: 'Water-Ammonia-Methane Mantle', color: '#0284c7', r: 52, note: 'Hot superionic "ice" fluid driving offset magnetic dynamos' },
      { name: 'Silicate-Iron Core', color: '#94a3b8', r: 22, note: 'Earth-sized rocky core compressed under extreme pressure' },
    ],
  },
  {
    id: 'dwarf',
    title: 'Kuiper Belt & Dwarf Worlds',
    examples: 'Pluto, Ceres, Eris',
    layers: [
      { name: 'Nitrogen / Water-Ice Crust', color: '#e2e8f0', r: 72, note: 'Volatile CH₄ / CO / N₂ glacial plains & cryogenic ridges' },
      { name: 'Water-Ice / Brine Mantle', color: '#38bdf8', r: 54, note: 'Suspected subsurface briny ocean or hydrated clay layer' },
      { name: 'Differentiated Rocky Core', color: '#64748b', r: 34, note: 'Silicate mineral interior supplying radiogenic warmth' },
    ],
  },
];

const KEPLER_RATES = [
  { name: 'Mercury', au: '0.39 AU', speed: '47.4 km/s', period: '88 d', dur: 2.2, color: '#94a3b8' },
  { name: 'Venus', au: '0.72 AU', speed: '35.0 km/s', period: '225 d', dur: 3.4, color: '#f59e0b' },
  { name: 'Earth', au: '1.00 AU', speed: '29.8 km/s', period: '365 d', dur: 4.5, color: '#38bdf8' },
  { name: 'Mars', au: '1.52 AU', speed: '24.1 km/s', period: '687 d', dur: 6.2, color: '#ef4444' },
  { name: 'Jupiter', au: '5.20 AU', speed: '13.1 km/s', period: '11.9 y', dur: 11.5, color: '#fb923c' },
  { name: 'Saturn', au: '9.58 AU', speed: '9.7 km/s', period: '29.4 y', dur: 17, color: '#fcd34d' },
];

export const SolarSystemScaleDiagram: React.FC = () => {
  const [modelId, setModelId] = useState<InteriorModel['id']>('terrestrial');
  const [orbitActive, setOrbitActive] = useState(true);

  const model = INTERIOR_MODELS.find((m) => m.id === modelId) || INTERIOR_MODELS[0];

  return (
    <section className="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <span className="text-[11px] font-mono font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            Comparative Planetology
          </span>
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
            <Orbit className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <span>Planetary Interior Cross-Sections &amp; Keplerian Orbital Motion</span>
          </h2>
        </div>
        <ScienceMediaBadge kind="Scientific Illustration" source="NASA JPL" className="!bg-slate-900 text-sky-200" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interior Cross-Section Inspector */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {INTERIOR_MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setModelId(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  modelId === m.id
                    ? 'bg-sky-600 text-white font-semibold'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {m.title}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <svg viewBox="0 0 180 180" className="sm:col-span-5 w-40 h-40 mx-auto" role="img" aria-label={`${model.title} interior cross-section`}>
              {model.layers.map((layer) => (
                <circle key={layer.name} cx="90" cy="90" r={layer.r} fill={layer.color} stroke="#0f172a" strokeWidth="1.5" />
              ))}
            </svg>

            <div className="sm:col-span-7 space-y-2 text-xs">
              <div>
                <h3 className="font-display font-bold text-white text-sm">{model.title}</h3>
                <p className="text-[11px] font-mono text-sky-300">{model.examples}</p>
              </div>
              <div className="space-y-1.5">
                {model.layers.map((layer) => (
                  <div key={layer.name} className="flex items-start gap-2">
                    <span className="w-2.5 h-2.5 rounded-full mt-1 shrink-0" style={{ backgroundColor: layer.color }} />
                    <div>
                      <span className="font-mono font-semibold text-white block text-[11px]">{layer.name}</span>
                      <span className="text-[11px] text-slate-400">{layer.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Kepler's Third Law Orbital Velocity SVG */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-display font-bold text-slate-900 dark:text-white">
              Keplerian Orbital Velocity vs Solar Distance
            </span>
            <button
              type="button"
              onClick={() => setOrbitActive((o) => !o)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-700 dark:text-slate-200 hover:border-sky-500/40"
            >
              {orbitActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{orbitActive ? 'Pause' : 'Play'}</span>
            </button>
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2.5">
            {KEPLER_RATES.map((p) => (
              <div key={p.name} className="space-y-1 text-[11px] font-mono">
                <div className="flex items-center justify-between text-slate-200">
                  <span>
                    <strong>{p.name}</strong> <span className="text-slate-400">({p.au})</span>
                  </span>
                  <span className="text-sky-300">{p.speed} · Year: {p.period}</span>
                </div>
                <div className="relative h-3 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                  <div
                    className="absolute top-0.5 bottom-0.5 w-3 rounded-full"
                    style={{
                      backgroundColor: p.color,
                      left: orbitActive ? undefined : '45%',
                      animation: orbitActive ? `kepler-slide ${p.dur}s linear infinite` : 'none',
                    }}
                  />
                </div>
              </div>
            ))}
            <p className="text-[11px] text-slate-400 pt-1">
              Inner planets experience stronger solar gravity and sweep through their orbits faster than outer giants.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes kepler-slide {
          0% { left: 2%; }
          50% { left: calc(98% - 12px); }
          100% { left: 2%; }
        }
      `}</style>
    </section>
  );
};
