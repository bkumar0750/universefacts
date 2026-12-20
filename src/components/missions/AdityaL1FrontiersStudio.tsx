import React, { useState } from 'react';
import {
  Activity,
  Award,
  Compass,
  ExternalLink,
  Flame,
  Layers,
  Orbit,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type SolarFrontierId =
  | 'asymmetric-cme'
  | 'coronal-heating'
  | 'particle-regimes'
  | 'confined-flare'
  | 'sun-as-a-star';

interface SolarFrontierTab {
  id: SolarFrontierId;
  shortTitle: string;
  tag: string;
  title: string;
  theory: string;
  keyMetric: string;
  evidence: string[];
  image: string;
  imageAlt: string;
  imageKind: 'Real Photograph' | "Artist's Concept" | 'Scientific Illustration';
  imageSource: string;
  sourceUrl: string;
}

const SOLAR_FRONTIERS: SolarFrontierTab[] = [
  {
    id: 'asymmetric-cme',
    shortTitle: '1. Asymmetric CMEs',
    tag: 'VELC · 5 AUG 2024 CME',
    title: 'Solar Eruptions Expand Asymmetrically, Not as Uniform Bubbles',
    theory:
      'Coronal mass ejections (CMEs) do not expand symmetrically from the Sun. Combining Aditya-L1’s Visible Emission Line Coronagraph (VELC) spectra in the 530.3 nm green Fe XIV line with NASA SDO imaging, IIA scientists showed that asymmetric lateral expansion and inclined axes reshape Earthward arrival speeds.',
    keyMetric: '530.3 nm Fe XIV · ~1.8 MK Coronal Plasma',
    evidence: [
      'VELC captured simultaneous blueward and redward Doppler shifts during the 5 August 2024 western-limb CME at ~1.8 million Kelvin.',
      'A classic symmetric spherical-bubble model failed to reproduce the observed line-of-sight velocity distribution and rapid temporal evolution.',
      'Only an inclined CME axis with non-uniform lateral expansion matched both VELC spectroscopy and NASA SDO EUV geometry from a single vantage point.',
    ],
    image: '/images/missions/aditya-l1-asymmetric-cme.jpg',
    imageAlt: 'Scientific illustration of a lopsided asymmetric coronal mass ejection expanding in 530.3 nm emission off the solar limb',
    imageKind: 'Scientific Illustration',
    imageSource: 'ISRO / IIA / ApJL Synthesis',
    sourceUrl: 'https://www.isro.gov.in/Aditya_L1.html',
  },
  {
    id: 'coronal-heating',
    shortTitle: '2. Coronal Furnace',
    tag: 'ENERGY BUDGET · ~93% RECONNECTION',
    title: 'Magnetic Reconnection Supplies ~93% of Coronal Heating',
    theory:
      'The corona blazes at ~2 million °C (flaring up to ~40 million °C) above a ~5,500 °C photosphere even as CMEs drain huge reserves of energy. Quantifying the 5 August 2024 eruption, IIA researchers led by Prof. R. Ramesh found that snapping magnetic field lines supply ~93% of the restorative heat budget.',
    keyMetric: '~93% Reconnection vs. ~7% Wave Motions',
    evidence: [
      'Magnetic reconnection across tangled coronal flux loops contributes ~93% of the energy needed to balance CME mass and energy losses.',
      'Upward-propagating convective wave motions bubbling from the 5,500 °C surface account for the remaining ~7% baseline input.',
      'Tangled magnetic topologies relaxed back toward their pre-eruption energy state within ~10 hours following CME liftoff.',
    ],
    image: '/images/missions/aditya-l1-magnetic-reconnection.jpg',
    imageAlt: 'Cross-section of solar photosphere transitioning into braided snapping magnetic field lines heating the corona',
    imageKind: 'Scientific Illustration',
    imageSource: 'ISRO / IIA / Prof. R. Ramesh Study',
    sourceUrl: 'https://www.isro.gov.in/Aditya_L1.html',
  },
  {
    id: 'particle-regimes',
    shortTitle: '3. Three Ion Regimes',
    tag: 'ASPEX / STEPS · 10 ICME SHOCKS',
    title: 'Shock-Accelerated Solar Ions Arrive in Three Distinct Patterns',
    theory:
      'Using ASPEX’s Supra-Thermal and Energetic Particle Spectrometer (STEPS) at Sun–Earth L1, researchers analyzed 10 interplanetary CME shocks and proved that energetic particles follow three distinct arrival signatures—dispersed, dispersionless, and mixed—governed by magnetic topology.',
    keyMetric: '7 Dispersed · 2 Dispersionless · 1 Mixed',
    evidence: [
      'Dispersed arrivals (7/10 events) bring high-energy ions first along less restricted paths with larger mean free paths (spectral index −2.38 to −0.86).',
      'Dispersionless events (2/10) surge across all energy channels nearly together inside closed magnetic flux contours with harder spectra (−0.82 to −0.26).',
      'One mixed event transitioned seamlessly from dispersed to dispersionless as the approaching ICME shock compressed pitch-angle scattering locally.',
    ],
    image: '/images/missions/aditya-l1-icme-particles.jpg',
    imageAlt: 'Interplanetary CME bow shock and coiled magnetic flux rope guiding energetic particle streams from the Sun',
    imageKind: 'Scientific Illustration',
    imageSource: 'ISRO / PRL / ASPEX-STEPS',
    sourceUrl: 'https://www.isro.gov.in/Aditya_L1.html',
  },
  {
    id: 'confined-flare',
    shortTitle: '4. Confined X2.0 Flare',
    tag: 'SOLEXS + HEL1OS · 31 OCT 2024',
    title: 'Broadband X-Ray Anatomy of a Confined 22-MK Solar Flare',
    theory:
      'Twin X-ray spectrometers SoLEXS (2–22 keV) and HEL1OS (8–150 keV) resolved the October 31, 2024 confined X2.0 flare in NOAA AR 13878—revealing two-stage reconnection heating plasma to ~22 million Kelvin while dense overlying loops prevented the magnetic flux rope from erupting.',
    keyMetric: 'Stage 1 (~19 MK) → Stage 2 (~22 MK Confined)',
    evidence: [
      'Stage 1 began as an M4.6 precursor heating an EUV hot channel to ~19 MK via internal reconnection beneath the flux rope (spectral index ~4.3).',
      'Stage 2 triggered external reconnection with overlying coronal loops, climbing to ~22 MK and hardening the electron spectrum (~3.9) across 3 HXR episodes.',
      'Detected rare nonthermal X-ray emission during the early EUV late phase, confirming strapping-loop energy release despite zero CME liftoff.',
    ],
    image: '/images/missions/aditya-l1-confined-flare.jpg',
    imageAlt: 'Confined X-class solar flare core shining beneath towering overarching magnetic strapping loops on the Sun',
    imageKind: "Artist's Concept",
    imageSource: 'ISRO / SoLEXS + HEL1OS Joint Analysis',
    sourceUrl: 'https://www.isro.gov.in/Aditya_L1.html',
  },
  {
    id: 'sun-as-a-star',
    shortTitle: '5. Sun-as-a-Star',
    tag: 'SOLEXS · 10,000+ FLARES MONITORED',
    title: 'A 2–22 keV Solar X-Ray Spectrometer That Rarely Blinks',
    theory:
      'Operating at >95% duty cycle since late 2023 with ~170 eV spectral resolution at 5.9 keV, SoLEXS treats the Sun as an unresolved star—cataloging well over 10,000 flares above GOES C-class in its first year to map self-organized criticality and elemental FIP bias cycles.',
    keyMetric: '>95% Duty Cycle · ~170 eV Resolution',
    evidence: [
      'Calibration drift stayed within ±10 eV FWHM at the 5.9 keV Mn Kα reference line over continuous solar-maximum monitoring.',
      'Flare frequency (−2.07) and rise-time (−1.84) power-law exponents match fractal-diffusive self-organized criticality (FD-SOC) models.',
      'Resolved dynamic First Ionization Potential (FIP) bias shifts: coronal elemental abundances drop to photospheric ratios at flare peak before recovering.',
    ],
    image: '/images/evolution/era03-sun-sdo.jpg',
    imageAlt: 'Full-disk ultraviolet solar view illustrating active regions tracked continuously by Aditya-L1 X-ray sensors',
    imageKind: 'Real Photograph',
    imageSource: 'NASA SDO / ISRO Aditya-L1 Reference',
    sourceUrl: 'https://www.isro.gov.in/Aditya_L1.html',
  },
];

export const AdityaL1FrontiersStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<SolarFrontierId>('asymmetric-cme');
  const [cmeModel, setCmeModel] = useState<'asymmetric' | 'symmetric'>('asymmetric');
  const [heatSource, setHeatSource] = useState<'reconnection' | 'waves'>('reconnection');
  const [ionRegime, setIonRegime] = useState<'dispersed' | 'dispersionless' | 'mixed'>('dispersed');
  const [flareStage, setFlareStage] = useState<'stage1' | 'stage2'>('stage2');

  const current = SOLAR_FRONTIERS.find((f) => f.id === activeId) || SOLAR_FRONTIERS[0];

  return (
    <div id="aditya-l1-5-frontiers" className="space-y-5">
      {/* ── EXECUTIVE SUMMARY + 5 THEORY TABS ─────────────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              <Sun className="w-3.5 h-3.5" />
              <span>L1 SOLAR OBSERVATORY · 2025–2026 FRONTIER DOSSIER</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Five Ways Aditya-L1 Rewrote Solar Physics
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center shrink-0">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300 block">530.3 nm</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">VELC Line</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300 block">~93%</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Magnetic Heat</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 block">10,000+</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">SoLEXS Flares</span>
            </div>
          </div>
        </div>

        {/* 5-Tab Horizontal Snap-Scroll on Mobile / 5-Col Grid on Tablet & Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible font-mono">
          {SOLAR_FRONTIERS.map((f) => {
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

        {/* Active Frontier Deep Card (pure dark bg-slate-950 -> crisp contrast in both themes) */}
        <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800 text-white space-y-5 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 relative h-48 sm:h-56 rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
              <SafeImage
                src={current.image}
                fallbackSrc="/images/evolution/era03-sun-sdo.jpg"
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
                <span className="text-[11px] font-mono font-bold text-amber-300 uppercase tracking-wider">
                  {current.tag}
                </span>
                <a
                  href={current.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-sky-300 hover:underline inline-flex items-center gap-1"
                >
                  <span>ISRO Aditya-L1 Archive</span>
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

          {/* ── INTERACTIVE LAB SPECIFIC TO SELECTED SOLAR FRONTIER ─────────── */}
          <div className="pt-4 border-t border-slate-800">
            {activeId === 'asymmetric-cme' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1.5">
                    <Orbit className="w-3.5 h-3.5 text-emerald-400" />
                    <span>VELC 530.3 NM DOPPLER GEOMETRY FIT (5 AUG 2024)</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setCmeModel('asymmetric')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        cmeModel === 'asymmetric'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Asymmetric Inclined Model
                    </button>
                    <button
                      type="button"
                      onClick={() => setCmeModel('symmetric')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        cmeModel === 'symmetric'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Classic Symmetric Bubble
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">EXPANSION SHAPE</span>
                    <strong className="text-amber-300">
                      {cmeModel === 'asymmetric' ? 'Lopsided Lateral Surge' : 'Uniform Sphere (Idealized)'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">DOPPLER MATCH</span>
                    <strong className="text-emerald-300">
                      {cmeModel === 'asymmetric'
                        ? 'Explains Dual Blue + Red Shifts'
                        : 'Fails Observed VELC Spectra'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">FORECAST VALUE</span>
                    <strong className="text-cyan-300">
                      {cmeModel === 'asymmetric'
                        ? 'Single-View 3D Earthward Speed'
                        : 'Misses True Arrival Direction'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'coronal-heating' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    <span>CORONAL ENERGY BUDGET & RECOVERY EXPLORER</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setHeatSource('reconnection')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        heatSource === 'reconnection'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Magnetic Reconnection (~93%)
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeatSource('waves')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        heatSource === 'waves'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Surface Convection Waves (~7%)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ENERGY SHARE</span>
                    <strong className="text-amber-300 text-sm">
                      {heatSource === 'reconnection' ? '~93% Primary Source' : '~7% Supporting Input'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">THERMAL PARADOX</span>
                    <strong className="text-cyan-300">
                      5,500 °C Photosphere → ~2M °C Corona
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">POST-CME RECOVERY</span>
                    <strong className="text-emerald-300">
                      {heatSource === 'reconnection'
                        ? '~10 Hours to Reconfigure Loops'
                        : 'Continuous Acoustic/Alfvén Flux'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'particle-regimes' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-cyan-400" />
                    <span>ASPEX / STEPS 10-SHOCK CLASSIFIER</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setIonRegime('dispersed')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        ionRegime === 'dispersed'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Dispersed (7/10)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIonRegime('dispersionless')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        ionRegime === 'dispersionless'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Dispersionless (2/10)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIonRegime('mixed')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        ionRegime === 'mixed'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Mixed Regime (1/10)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ARRIVAL TIMING</span>
                    <strong className="text-amber-300">
                      {ionRegime === 'dispersed'
                        ? 'High-Energy Ions Lead'
                        : ionRegime === 'dispersionless'
                          ? 'Simultaneous All-Channel Surge'
                          : 'Dispersed → Simultaneous Switch'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">MAGNETIC TOPOLOGY</span>
                    <strong className="text-cyan-300">
                      {ionRegime === 'dispersed'
                        ? 'Long Free Paths / Open Field'
                        : ionRegime === 'dispersionless'
                          ? 'Closed Magnetic Flux Contours'
                          : 'Evolving Shock-Front Anisotropy'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">SPECTRAL INDEX</span>
                    <strong className="text-emerald-300">
                      {ionRegime === 'dispersed' ? '−2.38 to −0.86' : '−0.82 to −0.26 (Harder)'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'confined-flare' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-amber-400" />
                    <span>SOLEXS + HEL1OS TWO-STAGE CONFINEMENT LAB</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setFlareStage('stage1')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        flareStage === 'stage1'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Stage 1 · M4.6 (~19 MK)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFlareStage('stage2')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        flareStage === 'stage2'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Stage 2 · X2.0 Peak (~22 MK)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">PLASMA TEMPERATURE</span>
                    <strong className="text-amber-300 text-sm">
                      {flareStage === 'stage1' ? '~19 Million Kelvin' : '~22 Million Kelvin'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">NONTHERMAL INDEX</span>
                    <strong className="text-cyan-300 text-sm">
                      {flareStage === 'stage1' ? '~4.3 Spectral Index' : '~3.9 (Spectrum Hardened)'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ERUPTION OUTCOME</span>
                    <strong className="text-emerald-300">
                      {flareStage === 'stage1'
                        ? 'Reconnection Below EUV Channel'
                        : 'Overlying Strapping Force Halts CME'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'sun-as-a-star' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">PASSBAND & FWHM</span>
                  <strong className="text-amber-300 text-sm">2–22 keV</strong>
                  <span className="text-[10px] text-slate-400 block">~170 eV @ 5.9 keV (±10 eV)</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">OBSERVING UPTIME</span>
                  <strong className="text-emerald-300 text-sm">&gt;95% Duty Cycle</strong>
                  <span className="text-[10px] text-slate-400 block">L1 Halo Zero-Eclipse View</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">FD-SOC POWER LAWS</span>
                  <strong className="text-cyan-300 text-sm">−2.07 / −1.84</strong>
                  <span className="text-[10px] text-slate-400 block">10,000+ Flares Cataloged</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">ELEMENTAL CYCLE</span>
                  <strong className="text-sky-300 text-sm">FIP Bias Shift</strong>
                  <span className="text-[10px] text-slate-400 block">Coronal → Photospheric → Coronal</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── COMPACT 5-FRONTIER QUICK REFERENCE BAR ───────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Quick Reference: Aditya-L1 Solar Scientific Frontiers</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 hidden sm:inline">
            Tap any frontier to inspect
          </span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible">
          {SOLAR_FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setActiveId(f.id);
                  document.getElementById('aditya-l1-5-frontiers')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`shrink-0 w-[180px] sm:w-auto snap-start p-3 rounded-xl border text-left transition-all flex flex-col justify-between space-y-1.5 ${
                  active
                    ? 'border-amber-500 bg-amber-500/10 dark:bg-amber-500/15'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-amber-500/40'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="font-bold text-amber-700 dark:text-amber-300">{f.shortTitle}</span>
                  <Sun className="w-3 h-3 text-sky-600 dark:text-sky-400 shrink-0" />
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
            <Compass className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Sources: ISRO / IIA Bengaluru · PRL Ahmedabad · ApJL (2025–2026)</span>
          </span>
          <a
            href="https://www.isro.gov.in/Aditya_L1.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-700 dark:text-amber-300 hover:underline font-semibold inline-flex items-center gap-1"
          >
            <Award className="w-3 h-3" />
            <span>Official ISRO Aditya-L1 Portal →</span>
          </a>
        </div>
      </section>
    </div>
  );
};
