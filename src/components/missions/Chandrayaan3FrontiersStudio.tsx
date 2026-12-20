import React, { useState } from 'react';
import {
  Activity,
  Award,
  Compass,
  ExternalLink,
  Flame,
  Layers,
  Sparkles,
  Thermometer,
  Zap,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type LunarFrontierId = 'plasma-alive' | 'primitive-mantle' | 'three-layer-soil' | 'vikram-hop' | 'award-legacy';

interface LunarFrontierTab {
  id: LunarFrontierId;
  shortTitle: string;
  tag: string;
  title: string;
  theory: string;
  keyMetric: string;
  evidence: string[];
  image: string;
  imageAlt: string;
  imageKind: 'Real Photograph' | "Artist's Concept";
  imageSource: string;
  sourceUrl: string;
}

const LUNAR_FRONTIERS: LunarFrontierTab[] = [
  {
    id: 'plasma-alive',
    shortTitle: '1. South Pole Plasma',
    tag: 'RAMBHA-LP · IONOSPHERE',
    title: 'The Moon’s South Pole Is Electrically Alive',
    theory:
      'Near-surface plasma at high southern latitudes is denser and far more energetic than remote radio occultation models assumed. Vikram’s RAMBHA-LP Langmuir probe delivered the first direct surface plasma census at Shiv Shakti Point (69.3° S, 32.3° E).',
    keyMetric: '380–600 e⁻/cm³ Density · 3,000–8,000 K Electrons',
    evidence: [
      'Direct Langmuir probe sweeps recorded electron densities of 380 to 600 electrons per cm³ close to the sunlit regolith.',
      'Kinetic electron temperatures span 3,000 to 8,000 K, demonstrating energized non-thermal photoelectron dynamics.',
      'Surface plasma shifts as the Moon alternates between direct solar wind exposure and Earth’s geomagnetic tail (~3–5 days per lunar orbit).',
    ],
    image: '/images/missions/chandrayaan-3.webp',
    imageAlt: 'Chandrayaan-3 Vikram lander on lunar south pole surface',
    imageKind: 'Real Photograph',
    imageSource: 'ISRO / Pragyan NavCam',
    sourceUrl: 'https://www.isro.gov.in/',
  },
  {
    id: 'primitive-mantle',
    shortTitle: '2. Primitive Mantle',
    tag: 'APXS · SPA BASIN EJECTA',
    title: 'Excavated Deep Crust & Primitive Mantle at 69.3° S',
    theory:
      'Located ~350 km from the South Pole–Aitken (SPA) basin rim inside an ancient buried ~160 km crater, the landing site mixes ancient highland crust with mafic deep material thrown outward 4.3 billion years ago.',
    keyMetric: '+300–500 ppm Sulfur vs. Apollo 16 / Luna 20',
    evidence: [
      'Pragyan’s APXS measured sulfur ~300–500 ppm higher than equatorial Apollo 16 and Luna 20 highland soils, paired with depleted sodium and potassium.',
      'Warm sunlit daytime temperatures (250–300+ K) rule out volatile sulfur cold-trapping; trace meteorite infall also falls short of explaining the enrichment.',
      'Giant SPA basin excavation (reaching deep crust/upper mantle depths) scattered primitive sulfur-bearing silicates directly across southern highlands.',
    ],
    image: '/images/evolution/ch24-moon-giant-impact.jpg',
    imageAlt: 'Large lunar impact excavation exposing deep mantle material across south polar highlands',
    imageKind: "Artist's Concept",
    imageSource: 'ISRO / PRL Scientific Synthesis',
    sourceUrl: 'https://www.isro.gov.in/Chandrayaan3_New.html',
  },
  {
    id: 'three-layer-soil',
    shortTitle: '3. Three-Layer Regolith',
    tag: 'CHASTE · THERMAL PROFILE',
    title: 'A Hidden Three-Layer Fine Structure Inside Top 10 cm',
    theory:
      'High-latitude soil is not a uniform powder. ChaSTE drove a 10-sensor thermal lance 141 mm into the regolith—uncovering an unexpected three-tier thermophysical profile and micro-scale temperature swings driven by polar Sun angles.',
    keyMetric: '355 K Day → 105 K Night · ~1,350 Pa Soil Cohesion',
    evidence: [
      'On a 6° Sun-facing slope, surface peaks hit 355 K (~82°C) while plunging to 105 K (-168°C) shallowly—with a flat patch just 1 meter away peaking 23 K cooler (332 K).',
      'Measured thermal conductivity of ~0.0173 W/m·K (~4.2 cm) and ~0.0114 W/m·K (~7.1 cm) revealed three stacked soil regimes.',
      'Geotechnical resistance yielded ~1,350 Pa cohesion at 10 cm depth—substantially firmer than lower-latitude Surveyor baseline estimates (350–700 Pa).',
    ],
    image: '/images/evolution/ch92-moon-landing-first-steps-beyond-earth.jpg',
    imageAlt: 'Detailed close-up texture of compacted polar lunar regolith surface',
    imageKind: "Artist's Concept",
    imageSource: 'ISRO / ChaSTE Team',
    sourceUrl: 'https://www.isro.gov.in/',
  },
  {
    id: 'vikram-hop',
    shortTitle: '4. Vikram Hop Test',
    tag: 'SEPT 3, 2023 · ENGINE PLUME',
    title: 'The Hop Experiment Peeled Back 3 cm of Loose Topsoil',
    theory:
      'By commanding Vikram to ignite its throttleable engines for a surprise ~40 cm vertical hop and ~30–50 cm lateral translation, ISRO demonstrated future sample-return ascent while scouring away fluffy surface fines.',
    keyMetric: '~3 cm Topsoil Cleared · Local Thermal Dichotomy',
    evidence: [
      'Rocket exhaust swept aside nearly 3 cm of fine unconsolidated topsoil directly beneath the new touchdown footprint.',
      'Exposing subsurface grains revealed an upper compacted heat-conducting layer resting above looser, insulating porous deeper regolith.',
      'Proved real-time engineering restart readiness of hypergolic thrusters after resting for 11+ Earth days in vacuum thermal extremes.',
    ],
    image: '/images/evolution/ch24-lunar-magma-ocean.jpg',
    imageAlt: 'Stratified lunar crustal regolith structure exposed by thruster plume',
    imageKind: "Artist's Concept",
    imageSource: 'ISRO Telemetry Reconstruction',
    sourceUrl: 'https://www.isro.gov.in/',
  },
  {
    id: 'award-legacy',
    shortTitle: '5. Award & Extended Legacy',
    tag: 'AIAA GODDARD AWARD · 2026',
    title: 'From First South Pole Touchdown to 2026 Goddard Honor',
    theory:
      'Years after lander hibernation, Chandrayaan-3 data continues generating flagship papers in Nature, MNRAS, and npj Space Exploration—and earned the 2026 AIAA Goddard Astronautics Award, while its Propulsion Module executed extended Earth–Moon flybys.',
    keyMetric: '2026 AIAA Goddard Award · PM Extended Flybys',
    evidence: [
      'Awarded the May 2026 AIAA Goddard Astronautics Award (AIAA’s highest honor in astronautics) for pioneering first in-situ south polar surface exploration.',
      'Excess residual propellant enabled ISRO to fly the separated Propulsion Module back from lunar orbit into high Earth orbit with repeat lunar flybys.',
      'Provides essential chemical, thermal, plasma, and geotechnical ground-truth for international crewed habitats and south polar resource utilization.',
    ],
    image: '/images/missions/chandrayaan-3.webp',
    imageAlt: 'Chandrayaan-3 historic Shiv Shakti Point south polar exploration',
    imageKind: 'Real Photograph',
    imageSource: 'ISRO / AIAA 2026',
    sourceUrl: 'https://www.isro.gov.in/Chandrayaan3_New.html',
  },
];

export const Chandrayaan3FrontiersStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<LunarFrontierId>('plasma-alive');
  const [plasmaMode, setPlasmaMode] = useState<'solar-wind' | 'magnetotail'>('solar-wind');
  const [soilCycle, setSoilCycle] = useState<'day' | 'night'>('day');
  const [hopView, setHopView] = useState<'before' | 'after'>('after');

  const current = LUNAR_FRONTIERS.find((f) => f.id === activeId) || LUNAR_FRONTIERS[0];

  return (
    <div id="chandrayaan3-5-frontiers" className="space-y-5">
      {/* ── EXECUTIVE SUMMARY + 5 THEORY TABS ─────────────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>IN-SITU SOUTH POLE BREAKTHROUGHS · 2025–2026 ARCHIVE</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Five Ways Chandrayaan-3 Rewrote Lunar Science
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center shrink-0">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300 block">69.3° S</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Shiv Shakti</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300 block">141 mm</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">ChaSTE Probe</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 block">2026</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">AIAA Honor</span>
            </div>
          </div>
        </div>

        {/* 5-Tab Horizontal Strip on Mobile / 5-Col Grid on Tablet & Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible font-mono">
          {LUNAR_FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveId(f.id)}
                className={`shrink-0 w-[152px] sm:w-auto snap-start p-2.5 rounded-xl border text-left transition-all ${
                  active
                    ? 'bg-sky-600 text-white border-sky-600 shadow-md font-bold'
                    : 'bg-slate-50 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/40'
                }`}
              >
                <span className={`text-[9px] block uppercase truncate ${active ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'}`}>
                  {f.tag.split(' · ')[0]}
                </span>
                <span className="text-xs block truncate mt-0.5">{f.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Frontier Deep Card (pure dark bg-slate-950 -> crisp contrast in both themes) */}
        <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800 text-white space-y-5 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 relative h-48 sm:h-56 rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
              <SafeImage
                src={current.image}
                fallbackSrc="/images/missions/chandrayaan-3.webp"
                alt={current.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              <div className="absolute top-2.5 left-2.5 rounded-full bg-slate-950/85">
                <ScienceMediaBadge kind={current.imageKind} source={current.imageSource} compact />
              </div>
              <span className="absolute bottom-2.5 left-2.5 right-2.5 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-slate-950/90 text-amber-300 border border-amber-500/30 truncate">
                {current.keyMetric}
              </span>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  {current.tag}
                </span>
                <a
                  href={current.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-sky-300 hover:underline inline-flex items-center gap-1"
                >
                  <span>ISRO Science Release</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <h3 className="text-xl sm:text-2xl font-display font-bold text-white leading-tight">
                {current.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {current.theory}
              </p>

              <ul className="space-y-1.5 text-xs text-slate-300 pt-1">
                {current.evidence.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── INTERACTIVE LAB SPECIFIC TO SELECTED CHANDRAYAAN-3 THEORY ─── */}
          <div className="pt-4 border-t border-slate-800">
            {activeId === 'plasma-alive' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>RAMBHA-LP PLASMA REGIME SIMULATOR</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setPlasmaMode('solar-wind')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        plasmaMode === 'solar-wind'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Solar Wind Illumination
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlasmaMode('magnetotail')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        plasmaMode === 'magnetotail'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Earth Magnetotail (3–5 d)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ELECTRON DENSITY</span>
                    <strong className="text-cyan-300 text-sm">
                      {plasmaMode === 'solar-wind' ? '380 – 600 e⁻/cm³' : 'Dynamic Fluctuation'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ELECTRON TEMPERATURE</span>
                    <strong className="text-amber-300 text-sm">
                      {plasmaMode === 'solar-wind' ? '3,000 – 8,000 K' : 'High-Energy Tail Sheet'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">PRIMARY DRIVER</span>
                    <strong className="text-emerald-300 text-sm">
                      {plasmaMode === 'solar-wind' ? 'UV Photoemission + Wind' : 'Terrestrial Geomagnetic Tail'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'primitive-mantle' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-2.5">
                <div className="text-[11px] font-mono font-bold text-amber-300 uppercase">
                  APXS SULFUR ENRICHMENT · SHIV SHAKTI VS. EQUATORIAL HIGHLANDS
                </div>
                <div className="space-y-2 font-mono text-xs">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                      <span>Apollo 16 &amp; Luna 20 Highland Soils</span>
                      <span className="text-slate-400">Baseline (~600–800 ppm)</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-950 overflow-hidden">
                      <div className="h-full bg-slate-500 rounded-full w-[52%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-white font-bold mb-1">
                      <span>Chandrayaan-3 APXS (69.3° S SPA Ejecta)</span>
                      <span className="text-amber-300">+300 to +500 ppm Excess</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-950 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full w-[92%]" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'three-layer-soil' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Thermometer className="w-3.5 h-3.5 text-amber-400" />
                    <span>CHASTE 141 mm THERMAL &amp; THREE-LAYER SOIL PROBE</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setSoilCycle('day')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        soilCycle === 'day'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Lunar Day (355 K Slope)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSoilCycle('night')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        soilCycle === 'night'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Subsurface / Night (105 K)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-amber-300 block">LAYER 1 · SURFICIAL</span>
                    <span className="text-slate-200 text-[11px] block mt-0.5">
                      {soilCycle === 'day' ? '355 K on 6° Sun slope (332 K flat)' : 'Rapid radiative cooling to ~105 K'}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-cyan-300 block">LAYER 2 · CONDUCTIVE (~4.2 cm)</span>
                    <span className="text-slate-200 text-[11px] block mt-0.5">
                      0.0173 W/m·K higher-conductivity middle stratum
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-emerald-300 block">LAYER 3 · DEEP (~7.1–10 cm)</span>
                    <span className="text-slate-200 text-[11px] block mt-0.5">
                      0.0114 W/m·K insulator · ~1,350 Pa cohesion
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'vikram-hop' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-orange-300 uppercase flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" />
                    <span>VIKRAM HOP PLUME SCOUR COMPARISON</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setHopView('before')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        hopView === 'before'
                          ? 'bg-slate-700 text-white border-slate-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Pre-Hop Surface
                    </button>
                    <button
                      type="button"
                      onClick={() => setHopView('after')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        hopView === 'after'
                          ? 'bg-orange-600 text-white border-orange-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Post-Hop (~3 cm Cleared)
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {hopView === 'before'
                    ? 'Loose, unconsolidated polar surface dust blankets the top ~3 cm at Shiv Shakti Point before engine restart.'
                    : 'Vikram’s ~40 cm ascent and lateral shift cleared ~3 cm of loose topsoil, exposing a compact fast-cooling upper crust over porous insulating deep regolith.'}
                </div>
              </div>
            )}

            {activeId === 'award-legacy' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">TOUCHDOWN</span>
                  <strong className="text-emerald-300 text-sm">23 Aug 2023</strong>
                  <span className="text-[10px] text-slate-400 block">First at South Pole</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">HOP EXPERIMENT</span>
                  <strong className="text-amber-300 text-sm">3 Sep 2023</strong>
                  <span className="text-[10px] text-slate-400 block">Ascent test verified</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">EXTENDED PM OPS</span>
                  <strong className="text-cyan-300 text-sm">Nov 2025</strong>
                  <span className="text-[10px] text-slate-400 block">Earth–Moon flybys</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">GLOBAL HONOR</span>
                  <strong className="text-sky-300 text-sm">May 2026</strong>
                  <span className="text-[10px] text-slate-400 block">AIAA Goddard Award</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── COMPACT 5-THEORY OVERVIEW MATRIX ─────────────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>Quick Reference: Chandrayaan-3 Scientific Frontiers</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 hidden sm:inline">
            Tap any frontier to inspect
          </span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible">
          {LUNAR_FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setActiveId(f.id);
                  document.getElementById('chandrayaan3-5-frontiers')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`shrink-0 w-[180px] sm:w-auto snap-start p-3 rounded-xl border text-left transition-all flex flex-col justify-between space-y-1.5 ${
                  active
                    ? 'border-sky-500 bg-sky-500/10 dark:bg-sky-500/15'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-sky-500/40'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="font-bold text-sky-700 dark:text-sky-300">{f.shortTitle}</span>
                  <Activity className="w-3 h-3 text-amber-600 dark:text-amber-400 shrink-0" />
                </div>
                <p className="text-[11px] font-sans text-slate-700 dark:text-slate-300 line-clamp-2 leading-snug">
                  {f.keyMetric}
                </p>
              </button>
            );
          })}
        </div>

        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>Sources: ISRO / SPL-VSSC · PRL Ahmedabad · AIAA Goddard 2026</span>
          </span>
          <a
            href="https://www.isro.gov.in/Chandrayaan3_New.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-700 dark:text-sky-300 hover:underline font-semibold"
          >
            Official ISRO Chandrayaan-3 Archive →
          </a>
        </div>
      </section>
    </div>
  );
};
