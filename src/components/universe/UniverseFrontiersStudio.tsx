import React, { useState } from 'react';
import {
  Activity,
  Award,
  Compass,
  ExternalLink,
  Eye,
  Gauge,
  Orbit,
  Sparkles,
  Telescope,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type UniverseFrontierId =
  | 'cosmic-dawn'
  | 'dark-relics'
  | 'dark-energy'
  | 'hubble-tension'
  | 'euclid-census';

interface UniverseFrontierTab {
  id: UniverseFrontierId;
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

const UNIVERSE_FRONTIERS: UniverseFrontierTab[] = [
  {
    id: 'cosmic-dawn',
    shortTitle: '1. Too Bright, Early',
    tag: 'JWST · MOM-Z14 & HEBE',
    title: 'Early Galaxies & Population III Stars Challenge Cosmic Dawn Timelines',
    theory:
      'JWST confirmed MoM-z14 at redshift z = 14.44 (~280 million years after the Big Bang)—an unexpectedly luminous, nitrogen-enriched galaxy clearing primordial hydrogen fog. Nearby in cosmic youth, primordial galaxy Hebe (~440 Myr, orbiting GN-z11) reveals star clusters matching metal-free Population III stars.',
    keyMetric: 'MoM-z14 (z = 14.44 · 280 Myr) · Hebe Pop III',
    evidence: [
      'Early bright galaxies at z > 10 appear far more abundant than pre-JWST standard galaxy-assembly predictions.',
      'MoM-z14 exhibits rapid nitrogen enrichment, pointing toward supermassive primordial stars in ultra-dense protogalaxies.',
      'Hebe’s spectra display strong hydrogen and helium emission devoid of heavy-element lines—a long-sought Population III signature.',
    ],
    image: '/images/evolution/ch12-jades-gs-z14-0.png',
    imageAlt: 'JWST deep field image highlighting extreme-redshift z>14 early universe galaxy',
    imageKind: 'Real Photograph',
    imageSource: 'NASA / ESA / CSA / STScI',
    sourceUrl: 'https://science.nasa.gov/mission/webb/',
  },
  {
    id: 'dark-relics',
    shortTitle: '2. Dark Matter Relics',
    tag: 'HUBBLE · CLOUD-9 & CDG-2',
    title: 'Starless Relics & Invisible Galaxies: Cloud-9 and CDG-2',
    theory:
      'Deep Hubble observations confirmed two extreme dark-matter-dominated structures: Cloud-9 near M94—the first confirmed starless Reionization-Limited H I Cloud (RELHIC)—and Candidate Dark Galaxy-2 (CDG-2) in Perseus, an ~99% dark-matter relic anchored visually by four globular clusters.',
    keyMetric: 'Cloud-9 (~5B M☉ Dark Halo) · CDG-2 (~99% Dark)',
    evidence: [
      'Cloud-9 spans ~4,900 light-years of neutral hydrogen (~1M M☉ gas) with zero stars detected by Hubble’s Advanced Camera for Surveys.',
      'Pressure equilibrium implies a ~5-billion-solar-mass dark-matter halo—a fossil “failed galaxy” frozen by cosmic reionization.',
      'CDG-2 (~300M light-years away) shines with minimal diffuse starlight (~1M Suns) mapped across Hubble, Euclid, and Subaru.',
    ],
    image: '/images/evolution/ch08-bullet-cluster.jpg',
    imageAlt: 'Composite lensing and X-ray view demonstrating invisible dark matter halos separated from baryonic gas',
    imageKind: 'Scientific Observation',
    imageSource: 'NASA / CXC / STScI',
    sourceUrl: 'https://science.nasa.gov/mission/hubble/',
  },
  {
    id: 'dark-energy',
    shortTitle: '3. Evolving Dark Energy',
    tag: 'DES Y6 & DESI DR2 · BAO + WL',
    title: 'Tightening Dark Energy Constraints: DES 4-Probe Legacy & DESI DR2',
    theory:
      'The Dark Energy Survey (DES) integrated four probes across 669 million galaxies to double precision while keeping a clustering offset intact, and DESI DR2 (47M+ spectra) reports a 2.8σ–4.2σ hint (recalibrated DES-Dovekie ~3.2σ) that dark energy equation-of-state w(z) may evolve away from −1.',
    keyMetric: 'DES 669M Galaxies · DESI 2.8σ–4.2σ w(z) Hint',
    evidence: [
      'DES combined weak lensing, galaxy clustering, BAO, and Type-Ia supernovae across 758 nights over one-eighth of the sky.',
      'DESI DR2 tracks baryon acoustic oscillations across cosmic history, raising ongoing tests of phantom-to-quintessence transitions.',
      'Separately, Cosmologically Coupled Black Hole (CCBH) proposals explore whether stellar-collapse black holes drive cosmic expansion.',
    ],
    image: '/images/evolution/ch05-bao-plasma-waves.jpg',
    imageAlt: 'All-sky microwave background anisotropies anchoring large-scale BAO and dark energy measurements',
    imageKind: "Artist's Concept",
    imageSource: 'ESA Planck / DES / DESI Synthesis',
    sourceUrl: 'https://www.desi.lbl.gov/',
  },
  {
    id: 'hubble-tension',
    shortTitle: '4. Hubble Tension (~5σ)',
    tag: 'EARLY CMB VS. LATE LADDER',
    title: 'The ~5σ Expansion Anomaly & Multiverse Measure Breakdown',
    theory:
      'Early-universe CMB cosmology favors H₀ ≈ 67.4 km/s/Mpc whereas local Cepheid–supernova ladders measure ~73.0 km/s/Mpc—now joined by sound-horizon (r_d) tensions. At theoretical horizons, proper-time eternal inflation measures fail the 2.7 K CMB test (Youngness Paradox), demanding careful causal regularizations.',
    keyMetric: '67.4 vs. 73.0 km/s/Mpc (~5σ Tension)',
    evidence: [
      'DESI LRG1 and ELG1 BAO tracers remain sensitive tests separating ΛCDM, evolving w₀wₐCDM, and early dark-energy models.',
      'Proper-time volume weighting predicts ultra-young pocket universes hotter than 2.7 K—observationally excluded in multiverse models.',
      'Classically conformal QCD phase transitions explore whether localized baby universes can exit eternal inflation smoothly.',
    ],
    image: '/images/evolution/ch11-pop3-cosmic-dawn.jpg',
    imageAlt: 'Illustration of early cosmic radiation fields and expansion dynamics',
    imageKind: "Artist's Concept",
    imageSource: 'Cosmology & Precision Surveys',
    sourceUrl: 'https://science.nasa.gov/universe/overview/',
  },
  {
    id: 'euclid-census',
    shortTitle: '5. Euclid 900M+ Census',
    tag: 'ESA EUCLID 2026 · ANCIENT QUASARS',
    title: 'Euclid Surveys 900 Million Galaxies & Spotlights 630-Myr Quasars',
    theory:
      'ESA Euclid’s 2026 DR1-Foundation release maps 1,900 deg² containing ~900 million galaxies and 160 million spectra, demonstrating percent-level weak gravitational lensing ahead of 2027 cosmology—while identifying 31 ancient quasars led by a 360-million-solar-mass black hole just 630 Myr after the Big Bang.',
    keyMetric: '900M+ Galaxies · 360M M☉ Quasar at 630 Myr',
    evidence: [
      'Euclid’s June 2026 weak-lensing demonstration traced dark matter filaments directly through minute galaxy shape distortions.',
      'NISP slitless spectroscopy maps Hα gas kinematics across tens of millions of cosmic-web galaxies.',
      'Discovery of trillion-Sun quasars 630–670 Myr post-Big Bang intensifies inquiry into heavy black-hole seeds and super-Eddington growth.',
    ],
    image: '/images/evolution/ch16-uhz1-jwst-chandra.jpg',
    imageAlt: 'Chandra and JWST deep-field detection of an extreme early supermassive black hole host galaxy',
    imageKind: 'Scientific Observation',
    imageSource: 'NASA / CXC / JWST / ESA Euclid',
    sourceUrl: 'https://www.esa.int/Science_Exploration/Space_Science/Euclid',
  },
];

export const UniverseFrontiersStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<UniverseFrontierId>('cosmic-dawn');
  const [dawnEpoch, setDawnEpoch] = useState<'mom' | 'hebe'>('mom');
  const [relicTarget, setRelicTarget] = useState<'cloud9' | 'cdg2'>('cloud9');
  const [surveyMode, setSurveyMode] = useState<'des' | 'desi'>('desi');
  const [tensionPole, setTensionPole] = useState<'cmb' | 'local' | 'measure'>('cmb');

  const current = UNIVERSE_FRONTIERS.find((f) => f.id === activeId) || UNIVERSE_FRONTIERS[0];

  return (
    <div id="universe-5-frontiers" className="space-y-5">
      {/* ── EXECUTIVE SUMMARY + 5 COSMIC FRONTIERS ──────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-700 dark:text-cyan-400 uppercase tracking-wider">
              <Telescope className="w-3.5 h-3.5" />
              <span>2026 OBSERVATIONAL COSMOLOGY · JWST · HUBBLE · DES · DESI · EUCLID</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Five Frontiers Reshaping Modern Cosmology
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center shrink-0">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300 block">z = 14.44</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">MoM-z14</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-cyan-700 dark:text-cyan-300 block">900M+</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Euclid DR1</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 block">~5σ</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">H₀ Anomaly</span>
            </div>
          </div>
        </div>

        {/* 5-Tab Horizontal Snap-Scroll on Mobile / 5-Col Grid on Tablet & Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible font-mono">
          {UNIVERSE_FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveId(f.id)}
                className={`shrink-0 w-[160px] sm:w-auto snap-start p-2.5 rounded-xl border text-left transition-all ${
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
                fallbackSrc="/images/evolution/ch10-hubble-deep-field.jpg"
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
                  <span>Observatory Release</span>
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

          {/* ── INTERACTIVE LAB SPECIFIC TO SELECTED COSMIC FRONTIER ──────── */}
          <div className="pt-4 border-t border-slate-800">
            {activeId === 'cosmic-dawn' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-amber-400" />
                    <span>JWST EARLY-EPOCH BENCHMARK EXPLORER</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setDawnEpoch('mom')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        dawnEpoch === 'mom'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      MoM-z14 (280 Myr)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDawnEpoch('hebe')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        dawnEpoch === 'hebe'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Hebe Pop III (440 Myr)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">COSMIC AGE</span>
                    <strong className="text-amber-300">
                      {dawnEpoch === 'mom' ? '280 Myr Post-Big Bang' : '440 Myr Post-Big Bang'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">SPECTRAL SIGNATURE</span>
                    <strong className="text-cyan-300">
                      {dawnEpoch === 'mom' ? 'Extreme Nitrogen Enrichment' : 'Zero-Metal H & He Lines'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">THEORY IMPACT</span>
                    <strong className="text-emerald-300">
                      {dawnEpoch === 'mom'
                        ? 'Clears Early Hydrogen Fog'
                        : 'Direct Evidence of Pop III Giants'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'dark-relics' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Orbit className="w-3.5 h-3.5 text-amber-400" />
                    <span>DARK-MATTER DOMINATED RELICS INSPECTOR</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setRelicTarget('cloud9')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        relicTarget === 'cloud9'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Cloud-9 (RELHIC)
                    </button>
                    <button
                      type="button"
                      onClick={() => setRelicTarget('cdg2')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        relicTarget === 'cdg2'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      CDG-2 (Perseus)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">BARYONIC TRACER</span>
                    <strong className="text-amber-300">
                      {relicTarget === 'cloud9'
                        ? '4,900-ly Neutral H I Gas Core · Zero Stars in Hubble ACS'
                        : '4 Tightly Clustered Globular Clusters + ~1M L☉ Glow'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">DARK MATTER MASS</span>
                    <strong className="text-cyan-300">
                      {relicTarget === 'cloud9'
                        ? '~5 Billion Solar Masses Dark Halo Near M94'
                        : '~99% Dark Matter Content (~300M ly Distance)'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'dark-energy' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Gauge className="w-3.5 h-3.5 text-amber-400" />
                    <span>DARK ENERGY CONSTRAINTS: DES VS. DESI DR2</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setSurveyMode('desi')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        surveyMode === 'desi'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      DESI DR2 (BAO + SNIa)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSurveyMode('des')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        surveyMode === 'des'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      DES Y6 Legacy (4 Probes)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">SAMPLE SIZE</span>
                    <strong className="text-amber-300">
                      {surveyMode === 'desi' ? '47M+ Galaxies & Quasars' : '669M Galaxies (758 Nights)'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">DARK ENERGY SIGNAL</span>
                    <strong className="text-cyan-300">
                      {surveyMode === 'desi'
                        ? '2.8σ–4.2σ w(z) Preference (3.2σ Dovekie)'
                        : '2× Tighter Constraints · ΛCDM / wCDM'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">OPEN TENSION</span>
                    <strong className="text-emerald-300">
                      {surveyMode === 'desi' ? 'LRG1 / ELG1 Anomaly Tracked' : 'Clustering S₈ Offset Persists'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'hubble-tension' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-amber-400" />
                    <span>EXPANSION &amp; MEASURE ANOMALY MONITOR</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setTensionPole('cmb')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        tensionPole === 'cmb'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Early CMB (67.4)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTensionPole('local')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        tensionPole === 'local'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Local Ladder (73.0)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTensionPole('measure')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        tensionPole === 'measure'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      2.7 K Measure Check
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {tensionPole === 'cmb'
                    ? 'Planck + CMB lensing combined with BAO acoustic rulers yield H₀ ≈ 67.4 km/s/Mpc assuming standard early-universe physics.'
                    : tensionPole === 'local'
                      ? 'SH0ES / JWST Cepheid–Supernova local distance-ladder measurements consistently favor ~73.0 km/s/Mpc (~5σ gap from CMB predictions).'
                      : 'In eternal inflation cosmology, naive proper-time measures fail by predicting ultra-young pockets hotter than 2.7 K, highlighting foundational probability ambiguities alongside Hubble tension.'}
                </div>
              </div>
            )}

            {activeId === 'euclid-census' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">CATALOGED GALAXIES</span>
                  <strong className="text-amber-300 text-sm">900M+</strong>
                  <span className="text-[10px] text-slate-400 block">1,900+ sq. deg DR1</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">EARLIEST QUASARS</span>
                  <strong className="text-cyan-300 text-sm">31 Found</strong>
                  <span className="text-[10px] text-slate-400 block">360M M☉ @ 630 Myr</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">SPECTRA &amp; SHEAR</span>
                  <strong className="text-emerald-300 text-sm">160M Spectra</strong>
                  <span className="text-[10px] text-slate-400 block">Weak lensing verified</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">NEXT MILESTONE</span>
                  <strong className="text-sky-300 text-sm">2027 Results</strong>
                  <span className="text-[10px] text-slate-400 block">15,000 deg² 6-yr goal</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="px-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
          <span>Sources: NASA JWST / Hubble · DES Collaboration · DESI DR2 · ESA Euclid (2026)</span>
        </span>
        <a
          href="https://www.esa.int/Science_Exploration/Space_Science/Euclid"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-700 dark:text-cyan-300 hover:underline font-semibold inline-flex items-center gap-1"
        >
          <Award className="w-3 h-3" />
          <span>Official ESA Euclid Portal →</span>
        </a>
      </div>
    </div>
  );
};
