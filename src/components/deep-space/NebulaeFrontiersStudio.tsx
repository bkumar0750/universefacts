import React, { useState } from 'react';
import {
  Activity,
  Award,
  Compass,
  ExternalLink,
  Flame,
  Magnet,
  Orbit,
  Sparkles,
  Telescope,
  Wind,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type NebulaFrontierId =
  | 'magnetic-collapse'
  | 'protostellar-jets'
  | 'orion-proplyds'
  | 'binary-pne'
  | 'casa-dust'
  | 'pah-processing'
  | 'carina-treasure'
  | 'ngc6302-ice'
  | 'reflection-bands'
  | 'cloud-lifetimes';

interface NebulaFrontierTab {
  id: NebulaFrontierId;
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

const NEBULA_FRONTIERS: NebulaFrontierTab[] = [
  {
    id: 'magnetic-collapse',
    shortTitle: '1. Magnetic Support',
    tag: 'PIPE NEBULA · TAURUS · L328',
    title: 'Strong Magnetic Fields Stabilize Clouds and Regulate Collapse',
    theory:
      'Dense molecular clouds do not automatically collapse into stars. Across the Pipe Nebula and Taurus filaments mapped by Herschel and Planck, coherent magnetic fields with low polarization dispersion restrict gas motion and delay collapse—leaving global star formation efficiency around ~1% per free-fall crossing.',
    keyMetric: 'Non-Thermal Support ~10× Thermal · ~1% Efficiency',
    evidence: [
      'Pipe Nebula dense cores stay mostly quiescent beneath strong, ordered magnetic field lines except in localized supercritical pockets.',
      'In Taurus, star-forming striations align perpendicularly or parallel to large-scale B-fields prior to helical core winding.',
      'L328 core measurements confirm gravitational, magnetic, and turbulent energies sit roughly ~10× higher than thermal pressure alone.',
    ],
    image: '/images/evolution/ch20-radcliffe-wave.jpg',
    imageAlt: 'Magnetized galactic dust filaments guiding diffuse cloud evolution around star-forming nurseries',
    imageKind: "Artist's Concept",
    imageSource: 'Herschel / Planck Magnetized ISM',
    sourceUrl: 'https://www.cosmos.esa.int/web/planck',
  },
  {
    id: 'protostellar-jets',
    shortTitle: '2. Protostellar Jets',
    tag: 'JWST · NGC 7129 (LKHα 234)',
    title: 'Protostellar Outflows Sculpt Cavities & Trigger Feedback in NGC 7129',
    theory:
      'Roughly 3,300 light-years away, young intermediate-mass star LkHα 234 (5–8 M☉) and embedded neighbors fire bipolar jets into NGC 7129—carving a 3.5-light-year golden cavity bounded by glowing photodissociation walls and red shocked molecular hydrogen.',
    keyMetric: '3.5-ly Cavity · Hot Atomic H vs. Molecular H₂',
    evidence: [
      'Golden left cavity walls trace hot atomic hydrogen dissociated by intense young stellar radiation across a narrow PDR front.',
      'Red clumpy filaments on the opposite cloud face trace cooler H₂ gas compressed and excited by high-velocity bow shocks.',
      'Multiple stellar generations—deeply embedded protostars alongside pre-main-sequence stars—illustrate cascading cloud sculpting.',
    ],
    image: '/images/evolution/ch15-l1527-protostar.jpg',
    imageAlt: 'JWST infrared hourglass protostellar jet carving supersonic cavities inside an obscuring dust cloud',
    imageKind: 'Real Photograph',
    imageSource: 'NASA / ESA / CSA JWST NIRCam',
    sourceUrl: 'https://science.nasa.gov/mission/webb/',
  },
  {
    id: 'orion-proplyds',
    shortTitle: '3. Orion UV Stripping',
    tag: 'PDRS4ALL · ONC PROPLYDS',
    title: 'Intense UV Fields Strip Orion Protoplanetary Disks & Segregate Dust',
    theory:
      'Within the Orion Nebula Cluster blister H II region, far-ultraviolet (6–13.6 eV) light from massive OB stars heats nearby protoplanetary disks into photoevaporative neutral winds. JWST NIRCam and VLT/CRIRES+ (1.083 μm He) show infrared disk radii extend wider than millimeter pebble cores—direct proof of radial dust sorting.',
    keyMetric: 'IR Radius > mm Core · FUV 6–13.6 eV Winds',
    evidence: [
      'Tiny micrometre dust coupled to escaping neutral gas stays visible in JWST infrared filters well outside compact millimeter pebble rings.',
      'VLT/CRIRES+ helium absorption links foreground dark silhouettes seen in NIRCam F115W to ionized disk outflows.',
      'Disk surface PAH glow persists even after inner dusty planet-forming zones dissipate in irradiated Type III proplyds.',
    ],
    image: '/images/evolution/ch15-orion-nebula.jpg',
    imageAlt: 'Orion Nebula massive star-forming blister region bathed in ultraviolet emission and ionized gas',
    imageKind: 'Real Photograph',
    imageSource: 'NASA / ESA / PDRs4All Collaboration',
    sourceUrl: 'https://pdrs4all.org/',
  },
  {
    id: 'binary-pne',
    shortTitle: '4. Binary Forging',
    tag: 'HELIX (NGC 7293) · OU 5 · PA 13',
    title: 'Binary Companion Stars Sculpt Bipolar & Ring Planetary Nebulae',
    theory:
      'Simple spherical winds from single dying AGB stars cannot explain intricate multipolar jets or sharp abundance mismatches. JWST Helix Nebula imaging, 2026 ALMA bipolar surveys, and close-binary nuclei like Ou 5 and Pa 13 tie dramatic planetary nebula geometry to common-envelope binary evolution.',
    keyMetric: 'Helix ~650 ly · Binary Common-Envelope ~10 kyr',
    evidence: [
      'JWST infrared views of the Helix Nebula (~650 ly) resolve thousands of dense comet-shaped pillars tracing UV-eroded gas rings.',
      'Eclipsing-binary nebula Ou 5 shows bimodal gas physics: 3,000–6,000 K H-line cores vs. ~10⁴ K collisionally excited envelopes.',
      'Pa 13 hosts two hot pre-white dwarfs inside a single red-giant-branch shell, confirming common-envelope binary rejuvenation.',
    ],
    image: '/images/evolution/ch22-supernova-shockwave-hubble.jpg',
    imageAlt: 'Glowing thin ionized filamentary shell sculpted by stellar mass loss and shock propagation',
    imageKind: 'Real Photograph',
    imageSource: 'NASA / ESA / Hubble / ALMA Archive',
    sourceUrl: 'https://esawebb.org/',
  },
  {
    id: 'casa-dust',
    shortTitle: '5. Cas A Dust Factory',
    tag: 'CASSIOPEIA A · GREEN MONSTER',
    title: 'Supernova Reverse Shocks Condense Pre-Explosion Shell-Merger Dust',
    theory:
      'In the ~350-year-old Cas A remnant, JWST MIRI resolves warm dust condensing directly inside reverse-shocked ejecta knots (~13 M☉ stripped progenitor)—revealing localized silicate vs. carbon zones forged by a violent pre-supernova C–O shell merger alongside magnesium-silicate filaments in the “Green Monster.”',
    keyMetric: 'Cas A (~350 Yr) · Reverse-Shock Dust Clumps',
    evidence: [
      'Distinct ejecta knots lock in chemically separated oxygen/silicate and carbonaceous grain populations from stellar nucleosynthesis zones.',
      'Grain chemistry points toward violent convective mixing between carbon and oxygen burning shells hours prior to core collapse.',
      'Circumstellar “Green Monster” emission identifies shocked silicate dust shed by the massive star prior to exploding.',
    ],
    image: '/images/evolution/ch14-cassiopeia-a.jpg',
    imageAlt: 'JWST and Chandra composite of Cassiopeia A supernova remnant showing reverse shock and dust knots',
    imageKind: 'Real Photograph',
    imageSource: 'NASA / ESA / CSA / STScI / CXC',
    sourceUrl: 'https://webbtelescope.org/',
  },
  {
    id: 'pah-processing',
    shortTitle: '6. PAH Evolution',
    tag: 'RED RECTANGLE · NGC 7023 · PHANGS',
    title: 'Complex Hydrocarbon Molecules Transform Across Nebular Radiation Fields',
    theory:
      'Polycyclic aromatic hydrocarbons (PAHs) are active molecules rather than inert soot. JWST MIRI-MRS spectra prove PAH emission profiles evolve sharply from Class B in hot inner Red Rectangle disks to Class C in cool outflows—while PHANGS-JWST maps trace 7.7 μm PAHs across 66 galaxies even inside CO-dark clouds.',
    keyMetric: 'Class B → Class C Shift · 7.7 μm Galaxy Tracer',
    evidence: [
      'Red Rectangle inner-disk PAHs show stripped, ionized Class B bands contrasting untouched Class C bands in shaded outer plumes.',
      'SPHEREx + Spitzer profiles in NGC 7023 resolve aromatic-to-aliphatic bond tuning across photon-dominated transition depths.',
      'Across 12,000+ H II regions in 42 galaxies, PAH survival drops steeply in low-metallicity, unshielded UV environments.',
    ],
    image: '/images/evolution/ch21-hl-tauri-alma.jpg',
    imageAlt: 'Resonant circumstellar ring disk illustrating hydrocarbon grain and PAH evolution scales',
    imageKind: 'Scientific Observation',
    imageSource: 'ESO / ALMA / JWST MIRI Synthesis',
    sourceUrl: 'https://science.nasa.gov/mission/webb/',
  },
  {
    id: 'carina-treasure',
    shortTitle: '7. Cometary Globules',
    tag: 'CARINA · TREASURE CHEST',
    title: 'Carina’s “Treasure Chest” Globule & External Sculpting From Eta Carinae',
    theory:
      'Inside the Carina Nebula (~7,500 ly), JWST’s Treasure Chest reveals a teardrop cometary globule harboring ~70 embedded stars (~1.3 Myr old) led by a ~19 M☉ O-type star—its sweeping head-and-tail form carved remotely by ferocious ultraviolet winds from Eta Carinae and Trumpler 16.',
    keyMetric: '~70 Young Stars · 19 M☉ O-Star · 39 ly From η Car',
    evidence: [
      'Eta Carinae (~39 ly northwest) and hot Trumpler 16 cluster members blast the dense molecular head with directional pressure.',
      'Infrared imaging penetrates Carina’s opaque dust (“Cat’s Head” & Cosmic Cliffs) to count circumstellar disks invisible to optical Hubble.',
      'JWST Cycle program #5408 tracks how embedded outflows compete with external erosion to trigger or terminate cluster birth.',
    ],
    image: '/images/evolution/era02-carina-cliffs.jpg',
    imageAlt: 'JWST Cosmic Cliffs in the Carina Nebula sculpted by intense ultraviolet winds from massive young stars',
    imageKind: 'Real Photograph',
    imageSource: 'NASA / ESA / CSA / STScI Carina Mosaic',
    sourceUrl: 'https://esawebb.org/',
  },
  {
    id: 'ngc6302-ice',
    shortTitle: '8. Torus Ice Chemistry',
    tag: 'NGC 6302 · CO₂ ICE & CH₃⁺',
    title: 'Shielded Planetary Nebula Tori Harbor CO₂ Ice & Reactive CH₃⁺ Ions',
    theory:
      'Despite intense UV bombardment from central white-dwarf precursors, JWST (Cao et al., A&A 2026) identified crystalline CO₂ ice tucked inside the dense dusty torus of NGC 6302 alongside the first planetary-nebula detection of methyl cation (CH₃⁺)—proving cosmic organic chemistry thrives even in late-stage stellar ejecta.',
    keyMetric: 'CO₂ Ice >10× Gas Ratio · First PN CH₃⁺',
    evidence: [
      'Dense equatorial dust shields CO₂ ice grains from dissociating photons while outer bubble shocks reach 1,000–2,000 K.',
      'CH₃⁺ traces active hydrocarbon chemistry colocated with ¹²CO, H₂, HCO⁺, and PAHs across 500–800 K inner torus rims.',
      'Explains how oxygen-rich dying stars unexpectedly synthesize abundant carbon-bearing molecules inside clumpy tori.',
    ],
    image: '/images/evolution/ch14-crab-nebula.jpg',
    imageAlt: 'Multiphase filamentary gas structure highlighting shielded dust pockets inside ionized stellar ejecta',
    imageKind: 'Real Photograph',
    imageSource: 'NASA / ESA Hubble & JWST Synergy',
    sourceUrl: 'https://www.eso.org/public/',
  },
  {
    id: 'reflection-bands',
    shortTitle: '9. Reflection Diversity',
    tag: 'IC 348 · NGC 7023 · RHO OPH',
    title: 'Reflection Nebulae Show Soft Radiation Fields Drive Carbonaceous Diversity',
    theory:
      'Unlike harsh Orion-bar shockfronts, scattering reflection nebulae like IC 348 (~1,000 ly) and NGC 7023 Iris Nebula illuminate interstellar dust under gentler UV fields—producing wide atomic-hydrogen zones and dramatic spatial variations across aromatic and aliphatic carbon emission bands.',
    keyMetric: 'Soft UV Field · Wide H II → H I Transition',
    evidence: [
      'JWST imaging of IC 348 resolves delicate PAH reflection curtains around ultra-low-mass brown dwarfs down to planetary weights.',
      'Softer starlight in NGC 7023 lets intermediate-sized hydrocarbon carriers survive longer across expanded PDR transition zones.',
      'Rho Ophiuchi showcases dual nebula mechanics side by side: blue dust scattering beside red hydrogen UV ionization.',
    ],
    image: '/images/evolution/ch20-pleiades-wise.jpg',
    imageAlt: 'Infrared reflection nebula filaments illuminated by neighboring young B-type stars',
    imageKind: 'Scientific Observation',
    imageSource: 'NASA WISE / JWST Reflection Survey',
    sourceUrl: 'https://science.nasa.gov/mission/wise/',
  },
  {
    id: 'cloud-lifetimes',
    shortTitle: '10. Short Lifetimes',
    tag: 'JWST FEAST · PHANGS-JWST',
    title: 'Stellar Feedback Clears Molecular Clouds Within 4–7 Million Years',
    theory:
      'Synthesis across 100,000 extragalactic GMCs and JWST’s FEAST & PHANGS-21 μm surveys proves stellar nurseries are fleeting: pre-supernova winds and ionizing radiation clear dusty cocoons within ~4–7 Myr—faster in massive clusters—before core-collapse supernovae finish dispersing the cloud.',
    keyMetric: '4–7 Myr Clearing Time · ~1% Total Gas Use',
    evidence: [
      'More massive young star clusters expel surrounding natal dust measurably faster than low-mass associations.',
      'Pre-supernova radiation and winds carve early clearing tunnels prior to the first supernova detonation at ~3–4 Myr.',
      'Across 37 PHANGS-JWST galaxies, 21 μm embedded dust lifetimes stay tightly bounded relative to parent cloud free-fall times.',
    ],
    image: '/images/evolution/ch15-stellar-nurseries-new-stars.jpg',
    imageAlt: 'Embedded young star cluster breaking free from eroding dust pillars during cloud clearing',
    imageKind: 'Real Photograph',
    imageSource: 'NASA / ESA / CSA FEAST Survey',
    sourceUrl: 'https://webbtelescope.org/',
  },
];

export const NebulaeFrontiersStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<NebulaFrontierId>('magnetic-collapse');
  const [magMode, setMagMode] = useState<'coherent' | 'equipartition' | 'collapse'>('coherent');
  const [cavitySide, setCavitySide] = useState<'atomic' | 'molecular'>('atomic');
  const [proplydBand, setProplydBand] = useState<'ir' | 'mm'>('ir');
  const [pneModel, setPneModel] = useState<'single' | 'binary'>('binary');
  const [casZone, setCasZone] = useState<'merger' | 'greenmonster'>('merger');
  const [pahClass, setPahClass] = useState<'classB' | 'classC'>('classC');
  const [carinaView, setCarinaView] = useState<'external' | 'cluster'>('external');
  const [iceZone, setIceZone] = useState<'torus' | 'rim'>('torus');
  const [reflField, setReflField] = useState<'soft' | 'harsh'>('soft');

  const current = NEBULA_FRONTIERS.find((f) => f.id === activeId) || NEBULA_FRONTIERS[0];

  return (
    <div id="nebulae-10-frontiers" className="space-y-5">
      {/* ── EXECUTIVE SUMMARY + 10 THEORY TABS ────────────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-sky-700 dark:text-sky-400 uppercase tracking-wider">
              <Telescope className="w-3.5 h-3.5" />
              <span>ISM, STELLAR NURSERIES &amp; RECYCLING · 2025–2026 SYNTHESIS</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Ten Frontiers From Birth to Cosmic Recycling in Nebulae
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center shrink-0">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300 block">4–7 Myr</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Cloud Clearing</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300 block">CH₃⁺ + CO₂</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">NGC 6302 Ice</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 block">~1% Use</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Mag Regulated</span>
            </div>
          </div>
        </div>

        {/* 10-Tab Mobile Horizontal Snap-Scroll -> 2x5 Tablet/Desktop Grid (0 orphans!) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-2 md:grid-cols-5 sm:overflow-visible font-mono">
          {NEBULA_FRONTIERS.map((f) => {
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
                fallbackSrc="/images/evolution/ch15-orion-nebula.jpg"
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

          {/* ── INTERACTIVE LAB SPECIFIC TO SELECTED NEBULA FRONTIER ──────── */}
          <div className="pt-4 border-t border-slate-800">
            {activeId === 'magnetic-collapse' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Magnet className="w-3.5 h-3.5 text-amber-400" />
                    <span>MOLECULAR CLOUD SUPPORT REGIMES</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    {([
                      ['coherent', 'Pipe Nebula Coherent B'],
                      ['equipartition', 'L328 Non-Thermal ~10×'],
                      ['collapse', 'Helical Core Winding'],
                    ] as const).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setMagMode(key)}
                        className={`px-2.5 py-1 rounded-lg border ${
                          magMode === key
                            ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                            : 'bg-slate-950 text-slate-300 border-slate-700'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {magMode === 'coherent'
                    ? 'Strong ordered polarization vectors in the Pipe Nebula stabilize dense cores well above thermal Jeans masses—suppressing runaway collapse across nearly the entire cloud.'
                    : magMode === 'equipartition'
                      ? 'Gravity, magnetic tension, and supersonic turbulence sit in rough equipartition in L328 (~10× thermal energy), proving all three non-thermal supports regulate fragmentation.'
                      : 'Once mass overcomes magnetic support inside a colliding filament knot, rapid spin winds embedded field lines into a localized helical geometry around a nascent protostar.'}
                </div>
              </div>
            )}

            {activeId === 'protostellar-jets' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    <span>NGC 7129 3.5-LY CAVITY PHASE INSPECTOR</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setCavitySide('atomic')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        cavitySide === 'atomic'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Golden Atomic H Side
                    </button>
                    <button
                      type="button"
                      onClick={() => setCavitySide('molecular')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        cavitySide === 'molecular'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Red Molecular H₂ Side
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {cavitySide === 'atomic'
                    ? 'Energetic FUV photons from 5–8 M☉ pre-main-sequence star LkHα 234 split molecular gas along the glowing gold PDR boundary, filling the carved half-cavity with warm atomic hydrogen.'
                    : 'Jet bow shocks from deeply embedded neighboring protostars compress cooler H₂ into clumpy crimson ridges capable of triggering secondary core collapse.'}
                </div>
              </div>
            )}

            {activeId === 'orion-proplyds' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-amber-400" />
                    <span>ORION PROPLYD WAVELENGTH COMPARISON</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setProplydBand('ir')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        proplydBand === 'ir'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      JWST Near-IR (Larger Disk)
                    </button>
                    <button
                      type="button"
                      onClick={() => setProplydBand('mm')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        proplydBand === 'mm'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      ALMA Millimeter (Pebble Core)
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {proplydBand === 'ir'
                    ? 'Sub-micron grains entrained in FUV-driven neutral winds scatter starlight far outward, matching PAH PDR edges and VLT 1.083 μm helium silhouettes.'
                    : 'Heavy mm-sized rocky pebbles decouple from gas drag and drift inward—leaving compact dusty planet-building rings smaller than IR outer envelopes.'}
                </div>
              </div>
            )}

            {activeId === 'binary-pne' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Orbit className="w-3.5 h-3.5 text-amber-400" />
                    <span>PLANETARY NEBULA EJECTION CHANNEL</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setPneModel('single')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        pneModel === 'single'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Single AGB Wind
                    </button>
                    <button
                      type="button"
                      onClick={() => setPneModel('binary')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        pneModel === 'binary'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Close Binary (~10 kyr)
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {pneModel === 'single'
                    ? 'Isolated spherical AGB mass loss fails to account for narrow high-velocity molecular jets, extreme bipolar lobes, and double white dwarf systems like Pa 13.'
                    : 'Common-envelope inspiral and binary angular-momentum transfer carve focused bipolar lobes, abundance anomalies (Ou 5: 3,000–6,000 K vs. 10⁴ K), and Helix comet pillars.'}
                </div>
              </div>
            )}

            {activeId === 'casa-dust' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>CAS A MIRI TARGET INSPECTOR</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setCasZone('merger')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        casZone === 'merger'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Reverse-Shock Shell Merger
                    </button>
                    <button
                      type="button"
                      onClick={() => setCasZone('greenmonster')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        casZone === 'greenmonster'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      The “Green Monster”
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {casZone === 'merger'
                    ? 'Spatially resolved silica- vs. carbon-rich knots confirm asymmetric C–O shell mixing inside a ~13 M☉ progenitor shortly before core collapse.'
                    : 'Discovered by JWST, the Green Monster wall reveals complex magnesium-silicate circumstellar material expelled prior to the explosion and lit up by the shockwave.'}
                </div>
              </div>
            )}

            {activeId === 'pah-processing' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-amber-400" />
                    <span>RED RECTANGLE PAH BAND PROFILE</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setPahClass('classB')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        pahClass === 'classB'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Inner Region (Class B)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPahClass('classC')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        pahClass === 'classC'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Outer Nebula (Class C)
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {pahClass === 'classB'
                    ? 'Intense stellar irradiation near the central binary processes hydrocarbons toward shifted Class B profiles dominated by ionized, compact rings.'
                    : 'MIRI-MRS spectroscopy isolates pristine classical Class C profiles across shaded outer outflows, tracking in-flight carbon modification.'}
                </div>
              </div>
            )}

            {activeId === 'carina-treasure' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>CARINA TREASURE CHEST FEEDBACK ENGINE</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setCarinaView('external')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        carinaView === 'external'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Eta Carinae + Tr 16 Winds
                    </button>
                    <button
                      type="button"
                      onClick={() => setCarinaView('cluster')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        carinaView === 'cluster'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      ~70 Embedded Stars Inside
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {carinaView === 'external'
                    ? 'External radiation pressure from Eta Carinae (~39 ly away) and Trumpler 16 erodes tenuous outskirts while leaving a streamlined cometary tail behind the dense head.'
                    : 'Inside the protected dusty head orbit ~70 young ~1.3-Myr stars anchored by a 19 M☉ O-star still retaining glowing infrared circumstellar disks.'}
                </div>
              </div>
            )}

            {activeId === 'ngc6302-ice' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    <span>NGC 6302 SHIELDING VS. EXCITATION ZONES</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setIceZone('torus')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        iceZone === 'torus'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Shielded Dusty Torus
                    </button>
                    <button
                      type="button"
                      onClick={() => setIceZone('rim')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        iceZone === 'rim'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Outer Shock &amp; CH₃⁺ Zone
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {iceZone === 'torus'
                    ? 'Thick dust attenuation inside the equatorial ring cools grains enough for pure CO₂ ice detection (>10× gas-to-ice ratio vs. protostars).'
                    : 'UV-irradiated walls reach 500–2,000 K and mark the first planetary nebula detection of CH₃⁺ driving carbon synthesis alongside ¹²CO, H₂, and PAHs.'}
                </div>
              </div>
            )}

            {activeId === 'reflection-bands' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-amber-400" />
                    <span>PDR RADIATION FIELD INTENSITY TEST</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setReflField('soft')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        reflField === 'soft'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Soft Field (NGC 7023 / IC 348)
                    </button>
                    <button
                      type="button"
                      onClick={() => setReflField('harsh')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        reflField === 'harsh'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Harsh FUV (Orion Bar)
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {reflField === 'soft'
                    ? 'Gentler scattering fields create broad atomic-hydrogen skins and stronger spatial diversity between fragile aliphatic and aromatic dust features.'
                    : 'Extreme UV flux compresses ionization fronts thinly and strips peripheral bonds rapidly, collapsing band heterogeneity.'}
                </div>
              </div>
            )}

            {activeId === 'cloud-lifetimes' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">FEAST CLEARING</span>
                  <strong className="text-amber-300 text-sm">4–7 Myr</strong>
                  <span className="text-[10px] text-slate-400 block">Faster in massive clusters</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">GMC SAMPLE</span>
                  <strong className="text-cyan-300 text-sm">100,000+</strong>
                  <span className="text-[10px] text-slate-400 block">+0.1 dex past free-fall</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">EFFICIENCY</span>
                  <strong className="text-emerald-300 text-sm">~1% Ratio</strong>
                  <span className="text-[10px] text-slate-400 block">Lifetime / depletion time</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">FINAL DISPERSAL</span>
                  <strong className="text-sky-300 text-sm">Winds → SNe</strong>
                  <span className="text-[10px] text-slate-400 block">Pre-SN prep + supernova</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="px-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
          <span>Sources: NASA JWST / Hubble · ESA Herschel &amp; Planck · VLT/CRIRES+ · A&amp;A (2026)</span>
        </span>
        <a
          href="https://webbtelescope.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-700 dark:text-sky-300 hover:underline font-semibold inline-flex items-center gap-1"
        >
          <Award className="w-3 h-3" />
          <span>Official STScI JWST Nebulae Archive →</span>
        </a>
      </div>
    </div>
  );
};
