import React, { useState } from 'react';
import {
  Activity,
  Atom,
  Award,
  Compass,
  Cpu,
  ExternalLink,
  Flame,
  Orbit,
  Radio,
  Scale,
  Sparkles,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type BlackHoleFrontierId =
  | 'info-paradox'
  | 'quantum-bounce'
  | 'eht-qg'
  | 'gw250114-horizon'
  | 'early-seeds'
  | 'analog-hawking'
  | 'frame-dragging'
  | 'missing-imbhs'
  | 'bh-dark-energy'
  | 'no-hair-qnm';

interface BlackHoleFrontierTab {
  id: BlackHoleFrontierId;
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

const BLACK_HOLE_FRONTIERS: BlackHoleFrontierTab[] = [
  {
    id: 'info-paradox',
    shortTitle: '1. Info Paradox',
    tag: 'ISLAND FORMULA · PAGE CURVE',
    title: 'Non-Local Interior Islands Help Restore Unitarity on the Page Curve',
    theory:
      'While Hawking’s 1974 thermal calculation implied information loss, modern Quantum Extremal Surface (QES) island calculations reproduce the Page curve—radiation entropy climbs until Page time, then drops back toward zero as outgoing Hawking quanta entangle non-locally with a deep interior “island” (requiring dynamic quantum backreaction).',
    keyMetric: 'Kerr–Newman Islands · Unitarity via QES',
    evidence: [
      'Extending the island formula to rotating, charged Kerr–Newman black holes yields Page-curve unitarity across near-horizon limits.',
      '2026 analyses confirm neglecting quantum spacetime backreaction breaks the Page turnback and leaves entropy diverging forever.',
      'Complementary proposals span Einstein–Rosen bridges, holography, complementarity, and non-AdS fractal coherence dynamics.',
    ],
    image: '/images/evolution/ch01-cosmic-inflation.jpg',
    imageAlt: 'Spacetime geometry curving into an extreme gravitational throat connecting interior and exterior regions',
    imageKind: "Artist's Concept",
    imageSource: 'Semiclassical Quantum Gravity Synthesis',
    sourceUrl: 'https://arxiv.org/',
  },
  {
    id: 'quantum-bounce',
    shortTitle: '2. Quantum Bounce',
    tag: 'BLACK BOUNCE · LQG REGULARIZATION',
    title: 'Quantum Gravity Replaces Point Singularities With a Finite-Curvature Bounce',
    theory:
      'Instead of collapsing to infinite density at r = 0, independent loop quantum gravity (LQG) effective models, quantum Oppenheimer–Snyder (qOS) metrics, and quasi-topological gravity regularize the metric function Δ(r)—halting collapse at a finite-curvature quantum bounce core.',
    keyMetric: 'Non-Singular Core · Δ(r) LQG Regularized',
    evidence: [
      'Quasi-topological black-bounce solutions match the qOS quantum collapse core cleanly without ad-hoc exotic matter.',
      'LQG-inspired rotating metrics couple mass and spin smoothly through critical Planckian density regimes.',
      'Topological knot core proposals provide concrete finite-volume interiors whose echoes and shadows can be bounded observationally.',
    ],
    image: '/images/evolution/ch16-birth-of-supermassive-black-holes.jpg',
    imageAlt: 'Deep gravitational well illustrating regularized non-singular core geometry inside an event horizon',
    imageKind: "Artist's Concept",
    imageSource: 'Loop Quantum & Black-Bounce Research',
    sourceUrl: 'https://arxiv.org/',
  },
  {
    id: 'eht-qg',
    shortTitle: '3. EHT Shadow Tests',
    tag: 'EHT M87* & SGR A* · HOLONOMY BOUNDS',
    title: 'Horizon-Scale Ring Images Test Strong-Field GR & Loop Quantum Gravity',
    theory:
      'Beyond iconic portraits, Event Horizon Telescope observations of M87* and Sgr A* constrain horizon physics directly. Ring position-angle asymmetry (PA₁) bounds black-hole spin orientation, while shadow diameter tolerances allow nonzero holonomy-corrected LQG deviations within present uncertainty bars.',
    keyMetric: 'M87* 53.5M ly · RHCBH Holonomy Consistent',
    evidence: [
      'Observed M87* ring asymmetry aligns near the approaching limb for large spins, disfavoring low spins and pole-on orientation.',
      'Rotating holonomy-corrected black hole (RHCBH) photon rings stay consistent with measured EHT angular diameters.',
      'Multi-year EHT horizon monitoring tracks persistent non-thermal emission flares at millimeter wavelengths.',
    ],
    image: '/images/evolution/ch16-overmassive-black-hole.jpg',
    imageAlt: 'Glowing asymmetric relativistic accretion ring surrounding a dark black hole shadow',
    imageKind: "Artist's Concept",
    imageSource: 'EHT / General Relativity Horizon Tests',
    sourceUrl: 'https://eventhorizontelescope.org/',
  },
  {
    id: 'gw250114-horizon',
    shortTitle: '4. GW250114 Horizon',
    tag: 'LIGO JAN 2025 · SNR ~80 RINGDOWN',
    title: 'Record-Loud GW250114 Resolves Post-Merger Event Horizon Physics',
    theory:
      'Detected on January 14, 2025 at unprecedented signal-to-noise ratio (~80—roughly three times louder than GW150914), binary black hole merger GW250114 enabled clear extraction of post-merger ringdown modes and direct-wave signatures measuring the newborn remnant’s rotation and horizon surface gravity.',
    keyMetric: 'SNR ~80 · Loudest Black Hole Merger Recorded',
    evidence: [
      'LIGO Hanford and Livingston resolved clean post-merger oscillations above detector noise long into the ringdown.',
      'Isolating near-horizon direct-wave physics opens direct tests of extreme frame dragging at merger.',
      'Sets a high-precision benchmark bridging perturbative black hole spectroscopy and numerical relativity.',
    ],
    image: '/images/evolution/ch14-gw170817-kilonova.jpg',
    imageAlt: 'Relativistic compact-object inspiral and coalescence launching gravitational waves across spacetime',
    imageKind: "Artist's Concept",
    imageSource: 'LIGO / Caltech / MIT Collaboration',
    sourceUrl: 'https://www.ligo.caltech.edu/',
  },
  {
    id: 'early-seeds',
    shortTitle: '5. Heavy Seeds (QSO1)',
    tag: 'JWST · ABELL2744-QSO1 (z ≈ 7.04)',
    title: 'Abell2744-QSO1 Outweighs Its Host Galaxy 2-to-1 (~50M Solar Masses)',
    theory:
      'JWST NIRSpec IFU dynamics measured the gas swirl inside Abell2744-QSO1—a “Little Red Dot” ~700 Myr post-Big Bang—revealing a ~50-million-solar-mass black hole that outweighs its ~1,300-light-year host galaxy’s stars (M_BH/M_* > 2), forcing heavy direct-collapse or primordial-seed formation models.',
    keyMetric: '~50M M☉ Black Hole · M_BH/M_* > 2 at z ≈ 7.04',
    evidence: [
      'Gas rotation curve yields the first direct dynamical black hole mass inside an ultra-compact z ≈ 7 Little Red Dot.',
      'Low metallicity and extreme black-hole-to-star ratio refute slow growth from ordinary low-mass stellar remnants alone.',
      'Heavy-seed collapse and super-Eddington circum-black-hole disk accretion models show how massive seeds rapidly assemble.',
    ],
    image: '/images/evolution/ch16-little-red-dots-jwst.jpg',
    imageAlt: 'JWST deep infrared detections of compact Little Red Dot active galactic nuclei in the early universe',
    imageKind: 'Real Photograph',
    imageSource: 'NASA / ESA / CSA / STScI JWST',
    sourceUrl: 'https://esawebb.org/',
  },
  {
    id: 'analog-hawking',
    shortTitle: '6. 156-Qubit Horizon',
    tag: 'IBM HERON · KINEMATIC ANALOG',
    title: '156-Qubit Superconducting Chips Simulate Kinematic Hawking Pairs',
    theory:
      'While astrophysical Hawking glow is unmeasurably faint, quantum engineers deployed 156-qubit XY spin chains across IBM Heron processors (ibm_fez) to build synthetic acoustic horizons—measuring 83.2× entanglement flux localization and ⟨XX⟩ ≈ −⟨YY⟩ pair anti-correlations (strictly kinematic analogs, not true thermal T_H).',
    keyMetric: '156 Qubits · 83.2× Horizon Flux Localization',
    evidence: [
      'Multi-horizon interleaved spin layouts engineer J(x) transition walls where excitation hopping freezes kinematically.',
      'Random-bit permutation shuffling degrades correlated horizon signals by ~91.6% (p < 0.001), verifying hardware specificity.',
      'Researchers stress these validate kinematic entanglement transport rather than a black-body thermodynamic Hawking temperature.',
    ],
    image: '/images/evolution/ch90-computers-transistors-digital-age.png',
    imageAlt: 'Precision quantum-electronic processor architecture engineered for horizon analog simulation',
    imageKind: 'Scientific Observation',
    imageSource: 'Superconducting Quantum Hardware',
    sourceUrl: 'https://quantum.ibm.com/',
  },
  {
    id: 'frame-dragging',
    shortTitle: '7. Frame Dragging & Spin',
    tag: 'EHT MULTI-YEAR · 2017–2021 FLIPS',
    title: 'EHT Polarization Flips & Frame Dragging Decode Spin and Jet Power',
    theory:
      'Comparing M87* EHT campaigns across 2017, 2018, and 2021 revealed evolving polarized magnetic swirls anchored near the base of its relativistic jet—constraining how Kerr frame dragging winds field lines to extract spin energy and how neutrino spin-flavor modes respond near rotating horizons.',
    keyMetric: '~84% Prograde Test Target · Flipping Magnetic Field',
    evidence: [
      'Multi-epoch M87* polarization maps reversed spiral sense between 2017 and 2021 while keeping the 42-μas ring diameter rock steady.',
      'Upcoming horizon-movie sampling improves prograde vs. retrograde spin discrimination up to ~84% accuracy.',
      'Reproduces Lense–Thirring precession bounds consistent with Gravity Probe B and Kerr metric jet-launching torque.',
    ],
    image: '/images/evolution/ch16-super-eddington-cocoon.jpg',
    imageAlt: 'Swirling magnetized plasma and relativistic polar jet driven by rotating spacetime frame dragging',
    imageKind: "Artist's Concept",
    imageSource: 'EHT Collaboration / Blandford–Znajek Synthesis',
    sourceUrl: 'https://eventhorizontelescope.org/',
  },
  {
    id: 'missing-imbhs',
    shortTitle: '8. Missing IMBHs',
    tag: 'OMEGA CENTAURI · GWTC-4 LIMITS',
    title: 'Omega Centauri Candidates Test the Elusive 10²–10⁵ M☉ Bridge',
    theory:
      'Fast-moving central stars tracked by Hubble and JWST inside Omega Centauri hint at an intermediate-mass black hole (IMBH)—yet radio accretion non-detections, quiet RZ2109 X-ray bounds, and empty GWTC-4 core-collapse IMBH bands keep definitive IMBH confirmation an open chase.',
    keyMetric: '10²–10⁵ M☉ Gap · No Confirmed IMBH Yet',
    evidence: [
      'High-velocity inner-cluster stars exceeding escape limits inside ω Centauri favor a central dark mass concentration.',
      'Radio and Chandra/X-ray limits show negligible accretion glow (RZ2109 < 2.6 × 10³⁷ erg/s), constraining active fuel supply.',
      'Gaia astrometry uncovered nearby dormant stellar-mass BHs while LVK GWTC-4 found no standalone IMBH subpopulation.',
    ],
    image: '/images/evolution/ch18-milky-way-spitzer.jpg',
    imageAlt: 'Dense Galactic globular and bulge stellar environment where orbital velocities hunt hidden IMBHs',
    imageKind: 'Scientific Observation',
    imageSource: 'NASA / ESA Hubble & Spitzer Archives',
    sourceUrl: 'https://esahubble.org/',
  },
  {
    id: 'bh-dark-energy',
    shortTitle: '9. Black Holes & Dark Energy',
    tag: 'CCBH MODEL · DESI DR2 HINTS',
    title: 'Do Cosmologically Coupled Black Holes Link Collapse to Dark Energy?',
    theory:
      'Inspired by DESI DR2 evolving-dark-energy hints, the Cosmologically Coupled Black Hole (CCBH) proposal models non-singular stellar-collapse black holes growing alongside cosmic expansion—converting baryonic matter into dark energy—alongside horizon-entropy frameworks (EDCE) testing high-redshift shadows.',
    keyMetric: 'CCBH & EDCE · Tested Against DESI DR2 BAO',
    evidence: [
      'CCBH models track stellar formation history to link cumulative black-hole growth directly with cosmic acceleration parameters.',
      'Relaxes standard cosmological neutrino-mass tension bounds while remaining testable via galaxy-age and BAO constraints.',
      'Independent shadow analyses in modified 4D Gauss–Bonnet metrics look for percent-level high-redshift deviations.',
    ],
    image: '/images/evolution/ch05-bao-plasma-waves.jpg',
    imageAlt: 'Full-sky cosmological expansion baseline tested against DESI baryon acoustic oscillations and CCBH models',
    imageKind: "Artist's Concept",
    imageSource: 'ESA Planck / DESI Collaboration',
    sourceUrl: 'https://www.desi.lbl.gov/',
  },
  {
    id: 'no-hair-qnm',
    shortTitle: '10. No-Hair Ringdown',
    tag: 'GW250114 · QNM SPECTROSCOPY',
    title: 'Two Quasinormal Modes Put Einstein’s No-Hair Theorem to a 1% Test',
    theory:
      'General relativity dictates a settled astrophysical Kerr black hole has no “hair” beyond mass and spin. By resolving both the fundamental quadrupole tone and its first overtone inside GW250114’s ringdown, LIGO–Virgo–KAGRA confirmed matching mass/spin values—verifying Kerr uniqueness at the ~10⁻² level.',
    keyMetric: '2 QNMs Measured · ~10⁻² Kerr Consistency',
    evidence: [
      'Separate frequency and damping-time fits across quadrupole and overtone modes converge cleanly onto one Kerr remnant.',
      'Bayesian ringdown tests check whether alternative “hairy” or horizonless echo templates improve fit odds (they do not).',
      'Demonstrates multi-mode black hole spectroscopy ahead of next-generation LISA supermassive merger detections.',
    ],
    image: '/images/evolution/ch16-uhz1-jwst-chandra.jpg',
    imageAlt: 'Deep X-ray and infrared observation of an active relativistic black hole system',
    imageKind: 'Scientific Observation',
    imageSource: 'NASA Chandra / LIGO / LVK Science',
    sourceUrl: 'https://www.ligo.caltech.edu/',
  },
];

export const BlackHolesFrontiersStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<BlackHoleFrontierId>('info-paradox');
  const [pagePhase, setPagePhase] = useState<'early' | 'late'>('late');
  const [coreModel, setCoreModel] = useState<'classical' | 'bounce'>('bounce');
  const [ehtModel, setEhtModel] = useState<'kerr' | 'lqg'>('lqg');
  const [gwStage, setGwStage] = useState<'chirp' | 'ringdown'>('ringdown');
  const [seedRoute, setSeedRoute] = useState<'stellar' | 'heavy'>('heavy');
  const [hawkingView, setHawkingView] = useState<'flux' | 'caveat'>('flux');
  const [spinView, setSpinView] = useState<'prograde' | 'flip'>('flip');
  const [imbhCheck, setImbhCheck] = useState<'orbits' | 'limits'>('orbits');
  const [ccbhView, setCcbhView] = useState<'ccbh' | 'edce'>('ccbh');

  const current = BLACK_HOLE_FRONTIERS.find((f) => f.id === activeId) || BLACK_HOLE_FRONTIERS[0];

  return (
    <div id="blackholes-10-frontiers" className="space-y-5">
      {/* ── EXECUTIVE SUMMARY + 10 THEORY TABS ────────────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" />
              <span>RELATIVITY &amp; QUANTUM HORIZONS · 2025–2026 FRONTIERS</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Ten Frontiers From Event Horizons to Quantum Gravity
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center shrink-0">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300 block">SNR ~80</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">GW250114</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300 block">50M M☉</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">QSO1 (z≈7)</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 block">156 Qubits</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Analog Horizon</span>
            </div>
          </div>
        </div>

        {/* 10-Tab Mobile Horizontal Snap-Scroll -> 2x5 Tablet/Desktop Grid (0 orphans!) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-2 md:grid-cols-5 sm:overflow-visible font-mono">
          {BLACK_HOLE_FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveId(f.id)}
                className={`shrink-0 w-[152px] sm:w-auto snap-start p-2 rounded-xl border text-left transition-all ${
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
                <span className="text-[11px] block truncate mt-0.5">{f.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Frontier Deep Card (pure dark bg-slate-950) */}
        <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800 text-white space-y-5 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 relative h-48 sm:h-56 rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
              <SafeImage
                src={current.image}
                fallbackSrc="/images/evolution/ch16-overmassive-black-hole.jpg"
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
                  <span>Primary Archive</span>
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

          {/* ── INTERACTIVE LAB SPECIFIC TO SELECTED BLACK HOLE FRONTIER ──── */}
          <div className="pt-4 border-t border-slate-800">
            {activeId === 'info-paradox' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 text-amber-400" />
                    <span>ENTANGLEMENT ENTROPY &amp; PAGE CURVE STAGE</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setPagePhase('early')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        pagePhase === 'early'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Before Page Time
                    </button>
                    <button
                      type="button"
                      onClick={() => setPagePhase('late')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        pagePhase === 'late'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      After Page Time (Island)
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {pagePhase === 'early'
                    ? 'Without an interior island, radiation entropy climbs monotonically as entangled Hawking pairs leave the horizon—matching Hawking’s naive information-loss slope.'
                    : 'At the Page turnover, the QES minimal surface shifts inward to enclose an interior island entangled with radiation—turning the entropy curve cleanly downward while preserving unitarity.'}
                </div>
              </div>
            )}

            {activeId === 'quantum-bounce' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Atom className="w-3.5 h-3.5 text-amber-400" />
                    <span>BLACK HOLE CORE GEOMETRY COMPARATOR</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setCoreModel('classical')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        coreModel === 'classical'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Classical GR (r = 0)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCoreModel('bounce')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        coreModel === 'bounce'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Quantum Bounce Core
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {coreModel === 'classical'
                    ? 'Classical general relativity predicts curvature and density diverge to infinity at a single point r = 0 where deterministic geodesics abruptly end.'
                    : 'LQG-regularized Δ(r) dynamics and quasi-topological qOS metrics halt collapse at critical Planckian density, producing a smooth, finite-curvature bounce core.'}
                </div>
              </div>
            )}

            {activeId === 'eht-qg' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Orbit className="w-3.5 h-3.5 text-amber-400" />
                    <span>EHT STRONG-FIELD SHADOW BOUNDS</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setEhtModel('kerr')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        ehtModel === 'kerr'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Classical Kerr Fit
                    </button>
                    <button
                      type="button"
                      onClick={() => setEhtModel('lqg')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        ehtModel === 'lqg'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Holonomy LQG Bounds
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {ehtModel === 'kerr'
                    ? 'M87* and Sgr A* shadow diameters match Kerr general relativity to within ~10% precision, locking ring asymmetry to relativistic Doppler beaming and spin tilt.'
                    : 'Rotating holonomy-corrected metrics slightly shift shadow contours while staying inside current M87* and Sgr A* error bars—tightening allowed quantum-gravity parameters.'}
                </div>
              </div>
            )}

            {activeId === 'gw250114-horizon' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5 text-amber-400" />
                    <span>GW250114 WAVEFORM EXTRACTOR (SNR ~80)</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setGwStage('chirp')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        gwStage === 'chirp'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Binary Inspiral Chirp
                    </button>
                    <button
                      type="button"
                      onClick={() => setGwStage('ringdown')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        gwStage === 'ringdown'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Post-Merger Ringdown
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {gwStage === 'chirp'
                    ? 'LIGO Hanford & Livingston captured the pre-merger orbital tightening at roughly 3× the loudness of 2015’s historic first detection.'
                    : 'Clear resolution of ringdown vibrations and direct near-horizon wave structure measures the newborn remnant’s rotation frequency and surface gravity.'}
                </div>
              </div>
            )}

            {activeId === 'early-seeds' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    <span>EARLY BLACK HOLE ASSEMBLY SCENARIO</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setSeedRoute('stellar')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        seedRoute === 'stellar'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Classical Stellar Seeds
                    </button>
                    <button
                      type="button"
                      onClick={() => setSeedRoute('heavy')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        seedRoute === 'heavy'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Heavy Direct / PBH Seeds
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {seedRoute === 'stellar'
                    ? 'Starting from ~10–100 M☉ stellar remnants cannot easily hit 50 million M☉ inside a sparse 1,300-ly host by z ≈ 7 without sustained extreme super-Eddington accretion.'
                    : 'Direct collapse of pristine gas clouds or primordial seeds forms massive starting cores first, matching Abell2744-QSO1’s M_BH/M_* > 2 ratio and low metallicity.'}
                </div>
              </div>
            )}

            {activeId === 'analog-hawking' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-amber-400" />
                    <span>156-QUBIT HERON ANALOG VERIFICATION</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setHawkingView('flux')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        hawkingView === 'flux'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      83.2× Flux &amp; Correlations
                    </button>
                    <button
                      type="button"
                      onClick={() => setHawkingView('caveat')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        hawkingView === 'caveat'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Kinematic vs. Thermal Scope
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {hawkingView === 'flux'
                    ? 'Engineered spin-coupling profiles localize entanglement flux 83.2× more strongly at the synthetic horizon alongside ⟨XX⟩ ≈ −⟨YY⟩ anti-correlated pair signatures.'
                    : 'While bit-shuffle validation proves true circuit causality (~91.6% drop under scrambling), superconducting analogs test kinematic pair mechanics rather than thermal T_H radiation.'}
                </div>
              </div>
            )}

            {activeId === 'frame-dragging' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Orbit className="w-3.5 h-3.5 text-amber-400" />
                    <span>EHT SPIN DIRECTION &amp; MAGNETIC FLIPS</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setSpinView('flip')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        spinView === 'flip'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      2017–2021 Polarization Flip
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpinView('prograde')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        spinView === 'prograde'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Prograde vs. Retrograde
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {spinView === 'flip'
                    ? 'Multi-epoch M87* EHT polarimetry revealed reversed magnetic field twist patterns between 2017 and 2021 while tracing faint emission anchoring the jet base.'
                    : 'Combining PA₁ brightness shifts with horizon pattern speeds provides ~84% projected accuracy for separating co-rotating prograde from retrograde plasma disks.'}
                </div>
              </div>
            )}

            {activeId === 'missing-imbhs' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>THE MISSING IMBH BRIDGE (10²–10⁵ M☉)</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setImbhCheck('orbits')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        imbhCheck === 'orbits'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      ω Centauri Fast Stars
                    </button>
                    <button
                      type="button"
                      onClick={() => setImbhCheck('limits')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        imbhCheck === 'limits'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Non-Accretion &amp; LVK Bounds
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {imbhCheck === 'orbits'
                    ? 'Seven+ fast-moving inner stars tracked across decades of Hubble/JWST astrometry require an unseen massive gravitational anchor at ω Centauri’s core.'
                    : 'Radio and X-ray silence around ω Cen and RZ2109—plus zero core-collapse IMBHs in LVK’s GWTC-4 catalog—keep confirmation open pending deeper constraints.'}
                </div>
              </div>
            )}

            {activeId === 'bh-dark-energy' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-amber-400" />
                    <span>BLACK HOLE DARK-ENERGY COUPLING HYPOTHESES</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setCcbhView('ccbh')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        ccbhView === 'ccbh'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      CCBH Mass-to-DE Model
                    </button>
                    <button
                      type="button"
                      onClick={() => setCcbhView('edce')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        ccbhView === 'edce'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      EDCE Entropy Framework
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {ccbhView === 'ccbh'
                    ? 'Proposes non-singular black holes formed by massive-star collapse couple to cosmic volume expansion, transforming matter into evolving dark energy consistent with DESI trends.'
                    : 'Models dark energy via cosmological entropy generation sequestered inside horizons—yielding testable dynamical w(z) predictions against DESI DR2 BAO distances.'}
                </div>
              </div>
            )}

            {activeId === 'no-hair-qnm' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">EVENT SNR</span>
                  <strong className="text-amber-300 text-sm">SNR ~80</strong>
                  <span className="text-[10px] text-slate-400 block">GW250114 Jan 2025</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">MODES RESOLVED</span>
                  <strong className="text-cyan-300 text-sm">2 QNMs</strong>
                  <span className="text-[10px] text-slate-400 block">Quadrupole + overtone</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">KERR MATCH</span>
                  <strong className="text-emerald-300 text-sm">~10⁻² Level</strong>
                  <span className="text-[10px] text-slate-400 block">No-hair theorem holds</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">NEXT WINDOW</span>
                  <strong className="text-sky-300 text-sm">LISA Era</strong>
                  <span className="text-[10px] text-slate-400 block">Multi-mode MBH checks</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="px-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>Sources: EHT Collaboration · LVK GW250114 · NASA JWST · DESI &amp; Quantum Analog Papers (2025–2026)</span>
        </span>
        <a
          href="https://eventhorizontelescope.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-amber-700 dark:text-amber-300 hover:underline font-semibold inline-flex items-center gap-1"
        >
          <Award className="w-3 h-3" />
          <span>Official EHT Horizon Science →</span>
        </a>
      </div>
    </div>
  );
};
