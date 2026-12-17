import React, { useState } from 'react';
import { CircleDot, Droplets, Moon as MoonIcon, Sparkles } from 'lucide-react';
import type { Moon } from '../../types';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

export const BlackHoleLensingDiagram: React.FC = () => {
  const [massSolar, setMassSolar] = useState<'stellar' | 'sgra' | 'm87'>('m87');

  const specs = {
    stellar: { label: 'Cygnus X-1 (Stellar)', mass: '21.2 M☉', horizon: '~62 km', scaleNote: 'Fits inside a metropolitan region' },
    sgra: { label: 'Sagittarius A* (Milky Way)', mass: '4.15 Million M☉', horizon: '~12 Million km', scaleNote: 'Smaller than Mercury’s orbit around the Sun' },
    m87: { label: 'M87* (Virgo A)', mass: '6.5 Billion M☉', horizon: '~19 Billion km', scaleNote: 'Exceeds the diameter of Pluto’s orbit (~130 AU)' },
  }[massSolar];

  return (
    <section className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <span className="text-[11px] font-mono font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            General Relativity Diagram
          </span>
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
            <CircleDot className="w-5 h-5 text-sky-500" />
            <span>Gravitational Lensing, Photon Ring &amp; Event Horizon Scale</span>
          </h2>
        </div>
        <ScienceMediaBadge kind="Scientific Illustration" source="Event Horizon Telescope / NASA" className="!bg-slate-900 text-sky-200" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-6 rounded-xl bg-slate-950 border border-slate-800 p-4">
          <svg
            viewBox="0 0 460 220"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram showing spacetime curvature, gravitational bending of light around the photon ring, accretion disk, and Schwarzschild event horizon"
          >
            {/* Warped Spacetime Grid */}
            <path d="M 30 165 Q 230 175 430 165" stroke="#1e293b" strokeWidth="1" fill="none" />
            <path d="M 60 185 Q 230 225 400 185" stroke="#0284c7" strokeOpacity="0.45" strokeWidth="1.2" fill="none" />

            {/* Gravitationally Bent Light Rays */}
            <path d="M 25 48 C 165 48, 225 72, 435 125" stroke="#fde047" strokeWidth="1.4" strokeDasharray="5 4" fill="none" />
            <path d="M 25 142 C 165 142, 225 118, 435 70" stroke="#fde047" strokeWidth="1.4" strokeDasharray="5 4" fill="none" />
            <text x="16" y="34" fill="#fef08a" fontSize="9.5" fontFamily="monospace">Light Deflected by Spacetime Curvature</text>

            {/* Accretion Disk */}
            <ellipse cx="230" cy="105" rx="115" ry="26" fill="none" stroke="#f97316" strokeWidth="7" strokeOpacity="0.55" />
            <ellipse cx="230" cy="105" rx="92" ry="18" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeOpacity="0.85" />

            {/* Photon Sphere Ring */}
            <circle cx="230" cy="105" r="46" fill="none" stroke="#fef08a" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Event Horizon Shadow */}
            <circle cx="230" cy="105" r="36" fill="#000000" stroke="#38bdf8" strokeWidth="1.5" />

            {/* Annotations */}
            <line x1="266" y1="95" x2="345" y2="55" stroke="#38bdf8" strokeWidth="1" />
            <text x="348" y="58" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">Event Horizon (r_s)</text>

            <line x1="276" y1="112" x2="345" y2="128" stroke="#fef08a" strokeWidth="1" />
            <text x="348" y="131" fill="#fde047" fontSize="9.5" fontFamily="monospace">Photon Ring (1.5 r_s)</text>

            <text x="20" y="206" fill="#fdba74" fontSize="9.5" fontFamily="monospace">Relativistic Doppler-beamed Accretion Plasma</text>
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {([
              ['stellar', 'Stellar (21 M☉)'],
              ['sgra', 'Sgr A* (4.15M M☉)'],
              ['m87', 'M87* (6.5B M☉)'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMassSolar(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  massSolar === key
                    ? 'bg-sky-600 text-white font-semibold'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <strong className="font-display text-sm text-slate-900 dark:text-white">{specs.label}</strong>
              <span className="font-mono font-bold text-sky-700 dark:text-sky-300">{specs.mass}</span>
            </div>
            <p className="font-mono text-slate-700 dark:text-slate-200">
              Schwarzschild Horizon Radius: <strong>{specs.horizon}</strong>
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Scale comparison: {specs.scaleNote}. The Event Horizon Telescope resolves shadow rings formed when photons skim the unstable 1.5 r_s photon orbit before escaping toward Earth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const NebulaSpectroscopyDiagram: React.FC = () => {
  return (
    <section className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <span className="text-[11px] font-mono font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            Atomic Emission &amp; Ionization Physics
          </span>
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
            <Sparkles className="w-5 h-5 text-sky-500" />
            <span>Why Nebulae Glow: Optical Emission &amp; Scattering Channels</span>
          </h2>
        </div>
        <ScienceMediaBadge kind="Scientific Illustration" source="STScI / NASA" className="!bg-slate-900 text-sky-200" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between font-mono">
            <span className="text-rose-400 font-bold">H-alpha (656.3 nm)</span>
            <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300">Emission</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Hot O/B star ultraviolet photons ionize neutral hydrogen clouds; recombining electrons cascade and emit deep red H-alpha light (e.g., Orion Nebula).
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between font-mono">
            <span className="text-teal-300 font-bold">[O III] (500.7 nm)</span>
            <span className="px-2 py-0.5 rounded bg-teal-500/15 text-teal-300">Planetary Shell</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Exposed ~100,000 K white dwarf cores excite expelled shells of doubly ionized oxygen and nitrogen, glowing bright teal-green in thin vacuum.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between font-mono">
            <span className="text-sky-300 font-bold">Synchrotron &amp; Dust</span>
            <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300">Supernova / Reflection</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Relativistic electrons spiraling around pulsar magnetic fields radiate polarized optical &amp; X-ray synchrotron glow across supernova remnants like the Crab Nebula.
          </p>
        </div>
      </div>
    </section>
  );
};

export const MoonScaleDiagram: React.FC<{ moons: Moon[] }> = ({ moons }) => {
  const maxKm = 5268;
  const topMoons = moons.slice(0, 8).map((m) => {
    const numeric = Number(String(m.diameter || '').replace(/[^0-9.]/g, '')) || 1000;
    const isOceanWorld = /europa|enceladus|ganymede|titan/i.test(m.name);
    return { ...m, km: numeric, pct: Math.max(8, Math.min(100, Math.round((numeric / maxKm) * 100))), isOceanWorld };
  });

  return (
    <section className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <span className="text-[11px] font-mono font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            Satellite Size &amp; Astrobiology Comparison
          </span>
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
            <MoonIcon className="w-5 h-5 text-sky-500" />
            <span>Comparative Moon Diameters &amp; Subsurface Ocean Worlds</span>
          </h2>
        </div>
        <ScienceMediaBadge kind="Data Visualization" source="NASA JPL" className="!bg-slate-900 text-sky-200" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {topMoons.map((m) => (
          <div key={m.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-1.5">
                <span>{m.name}</span>
                <span className="text-[10px] font-mono font-normal text-slate-500">({m.parentPlanet})</span>
                {m.isOceanWorld && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[9px] font-mono">
                    <Droplets className="w-2.5 h-2.5" /> Subsurface Ocean
                  </span>
                )}
              </span>
              <span className="font-mono font-semibold text-sky-700 dark:text-sky-300">{m.diameter}</span>
            </div>
            <div className="compare-bar-track">
              <div className="compare-bar-fill" style={{ width: `${m.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
