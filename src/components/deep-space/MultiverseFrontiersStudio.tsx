import React, { useState } from 'react';
import {
  Activity,
  Atom,
  Compass,
  Cpu,
  ExternalLink,
  Layers,
  Orbit,
  Scale,
  Sparkles,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type MultiverseFrontierId =
  | 'quantum-mwi'
  | 'bubble-scars'
  | 'measure-youngness'
  | 'baby-universes'
  | 'string-axions';

interface MultiverseFrontierTab {
  id: MultiverseFrontierId;
  shortTitle: string;
  tag: string;
  title: string;
  theory: string;
  keyMetric: string;
  evidence: string[];
  image: string;
  imageAlt: string;
  imageKind: "Artist's Concept" | 'Scientific Illustration' | 'Scientific Observation';
  imageSource: string;
  sourceUrl: string;
}

const MULTIVERSE_FRONTIERS: MultiverseFrontierTab[] = [
  {
    id: 'quantum-mwi',
    shortTitle: '1. Quantum & MWI',
    tag: 'BORN RULE · QUANTUM DARWINISM',
    title: 'Testing Decoherence, Branch Counting & Many-Worlds Claims',
    theory:
      'Superconducting quantum processors now probe Everettian ideas directly. Zhu et al. (2025) observed Quantum Darwinism plateaus in open circuits, while Born-rule benchmarks exclude uniform equal-branch counting—showing any viable Many-Worlds model requires weighted probability postulates and quantum speedup does not prove parallel realities.',
    keyMetric: 'Born Rule (|ψ|²) vs. Equal-Branch Failure',
    evidence: [
      'A 5-qubit Born-rule circuit distinguishes weighted Born statistics (~12.5% expectation) from naive equal branch counting (50%), forcing extra probability axioms.',
      'Zhu et al. (Science Advances, Aug 2025) mapped Quantum Darwinism mutual-information plateaus, confirming environmental redundancy creates classical pointer states without proving every branch is real.',
      'Deutsch’s parallel-universe reading of 2^N amplitudes competes cleanly with Steane/Cuffaro possibility-space interpretations—yielding identical outputs with different ontology.',
    ],
    image: '/images/evolution/ch02-fundamental-forces.jpg',
    imageAlt: 'Symmetric field lines splitting into distinct quantum outcome branches',
    imageKind: 'Scientific Illustration',
    imageSource: 'Quantum Foundations Synthesis',
    sourceUrl: 'https://arxiv.org/abs/2504.04195',
  },
  {
    id: 'bubble-scars',
    shortTitle: '2. CMB Bubble Scars',
    tag: 'ETERNAL INFLATION · HYDRODYNAMIC PROBES',
    title: 'Searching the Cosmic Microwave Background for Bubble Collisions',
    theory:
      'If our universe occupies one bubble inside an eternally inflating sea, past collisions with neighboring bubbles could leave circular temperature or polarization scars on the sky. Detection odds stay strictly capped by forward light-cone geometry, and Bayesian scans tighten empirical bounds.',
    keyMetric: 'θ ≈ 5° Polarization Rings · Bayesian Bounds',
    evidence: [
      'Hierarchical Bayesian searches across WMAP 7-year data find no statistical preference for collision discs, constraining maximum predicted bubble encounters.',
      'Hydrodynamic multiverse proposals test three joint observables: circular CMB B-mode rings (θ ≈ 5°), anomalous z > 10 kinetic temperatures, and <100 MHz radio excess.',
      'Any future scar detection would distinguish concrete colliding-pocket inflation from causally isolated multiverse conjecture.',
    ],
    image: '/images/evolution/ch05-bao-plasma-waves.jpg',
    imageAlt: 'Full-sky Cosmic Microwave Background temperature anisotropy map surveyed by ESA Planck',
    imageKind: "Artist's Concept",
    imageSource: 'ESA / Planck CMB Archive',
    sourceUrl: 'https://arxiv.org/abs/1012.3667',
  },
  {
    id: 'measure-youngness',
    shortTitle: '3. Measure & Paradox',
    tag: 'PROBABILITY CRISIS · BOLTZMANN BRAINS',
    title: 'Youngness Paradox & Why Infinite Probabilities Break Down',
    theory:
      'Defining observer odds across infinitely many pocket universes creates a fundamental measure problem. A naive proper-time measure predicts overwhelmingly young universes far hotter than today’s 2.7 K CMB—observationally excluded—while eternal vacua risk flooding the ensemble with Boltzmann Brains.',
    keyMetric: 'Observed 2.7 K CMB Excludes Proper-Time Measure',
    evidence: [
      'Exponential volume growth under proper-time slicing weights youngest nucleated domains overwhelmingly, failing basic CMB temperature constraints.',
      'Scale-factor cutoffs and causal-diamond measures mitigate the Youngness Paradox but produce conflicting predictions for dark-energy fine-tuning.',
      'Invoking the multiverse explains habitable parameters conditionally, yet pushes the existential question back one level without answering why the ensemble exists.',
    ],
    image: '/images/evolution/ch01-cosmic-inflation.jpg',
    imageAlt: 'Warped inflationary spacetime grid depicting exponentially expanding vacuum domains',
    imageKind: "Artist's Concept",
    imageSource: 'Eternal Inflation Cosmology',
    sourceUrl: 'https://arxiv.org/abs/hep-th/0702178',
  },
  {
    id: 'baby-universes',
    shortTitle: '4. Baby Universes (QCD)',
    tag: 'CLASSICALLY CONFORMAL · FOPT ESCAPE',
    title: 'Could Standard Cosmology Emerge Inside a QCD-Regulated Baby Universe?',
    theory:
      'Recent classically conformal (CC) models explore whether a false-vacuum domain during a supercooled first-order phase transition can inflate into a baby universe, then use a low-scale QCD phase transition to terminate eternal inflation and restore normal Big Bang cosmology.',
    keyMetric: 'QCD Transition Halts Inflation · GW Horizon Block',
    evidence: [
      'Absence of tree-level bare scalar mass lets thermal trapping generate a supercooled baby bubble without standard Planck-scale tuning.',
      'Low-scale QCD symmetry breaking alters vacuum structure inside the bubble, switching eternal inflation off and permitting galaxy formation.',
      'Gravitational waves forged during parent-universe transitions cannot cross into the baby universe, separating inner observables cleanly.',
    ],
    image: '/images/evolution/ch03-quarks-antimatter.jpg',
    imageAlt: 'Quark-gluon plasma domain transitioning through early-universe QCD symmetry breaking',
    imageKind: 'Scientific Illustration',
    imageSource: 'High-Energy Phase Transition Study',
    sourceUrl: 'https://indico.cern.ch/',
  },
  {
    id: 'string-axions',
    shortTitle: '5. String Axions (~neV)',
    tag: 'KREUZER-SKARKE · DMRADIO-GUT',
    title: 'Heterotic Landscape Bounds Put Axions Within Empirical Reach',
    theory:
      'Rather than remaining purely philosophical, heterotic Calabi-Yau compactifications sampled from the Kreuzer-Skarke database yield a sharp lower bound on the model-independent QCD axion mass (~0.5–1 neV)—giving next-generation haloscopes like DMRadio-GUT a real experimental test.',
    keyMetric: '≳ 0.5–1 neV Axion Window · Empirical Agnosticism',
    evidence: [
      'Requiring string scale above GUT unification and avoiding rapid proton decay fixes the model-independent axion decay constant near ~10¹⁵–10¹⁶ GeV.',
      'Lumped-element resonant detectors (DMRadio-GUT) are engineered specifically to scan sub-microelectronvolt (~0.4 to hundreds of neV) heterotic predictions.',
      'F-theory moduli studies reveal unsuppressed quantum corrections breaking classical supergravity limits, underscoring an empirically agnostic scientific stance.',
    ],
    image: '/images/evolution/ch06-wmap-cmb.png',
    imageAlt: 'Full-sky WMAP microwave sky map anchoring cosmological vacuum and dark-sector constraints',
    imageKind: 'Scientific Observation',
    imageSource: 'NASA / WMAP Science Team',
    sourceUrl: 'https://science.nasa.gov/mission/wmap/',
  },
];

export const MultiverseFrontiersStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<MultiverseFrontierId>('quantum-mwi');
  const [mwiTab, setMwiTab] = useState<'born' | 'darwinism' | 'ontology'>('born');
  const [cmbProbe, setCmbProbe] = useState<'bayesian' | 'hydro'>('bayesian');
  const [measureChoice, setMeasureChoice] = useState<'proper' | 'scale' | 'diamond'>('proper');
  const [babyState, setBabyState] = useState<'trapped' | 'escaped'>('escaped');

  const current = MULTIVERSE_FRONTIERS.find((f) => f.id === activeId) || MULTIVERSE_FRONTIERS[0];

  return (
    <div id="multiverse-5-frontiers" className="space-y-5">
      {/* ── EXECUTIVE SUMMARY + 5 THEORY TABS ─────────────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>THEORETICAL & EMPIRICAL FRONTIERS · 2025–2026 SYNTHESIS</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Five Frontiers Testing What Can &amp; Cannot Be Measured
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center shrink-0">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300 block">~2.7 K</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">CMB Anchor</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-cyan-700 dark:text-cyan-300 block">≳0.5 neV</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Axion Target</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 block">Agnostic</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Honest Status</span>
            </div>
          </div>
        </div>

        {/* 5-Tab Horizontal Snap-Scroll on Mobile / 5-Col Grid on Tablet & Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible font-mono">
          {MULTIVERSE_FRONTIERS.map((f) => {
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
                fallbackSrc="/images/evolution/ch01-cosmic-inflation.jpg"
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
                  <span>Primary Physics Paper</span>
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

          {/* ── INTERACTIVE LAB SPECIFIC TO SELECTED MULTIVERSE FRONTIER ────── */}
          <div className="pt-4 border-t border-slate-800">
            {activeId === 'quantum-mwi' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-amber-400" />
                    <span>QUANTUM FOUNDATIONS TESTBENCH (2025–2026)</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setMwiTab('born')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        mwiTab === 'born'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Born Rule vs. Branching
                    </button>
                    <button
                      type="button"
                      onClick={() => setMwiTab('darwinism')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        mwiTab === 'darwinism'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Quantum Darwinism (2025)
                    </button>
                    <button
                      type="button"
                      onClick={() => setMwiTab('ontology')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        mwiTab === 'ontology'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Quantum Speedup Debate
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">EXPERIMENTAL RESULT</span>
                    <strong className="text-amber-300">
                      {mwiTab === 'born'
                        ? 'Born |ψ|² statistics favor 12.5–12.9% vs. 50% equal-branch expectation'
                        : mwiTab === 'darwinism'
                          ? 'Zhu et al. (Sci. Adv. 2025) saw mutual-information plateaus on superconducting qubits'
                          : '2^N coherent amplitudes compute identical answers without proving literal parallel worlds'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ONTOLOGICAL IMPLICATION</span>
                    <strong className="text-cyan-300">
                      {mwiTab === 'born'
                        ? 'Even in MWI, Born weights must be postulated or justified carefully'
                        : mwiTab === 'darwinism'
                          ? 'Proves how classical objectivity spreads, not that hidden branches exist'
                          : 'Deutsch vs. Steane/Cuffaro leaves ontology empirically open'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'bubble-scars' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Orbit className="w-3.5 h-3.5 text-amber-400" />
                    <span>CMB BUBBLE COLLISION OBSERVATIONAL CONSTRAINTS</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setCmbProbe('bayesian')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        cmbProbe === 'bayesian'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      WMAP Bayesian Limit
                    </button>
                    <button
                      type="button"
                      onClick={() => setCmbProbe('hydro')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        cmbProbe === 'hydro'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Hydrodynamic Probes
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">TARGET SIGNATURE</span>
                    <strong className="text-amber-300">
                      {cmbProbe === 'bayesian'
                        ? 'Circular temperature anomalies across full-sky CMB maps'
                        : 'B-mode rings (θ ≈ 5°), cold z > 10 galaxies, <100 MHz radio excess'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">CURRENT EVIDENCE</span>
                    <strong className="text-cyan-300">
                      {cmbProbe === 'bayesian'
                        ? 'WMAP 7-yr data do not favor collision scars—upper limits hold'
                        : 'Caps collision detection by forward light-cone geometry odds'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'measure-youngness' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 text-amber-400" />
                    <span>MULTIVERSE PROBABILITY MEASURE COMPARATOR</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setMeasureChoice('proper')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        measureChoice === 'proper'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Proper-Time Cut
                    </button>
                    <button
                      type="button"
                      onClick={() => setMeasureChoice('scale')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        measureChoice === 'scale'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Scale-Factor Cut
                    </button>
                    <button
                      type="button"
                      onClick={() => setMeasureChoice('diamond')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        measureChoice === 'diamond'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Causal Diamond
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">CMB PREDICTION</span>
                    <strong className="text-amber-300">
                      {measureChoice === 'proper'
                        ? 'Extreme Youngness (>2.7 K)'
                        : measureChoice === 'scale'
                          ? 'Avoids Youngness Bias'
                          : 'Tracks Single Worldline Horizon'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">STATUS VS. DATA</span>
                    <strong className="text-cyan-300">
                      {measureChoice === 'proper'
                        ? 'Observationally Excluded'
                        : 'Sensitive to Vacuum Decay Rates'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">PHILOSOPHICAL LIMIT</span>
                    <strong className="text-emerald-300">Relocates Fine-Tuning Question</strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'baby-universes' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Atom className="w-3.5 h-3.5 text-amber-400" />
                    <span>CLASSICALLY CONFORMAL QCD INFLATION ESCAPE</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setBabyState('trapped')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        babyState === 'trapped'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Pre-QCD False Vacuum
                    </button>
                    <button
                      type="button"
                      onClick={() => setBabyState('escaped')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        babyState === 'escaped'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      QCD Transition Escape
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {babyState === 'trapped'
                    ? 'Without low-scale breaking, a thermal false-vacuum bubble formed during a parent first-order phase transition stays stuck in runaway eternal inflation, uninhabitable to structure formation.'
                    : 'Triggering the QCD phase transition reshapes the flat classically conformal potential inside the baby universe—shutting eternal inflation off and initiating standard post-inflation cosmology shielded from parent GWs.'}
                </div>
              </div>
            )}

            {activeId === 'string-axions' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">HETEROTIC MASS</span>
                  <strong className="text-amber-300 text-sm">≳ 0.5–1 neV</strong>
                  <span className="text-[10px] text-slate-400 block">Kreuzer-Skarke bound</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">LAB HALOSCOPE</span>
                  <strong className="text-cyan-300 text-sm">DMRadio-GUT</strong>
                  <span className="text-[10px] text-slate-400 block">Tests fₐ ~ 10¹⁵–10¹⁶ GeV</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">F-THEORY MODULI</span>
                  <strong className="text-emerald-300 text-sm">Quantum Limits</strong>
                  <span className="text-[10px] text-slate-400 block">Classical EFT breaks down</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">HONEST STATUS</span>
                  <strong className="text-sky-300 text-sm">Agnostic</strong>
                  <span className="text-[10px] text-slate-400 block">Testable edges, unproven whole</span>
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
            <Activity className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Quick Reference: Multiverse Empirical &amp; Theoretical Spectrum</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 hidden sm:inline">
            Tap any frontier to inspect
          </span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible">
          {MULTIVERSE_FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setActiveId(f.id);
                  document.getElementById('multiverse-5-frontiers')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`shrink-0 w-[180px] sm:w-auto snap-start p-3 rounded-xl border text-left transition-all flex flex-col justify-between space-y-1.5 ${
                  active
                    ? 'border-amber-500 bg-amber-500/10 dark:bg-amber-500/15'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-amber-500/40'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="font-bold text-amber-700 dark:text-amber-300">{f.shortTitle}</span>
                  <Compass className="w-3 h-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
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
            <Compass className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Sources: Science Advances (2025) · Quantum (2025) · NASA WMAP · Physical Review / CERN</span>
          </span>
          <a
            href="https://science.nasa.gov/mission/wmap/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-700 dark:text-indigo-300 hover:underline font-semibold"
          >
            NASA WMAP Cosmology Benchmarks →
          </a>
        </div>
      </section>
    </div>
  );
};
