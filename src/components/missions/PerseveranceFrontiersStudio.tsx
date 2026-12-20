import React, { useState } from 'react';
import {
  Activity,
  Award,
  Compass,
  ExternalLink,
  FlaskConical,
  Layers,
  Microscope,
  Navigation,
  Sparkles,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type MarsFrontierId =
  | 'volcanic-floor'
  | 'organic-carbon'
  | 'leopard-spots'
  | 'impact-spherules'
  | 'marathon-rover';

interface MarsFrontierTab {
  id: MarsFrontierId;
  shortTitle: string;
  tag: string;
  title: string;
  theory: string;
  keyMetric: string;
  evidence: string[];
  image: string;
  imageAlt: string;
  imageKind: "Artist's Concept" | 'Scientific Illustration';
  imageSource: string;
  sourceUrl: string;
}

const MARS_FRONTIERS: MarsFrontierTab[] = [
  {
    id: 'volcanic-floor',
    shortTitle: '1. Volcanic Floor',
    tag: 'SÉÍTAH & MÁAZ · IGNEOUS BASEMENT',
    title: 'The Crater Floor Beneath the Delta Is Volcanic, Not Sedimentary',
    theory:
      'Instead of layered lake sediments, Jezero Crater’s oldest floor units comprise coarsely crystalline olivine cumulate (“Séítah”) beneath basaltic/andesitic “Máaz” lava flows. Magnesium-iron carbonates along crystal grain boundaries formed when CO₂-rich fluids reacted under water-poor conditions.',
    keyMetric: 'Olivine Cumulate (Séítah) · Water-Poor Carbonate',
    evidence: [
      'Séítah crystallized slowly at the base of a cooling magma body before Máaz basaltic flows capped the floor.',
      'Carbonates trace grain-boundary reactions with CO₂-bearing fluid under low water-to-rock ratios rather than open-lake precipitation.',
      'Voids host younger sulfates and perchlorates left by late-stage brine evaporation across an uplifted 10-km floor-to-rim traverse.',
    ],
    image: '/images/missions/perseverance-volcanic-floor.jpg',
    imageAlt: 'Geological cross-section of Jezero Crater volcanic Maaz basalt over olivine-rich Seitah cumulate',
    imageKind: 'Scientific Illustration',
    imageSource: 'NASA / JPL-Caltech Synthesis',
    sourceUrl: 'https://science.nasa.gov/mission/mars-2020-perseverance/',
  },
  {
    id: 'organic-carbon',
    shortTitle: '2. Organic Carbon',
    tag: 'SHERLOC · BRIGHT ANGEL',
    title: 'Macromolecular Organic Carbon Persists in Neretva Vallis Mudstones',
    theory:
      'At the pale-toned “Bright Angel” outcrop inside the ancient Neretva Vallis river inlet, SHERLOC’s deep-UV Raman spectrometer mapped hundreds of organic carbon signatures within fine-grained mudstones—extending organic preservation beyond Curiosity’s Gale Crater discoveries 3,000 km away.',
    keyMetric: '2 Mudstone Horizons · Silicate & Vein Preservation',
    evidence: [
      'One Bright Angel horizon traps organic carbon directly inside original silicate river-mud sediment deposited billions of years ago.',
      'A second horizon binds organic signals alongside carbonate and sulfate veins precipitated during later groundwater alteration.',
      'Perseverance’s payload confirms macromolecular carbon survival against radiation, though terrestrial lab isotopes are needed to separate abiotic vs. biotic sources.',
    ],
    image: '/images/missions/perseverance-bright-angel.jpg',
    imageAlt: 'Bright Angel laminated lakebed mudstones with white mineral veins inside Neretva Vallis on Mars',
    imageKind: "Artist's Concept",
    imageSource: 'NASA / JPL-Caltech / SHERLOC Team',
    sourceUrl: 'https://science.nasa.gov/mission/mars-2020-perseverance/',
  },
  {
    id: 'leopard-spots',
    shortTitle: '3. Leopard Spots',
    tag: 'CHEYAVA FALLS · NATURE 2025',
    title: '“Leopard Spots” & the Limits of In-Situ Life Detection',
    theory:
      'At arrowhead-shaped mudstone “Cheyava Falls” (22nd core “Sapphire Canyon”), PIXL and SHERLOC identified millimeter-scale bleached “leopard spots” zoned with vivianite (hydrated Fe²⁺ phosphate) rims and greigite (iron sulfide) cores alongside reduced organic carbon—a textbook potential biosignature.',
    keyMetric: 'Vivianite + Greigite · 22nd Core “Sapphire Canyon”',
    evidence: [
      'Peer-reviewed September 2025 Nature analysis linked Fe³⁺ → Fe²⁺ redox reaction fronts directly to vivianite dark rims, “poppy seeds,” and lighter greigite cores.',
      'On Earth, iron- and sulfate-reducing microbes drive analogous low-temperature mineral zoning inside organic-rich muds.',
      'Because abiotic hydrothermal or radiolytically driven chemistry can mimic mixed Fe(II) phosphates, only returned samples in Earth laboratories can test true biological origin.',
    ],
    image: '/images/missions/perseverance-leopard-spots.jpg',
    imageAlt: 'Macro view of Cheyava Falls reddish Martian mudstone showing off-white leopard spots with dark vivianite rims',
    imageKind: 'Scientific Illustration',
    imageSource: 'NASA / JPL-Caltech / Nature 2025',
    sourceUrl: 'https://science.nasa.gov/mission/mars-2020-perseverance/',
  },
  {
    id: 'impact-spherules',
    shortTitle: '4. Impact Spherules',
    tag: 'WITCH HAZEL HILL · OUTER RIM',
    title: 'Billion-Year Basaltic Glass Spherules at Witch Hazel Hill',
    theory:
      'Climbing Jezero Crater’s western rim through Witch Hazel Hill (including targets “St. Pauls Bay” and “Sally’s Cove”), Perseverance imaged light-toned bedrock speckled with dark millimeter-scale spherical and elliptical granules—many broken or marked by microscopic pinholes.',
    keyMetric: '1–2 mm Basaltic Glass · Impact Vapor Candidate',
    evidence: [
      'Unlike Opportunity’s pure hematite groundwater “blueberries,” Witch Hazel Hill’s dark spheres vary from round to elongated teardrops with glassy fractures.',
      'Pinholes and concentric rim textures match droplets condensed from hypervelocity asteroid impact vapor plumes or energetic volcanic sprays.',
      'Uplifted rim beds preserve an even older Noachian (~4 Ga) geological archive predating the Jezero lake delta itself.',
    ],
    image: '/images/missions/perseverance-witch-hazel-spherules.jpg',
    imageAlt: 'Witch Hazel Hill Martian outcrop studded with dark spherical and broken basaltic glass spherules',
    imageKind: 'Scientific Illustration',
    imageSource: 'NASA / JPL-Caltech / Rim Campaign',
    sourceUrl: 'https://science.nasa.gov/mission/mars-2020-perseverance/',
  },
  {
    id: 'marathon-rover',
    shortTitle: '5. Marathon Rover',
    tag: 'OCT 11, 2026 · SOL 2006 RECORD',
    title: 'Breaking Opportunity’s Driving Record & Extended 2028+ Ops',
    theory:
      'On October 11, 2026 (Sol 2006), Perseverance surpassed Opportunity’s 45.16 km (28.06 mi) off-world driving record—reaching 45.22 km (28.10 mi) in just 5.5 years versus Opportunity’s 15 years thanks to AutoNav autonomous hazard avoidance, on course toward “Rainbow Falls” and “Lac de Charmes.”',
    keyMetric: '45.22 km (28.10 mi) · Extended Through 2028+',
    evidence: [
      'Autonomous AutoNav vision lets Perseverance steer past boulders on the fly nearly 3× faster annually than any prior planetary rover.',
      'Targets along the southward rim campaign include Rainbow Falls—a ~100 m (328 ft) uplifted block of deep Noachian crust—and ancient terrains near Lac de Charmes.',
      'NASA formally extended operations through at least late 2028, while MMRTG radioisotope power margins remain viable into the 2030s.',
    ],
    image: '/images/missions/perseverance-jezero-rim.jpg',
    imageAlt: 'NASA Perseverance six-wheeled rover ascending layered outcrops along Jezero Crater western rim',
    imageKind: "Artist's Concept",
    imageSource: 'NASA / JPL-Caltech',
    sourceUrl: 'https://mars.nasa.gov/mars2020/',
  },
];

export const PerseveranceFrontiersStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<MarsFrontierId>('volcanic-floor');
  const [unitView, setUnitView] = useState<'seitah' | 'maaz' | 'alteration'>('seitah');
  const [organicHost, setOrganicHost] = useState<'silicate' | 'veins'>('silicate');
  const [redoxPath, setRedoxPath] = useState<'biotic' | 'abiotic'>('biotic');
  const [spheruleOrigin, setSpheruleOrigin] = useState<'impact' | 'groundwater' | 'volcanic'>('impact');

  const current = MARS_FRONTIERS.find((f) => f.id === activeId) || MARS_FRONTIERS[0];

  return (
    <div id="perseverance-5-frontiers" className="space-y-5">
      {/* ── EXECUTIVE SUMMARY + 5 FRONTIER TABS ──────────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              <Microscope className="w-3.5 h-3.5" />
              <span>JEZERO CRATER & RIM FRONTIERS · 2025–2026 DOSSIER</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Five Ways Perseverance Transformed Mars Science
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center shrink-0">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300 block">45.22+ km</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Sol 2006 Record</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300 block">24+ Cores</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Sapphire Canyon</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 block">2028+</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">Extended Ops</span>
            </div>
          </div>
        </div>

        {/* 5-Tab Horizontal Snap-Scroll on Mobile / 5-Col Grid on Tablet & Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible font-mono">
          {MARS_FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveId(f.id)}
                className={`shrink-0 w-[156px] sm:w-auto snap-start p-2.5 rounded-xl border text-left transition-all ${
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
                fallbackSrc="/images/planets/mars.webp"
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
                  <span>NASA Mars 2020</span>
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

          {/* ── INTERACTIVE LAB SPECIFIC TO SELECTED FRONTIER ────────────── */}
          <div className="pt-4 border-t border-slate-800">
            {activeId === 'volcanic-floor' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-cyan-400" />
                    <span>JEZERO BASEMENT STRATIGRAPHY INSPECTOR</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setUnitView('seitah')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        unitView === 'seitah'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Séítah Cumulate
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnitView('maaz')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        unitView === 'maaz'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Máaz Basalt Flows
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnitView('alteration')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        unitView === 'alteration'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      CO₂ Grain Reaction
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">PETROLOGY</span>
                    <strong className="text-amber-300">
                      {unitView === 'seitah'
                        ? 'Coarse Olivine Cumulate'
                        : unitView === 'maaz'
                          ? 'Vesicular Basalt / Andesite'
                          : 'Mg-Fe Carbonate + Salts'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">WATER REGIME</span>
                    <strong className="text-cyan-300">
                      {unitView === 'seitah'
                        ? 'Slow Magma Chamber Cooling'
                        : unitView === 'maaz'
                          ? 'Subaerial Lava Emplacement'
                          : 'Water-Poor CO₂ Fluid + Brines'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">MSR CORE VALUE</span>
                    <strong className="text-emerald-300">
                      {unitView === 'seitah'
                        ? 'Precise Magmatic Radio-Dating'
                        : unitView === 'maaz'
                          ? 'Crater Floor Chronology Anchor'
                          : 'Early Atmosphere & Carbon Sink'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'organic-carbon' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1.5">
                    <FlaskConical className="w-3.5 h-3.5 text-cyan-400" />
                    <span>SHERLOC HOST-ROCK PRESERVATION MODE</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setOrganicHost('silicate')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        organicHost === 'silicate'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Primary Silicate Mud
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrganicHost('veins')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        organicHost === 'veins'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Secondary Carbonate Veins
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">DEPOSITIONAL CONTEXT</span>
                    <strong className="text-amber-300">
                      {organicHost === 'silicate'
                        ? 'Trapped directly inside original lakebed mudstone grains'
                        : 'Co-located with diagenetic sulfate & carbonate fluid veins'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ASTROBIOLOGICAL CONSTRAINT</span>
                    <strong className="text-cyan-300">
                      {organicHost === 'silicate'
                        ? 'Supports ancient carbon burial resistant to UV/perchlorates'
                        : 'Shows groundwater mobilized or redistributed organic matter'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'leopard-spots' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1.5">
                    <Microscope className="w-3.5 h-3.5 text-cyan-400" />
                    <span>REDOX INTERPRETATION MATRIX (VIVIANITE + GREIGITE)</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setRedoxPath('biotic')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        redoxPath === 'biotic'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Biotic Hypothesis
                    </button>
                    <button
                      type="button"
                      onClick={() => setRedoxPath('abiotic')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        redoxPath === 'abiotic'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Abiotic Mimic Hypothesis
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {redoxPath === 'biotic'
                    ? 'On Earth, iron- and sulfate-reducing bacteria oxidize organic carbon to reduce Fe³⁺ into Fe²⁺ vivianite rims and greigite sulfide cores at habitable low temperatures—matching Cheyava Falls texture closely.'
                    : 'Abiotic reactions—such as fluid-rock chemical gradients, sustained low-temperature sulfur/iron cycling, or meteoritic-style mineral analogues—can mimic reduced Fe(II) phosphates; definitive isotopic proof awaits Mars Sample Return.'}
                </div>
              </div>
            )}

            {activeId === 'impact-spherules' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-300 uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>MARTIAN SPHERULE ORIGIN COMPARISON</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setSpheruleOrigin('impact')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        spheruleOrigin === 'impact'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Impact Plume Melt
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpheruleOrigin('groundwater')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        spheruleOrigin === 'groundwater'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Opportunity “Blueberries”
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpheruleOrigin('volcanic')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        spheruleOrigin === 'volcanic'
                          ? 'bg-purple-600 text-white border-purple-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Volcanic Lapilli
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">COMPOSITION</span>
                    <strong className="text-amber-300">
                      {spheruleOrigin === 'impact'
                        ? 'Anhydrous Basaltic Glass'
                        : spheruleOrigin === 'groundwater'
                          ? 'Crystalline Hematite Fe₂O₃'
                          : 'Vesicular Silicate Droplets'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">MORPHOLOGY</span>
                    <strong className="text-cyan-300">
                      {spheruleOrigin === 'impact'
                        ? '1–2 mm Spheres & Ellipsoids + Pinholes'
                        : spheruleOrigin === 'groundwater'
                          ? 'Uniform Concretion Nodules'
                          : 'Fused Agglutinate + Ash'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">JEZERO MATCH</span>
                    <strong className="text-emerald-300">
                      {spheruleOrigin === 'impact'
                        ? 'Best fit for Witch Hazel Hill'
                        : spheruleOrigin === 'groundwater'
                          ? 'No — Lacks hematite signature'
                          : 'Secondary Possibility Under Study'}
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'marathon-rover' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">ODOMETER RECORD</span>
                  <strong className="text-amber-300 text-sm">45.22 km+</strong>
                  <span className="text-[10px] text-slate-400 block">Passed 45.16 km Opportunity</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">RECORD SOL</span>
                  <strong className="text-cyan-300 text-sm">Sol 2006</strong>
                  <span className="text-[10px] text-slate-400 block">11 Oct 2026 in 5.5 yrs</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">RIM TARGETS</span>
                  <strong className="text-emerald-300 text-sm">Rainbow Falls</strong>
                  <span className="text-[10px] text-slate-400 block">100 m Uplifted Block & Lac de Charmes</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">MISSION HORIZON</span>
                  <strong className="text-sky-300 text-sm">2028+ Ext.</strong>
                  <span className="text-[10px] text-slate-400 block">MMRTG viable to 2030s</span>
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
            <Navigation className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Quick Reference: Perseverance Scientific Frontiers</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 hidden sm:inline">
            Tap any frontier to inspect
          </span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible">
          {MARS_FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setActiveId(f.id);
                  document.getElementById('perseverance-5-frontiers')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`shrink-0 w-[180px] sm:w-auto snap-start p-3 rounded-xl border text-left transition-all flex flex-col justify-between space-y-1.5 ${
                  active
                    ? 'border-amber-500 bg-amber-500/10 dark:bg-amber-500/15'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-amber-500/40'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="font-bold text-amber-700 dark:text-amber-300">{f.shortTitle}</span>
                  <Activity className="w-3 h-3 text-sky-600 dark:text-sky-400 shrink-0" />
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
            <span>Sources: NASA / JPL-Caltech · Nature (Sept 2025) · Mars 2020 Science Team</span>
          </span>
          <a
            href="https://mars.nasa.gov/mars2020/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-700 dark:text-amber-300 hover:underline font-semibold inline-flex items-center gap-1"
          >
            <Award className="w-3 h-3" />
            <span>Official NASA Mars 2020 Portal →</span>
          </a>
        </div>
      </section>
    </div>
  );
};
