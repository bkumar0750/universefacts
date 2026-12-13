import React, { useState } from 'react';
import { Atom, Pause, Play, Sun } from 'lucide-react';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

const HR_STARS = [
  { name: 'Rigel', type: 'Blue Supergiant', temp: '12,100 K', lum: '120,000 L☉', x: 105, y: 38, color: '#60a5fa', r: 8 },
  { name: 'Betelgeuse', type: 'Red Supergiant', temp: '3,500 K', lum: '126,000 L☉', x: 405, y: 36, color: '#ef4444', r: 10 },
  { name: 'Vega', type: 'Main Sequence A0V', temp: '9,600 K', lum: '40 L☉', x: 145, y: 112, color: '#93c5fd', r: 6 },
  { name: 'Sirius A', type: 'Main Sequence A1V', temp: '9,940 K', lum: '25.4 L☉', x: 135, y: 120, color: '#bfdbfe', r: 6 },
  { name: 'Sun', type: 'Yellow Dwarf G2V', temp: '5,778 K', lum: '1.0 L☉', x: 255, y: 158, color: '#facc15', r: 6.5 },
  { name: 'Proxima Centauri', type: 'Red Dwarf M5.5Ve', temp: '3,042 K', lum: '0.0017 L☉', x: 425, y: 222, color: '#f97316', r: 4.5 },
  { name: 'Sirius B', type: 'White Dwarf', temp: '25,200 K', lum: '0.056 L☉', x: 110, y: 215, color: '#e2e8f0', r: 4 },
];

export const StellarHREvolutionDiagram: React.FC = () => {
  const [selectedStar, setSelectedStar] = useState(HR_STARS[4]);
  const [fusionRunning, setFusionRunning] = useState(true);

  return (
    <section className="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <span className="text-[11px] font-mono font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            Astrophysics Schematic
          </span>
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
            <Sun className="w-5 h-5 text-amber-500" />
            <span>Hertzsprung–Russell Diagram &amp; Core Hydrogen Fusion</span>
          </h2>
        </div>
        <ScienceMediaBadge kind="Data Visualization" source="ESA Gaia / NASA" className="!bg-slate-900 text-amber-200" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive H-R Scatter Plot */}
        <div className="lg:col-span-7 rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3">
          <svg
            viewBox="0 0 500 265"
            className="w-full h-auto"
            role="img"
            aria-label="Hertzsprung-Russell diagram plotting stars by surface temperature and luminosity"
          >
            {/* Axes Grid */}
            <line x1="48" y1="20" x2="48" y2="238" stroke="#334155" strokeWidth="1" />
            <line x1="48" y1="238" x2="475" y2="238" stroke="#334155" strokeWidth="1" />

            {/* Main Sequence diagonal band */}
            <path d="M 75 45 Q 230 140 445 232" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="26" fill="none" strokeLinecap="round" />
            <text x="275" y="180" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace" transform="rotate(24 275 180)">
              Main Sequence Hydrogen Fusion Belt
            </text>

            {/* Spectral Region Labels */}
            <text x="65" y="253" fill="#93c5fd" fontSize="9.5" fontFamily="monospace">Hot (~30,000 K) · O/B</text>
            <text x="235" y="253" fill="#fde047" fontSize="9.5" fontFamily="monospace">5,800 K · G</text>
            <text x="385" y="253" fill="#fca5a5" fontSize="9.5" fontFamily="monospace">Cool (~3,000 K) · M</text>
            <text x="8" y="34" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">10⁵ L☉</text>
            <text x="12" y="160" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">1 L☉</text>
            <text x="8" y="232" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">10⁻⁴</text>

            {/* Plotted Stars */}
            {HR_STARS.map((star) => {
              const active = selectedStar.name === star.name;
              return (
                <g key={star.name} onClick={() => setSelectedStar(star)} className="cursor-pointer">
                  {active && <circle cx={star.x} cy={star.y} r={star.r + 6} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />}
                  <circle cx={star.x} cy={star.y} r={star.r} fill={star.color} stroke="#ffffff" strokeWidth={active ? 1.5 : 0.6} />
                  <text x={star.x + star.r + 5} y={star.y + 3} fill={active ? '#ffffff' : '#cbd5e1'} fontSize="10" fontFamily="monospace" fontWeight={active ? 'bold' : 'normal'}>
                    {star.name}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <strong className="text-white font-display">{selectedStar.name}</strong>{' '}
              <span className="text-slate-400 font-mono">({selectedStar.type})</span>
            </div>
            <div className="font-mono text-amber-300">
              {selectedStar.temp} · Luminosity {selectedStar.lum}
            </div>
          </div>
        </div>

        {/* Proton-Proton Nuclear Fusion Schematic */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Atom className="w-4 h-4 text-amber-500" />
              <span>Core Proton–Proton Fusion Chain</span>
            </h3>
            <button
              type="button"
              onClick={() => setFusionRunning((r) => !r)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-700 dark:text-slate-200 hover:border-amber-500/40"
            >
              {fusionRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{fusionRunning ? 'Pause' : 'Play'}</span>
            </button>
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3">
            <svg viewBox="0 0 360 155" className="w-full h-auto" role="img" aria-label="4 Hydrogen protons fusing inside a 15 million Kelvin stellar core into Helium-4 plus gamma ray energy">
              {/* 4 Hydrogen Nuclei on Left */}
              {[42, 68, 94, 120].map((y, idx) => (
                <g key={y}>
                  <circle cx={fusionRunning ? 50 : 62} cy={y} r="10" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.2">
                    {fusionRunning && (
                      <animate attributeName="cx" values="35;115;35" dur={`${2.4 + idx * 0.15}s`} repeatCount="indefinite" />
                    )}
                  </circle>
                  <text x="12" y={y + 3} fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">¹H</text>
                </g>
              ))}

              {/* Core Reaction Zone */}
              <circle cx="175" cy="80" r="32" fill="#f59e0b" fillOpacity="0.22" stroke="#f59e0b" strokeDasharray="4 3" />
              <text x="148" y="77" fill="#fef08a" fontSize="9.5" fontFamily="monospace" fontWeight="bold">~15M K</text>
              <text x="147" y="90" fill="#fde047" fontSize="9" fontFamily="monospace">Fusion Core</text>

              {/* Helium-4 + Gamma Rays Output */}
              <g transform="translate(262, 65)">
                <circle cx="0" cy="0" r="10" fill="#f97316" />
                <circle cx="14" cy="0" r="10" fill="#64748b" />
                <circle cx="7" cy="13" r="10" fill="#f97316" />
                <circle cx="19" cy="13" r="10" fill="#64748b" />
              </g>
              <text x="294" y="82" fill="#fdba74" fontSize="10" fontFamily="monospace" fontWeight="bold">⁴He</text>
              <text x="245" y="128" fill="#fde047" fontSize="10" fontFamily="monospace">+ γ Energy (E = mc²)</text>
            </svg>

            <p className="text-xs text-slate-300 leading-relaxed">
              Inside main-sequence stars like our Sun, ~600 million metric tons of hydrogen fuse into helium every second, releasing photons that illuminate planets and sustain Earth’s biosphere.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
