import React, { useState } from 'react';
import {
  Award,
  Compass,
  Disc,
  ExternalLink,
  Eye,
  Globe2,
  Orbit,
  Sparkles,
  Wind,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type ExoplanetFrontierId =
  | 'radius-valley'
  | 'rotational-weather'
  | 'direct-imaging'
  | 'habitable-atmospheres'
  | 'gaia-dr4';

interface ExoplanetFrontierTab {
  id: ExoplanetFrontierId;
  shortTitle: string;
  tag: string;
  title: string;
  theory: string;
  keyMetric: string;
  evidence: string[];
  image: string;
  imageAlt: string;
  imageKind: 'Real Photograph' | "Artist's Concept" | 'Scientific Observation';
  imageSource: string;
  sourceUrl: string;
}

const EXOPLANET_FRONTIERS: ExoplanetFrontierTab[] = [
  {
    id: 'radius-valley',
    shortTitle: '1. Radius Valley (LHS 1903)',
    tag: 'ESA CHEOPS · INSIDE-OUT FORMATION',
    title: 'Gas-Depleted Formation Challenges Atmospheric Loss in LHS 1903',
    theory:
      'While mid-sized exoplanets split into rocky super-Earths and gas-rich sub-Neptunes, CHEOPS observations of LHS 1903 uncovered a surprise: inner planet b is rocky (1.4 R⊕), middle c and d hold gas envelopes (2.0 & 2.5 R⊕), yet outer planet e (1.7 R⊕ at 29.3 days) is rocky again—pointing to late inside-out formation in a gas-starved outer disk.',
    keyMetric: 'LHS 1903 b-c-d-e · Rocky Outer Planet at 29.3 d',
    evidence: [
      'Photoevaporation models predict wide-orbit planets retain thick hydrogen-helium envelopes better than close-in siblings.',
      'LHS 1903 e reverses that expectation cleanly inside a single benchmark red-dwarf planetary system.',
      'Sequential inside-out assembly let inner worlds accrete remaining nebular gas before outer planet e finished forming.',
    ],
    image: '/images/evolution/ch21-hl-tauri-alma.jpg',
    imageAlt: 'ALMA millimeter-wave view of concentric gas-and-dust rings sculpting multi-planet orbits',
    imageKind: 'Scientific Observation',
    imageSource: 'ESO / ALMA / CHEOPS Synthesis',
    sourceUrl: 'https://www.esa.int/Science_Exploration/Space_Science/Cheops',
  },
  {
    id: 'rotational-weather',
    shortTitle: '2. WASP-121 b Weather',
    tag: 'JWST NIRSPEC + NIRISS · ROTATIONAL TRANSIT',
    title: 'Ultrahot Jupiters Have Dynamic Longitudinal Weather, Not Uniform Blankets',
    theory:
      'Two JWST transits of tidally locked WASP-121 b revealed asymmetric light curves caused by rapid planetary rotation sweeping different atmospheric limbs into view. As hotter trailing-limb gas rotates forward, blueshifted CO absorption strengthens while thermally dissociated H₂O weakens.',
    keyMetric: 'CO Blueshift Surge vs. H₂O Depletion (ln B = 13.6–24.9)',
    evidence: [
      'Leading morning-limb transmission contains cooler water vapor rotating away from the line of sight.',
      'Trailing afternoon/evening gas carries dayside heat where H₂O dissociates and stronger CO signatures dominate.',
      'Treating transiting exoplanet atmospheres as uniform rings biases inferred chemistry and wind-speed models.',
    ],
    image: '/images/planets/jupiter.webp',
    imageAlt: 'Banded gas giant atmospheric circulation illustrating longitudinal temperature and cloud contrasts',
    imageKind: "Artist's Concept",
    imageSource: 'NASA / JWST / STScI Synthesis',
    sourceUrl: 'https://science.nasa.gov/mission/webb/',
  },
  {
    id: 'direct-imaging',
    shortTitle: '3. Beta Pictoris d Imaging',
    tag: 'VLT/ERIS + ARCHIVAL JWST · 11-YR STACK',
    title: 'Direct Imaging Uncovers Faint Companions Hiding in Plain Sight',
    theory:
      'Independent teams combining VLT/ERIS ground-based coronagraphy with archival SPHERE and JWST NIRCam/NIRSpec frames uncovered Beta Pictoris d—a ~2.4 Jupiter-mass third giant ~100× fainter than Beta Pic b, sitting in historical observations spanning 11 years.',
    keyMetric: 'β Pic d (~2.4 M_Jup · ~26–30 AU) · 3-Planet System',
    evidence: [
      'Beta Pictoris joins HR 8799 as one of the rare systems with more than two directly imaged giant planets.',
      'Spectral detections across CO₂, CH₄, CO, and H₂O point toward enriched metal budgets sculpting the inner debris disk.',
      'Parallel JWST sulfur measurements in HR 8799 reinforce core-accretion formation similar to Jupiter.',
    ],
    image: '/images/evolution/ch95-exoplanets-search-other-worlds.png',
    imageAlt: 'Direct coronagraphic infrared image contrasting a faint brown-dwarf or planetary companion next to its host',
    imageKind: 'Real Photograph',
    imageSource: 'ESO / VLT / JWST Direct Imaging Archive',
    sourceUrl: 'https://www.eso.org/public/',
  },
  {
    id: 'habitable-atmospheres',
    shortTitle: '4. Habitable Zone Worlds',
    tag: 'LHS 1140 B · HD 137010 B · TRAPPIST-1',
    title: 'Variable Helium Escape on LHS 1140 b & Cold-Earth Candidates',
    theory:
      'High-resolution Magellan/WINERED spectroscopy (*Science* 2026) detected variable escaping helium around temperate super-Earth LHS 1140 b modulated by M-dwarf stellar flares—pointing to layered atmospheres—while Kepler/K2 archives yielded Earth-sized cold-habitable-zone candidate HD 137010 b (~1.06 R⊕).',
    keyMetric: 'LHS 1140 b (5.6 M⊕ · 24.7 d) · HD 137010 b (~1.06 R⊕)',
    evidence: [
      'XMM-Newton follow-ups linked short-term stellar flares directly to LHS 1140 b’s fluctuating upper-atmosphere helium outflow.',
      'Companion LHS 1140 c remains stripped on the airless side of the cosmic shoreline, contrasting layered lower-altitude volatiles.',
      'Precision RV confirmed TRAPPIST-1 b at 1.31 ± 0.29 M⊕ alongside Earth-sized rocky TOI-5388 b (0.99 R⊕) & cool sub-400 K TOIs.',
    ],
    image: '/images/planets/earth.webp',
    imageAlt: 'Temperate ocean-and-cloud terrestrial planet illustrating habitable-zone atmosphere retention',
    imageKind: "Artist's Concept",
    imageSource: 'Carnegie / NASA Exoplanet Exploration',
    sourceUrl: 'https://exoplanets.nasa.gov/',
  },
  {
    id: 'gaia-dr4',
    shortTitle: '5. Gaia DR4 (9,600+)',
    tag: 'DEC 2, 2026 RELEASE · ASTROMETRY',
    title: 'Gaia DR4 Maps ~9,600 Candidates Including Circumbinary Giants',
    theory:
      'Released December 2, 2026 across 2.8 billion Milky Way sources, ESA Gaia DR4 unveiled an unprecedented astrometric census of ~9,600 exoplanet candidates (~550 as good as confirmed)—spotlighting circumbinary “Tatooine” system Gaia-14 b and astrometric wobble of forming giant PDS 70e.',
    keyMetric: '~9,600 Candidates · ~550 Confirmed · Gaia-14 b',
    evidence: [
      'Astrometric stellar wobble uncovers wide-orbit temperate giants missed by short-period transit campaigns.',
      'Gaia-14 b (20 M_Jup) orbits a tight 34.5-day solar + M-dwarf binary every 3.7 years in a true circumbinary configuration.',
      'Independent TESS light curves confirmed multiple transiting Gaia DR4 giant candidates (1.4–1.7 R_Jup, 2–6.5 d periods).',
    ],
    image: '/images/evolution/ch21-solar-siblings-m67.jpg',
    imageAlt: 'Wide binary and multi-planet stellar field surveyed by ESA Gaia astrometry',
    imageKind: "Artist's Concept",
    imageSource: 'ESA / Gaia DR4 Archive (Dec 2026)',
    sourceUrl: 'https://www.cosmos.esa.int/web/gaia/dr4',
  },
];

export const ExoplanetsFrontiersStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<ExoplanetFrontierId>('radius-valley');
  const [lhsPlanet, setLhsPlanet] = useState<'b' | 'cd' | 'e'>('e');
  const [waspLimb, setWaspLimb] = useState<'leading' | 'trailing'>('trailing');
  const [imagingSystem, setImagingSystem] = useState<'betapic' | 'hr8799'>('betapic');
  const [hzWorld, setHzWorld] = useState<'lhs1140' | 'hd137010' | 'toi5388'>('lhs1140');

  const current = EXOPLANET_FRONTIERS.find((f) => f.id === activeId) || EXOPLANET_FRONTIERS[0];

  return (
    <div id="exoplanets-5-frontiers" className="space-y-5">
      {/* ── EXECUTIVE SUMMARY + 5 EXOPLANET FRONTIERS ────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <Disc className="w-3.5 h-3.5" />
              <span>2026 EXOPLANET FRONTIERS · CHEOPS · JWST · VLT · GAIA DR4</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Five Frontiers Redefining Worlds Beyond the Sun
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center shrink-0">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300 block">LHS 1903</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Inside-Out Disk</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-cyan-700 dark:text-cyan-300 block">β Pic d</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">11-Yr Archive</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 block">9,600+</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Gaia DR4 Dec</span>
            </div>
          </div>
        </div>

        {/* 5-Tab Horizontal Snap-Scroll on Mobile / 5-Col Grid on Tablet & Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible font-mono">
          {EXOPLANET_FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveId(f.id)}
                className={`shrink-0 w-[162px] sm:w-auto snap-start p-2.5 rounded-xl border text-left transition-all ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md font-bold'
                    : 'bg-slate-50 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
                }`}
              >
                <span
                  className={`text-[9px] block uppercase truncate ${
                    active ? 'text-slate-900 font-bold' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {f.tag.split(' · ')[0]}
                </span>
                <span className="text-xs block truncate mt-0.5">{f.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Frontier Deep Card */}
        <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800 text-white space-y-5 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 relative h-48 sm:h-56 rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
              <SafeImage
                src={current.image}
                fallbackSrc="/images/evolution/ch95-exoplanets-search-other-worlds.png"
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
                <span className="text-[11px] font-mono font-bold text-emerald-300 uppercase tracking-wider">
                  {current.tag}
                </span>
                <a
                  href={current.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-sky-300 hover:underline inline-flex items-center gap-1"
                >
                  <span>Science Release</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <h3 className="text-xl sm:text-2xl font-display font-bold text-white leading-tight">
                {current.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{current.theory}</p>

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

          {/* ── INTERACTIVE LAB SPECIFIC TO SELECTED EXOPLANET FRONTIER ────── */}
          <div className="pt-4 border-t border-slate-800">
            {activeId === 'radius-valley' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-emerald-300 uppercase flex items-center gap-1.5">
                    <Orbit className="w-3.5 h-3.5 text-amber-400" />
                    <span>LHS 1903 INSIDE-OUT SYSTEM INSPECTOR</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setLhsPlanet('b')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        lhsPlanet === 'b'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Inner b (1.4 R⊕)
                    </button>
                    <button
                      type="button"
                      onClick={() => setLhsPlanet('cd')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        lhsPlanet === 'cd'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Middle c &amp; d (2.0–2.5 R⊕)
                    </button>
                    <button
                      type="button"
                      onClick={() => setLhsPlanet('e')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        lhsPlanet === 'e'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Outer e (1.7 R⊕ · 29.3 d)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">BULK MAKEUP</span>
                    <strong className="text-amber-300">
                      {lhsPlanet === 'b'
                        ? 'Dense Rocky Super-Earth'
                        : lhsPlanet === 'cd'
                          ? 'Gas-Rich Sub-Neptunes'
                          : 'Gas-Poor Rocky Anomaly'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">LOSS PREDICTION</span>
                    <strong className="text-cyan-300">
                      {lhsPlanet === 'b'
                        ? 'Expected Stripping'
                        : lhsPlanet === 'cd'
                          ? 'Retained H/He Envelope'
                          : 'Should Be Gassy (Fails!) '}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">FORMATION VERDICT</span>
                    <strong className="text-emerald-300">
                      {lhsPlanet === 'e'
                        ? 'Formed Last After Gas Dispersed'
                        : 'Accreted Earlier Inside Disk'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'rotational-weather' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-emerald-300 uppercase flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-amber-400" />
                    <span>WASP-121 B ROTATIONAL LIMB SPECTROMETER</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setWaspLimb('leading')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        waspLimb === 'leading'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Leading Morning Limb
                    </button>
                    <button
                      type="button"
                      onClick={() => setWaspLimb('trailing')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        waspLimb === 'trailing'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Trailing Hotter Limb
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">DOMINANT MOLECULAR TREND</span>
                    <strong className="text-amber-300">
                      {waspLimb === 'leading'
                        ? 'Stronger H₂O Absorption · Cooler Terminator Gas'
                        : 'Stronger Blueshifted CO · Thermally Dissociated H₂O'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">JWST EVIDENCE</span>
                    <strong className="text-cyan-300">
                      NIRSpec + NIRISS asymmetric curves (ln B = 13.6–24.9)
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'direct-imaging' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-emerald-300 uppercase flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-amber-400" />
                    <span>MULTI-PLANET DIRECT IMAGING BENCHMARKS</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setImagingSystem('betapic')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        imagingSystem === 'betapic'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Beta Pictoris d
                    </button>
                    <button
                      type="button"
                      onClick={() => setImagingSystem('hr8799')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        imagingSystem === 'hr8799'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      HR 8799 Giants
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {imagingSystem === 'betapic'
                    ? 'Recovered across 11 years of SPHERE & JWST archives plus VLT/ERIS imaging, ~2.4 M_Jup Beta Pictoris d orbits ~26–30 AU inside the debris disk—showing CO₂, CH₄, CO, and H₂O bands.'
                    : 'JWST sulfur detections across HR 8799’s massive 5–10 Jupiter-mass worlds prove even heavyweight directly imaged giants assemble via Jupiter-like core accretion.'}
                </div>
              </div>
            )}

            {activeId === 'habitable-atmospheres' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-emerald-300 uppercase flex items-center gap-1.5">
                    <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>HABITABLE-ZONE ROCKY &amp; TEMPERATE WORLDS</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setHzWorld('lhs1140')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        hzWorld === 'lhs1140'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      LHS 1140 b
                    </button>
                    <button
                      type="button"
                      onClick={() => setHzWorld('hd137010')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        hzWorld === 'hd137010'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      HD 137010 b
                    </button>
                    <button
                      type="button"
                      onClick={() => setHzWorld('toi5388')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        hzWorld === 'toi5388'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      TOI-5388 b / TRAPPIST-1 b
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">SIZE &amp; MASS</span>
                    <strong className="text-amber-300">
                      {hzWorld === 'lhs1140'
                        ? '1.7 R⊕ · 5.6 M⊕'
                        : hzWorld === 'hd137010'
                          ? '~1.06 R⊕ (K2 Candidate)'
                          : '0.99 R⊕ / 1.31 M⊕'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ATMOSPHERE CLUE</span>
                    <strong className="text-cyan-300">
                      {hzWorld === 'lhs1140'
                        ? 'Variable Flare-Driven He'
                        : hzWorld === 'hd137010'
                          ? 'Cold Earth (~−68 °C HZ)'
                          : 'Rocky Density Verified'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">NEXT OBSERVATION</span>
                    <strong className="text-emerald-300">
                      {hzWorld === 'lhs1140'
                        ? 'Deep H₂O Layer Constraints'
                        : hzWorld === 'hd137010'
                          ? 'Second Transit Required'
                          : 'Shoreline Escape Tests'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'gaia-dr4' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">DR4 CENSUS</span>
                  <strong className="text-amber-300 text-sm">~9,600</strong>
                  <span className="text-[10px] text-slate-400 block">~550 nearly confirmed</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">TATOOINE WORLD</span>
                  <strong className="text-cyan-300 text-sm">Gaia-14 b</strong>
                  <span className="text-[10px] text-slate-400 block">20 M_Jup around binary</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">NURSERY WOBBLE</span>
                  <strong className="text-emerald-300 text-sm">PDS 70e</strong>
                  <span className="text-[10px] text-slate-400 block">~9 M_Jup newborn orbit</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">TESS FOLLOW-UP</span>
                  <strong className="text-sky-300 text-sm">1.4–1.7 R_Jup</strong>
                  <span className="text-[10px] text-slate-400 block">5 warm/hot giants confirmed</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="px-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Sources: NASA Exoplanet Archive · ESA CHEOPS &amp; Gaia DR4 · VLT/ERIS · Science (2026)</span>
        </span>
        <a
          href="https://exoplanetarchive.ipac.caltech.edu/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-700 dark:text-emerald-300 hover:underline font-semibold inline-flex items-center gap-1"
        >
          <Award className="w-3 h-3" />
          <span>Official NASA Exoplanet Archive →</span>
        </a>
      </div>
    </div>
  );
};
