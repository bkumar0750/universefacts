import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Atom,
  Compass,
  Flame,
  Moon,
  Orbit,
  Pause,
  Play,
  RotateCcw,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

interface TimelineMilestone {
  id: string;
  time: string;
  progress: number;
  title: string;
  category: string;
  summary: string;
  researchHighlight: string;
  source: string;
  image: string;
  badgeKind: 'Scientific Observation' | "Artist's Concept" | 'Real Photograph';
}

const FORMATION_MILESTONES: TimelineMilestone[] = [
  {
    id: 'shock',
    time: '0 Myr',
    progress: 8,
    title: 'Supernova Shock & Nebular Spin',
    category: 'Carnegie Science · Boss & Keiser',
    summary:
      'A dense molecular cloud collapsed roughly 4.57–4.6 billion years ago. 2D/3D simulations indicate shock fingers from a nearby supernova injected short-lived iron-60 and imparted crucial spin so debris flattened into a protoplanetary disk rather than falling directly into the protosun.',
    researchHighlight:
      'Without angular momentum from the shock front, the cloud collapses straight into the central star; with spin, a planet-forming disk emerges.',
    source: 'Carnegie Science / Meteorite 60Ni isotopes',
    image: '/images/evolution/ch22-supernova-shockwave-hubble.jpg',
    badgeKind: 'Scientific Observation',
  },
  {
    id: 'solids',
    time: '0–3 Myr',
    progress: 24,
    title: 'Non-Equilibrium First Solids',
    category: 'Nature · IPGP Condensation Model',
    summary:
      'Extreme heating events followed by rapid cooling froze dust grains into transient non-equilibrium mineral states, producing the three major meteorite families observed across the Solar System.',
    researchHighlight:
      'Rapid local cooling rates—rather than static chemical equilibrium—drove early rocky material diversity and trapped oxygen for future worlds.',
    source: 'Institut de Physique du Globe de Paris / Nature',
    image: '/images/evolution/ch21-cai-chondrite.jpg',
    badgeKind: 'Real Photograph',
  },
  {
    id: 'giants',
    time: '~10 Myr',
    progress: 46,
    title: 'Gas Giants Capture H₂ & He',
    category: 'Outer Disk Beyond ~2.7 AU',
    summary:
      'Beyond the snow line, abundant water ice allowed solid cores of 10+ Earth masses to assemble rapidly and gravitationally capture massive hydrogen and helium envelopes before solar winds dispersed the gas disk.',
    researchHighlight:
      'Jupiter and Saturn finished growing within ~10 million years, shaping the orbital architecture of everything inside them.',
    source: 'NASA Solar System Exploration',
    image: '/images/evolution/ch21-protoplanetary-disk.jpg',
    badgeKind: "Artist's Concept",
  },
  {
    id: 'rocky',
    time: '~100 Myr',
    progress: 70,
    title: 'Terrestrial Worlds & Earth–Moon Assembly',
    category: 'Inner System < 2.7 AU',
    summary:
      'Inside the frost line, only refractory silicates and iron–nickel metal could condense. Over ~100 million years, giant impacts between planetary embryos forged Mercury, Venus, Mars, and the Earth–Moon system.',
    researchHighlight:
      '99.86% of total mass settled into the Sun, while four compact rocky worlds occupied the inner ~1.52 AU.',
    source: 'NASA / JPL Planetary Fact Sheets',
    image: '/images/evolution/ch23-dust-to-planetesimals-building-planets.jpg',
    badgeKind: "Artist's Concept",
  },
  {
    id: 'bombardment',
    time: '600–800 Myr',
    progress: 100,
    title: 'Late Bombardment, Organics & Early Oceans',
    category: 'Scientific Reports · Anslow et al.',
    summary:
      'Outer planet migration scattered icy planetesimals inward. Recent impact modeling confirms steep, high-speed comet impacts vaporize fragile organics like HCN—making slower hydrated asteroids and Earth chemistry far stronger ocean and prebiotic contributors.',
    researchHighlight:
      'By ~4.4–3.8 billion years ago, Earth sustained stable liquid oceans, setting the stage for the earliest biosphere.',
    source: 'Cambridge / Scientific Reports & NASA',
    image: '/images/evolution/ch26-late-heavy-bombardment-impact-history.jpg',
    badgeKind: "Artist's Concept",
  },
];

type FrostZoneId = 'rocky' | 'frostline' | 'gas' | 'ice';

const FROST_ZONES: Record<
  FrostZoneId,
  {
    title: string;
    range: string;
    temp: string;
    materials: string;
    worlds: string;
    summary: string;
    accent: string;
  }
> = {
  rocky: {
    title: 'Inner Silicate & Iron Zone',
    range: '0.39 – 1.52 AU',
    temp: '450 K – 1,500+ K (Early Disk)',
    materials: 'Metallic iron, nickel, olivine, pyroxene & refractory oxides',
    worlds: 'Mercury, Venus, Earth, Mars',
    summary:
      'Solar radiation boiled away water, ammonia, and methane gases. Only dense metals and rock survived to build four compact terrestrial planets.',
    accent: 'text-amber-300 border-amber-500/40 bg-amber-500/10',
  },
  frostline: {
    title: 'The Snow / Frost Line (~2.7 AU)',
    range: '~2.7 AU (Asteroid Belt Transition)',
    temp: '~150 – 170 K in Vacuum',
    materials: 'Solid Water Ice (H₂O) & Silicate Mixture',
    worlds: 'Ceres & Carbonaceous Chondrite Asteroids',
    summary:
      'Where temperature drops low enough for water vapor to freeze directly onto dust grains. Available solid mass jumps ~3–4× overnight, dividing small rocky worlds from giants.',
    accent: 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10',
  },
  gas: {
    title: 'Gas Giant Envelope Zone',
    range: '5.20 – 9.58 AU',
    temp: '~90 – 130 K (Cloud Tops)',
    materials: 'Hydrogen (H₂), Helium (He) & Icy–Rocky Cores',
    worlds: 'Jupiter (115 moons) & Saturn (293 moons)',
    summary:
      'Rapidly coalescing icy proto-cores became heavy enough to sweep up primordial H₂ and He gas before the solar wind cleared the nebula.',
    accent: 'text-sky-300 border-sky-500/40 bg-sky-500/10',
  },
  ice: {
    title: 'Ice Giant & Kuiper Frontier',
    range: '19.2 – 50+ AU (Oort Cloud to ~100,000 AU)',
    temp: '< 80 K down to ~10 K',
    materials: 'Water (H₂O), Ammonia (NH₃) & Methane (CH₄) "Ices"',
    worlds: 'Uranus, Neptune, Pluto, Haumea, Makemake, Eris',
    summary:
      'Slower accretion in thinner outer disk debris left Uranus and Neptune dominated by supercritical volatile "ices" rather than ultra-massive gas envelopes.',
    accent: 'text-indigo-300 border-indigo-500/40 bg-indigo-500/10',
  },
};

const QUICK_STATS = [
  { label: 'System Age', value: '~4.6 Gyr', detail: '4.5685 ± 0.0005 Gyr (CAIs)' },
  { label: "Sun's Mass Share", value: '99.86%', detail: 'Remaining 0.14% in planets' },
  { label: 'Major Planets', value: '8 Worlds', detail: '4 Rocky · 2 Gas · 2 Ice' },
  { label: 'Dwarf Planets', value: '5 IAU', detail: 'Ceres, Pluto, Haumea, Makemake, Eris' },
  { label: 'Saturn Moons (2026)', value: '293', detail: 'Jupiter 115 · Uranus 29 · Neptune 16' },
  { label: 'Oort Cloud Reach', value: '~100,000 AU', detail: 'True gravitational boundary' },
];

const MOON_2026_DATA = [
  { name: 'Saturn', prev: 274, current: 293, barColor: 'bg-amber-400', text: 'text-amber-300', width: '100%' },
  { name: 'Jupiter', prev: 95, current: 115, barColor: 'bg-orange-400', text: 'text-orange-300', width: '39%' },
  { name: 'Uranus', prev: 28, current: 29, barColor: 'bg-cyan-400', text: 'text-cyan-300', width: '11%' },
  { name: 'Neptune', prev: 14, current: 16, barColor: 'bg-blue-400', text: 'text-blue-300', width: '6.5%' },
  { name: 'Mars', prev: 2, current: 2, barColor: 'bg-rose-400', text: 'text-rose-300', width: '2.5%' },
  { name: 'Earth', prev: 1, current: 1, barColor: 'bg-emerald-400', text: 'text-emerald-300', width: '2%' },
];

const OUTER_ARCHIVE_CARDS = [
  { name: 'Ceres', region: 'Main Belt · 2.77 AU', moons: '0 Moons', image: '/images/planets/ceres.webp', link: '/planets/ceres' },
  { name: 'Pluto', region: 'Kuiper Belt · 39.5 AU', moons: '5 Moons', image: '/images/planets/pluto.webp', link: '/planets/pluto' },
  { name: 'Haumea', region: 'Kuiper Belt · 43.1 AU', moons: '2 Moons', image: '/images/planets/haumea.webp', link: '/planets/haumea' },
  { name: 'Makemake', region: 'Kuiper Belt · 45.8 AU', moons: '1 Moon', image: '/images/planets/makemake.webp', link: '/planets/makemake' },
  { name: 'Eris', region: 'Scattered Disk · 67.8 AU', moons: '1 Moon (Dysnomia)', image: '/images/planets/eris.webp', link: '/planets/eris' },
  { name: '486958 Arrokoth', region: 'Cold Classical KBO · 44.6 AU', moons: 'Contact Binary', image: '/images/evolution/ch23-arrokoth-new-horizons.jpg', link: '/missions' },
];

export const SolarOriginsAndFrostLine: React.FC = () => {
  const [milestoneIdx, setMilestoneIdx] = useState(0);
  const [isPlayingTimeline, setIsPlayingTimeline] = useState(true);
  const [frostZone, setFrostZone] = useState<FrostZoneId>('frostline');
  const [moonProgress, setMoonProgress] = useState(1); // 0 -> prev survey, 1 -> 2026 confirmed

  useEffect(() => {
    if (!isPlayingTimeline) return;
    const timer = window.setInterval(() => {
      setMilestoneIdx((prev) => (prev + 1) % FORMATION_MILESTONES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPlayingTimeline]);

  const activeMilestone = FORMATION_MILESTONES[milestoneIdx];
  const activeZone = FROST_ZONES[frostZone];

  const replayMoonTicker = () => {
    setMoonProgress(0);
    window.setTimeout(() => setMoonProgress(1), 80);
  };

  return (
    <div id="solar-origins-studio" className="space-y-6">
      {/* ── 1. SIX COMPACT EXECUTIVE STATS (NO ORPHANS: 2 / 3 / 6 COLS) ──── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="text-[11px] font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              4.6 BILLION YEARS IN THE MAKING
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              One Star, Eight Planets &amp; The Cosmic Rule of Distance
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl">
            From supernova shockwaves and rapid non-equilibrium cooling to the frost line separating rocky worlds from gas giants.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {QUICK_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-3 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-0.5"
            >
              <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block truncate">
                {stat.label}
              </span>
              <div className="text-base sm:text-lg font-display font-bold text-sky-700 dark:text-sky-300">
                {stat.value}
              </div>
              <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-snug">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 2. NEBULAR FORMATION TIMELINE (0 → 800 MYR) & 2026 RESEARCH ───── */}
      <section className="bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800 text-white space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>FORMATION TIMELINE ANIMATOR · 0 TO 800 MILLION YEARS</span>
            </span>
            <h2 className="text-lg sm:text-2xl font-display font-bold text-white mt-0.5">
              How Gravity &amp; Shockwaves Assembled Our Planetary System
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPlayingTimeline((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold bg-slate-900 border border-slate-700 text-cyan-300 hover:border-cyan-400 transition-colors"
          >
            {isPlayingTimeline ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlayingTimeline ? 'Pause Story' : 'Play Story'}</span>
          </button>
        </div>

        {/* Horizontal Progress Bar */}
        <div className="space-y-2.5">
          <div className="w-full h-2.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-cyan-400 to-emerald-400 transition-all duration-700"
              style={{ width: `${activeMilestone.progress}%` }}
            />
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible">
            {FORMATION_MILESTONES.map((m, idx) => {
              const selected = idx === milestoneIdx;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMilestoneIdx(idx);
                    setIsPlayingTimeline(false);
                  }}
                  className={`shrink-0 w-[150px] sm:w-auto snap-start text-left p-2.5 rounded-xl border transition-all ${
                    selected
                      ? 'bg-sky-600/20 border-cyan-400 text-white shadow-md'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span className="text-[10px] font-mono font-bold text-amber-300 block">{m.time}</span>
                  <span className="text-xs font-display font-semibold block truncate mt-0.5">{m.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Milestone Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-slate-900/75 rounded-2xl p-3.5 sm:p-5 border border-slate-800">
          <div className="lg:col-span-5 relative h-44 sm:h-52 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
            <SafeImage
              src={activeMilestone.image}
              fallbackSrc="/images/evolution/ch21-protoplanetary-disk.jpg"
              alt={activeMilestone.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
            <div className="absolute top-2.5 left-2.5">
              <ScienceMediaBadge kind={activeMilestone.badgeKind} source={activeMilestone.source} compact />
            </div>
            <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/90 text-amber-300 border border-amber-500/30">
              {activeMilestone.time} Post-Ignition
            </span>
          </div>

          <div className="lg:col-span-7 space-y-2.5">
            <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-wider block">
              {activeMilestone.category}
            </span>
            <h3 className="text-lg sm:text-2xl font-display font-bold text-white">
              {activeMilestone.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {activeMilestone.summary}
            </p>
            <div className="p-3 rounded-xl bg-slate-950 border border-cyan-500/30 text-xs text-cyan-200 leading-relaxed">
              <strong className="font-mono text-cyan-300">Key Takeaway:</strong> {activeMilestone.researchHighlight}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. THE FROST LINE & 2026 MOON COUNT LAB ─────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Frost Line Interactive Diagram */}
        <section className="lg:col-span-7 glass-panel rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300">
              <Snowflake className="w-3.5 h-3.5" />
              <span>DISTANCE DECIDED DESTINY</span>
            </span>
            <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              The Frost Line (~2.7 AU): Why Worlds Split Into Rock vs. Gas
            </h3>
          </div>

          {/* Crisp SVG Heliocentric Thermal Zone Schematic */}
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 overflow-hidden">
            <svg
              viewBox="0 0 520 130"
              className="w-full h-28 sm:h-32 block"
              role="img"
              aria-label="Heliocentric Frost Line diagram dividing inner rocky worlds from outer gas and ice giants"
            >
              <defs>
                <linearGradient id="frostThermalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316" stopOpacity="0.4" />
                  <stop offset="38%" stopColor="#eab308" stopOpacity="0.2" />
                  <stop offset="46%" stopColor="#22d3ee" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              <rect x="0" y="18" width="520" height="72" rx="10" fill="url(#frostThermalGrad)" />
              {/* Protosun */}
              <circle cx="24" cy="54" r="18" fill="#fbbf24" />
              <text x="12" y="106" fill="#fcd34d" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                SOL
              </text>
              {/* Rocky Planets */}
              <circle cx="72" cy="54" r="3" fill="#a1a1aa" />
              <circle cx="102" cy="54" r="4.5" fill="#fde047" />
              <circle cx="134" cy="54" r="4.8" fill="#38bdf8" />
              <circle cx="166" cy="54" r="3.6" fill="#f87171" />
              <text x="72" y="106" fill="#fdba74" fontSize="9" fontFamily="monospace">
                ROCKY (&lt; 2 AU)
              </text>
              {/* Frost Line Dashed Divider */}
              <line x1="215" y1="10" x2="215" y2="112" stroke="#22d3ee" strokeWidth="2" strokeDasharray="4 3" />
              <text x="182" y="12" fill="#67e8f9" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                FROST LINE ~2.7 AU
              </text>
              {/* Gas Giants */}
              <circle cx="290" cy="54" r="14" fill="#fb923c" />
              <circle cx="355" cy="54" r="11" fill="#fde047" />
              <ellipse cx="355" cy="54" rx="20" ry="5" fill="none" stroke="#fef08a" strokeWidth="2" />
              <text x="275" y="106" fill="#bae6fd" fontSize="9" fontFamily="monospace">
                GAS GIANTS (5–10 AU)
              </text>
              {/* Ice Giants */}
              <circle cx="425" cy="54" r="8" fill="#22d3ee" />
              <circle cx="475" cy="54" r="8" fill="#60a5fa" />
              <text x="405" y="106" fill="#c7d2fe" fontSize="9" fontFamily="monospace">
                ICE (19–30 AU)
              </text>
            </svg>
          </div>

          {/* Interactive Zone Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px]">
            {(Object.keys(FROST_ZONES) as FrostZoneId[]).map((zId) => (
              <button
                key={zId}
                type="button"
                onClick={() => setFrostZone(zId)}
                className={`px-2.5 py-2 rounded-xl border font-semibold transition-all text-left truncate ${
                  frostZone === zId
                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {zId === 'rocky' && 'Inner Rocky'}
                {zId === 'frostline' && 'Frost Line'}
                {zId === 'gas' && 'Gas Giants'}
                {zId === 'ice' && 'Ice & Kuiper'}
              </button>
            ))}
          </div>

          <div className="rounded-xl p-3.5 bg-slate-950 border border-slate-800 text-white space-y-1.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                {frostZone === 'rocky' ? (
                  <Flame className="w-4 h-4 text-amber-400" />
                ) : (
                  <Snowflake className="w-4 h-4 text-cyan-300" />
                )}
                <span>{activeZone.title}</span>
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${activeZone.accent}`}>
                {activeZone.range} · {activeZone.temp}
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed">{activeZone.summary}</p>
            <div className="text-[11px] font-mono text-cyan-300 pt-1">
              Worlds: <span className="text-white">{activeZone.worlds}</span> · Materials:{' '}
              <span className="text-slate-200">{activeZone.materials}</span>
            </div>
          </div>
        </section>

        {/* Right: 2026 NASA/IAU Moon Count Live Ticker */}
        <section className="lg:col-span-5 glass-panel rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300">
                <Moon className="w-3.5 h-3.5" />
                <span>2026 NASA / IAU SNAPSHOT</span>
              </span>
              <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white mt-1.5">
                The Climbing Moon Count
              </h3>
            </div>
            <button
              type="button"
              onClick={replayMoonTicker}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-cyan-300 hover:border-cyan-500"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay Survey</span>
            </button>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Deep telescopic surveys regularly uncover faint, irregular outer satellites orbiting giant planets—making moon tallies evolving snapshots rather than final limits.
          </p>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 space-y-2.5 text-white font-mono">
            {MOON_2026_DATA.map((item) => {
              const shownCount = moonProgress === 1 ? item.current : item.prev;
              return (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{item.name}</span>
                    <span className={`font-bold ${item.text}`}>
                      {shownCount}{' '}
                      {item.current > item.prev && (
                        <span className="text-[10px] text-slate-400">
                          (from {item.prev})
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${item.barColor}`}
                      style={{ width: moonProgress === 1 ? item.width : '30%' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-1">
            <span>Mercury: 0 · Venus: 0</span>
            <Link to="/planets" className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 font-semibold">
              <span>Inspect All 13 Worlds</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </section>
      </div>

      {/* ── 4. BEYOND NEPTUNE: 5 DWARF PLANETS + KUIPER CONTACT BINARY ──── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="text-[11px] font-mono font-bold text-sky-700 dark:text-sky-400 uppercase tracking-wider">
              OUTER FRONTIER · 2.77 AU TO 100,000 AU
            </span>
            <h2 className="text-lg sm:text-2xl font-display font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
              <Orbit className="w-5 h-5 text-sky-500 shrink-0" />
              <span>Recognized Dwarf Planets &amp; Outer Relics</span>
            </h2>
          </div>

          <Link
            to="/planets"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-sky-700 dark:text-sky-300 hover:underline"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Compare All 13 Planets &amp; Dwarfs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 6 Items in 2 / 3 / 6 cols -> Zero orphan trailing gaps on every device */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {OUTER_ARCHIVE_CARDS.map((card) => (
            <Link
              key={card.name}
              to={card.link}
              className="group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 hover:border-sky-500/50 transition-all flex flex-col justify-between"
            >
              <div className="relative h-24 sm:h-28 bg-slate-950 overflow-hidden">
                <SafeImage
                  src={card.image}
                  fallbackSrc="/images/planets/pluto.webp"
                  alt={card.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-1.5 left-2 text-[10px] font-mono text-cyan-300">
                  {card.moons}
                </span>
              </div>
              <div className="p-2.5">
                <h3 className="text-xs sm:text-sm font-display font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 truncate">
                  {card.name}
                </h3>
                <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {card.region}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Closing Scale Strip: One Star, Eight Planets, One Home */}
        <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
          <div className="flex items-start gap-2.5">
            <Atom className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
            <div>
              <span className="text-xs sm:text-sm font-display font-bold text-white block">
                One Star · Eight Planets · One Home (~100,000 AU Reach)
              </span>
              <span className="text-[11px] font-mono text-slate-300">
                1 AU (Earth) → 30–50 AU (Kuiper Belt) → ~120 AU (Heliopause) → Up to 100,000 AU (Oort Cloud)
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              to="/earth"
              className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
            >
              Earth 3D
            </Link>
            <Link
              to="/timeline"
              className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 transition-colors"
            >
              Cosmic Timeline →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
