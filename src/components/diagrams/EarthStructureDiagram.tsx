import React, { useState } from 'react';
import { Layers, Pause, Play, Shield, Wind } from 'lucide-react';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

interface LayerInfo {
  id: string;
  name: string;
  depthOrAltitude: string;
  temperature: string;
  composition: string;
  summary: string;
  color: string;
}

const INTERIOR_LAYERS: LayerInfo[] = [
  {
    id: 'crust',
    name: 'Lithosphere & Crust',
    depthOrAltitude: '0 – 70 km depth',
    temperature: 'Surface ~15 °C to 400 °C',
    composition: 'Silicate rocks (SiO₂, Al₂O₃), oceanic basalt & continental granite',
    summary: 'Rigid tectonic shell fractured into 7 major and dozens of minor plates driving earthquakes, volcanism, and mountain building.',
    color: '#38bdf8',
  },
  {
    id: 'mantle',
    name: 'Upper & Lower Mantle',
    depthOrAltitude: '70 – 2,890 km depth',
    temperature: '1,000 °C – 3,700 °C',
    composition: 'Magnesium-iron silicate perovskites (bridgmanite)',
    summary: 'Accounts for ~84% of Earth’s volume. Slow solid-state convection (~cm/year) transfers internal heat and moves tectonic plates.',
    color: '#f97316',
  },
  {
    id: 'outer-core',
    name: 'Liquid Outer Core (Geodynamo)',
    depthOrAltitude: '2,890 – 5,150 km depth',
    temperature: '4,300 °C – 5,000 °C',
    composition: 'Molten iron (~85%) and nickel (~10%) with sulfur/oxygen',
    summary: 'Convecting electrically conductive liquid metal generates Earth’s dipolar magnetic field (~25–65 microtesla), shielding the atmosphere from solar wind.',
    color: '#fbbf24',
  },
  {
    id: 'inner-core',
    name: 'Solid Inner Core',
    depthOrAltitude: '5,150 – 6,371 km center',
    temperature: '~5,400 °C (Sun photosphere)',
    composition: 'Crystalline iron-nickel alloy under ~360 GPa pressure',
    summary: 'Extreme overburden pressure prevents melting despite temperatures rivaling the Sun’s surface; latent heat drives outer-core convection.',
    color: '#fef08a',
  },
];

const ATMOSPHERE_LAYERS: LayerInfo[] = [
  {
    id: 'troposphere',
    name: 'Troposphere',
    depthOrAltitude: '0 – 12 km',
    temperature: '+15 °C to -56 °C',
    composition: '78% N₂, 21% O₂, 0.93% Ar, H₂O vapor',
    summary: 'Contains ~75% of atmospheric mass and nearly all clouds, precipitation, and weather systems.',
    color: '#0ea5e9',
  },
  {
    id: 'stratosphere',
    name: 'Stratosphere & Ozone Shield',
    depthOrAltitude: '12 – 50 km',
    temperature: '-56 °C rising to -2 °C',
    composition: 'Peak ozone (O₃) concentration (~20–30 km)',
    summary: 'Absorbs 97–99% of high-energy solar ultraviolet (UV-B/UV-C) radiation, making surface land ecosystems habitable.',
    color: '#2563eb',
  },
  {
    id: 'mesosphere',
    name: 'Mesosphere',
    depthOrAltitude: '50 – 85 km',
    temperature: '-2 °C down to -90 °C',
    composition: 'Sparse N₂/O₂; metallic sodium/iron meteoric trace',
    summary: 'Coldest natural region of Earth’s atmosphere; dense enough to vaporize millions of daily micrometeoroids into visible meteors.',
    color: '#4f46e5',
  },
  {
    id: 'thermosphere',
    name: 'Thermosphere & Exosphere',
    depthOrAltitude: '85 – 10,000 km',
    temperature: '500 °C – 2,000 °C kinetic (low density)',
    composition: 'Atomic oxygen (O), helium (He), hydrogen (H)',
    summary: 'Contains the ionosphere and orbital altitude of the ISS (~408 km); ionized particles collide here to emit polar auroras.',
    color: '#0f172a',
  },
];

export const EarthStructureDiagram: React.FC = () => {
  const [selectedInterior, setSelectedInterior] = useState<string>('outer-core');
  const [selectedAtmo, setSelectedAtmo] = useState<string>('stratosphere');
  const [animating, setAnimating] = useState(true);

  const activeInterior = INTERIOR_LAYERS.find((l) => l.id === selectedInterior) || INTERIOR_LAYERS[0];
  const activeAtmo = ATMOSPHERE_LAYERS.find((l) => l.id === selectedAtmo) || ATMOSPHERE_LAYERS[0];

  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4 sm:space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <span className="text-[11px] font-mono font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            Planetary Cross-Section &amp; Geophysics
          </span>
          <h2 className="text-lg sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
            <Layers className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />
            <span>Earth Interior Structure, Atmosphere &amp; Magnetosphere</span>
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <ScienceMediaBadge kind="Scientific Illustration" source="USGS / NOAA" className="!bg-slate-900 text-sky-200" />
          <button
            type="button"
            onClick={() => setAnimating((a) => !a)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-700 dark:text-slate-200 hover:border-sky-500/40"
          >
            {animating ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{animating ? 'Pause Flux' : 'Play Flux'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interior + Magnetosphere Labeled SVG Diagram */}
        <div className="lg:col-span-6 rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3">
          <svg
            viewBox="0 0 520 300"
            className="w-full h-auto"
            role="img"
            aria-label="Labeled cross-section of Earth's crust, mantle, liquid outer core, solid inner core, and dipolar magnetosphere shielding solar wind"
          >
            <defs>
              <radialGradient id="earthGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#020617" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="290" cy="150" r="145" fill="url(#earthGlow)" />

            {/* Solar Wind Particles coming from left */}
            <g opacity="0.75">
              {[75, 110, 150, 190, 225].map((y, idx) => (
                <g key={y}>
                  <line
                    x1="15"
                    y1={y}
                    x2="120"
                    y2={y < 150 ? y - 12 : y > 150 ? y + 12 : y}
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  >
                    {animating && (
                      <animate attributeName="stroke-dashoffset" from="24" to="0" dur={`${1.4 + idx * 0.2}s`} repeatCount="indefinite" />
                    )}
                  </line>
                </g>
              ))}
              <text x="16" y="46" fill="#fbbf24" fontSize="10" fontFamily="monospace">Solar Wind Plasma →</text>
            </g>

            {/* Magnetosphere Bow Shock & Dipolar Flux Loops */}
            <path d="M 185 35 C 95 75, 95 225, 185 265" fill="none" stroke="#38bdf8" strokeWidth="1.75" strokeDasharray="5 4" />
            <ellipse cx="290" cy="150" rx="135" ry="118" fill="none" stroke="#0284c7" strokeWidth="1" strokeOpacity="0.55" />
            <ellipse cx="290" cy="150" rx="115" ry="96" fill="none" stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.45" />
            <text x="115" y="284" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">Magnetosphere Shield (~65,000 km sunward)</text>

            {/* Earth Cutaway Wedge */}
            {/* Crust / Ocean Sphere */}
            <circle
              cx="290"
              cy="150"
              r="82"
              fill="#0c4a6e"
              stroke={selectedInterior === 'crust' ? '#38bdf8' : '#334155'}
              strokeWidth={selectedInterior === 'crust' ? 3 : 1.5}
              onClick={() => setSelectedInterior('crust')}
              className="cursor-pointer"
            />
            {/* Mantle */}
            <circle
              cx="290"
              cy="150"
              r="72"
              fill="#ea580c"
              fillOpacity="0.9"
              stroke={selectedInterior === 'mantle' ? '#ffffff' : 'none'}
              strokeWidth="2"
              onClick={() => setSelectedInterior('mantle')}
              className="cursor-pointer"
            />
            {/* Outer Core */}
            <circle
              cx="290"
              cy="150"
              r="42"
              fill="#f59e0b"
              stroke={selectedInterior === 'outer-core' ? '#ffffff' : 'none'}
              strokeWidth="2"
              onClick={() => setSelectedInterior('outer-core')}
              className="cursor-pointer"
            />
            {/* Inner Core */}
            <circle
              cx="290"
              cy="150"
              r="20"
              fill="#fef08a"
              stroke={selectedInterior === 'inner-core' ? '#ffffff' : 'none'}
              strokeWidth="2"
              onClick={() => setSelectedInterior('inner-core')}
              className="cursor-pointer"
            />

            {/* Leader Lines & Labels */}
            <g fontSize="10" fontFamily="monospace" fill="#e2e8f0">
              <line x1="362" y1="108" x2="404" y2="75" stroke="#38bdf8" strokeWidth="1" />
              <text x="408" y="78" fill="#7dd3fc">Crust (0–70 km)</text>

              <line x1="345" y1="132" x2="404" y2="122" stroke="#f97316" strokeWidth="1" />
              <text x="408" y="125" fill="#fdba74">Mantle (2,890 km)</text>

              <line x1="322" y1="158" x2="404" y2="170" stroke="#fbbf24" strokeWidth="1" />
              <text x="408" y="173" fill="#fde047">Outer Core (Liquid)</text>

              <line x1="302" y1="154" x2="404" y2="215" stroke="#fef08a" strokeWidth="1" />
              <text x="408" y="218" fill="#fef9c3">Inner Core (5,400 °C)</text>
            </g>
          </svg>

          {/* Interior Layer Selector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {INTERIOR_LAYERS.map((layer) => (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedInterior(layer.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono text-left border transition-colors ${
                  selectedInterior === layer.id
                    ? 'bg-sky-500/20 border-sky-400 text-white font-semibold'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: layer.color }} />
                {layer.name.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-white font-display">{activeInterior.name}</strong>
              <span className="font-mono text-[11px] text-amber-300">{activeInterior.depthOrAltitude} · {activeInterior.temperature}</span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">{activeInterior.summary}</p>
            <p className="text-[11px] font-mono text-sky-300">Composition: {activeInterior.composition}</p>
          </div>
        </div>

        {/* Right: Atmospheric Shells Vertical Profile */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Wind className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>Atmospheric Shells Profile (0 → 10,000 km)</span>
            </h3>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-700 dark:text-emerald-300">
              <Shield className="w-3.5 h-3.5" />
              <span>UV &amp; Meteor Shielding</span>
            </span>
          </div>

          <div className="space-y-1.5">
            {[...ATMOSPHERE_LAYERS].reverse().map((layer) => {
              const active = selectedAtmo === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedAtmo(layer.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors ${
                    active
                      ? 'bg-sky-500/10 border-sky-500/50 text-slate-900 dark:text-white'
                      : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-sky-500/35'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-display font-bold text-slate-900 dark:text-white">{layer.name}</span>
                    <span className="font-mono text-[11px] text-sky-700 dark:text-sky-300 font-semibold">
                      {layer.depthOrAltitude}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">
                    <span>Temp: {layer.temperature}</span>
                    <span>{layer.composition}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="text-[10px] font-mono uppercase font-semibold text-sky-700 dark:text-sky-300">
              Selected Layer Science · {activeAtmo.name}
            </span>
            <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{activeAtmo.summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
