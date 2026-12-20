import React, { useState } from 'react';
import {
  Activity,
  CloudSun,
  Compass,
  ExternalLink,
  Flame,
  Layers,
  Sparkles,
  Telescope,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type FrontierId = 'early-universe' | 'pop-iii' | 'exoplanet-weather' | 'debris-disks' | 'extended-future';

interface FrontierTab {
  id: FrontierId;
  shortTitle: string;
  tag: string;
  title: string;
  theory: string;
  keyMetric: string;
  evidence: string[];
  image: string;
  imageAlt: string;
  imageKind: 'Real Photograph' | 'Scientific Observation' | "Artist's Concept";
  imageSource: string;
  sourceUrl: string;
}

const FRONTIERS: FrontierTab[] = [
  {
    id: 'early-universe',
    shortTitle: '1. Early Galaxies',
    tag: 'COSMOLOGY · z = 14.44',
    title: 'The Early Universe Is Too Bright, Too Early',
    theory:
      'JWST confirmed luminous, chemically enriched galaxies far earlier and roughly 100x more abundant in the first few hundred million years after the Big Bang than pre-launch galaxy-formation models predicted.',
    keyMetric: 'MoM-z14 · ~280 Myr post-Big Bang (z = 14.44)',
    evidence: [
      'NIRSpec spectroscopy confirmed galaxy MoM-z14 at redshift z = 14.44, emitting light ~13.5 billion years ago.',
      'Spectra show surprisingly high nitrogen enrichment, pointing toward extreme massive-star nucleosynthesis in dense early halos.',
      'Uncovered a compact red population dubbed "Little Red Dots" (3 < z < 8), likely enshrouded supermassive black holes or dusty starbursts.',
    ],
    image: '/images/evolution/ch12-jades-gs-z14-0.png',
    imageAlt: 'JWST deep-field early high-redshift galaxy observation',
    imageKind: 'Scientific Observation',
    imageSource: 'NASA / ESA / CSA / STScI',
    sourceUrl: 'https://science.nasa.gov/mission/webb/',
  },
  {
    id: 'pop-iii',
    shortTitle: '2. Pop III Stars',
    tag: 'COSMIC DAWN · ~440 MYR',
    title: 'Population III Stars — First-Generation Light',
    theory:
      'For decades, pristine metal-free Population III stars existed only in theory. In the ~440-million-year-old galaxy Hebe, JWST uncovered near-pristine stellar clusters dominated by primordial hydrogen and helium.',
    keyMetric: '≥ 50% Pop III candidate clusters (>100 M☉ average mass)',
    evidence: [
      'Deep spectra of Hebe show minimal to undetected heavy-element emission lines (such as [O III]) across core clusters.',
      'Top-heavy initial mass distributions (>100 solar masses) flood the intergalactic medium with hard ionizing UV radiation before short-lived supernovae seed heavy elements.',
      'Companion proximity near massive early systems such as GN-z11 suggests gravitational tidal triggers accelerated late pockets of pristine star formation.',
    ],
    image: '/images/evolution/ch11-pop3-cosmic-dawn.jpg',
    imageAlt: 'Artist concept of massive blue-white metal-free Population III stars in primordial clouds',
    imageKind: "Artist's Concept",
    imageSource: 'NASA / ESA / STScI',
    sourceUrl: 'https://webbtelescope.org/',
  },
  {
    id: 'exoplanet-weather',
    shortTitle: '3. Exoplanet Weather',
    tag: 'ATMOSPHERIC METEOROLOGY',
    title: 'Exoplanet Atmospheres Are Asymmetric Weather Systems',
    theory:
      'Treating a planet as a uniform gas blanket hides dramatic atmospheric physics. Using limb-resolved transmission spectroscopy, Webb proved tidally locked hot Jupiters host cloudy mornings and clear, steaming evenings.',
    keyMetric: 'WASP-94A b (~450 K limb contrast) · WASP-121 b rotation',
    evidence: [
      'On WASP-94A b, the cooler morning limb (~450 K cooler) is veiled in mineral clouds, while the hotter evening terminator clears out to reveal strong water vapor absorption.',
      'WASP-121 b displays asymmetric transit ingress vs. egress Doppler shifts: CO lines sharpen into blue-shifted jets while H₂O signatures vary as hotter equatorial gas rotates into view.',
      'Multi-epoch direct-imaging surveys push sensitivity below 200 Earth masses around solar-type stars.',
    ],
    image: '/images/evolution/ch95-exoplanets-search-other-worlds.png',
    imageAlt: 'Artist concept of tidally locked hot Jupiter exoplanet with asymmetric clouds',
    imageKind: "Artist's Concept",
    imageSource: 'NASA / JPL-Caltech / STScI',
    sourceUrl: 'https://science.nasa.gov/exoplanets/',
  },
  {
    id: 'debris-disks',
    shortTitle: '4. Violent Collisions',
    tag: 'PLANETARY FORMATION · 21 SYSTEMS',
    title: 'Extreme Debris Disks: Silica-Rich vs. Grazing Impacts',
    theory:
      'Combining JWST MIRI with Spitzer archives assembled a 21-system sample of extreme debris disks—proving rare (~1% of young stars) hyper-dusty belts trace giant rocky impacts splitting cleanly into two mineral regimes.',
    keyMetric: '21 Systems · ~38% Silica-Rich (<300 Myr) vs. ~62% Silica-Poor',
    evidence: [
      'Silica-rich vaporized debris disks (~38%) occur only around stars younger than 300 Myr—fingerprinting catastrophic Mars-sized giant collisions like Earth’s Moon-forming event.',
      'Silica-poor crystalline olivine/forsterite disks (~62%) span broader stellar ages with variable brightness, matching grazing Moon-sized asteroid impacts akin to the Late Heavy Bombardment.',
      'Rarer-than-expected (~1%) occurrence constrains how frequently terrestrial worlds undergo final magma-ocean embryos collisions.',
    ],
    image: '/images/evolution/ch24-theia-giant-impact-nasa.jpg',
    imageAlt: 'Giant Mars-sized planetary collision generating silica-rich rocky debris disk',
    imageKind: "Artist's Concept",
    imageSource: 'NASA / JPL-Caltech',
    sourceUrl: 'https://esawebb.org/',
  },
  {
    id: 'extended-future',
    shortTitle: '5. Into the 2040s',
    tag: 'OPERATIONS · CYCLE 5 & BEYOND',
    title: 'The Mission Is Just Getting Started (20+ Year Horizon)',
    theory:
      'Station-keeping fuel conservation after Ariane 5 accuracy and ~85% observing efficiency extend JWST operations into the 2040s. July 2027 marks a budget label transition, not an instrumentation limit.',
    keyMetric: '2,200+ Papers · 2,900+ Cycle 5 Proposals (~13:1 demand)',
    evidence: [
      'Over 2,200 peer-reviewed papers published since science start (1,025+ in 2025 alone), backed by 98% guide-star lock reliability.',
      'Cycle 5 attracted a record ~2,900 observing proposals with roughly 13:1 oversubscription across 18+ instrument modes.',
      'Designed as an uninterrupted infrared bridge alongside Roman (2026) into the Habitable Worlds Observatory era in the 2040s.',
    ],
    image: '/images/evolution/ch94-hubble-james-webb-deepest-views-universe.jpg',
    imageAlt: 'James Webb Space Telescope deep-space infrared observatory operations',
    imageKind: 'Scientific Observation',
    imageSource: 'NASA / ESA / CSA / STScI',
    sourceUrl: 'https://www.stsci.edu/jwst',
  },
];

export const JWSTFrontiersStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<FrontierId>('early-universe');
  const [weatherLimb, setWeatherLimb] = useState<'morning' | 'evening'>('morning');
  const [impactMode, setImpactMode] = useState<'silica-rich' | 'silica-poor'>('silica-rich');

  const current = FRONTIERS.find((f) => f.id === activeId) || FRONTIERS[0];

  return (
    <div id="jwst-5-frontiers" className="space-y-5">
      {/* ── EXECUTIVE SUMMARY BAR + THEORY TABS ────────────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              <Telescope className="w-3.5 h-3.5" />
              <span>FIVE ACTIVE SCIENTIFIC FRONTIERS · 2026 DOSSIER</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              How Webb Is Rewriting Modern Astrophysics
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center shrink-0">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300 block">z = 14.44</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">MoM-z14</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300 block">2,200+</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Papers</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 block">2040s</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Ops Horizon</span>
            </div>
          </div>
        </div>

        {/* 5-Tab Horizontal Strip on Mobile / 5-Col Grid on Tablet & Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible font-mono">
          {FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveId(f.id)}
                className={`shrink-0 w-[148px] sm:w-auto snap-start p-2.5 rounded-xl border text-left transition-all ${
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

        {/* Active Frontier Interactive Card */}
        <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800 text-white space-y-5 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Image + Classification */}
            <div className="lg:col-span-5 relative h-48 sm:h-56 rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
              <SafeImage
                src={current.image}
                fallbackSrc="/images/evolution/ch94-hubble-james-webb-deepest-views-universe.jpg"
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

            {/* Theory Summary & 2026 Evidence */}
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
                  <span>Primary Reference</span>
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

          {/* ── INTERACTIVE LAB VISUAL SPECIFIC TO SELECTED THEORY ───────── */}
          <div className="pt-4 border-t border-slate-800">
            {activeId === 'early-universe' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-2.5">
                  <div className="text-[11px] font-mono font-bold text-cyan-300 uppercase">
                    THEORY VS. WEBB OBSERVATION AT z &gt; 10
                  </div>
                  <div className="space-y-2 font-mono text-xs">
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                        <span>Pre-Launch Theoretical Prediction</span>
                        <span className="text-slate-400">1x Baseline</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-950 overflow-hidden">
                        <div className="h-full bg-slate-500 rounded-full w-[4%]" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-white font-bold mb-1">
                        <span>JWST Observed Galaxy Abundance</span>
                        <span className="text-amber-300">~100x Excess</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-950 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-amber-500 to-rose-400 rounded-full w-[94%]" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 flex items-center gap-3">
                  <SafeImage
                    src="/images/evolution/ch16-little-red-dots-jwst.jpg"
                    fallbackSrc="/images/evolution/ch12-jades-gs-z14-0.png"
                    alt="Compact Little Red Dots observed by JWST"
                    className="w-20 h-20 rounded-lg object-cover shrink-0 border border-slate-700"
                  />
                  <div className="space-y-1 text-xs">
                    <span className="font-mono font-bold text-rose-300 block">LITTLE RED DOTS (3 &lt; z &lt; 8)</span>
                    <p className="text-slate-300 leading-snug">
                      Tiny red beacons spotted in Webb surveys—debated between dust-reddened early supermassive black holes and ultra-compact starburst galaxies.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'pop-iii' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5">
                <div className="text-[11px] font-mono font-bold text-cyan-300 uppercase mb-2">
                  HEBE CLUSTER COMPOSITION · PRIMORDIAL HYDROGEN &amp; HELIUM SEEDING
                </div>
                <svg viewBox="0 0 560 90" className="w-full h-20 block" role="img" aria-label="Population III star ignition to supernova element seeding schematic">
                  <rect x="0" y="6" width="560" height="78" rx="10" fill="#020617" />
                  <circle cx="52" cy="45" r="22" fill="#38bdf8" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="1.5" />
                  <circle cx="52" cy="45" r="8" fill="#e0f2fe" />
                  <text x="86" y="38" fill="#bae6fd" fontSize="10" fontFamily="monospace" fontWeight="700">1. PRISTINE H/He COLLAPSE</text>
                  <text x="86" y="54" fill="#94a3b8" fontSize="9" fontFamily="monospace">&gt;100 M☉ · Zero Metal Lines</text>

                  <line x1="230" y1="45" x2="262" y2="45" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />

                  <circle cx="290" cy="45" r="18" fill="#fbbf24" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="1.5" />
                  <circle cx="290" cy="45" r="6" fill="#fef08a" />
                  <text x="318" y="38" fill="#fde047" fontSize="10" fontFamily="monospace" fontWeight="700">2. BRIEF MILLIONS-YR LIFETIME</text>
                  <text x="318" y="54" fill="#94a3b8" fontSize="9" fontFamily="monospace">Supernovae Seed Carbon &amp; Oxygen</text>
                </svg>
              </div>
            )}

            {activeId === 'exoplanet-weather' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <CloudSun className="w-3.5 h-3.5" />
                    <span>WASP-94A b TERMINATOR LIMB SIMULATOR</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setWeatherLimb('morning')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        weatherLimb === 'morning'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Morning Limb (~450 K Cooler)
                    </button>
                    <button
                      type="button"
                      onClick={() => setWeatherLimb('evening')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        weatherLimb === 'evening'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Evening Limb (Clear &amp; Hot)
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {weatherLimb === 'morning'
                    ? 'Thick high-altitude mineral silicate clouds condense on the cooler nightside and sweep onto the morning terminator, muting spectral gas features.'
                    : 'Clouds evaporate under blistering dayside irradiation, opening a ~450 K warmer clear-sky evening limb where prominent H₂O absorption plumes shine cleanly.'}
                </div>
              </div>
            )}

            {activeId === 'debris-disks' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" />
                    <span>21 EXTREME DEBRIS DISKS · IMPACT REGIME SPLIT</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setImpactMode('silica-rich')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        impactMode === 'silica-rich'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Silica-Rich (~38%)
                    </button>
                    <button
                      type="button"
                      onClick={() => setImpactMode('silica-poor')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        impactMode === 'silica-poor'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Silica-Poor (~62%)
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {impactMode === 'silica-rich'
                    ? 'High-energy collisions between Mars-sized embryos vaporize silicate rock into glassy obsidian-like dust—found strictly around stars younger than 300 Myr (Earth–Moon analog).'
                    : 'Lower-energy grazing collisions between Moon-sized objects loft crystalline olivine/forsterite dust across diverse ages, mirroring late-stage planetary bombardment.'}
                </div>
              </div>
            )}

            {activeId === 'extended-future' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">CYCLE 5 DEMAND</span>
                  <strong className="text-amber-300 text-sm">2,900+ Proposals</strong>
                  <span className="text-[10px] text-slate-400 block">~13:1 Oversubscribed</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">EFFICIENCY</span>
                  <strong className="text-emerald-300 text-sm">~85% Science Ops</strong>
                  <span className="text-[10px] text-slate-400 block">98% Guide Star Lock</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">JULY 2027</span>
                  <strong className="text-cyan-300 text-sm">Extended Era</strong>
                  <span className="text-[10px] text-slate-400 block">Programmatic transition</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">SYNERGY</span>
                  <strong className="text-sky-300 text-sm">2040s Bridge</strong>
                  <span className="text-[10px] text-slate-400 block">Roman → HWO Era</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── COMPACT 5-THEORY OVERVIEW MATRIX (NO ORPHANS ON DESKTOP) ────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>Quick Reference: Webb’s 5 Paradigm Shifts</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 hidden sm:inline">
            Tap any row to jump above
          </span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible">
          {FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setActiveId(f.id);
                  document.getElementById('jwst-5-frontiers')?.scrollIntoView({ behavior: 'smooth' });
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
            <span>Sources: NASA Webb Science · ESA Webb · STScI Cycle 5</span>
          </span>
          <a
            href="https://science.nasa.gov/mission/webb/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-700 dark:text-sky-300 hover:underline font-semibold"
          >
            Official NASA Webb Portal →
          </a>
        </div>
      </section>
    </div>
  );
};
