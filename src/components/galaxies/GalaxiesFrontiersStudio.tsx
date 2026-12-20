import React, { useState } from 'react';
import {
  Sparkles,
  Flame,
  Radio,
  Compass,
  Layers,
  Zap,
  Disc,
  GitMerge,
  Telescope,
  Sliders,
  CheckCircle2,
} from 'lucide-react';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../SafeImage';
import { ScienceMediaBadge, type ScienceMediaKind } from '../ScienceMediaBadge';

interface GalaxyFrontier {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  epochTag: string;
  observatory: string;
  icon: React.ElementType;
  image: string;
  imageAlt: string;
  mediaKind: ScienceMediaKind;
  mediaCredit: string;
  coreTheory: string;
  modelExpected: string;
  observedReality: string;
  latestProgress: string[];
  metrics: { label: string; value: string }[];
  sourceName: string;
}

const GALAXY_FRONTIERS: GalaxyFrontier[] = [
  {
    id: 'early-too-mature',
    number: '01',
    shortLabel: 'Too Mature, Too Fast',
    title: 'The Early Universe Was Too Mature, Too Fast',
    epochTag: 'z > 10 · 300–500 Myr Post-Big Bang',
    observatory: 'JWST NIRSpec / JADES / CEERS',
    icon: Sparkles,
    image: '/images/evolution/ch12-jades-gs-z14-0.png',
    imageAlt: 'JWST deep-field observation of high-redshift galaxy JADES-GS-z14-0',
    mediaKind: 'Scientific Observation',
    mediaCredit: 'NASA, ESA, CSA, STScI / JADES',
    coreTheory:
      'Standard LCDM models predict galaxies beyond z > 10 should be tiny, dim, and scarce. JWST spectroscopy instead confirms luminous, surprisingly massive galaxies just 300–500 million years after the Big Bang.',
    modelExpected:
      'Hierarchical halo assembly predicts sparse UV-faint knots with low stellar masses and gradual chemical build-up across the first billion years.',
    observedReality:
      'Spectroscopically confirmed z = 10.6 galaxies reach 10^7.8–10^10 M☉, while massive quiescent galaxies at z > 3 formed and shut down far faster than simulated.',
    latestProgress: [
      '2026 radiative transfer models test "reionization degeneracy" where neutral IGM absorption shifts inferred UV luminosities.',
      'Bottom-heavy or top-heavy initial mass functions may bias stellar mass estimates by up to a factor of 4 in early starbursts.',
      'Super-Eddington AGN episodes and compact bursts remain active explanations alongside non-standard accretion efficiencies.',
    ],
    metrics: [
      { label: 'Confirmed Epoch', value: 'z = 10.6–14.4' },
      { label: 'Inferred Mass Bias', value: 'Up to 4x' },
      { label: 'Quenching Regime', value: 'z > 3 Fast' },
    ],
    sourceName: 'NASA / JWST JADES',
  },
  {
    id: 'jwst-quintet',
    number: '02',
    shortLabel: "JWST's Quintet",
    title: "Early Galaxy Mergers Were Already Complex — JWST's Quintet",
    epochTag: 'z ~ 7 · ~800 Myr Post-Big Bang',
    observatory: 'JWST JADES NIRSpec IFU',
    icon: GitMerge,
    image: '/images/evolution/ch18-gse-merger.jpg',
    imageAlt: 'Visualization of five-galaxy gravitational merger and extended enriched gas halo',
    mediaKind: "Artist's Concept",
    mediaCredit: 'Universe Facts / JADES Quintet Synthesis',
    coreTheory:
      'Mergers at z ~ 7 were expected to involve simple pairs or triplets. JWST discovered "JWST’s Quintet"—at least five tightly packed galaxies actively colliding 800 Myr after the Big Bang.',
    modelExpected:
      'At ~800 Myr cosmic age, galaxy interactions should be isolated binary captures with minimal circumgalactic heavy-element halos.',
    observedReality:
      'Five merging galaxies share a common halo of ionized [O III] oxygen and hydrogen stripped outward by gravity at a combined ~250 M☉/yr star-formation rate.',
    latestProgress: [
      'Gravity-driven tidal stripping—not merely supernova winds—redistributed star-forged oxygen across the intergalactic bridge.',
      'Rapid gas exhaustion inside compact multi-galaxy mergers offers a direct evolutionary channel to z > 3 red-and-dead ellipticals.',
      'NIRSpec velocity maps resolve five distinct kinematic clumps bound within a single nascent dark-matter group halo.',
    ],
    metrics: [
      { label: 'Interacting Cores', value: '5+ Galaxies' },
      { label: 'Combined SFR', value: '~250 M☉/yr' },
      { label: 'Halo Tracer', value: '[O III] + H' },
    ],
    sourceName: 'JADES Collaboration / JWST',
  },
  {
    id: 'overheated-protoclusters',
    number: '03',
    shortLabel: 'SPT2349-56 Heated',
    title: 'Protocluster Intracluster Gas Overheated Too Soon',
    epochTag: 'SPT2349-56 · z = 4.3 (1.4 Gyr)',
    observatory: 'ALMA tSZ / APEX / Herschel',
    icon: Flame,
    image: '/images/evolution/ch08-bullet-cluster.jpg',
    imageAlt: 'Multi-wavelength X-ray and optical cluster observation illustrating hot intracluster plasma',
    mediaKind: 'Scientific Observation',
    mediaCredit: 'NASA/CXC/STScI (Cluster ICM Analog)',
    coreTheory:
      'Galaxy clusters contain immense envelopes of million-kelvin plasma heated mainly by late gravitational collapse. Yet ALMA thermal Sunyaev–Zel’dovich measurements reveal SPT2349-56 already superheated at z = 4.3.',
    modelExpected:
      'Just 1.4 billion years after the Big Bang, gravitational infall alone can only warm protocluster gas to modest sub-cluster temperatures.',
    observedReality:
      'ALMA tSZ signals measure ~10^61 erg of thermal energy inside SPT2349-56—roughly 10x hotter and more pressurized than gravity-only baselines predict.',
    latestProgress: [
      'A dense knot of >10 starburst galaxies and growing supermassive black holes injects explosive non-gravitational feedback early.',
      'Direct CMB photon scattering (tSZ) isolates electron thermal pressure independent of cosmological distance dimming.',
      'Confirms cluster pre-heating begins synchronously with Cosmic Noon starbursts rather than waiting billions of years.',
    ],
    metrics: [
      { label: 'Thermal Energy', value: '~10^61 erg' },
      { label: 'Excess Heating', value: '~10x Baseline' },
      { label: 'Detection Tool', value: 'ALMA tSZ' },
    ],
    sourceName: 'ALMA / Nature 2026',
  },
  {
    id: 'missing-baryons',
    number: '04',
    shortLabel: 'Missing Baryons Found',
    title: 'Missing Ordinary Matter Found via 124 Fast Radio Bursts',
    epochTag: 'Cosmic Baryon Census · z < 1',
    observatory: 'DSA-110 / ASKAP / CHIME FRBs',
    icon: Radio,
    image: '/images/evolution/ch12-first-galaxies-cosmic-structure.jpg',
    imageAlt: 'Cosmic web filaments of ionized hydrogen and dark matter halos',
    mediaKind: "Artist's Concept",
    mediaCredit: 'Universe Facts / Baryon Filament Census',
    coreTheory:
      'Stars, cold dust, and luminous galaxies account for barely ~10% of the universe’s normal baryonic atoms. Millisecond radio pulses from localized Fast Radio Bursts finally weigh the unseen plasma between galaxies.',
    modelExpected:
      'Big Bang nucleosynthesis fixes ordinary matter at ~5% of cosmic density, leaving most baryons uncounted outside bright galaxies.',
    observedReality:
      'Dispersion measures across 124 host-localized FRBs establish that f_d > 0.90 of cosmic baryons reside in diffuse ionized gas (f_IGM >= 0.69).',
    latestProgress: [
      'Frequency-dependent pulse delays directly integrate every free electron along the line of sight across gigaparsec filaments.',
      'Rules out dark baryonic reservoirs hidden in rogue stars or dense cold clumps as the primary home of ordinary matter.',
      'Sharpens constraints on how AGN and supernova winds push baryons out of galactic halos into the cosmic web.',
    ],
    metrics: [
      { label: 'Localized FRBs', value: '124 Bursts' },
      { label: 'Diffuse Baryons', value: 'f_d > 0.90' },
      { label: 'IGM Fraction', value: 'f_IGM >= 0.69' },
    ],
    sourceName: 'DSA-110 / ASKAP FRB Surveys',
  },
  {
    id: 'mw-disc-flip',
    number: '05',
    shortLabel: 'Milky Way Disc Flip',
    title: 'Our Galactic Halo & Disc Orientation Dynamically Tilted',
    epochTag: 'Gaia + LAMOST 6D Archaeology',
    observatory: 'ESA Gaia DR3/DR4 & LAMOST',
    icon: Compass,
    image: '/images/evolution/ch18-milky-way-barred-spiral.jpg',
    imageAlt: 'Structural map of the Milky Way barred spiral disc embedded within a tilted halo',
    mediaKind: 'Scientific Illustration',
    mediaCredit: 'NASA / JPL-Caltech / Gaia-LAMOST Context',
    coreTheory:
      'Textbook models treat dark matter halos as smooth spheres aligned neatly with the luminous stellar disc. 6D kinematics of outer Milky Way K-giants reveal our halo is triaxial and nearly orthogonal to the disc.',
    modelExpected:
      'Axisymmetric disc models place the halo symmetry axis perpendicular to a co-planar flat galactic disc.',
    observedReality:
      'Combined LAMOST spectra and Gaia proper motions trace a prolate-triaxial stellar/dark halo tilted orthogonally to the disc and aligned with the Plane of Satellites.',
    latestProgress: [
      'Ancient tilted accretions—such as Gaia-Sausage-Enceladus and the Large Magellanic Cloud infall—twisted the inner potential relative to outer halo axes.',
      'Explains long-standing anomalies in why Milky Way dwarf satellites orbit in a polar planar stream.',
      'Turns halo orbital streams into precision fossil clocks measuring cosmic torque on galactic discs.',
    ],
    metrics: [
      { label: 'Stellar Tracer', value: '6D K-Giants' },
      { label: 'Halo Geometry', value: 'Prolate Triaxial' },
      { label: 'Satellite Plane', value: 'Polar Aligned' },
    ],
    sourceName: 'LAMOST / ESA Gaia',
  },
  {
    id: 'two-phase-fire2',
    number: '06',
    shortLabel: 'Two-Phase FIRE-2',
    title: 'Galaxies Switch from Bursty Chaos to Cold Discs in Two Phases',
    epochTag: 'FIRE-2 Cosmological Zoom-Ins',
    observatory: 'FIRE-2 Hydrodynamic Simulations',
    icon: Layers,
    image: '/images/evolution/ch18-protogalaxy-chaos.jpg',
    imageAlt: 'Bursty protogalactic clumps transitioning into coherent gravitational assembly',
    mediaKind: 'Simulation',
    mediaCredit: 'Universe Facts / FIRE-2 Two-Phase Model',
    coreTheory:
      'Why do early low-mass galaxies look clumpy and irregular while Milky-Way-mass systems settle into razor-thin spiral discs? High-resolution FIRE-2 physics shows a sharp two-phase virial transition.',
    modelExpected:
      'Smooth monolithic collapse assumes rotating gas always cools quietly into an axisymmetric disc from the start.',
    observedReality:
      'Below a critical halo mass & inner potential depth, supernova bursts repeatedly disrupt gas into a puffier bulge before cold CGM infall locks in a steady thin disc.',
    latestProgress: [
      'Explains why JWST sees both turbulent bursty dwarfs and suddenly ordered discs around Cosmic Noon.',
      'Sub-parsec feedback resolution shows stellar winds suppress disc settling until escape velocity exceeds outflow speeds.',
      'Naturally separates thick ancient stellar populations from younger thin-disc chemical tracks.',
    ],
    metrics: [
      { label: 'Phase 1 Mode', value: 'Bursty Clumps' },
      { label: 'Phase 2 Mode', value: 'Cold Thin Disc' },
      { label: 'Transition Driver', value: 'Virial Depth' },
    ],
    sourceName: 'FIRE-2 Collaboration',
  },
  {
    id: 'agn-feedback-limits',
    number: '07',
    shortLabel: 'AGN Feedback Limits',
    title: 'AGN Feedback Solves Quenching — Yet Struggles on Cluster Gas',
    epochTag: 'IllustrisTNG / Simba / Magneticum',
    observatory: 'JWST + Next-Gen Cosmological Suites',
    icon: Zap,
    image: '/images/evolution/ch16-super-eddington-cocoon.jpg',
    imageAlt: 'Active galactic nucleus launching feedback outflows through host interstellar gas',
    mediaKind: "Artist's Concept",
    mediaCredit: 'Universe Facts / AGN Feedback Synthesis',
    coreTheory:
      'Supermassive black holes quench star formation in massive galaxies by injecting heat and momentum. Comparing Magneticum, IllustrisTNG, and Simba reveals a persistent tension between ejecting cluster gas and halting stars.',
    modelExpected:
      'A single feedback efficiency knob should simultaneously reproduce observed baryon fractions and galaxy quenching across all halo masses.',
    observedReality:
      'Models strong enough to match low-redshift cluster gas fractions often over-quench dwarfs, while JWST resolves super-Eddington outflows even at z ~ 7.6.',
    latestProgress: [
      'Weak lensing and X-ray baryon profiles test whether feedback redistributes gas mildly or expels it to virial boundaries.',
      'JWST NIRSpec IFU maps capture dwarf-galaxy AGN winds carving ionized cavities in the reionization era.',
      'Multi-scale magneto-thermal jet physics replaces crude thermal dumps in 2026 zoom simulations.',
    ],
    metrics: [
      { label: 'Earliest Outflow', value: 'z ~ 7.6 Dwarfs' },
      { label: 'Accretion Regime', value: 'Super-Eddington' },
      { label: 'Core Tension', value: 'f_gas vs Quench' },
    ],
    sourceName: 'JWST / IllustrisTNG / Magneticum',
  },
  {
    id: 'missing-imbhs',
    number: '08',
    shortLabel: 'Missing IMBHs',
    title: 'Hunting the Missing Bridge: Intermediate-Mass Black Holes',
    epochTag: '10^2–10^5 M☉ Population Search',
    observatory: 'Chandra / DESI DR1 / HST',
    icon: Disc,
    image: '/images/evolution/ch16-overmassive-black-hole.jpg',
    imageAlt: 'Massive black hole accretion jet in host galaxy core',
    mediaKind: 'Scientific Observation',
    mediaCredit: 'NASA / EHT / Chandra IMBH Benchmark',
    coreTheory:
      'Stellar black holes weigh ~5–80 M☉ while galactic cores weigh millions to billions of Suns. Intermediate-mass black holes (10^2–10^5 M☉) bridge these regimes—and dictate how the first seeds grew.',
    modelExpected:
      'Dwarf galaxies and dense star clusters should preserve relic unevolved seeds bridging stellar remnants and SMBHs.',
    observedReality:
      'Hyper-luminous X-ray source M82 X-1, reverberation lags in dwarf Seyfert NGC 4395, and thousands of DESI DR1 dwarf AGN spectra now anchor the 10^4–10^5 M☉ frontier.',
    latestProgress: [
      'DESI DR1 triples the spectroscopic sample of active central black holes inside low-mass dwarf galaxies.',
      'Chandra and NICER timing narrows orbital & accretion state bounds on M82 X-1 while LISA prepares mHz merger detections.',
      'Distinguishes Population III light seeds from direct-collapse heavy seeds in the local universe.',
    ],
    metrics: [
      { label: 'Mass Gap Range', value: '10^2–10^5 M☉' },
      { label: 'Key Dwarf Host', value: 'NGC 4395' },
      { label: 'Wide Census', value: 'DESI DR1' },
    ],
    sourceName: 'Chandra / DESI DR1',
  },
  {
    id: 'early-bars',
    number: '09',
    shortLabel: 'Early Bars (ceers-2112)',
    title: 'Barred Spirals & Hubble Order Emerged Far Earlier',
    epochTag: 'ceers-2112 · z ~ 3 (~2.1 Gyr)',
    observatory: 'JWST CEERS / COSMOS-Web',
    icon: Sliders,
    image: '/images/evolution/ch18-thick-disk.jpg',
    imageAlt: 'Edge-on lenticular and barred spiral disc symmetry in cosmic evolution',
    mediaKind: 'Scientific Illustration',
    mediaCredit: 'NASA / JPL-Caltech (Hubble Sequence Context)',
    coreTheory:
      'For decades astronomers thought calm barred spiral galaxies appeared relatively late, after early merger chaos subsided. JWST rest-frame optical imaging pushes settled bars back beyond Cosmic Noon.',
    modelExpected:
      'High gas turbulence before z ~ 1.5–2 should destabilize stellar discs and prevent persistent linear bars.',
    observedReality:
      'Barred spiral ceers-2112 at z ~ 3 and COSMOS-Web censuses show coherent discs and secular bars operating just ~2.1 billion years after the Big Bang.',
    latestProgress: [
      'Cold dark-matter core support and rapid baryon domination stabilize thin stellar discs faster than pre-JWST simulations allowed.',
      'Stellar bars funnel cold gas inward early, feeding bulge growth and nuclear starbursts without major mergers.',
      'COSMOS-Web wide-area imaging tracks the emergence of the full Hubble Tuning Fork from z ~ 4 to z = 0.',
    ],
    metrics: [
      { label: 'Benchmark', value: 'ceers-2112' },
      { label: 'Redshift Epoch', value: 'z ~ 3 (~2.1 Gyr)' },
      { label: 'Wide Survey', value: 'COSMOS-Web' },
    ],
    sourceName: 'CEERS / COSMOS-Web / JWST',
  },
  {
    id: 'complex-mergers',
    number: '10',
    shortLabel: 'Complex Mergers',
    title: 'Multi-Body Mergers Build the Most Massive Galaxies',
    epochTag: 'JWST Quintet · Sextuple BCG · Fornax A',
    observatory: 'Roman / Chandra / JWST',
    icon: Telescope,
    image: '/images/evolution/ch19-mw-andromeda-encounter.jpg',
    imageAlt: 'Sequential gravitational encounter and morphological tidal distortion of merging galaxies',
    mediaKind: 'Scientific Illustration',
    mediaCredit: 'NASA, ESA / Galaxy Merger Sequence',
    coreTheory:
      'Galaxy assembly is rarely a clean one-on-one collision. From z ~ 7 quintets to 1.16 × 10^12 M☉ sextuple brightest-cluster mergers, gravity stitches galaxies together in multi-body cascades.',
    modelExpected:
      'Major mergers were modeled mainly as isolated binary spiral encounters producing smooth elliptical remnants.',
    observedReality:
      'Observed sextuple BCG cores (1.16 × 10^12 M☉), Roman wide-field tidal shells around Fornax A (NGC 1316/1317, ~3 Gyr old), and Chandra shocked starbursts in II Zw 096 trace messy multi-stage assembly.',
    latestProgress: [
      'December 2026 NASA Roman previews showcase sweeping faint stellar shells and globular cluster trails across Fornax A.',
      'Chandra resolves multi-million-kelvin X-ray ridges where off-center merger II Zw 096 triggers luminous infrared starbursts.',
      'Demonstrates dry, wet, and multi-progenitor mergers shape both galaxy morphology and black-hole recoil.',
    ],
    metrics: [
      { label: 'Sextuple BCG', value: '1.16 x 10^12 M☉' },
      { label: 'Roman Target', value: 'Fornax A (NGC 1316)' },
      { label: 'Chandra LIRG', value: 'II Zw 096' },
    ],
    sourceName: 'NASA Roman / Chandra / JWST',
  },
];

export const GalaxiesFrontiersStudio: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'observation' | 'model'>('observation');

  const active = GALAXY_FRONTIERS[activeIndex];
  const IconComp = active.icon;

  return (
    <section
      id="galaxies-2026-frontiers"
      className="rounded-2xl border border-slate-200 dark:border-cyan-500/30 bg-white dark:bg-[#050b1a] p-4 sm:p-6 shadow-sm space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-sky-500/10 text-sky-700 dark:text-cyan-300 border border-sky-500/25">
            <Sparkles className="w-3.5 h-3.5" />
            <span>2026 EXTRAGALACTIC RESEARCH STUDIO · 10 FRONTIERS</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
            Ten Scientific Frontiers Reshaping Galaxy Evolution
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-900 p-1 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('observation')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
              viewMode === 'observation'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            2026 Data
          </button>
          <button
            type="button"
            onClick={() => setViewMode('model')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
              viewMode === 'model'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Prior Theory
          </button>
        </div>
      </div>

      {/* Zero-Orphan 10-Tab Switcher */}
      <div
        role="tablist"
        aria-label="Galaxies 2026 Research Frontiers"
        className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-2 md:grid-cols-5 sm:overflow-visible sm:pb-0"
      >
        {GALAXY_FRONTIERS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          const ItemIcon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`snap-start shrink-0 sm:shrink min-w-[156px] sm:min-w-0 text-left px-3 py-2 rounded-xl border transition-all cursor-pointer flex items-center gap-2 ${
                isSelected
                  ? 'bg-sky-600 border-sky-500 text-white shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:border-sky-400/60'
              }`}
            >
              <ItemIcon
                className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-sky-600 dark:text-cyan-400'}`}
              />
              <div className="min-w-0">
                <div
                  className={`text-[10px] font-mono font-bold ${
                    isSelected ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  FRONTIER {item.number}
                </div>
                <div className="text-xs font-bold truncate">{item.shortLabel}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Frontier Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Visual Frame */}
        <div className="lg:col-span-5 flex flex-col rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-950">
          <div className="relative h-56 sm:h-64 lg:h-full lg:min-h-[300px] overflow-hidden">
            <SafeImage
              src={active.image}
              fallbackSrc={DEFAULT_COSMIC_FALLBACK}
              alt={active.imageAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            <div className="absolute top-3 left-3 rounded-full bg-slate-950/85">
              <ScienceMediaBadge kind={active.mediaKind} source={active.sourceName} />
            </div>
            <div className="absolute bottom-3 left-3 right-3 space-y-1">
              <span className="inline-block px-2 py-0.5 rounded bg-slate-950/85 text-[10px] font-mono font-bold text-cyan-300 border border-cyan-500/30">
                {active.epochTag}
              </span>
              <p className="text-[11px] font-mono text-slate-300">
                Observatory: <strong className="text-white">{active.observatory}</strong>
              </p>
            </div>
          </div>
          <div className="px-3.5 py-2 bg-slate-900 text-[11px] font-mono text-slate-300 border-t border-white/10 truncate">
            Credit: {active.mediaCredit}
          </div>
        </div>

        {/* Scientific Breakdown */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-700 dark:text-cyan-400">
              <IconComp className="w-4 h-4 shrink-0" />
              <span>FRONTIER {active.number} OF 10</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white leading-snug">
              {active.title}
            </h3>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {active.coreTheory}
            </p>

            {/* Interactive Observation vs Model Comparison Box */}
            <div
              className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                viewMode === 'observation'
                  ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-500/30 text-slate-800 dark:text-slate-100'
                  : 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-500/30 text-slate-800 dark:text-amber-100'
              }`}
            >
              <span className="block text-[10px] font-mono font-bold uppercase tracking-wider mb-1 text-sky-700 dark:text-cyan-300">
                {viewMode === 'observation'
                  ? 'OBSERVED REALITY (2026 DATA)'
                  : 'PRIOR THEORETICAL EXPECTATION'}
              </span>
              {viewMode === 'observation' ? active.observedReality : active.modelExpected}
            </div>

            {/* Key Findings */}
            <ul className="space-y-1.5">
              {active.latestProgress.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3-Column Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-200 dark:border-white/10">
            {active.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-white/10"
              >
                <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
                  {metric.label}
                </div>
                <div className="text-sm font-mono font-bold text-slate-900 dark:text-cyan-300 mt-0.5">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
