import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Compass,
  Pause,
  Play,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';

interface LaunchWatch2026StudioProps {
  onSelectAgency?: (agency: string) => void;
  onSelectCategory?: (category: string) => void;
}

const LAUNCH_WATCH_2026 = [
  {
    id: 'vikram-i',
    date: '18 JUL 2026',
    name: 'Vikram-I',
    agency: 'Commercial / IN-SPACe',
    agencyFilter: 'Commercial',
    status: 'Completed',
    highlight: 'India’s first private orbital launch from Sriharikota',
    image: '/images/evolution/ch99-interplanetary-civilization-cosmic-expansion.jpg',
  },
  {
    id: 'nancy-grace-roman',
    date: '30 AUG 2026',
    name: 'Roman Space Telescope',
    agency: 'NASA',
    agencyFilter: 'NASA',
    status: 'Active at L2',
    highlight: 'Falcon Heavy launch; 2.4m wide-field dark energy & exoplanet survey',
    image: '/images/evolution/ch94-hubble-james-webb-deepest-views-universe.jpg',
  },
  {
    id: 'eos-05',
    date: '04 SEP 2026',
    name: 'ISRO EOS-05',
    agency: 'ISRO',
    agencyFilter: 'ISRO',
    status: 'Active in GEO',
    highlight: 'GSLV-F17 launch; India’s first geosynchronous imaging satellite',
    image: '/images/planets/earth.webp',
  },
  {
    id: 'flex-earth',
    date: '15 SEP 2026',
    name: 'ESA FLEX',
    agency: 'ESA',
    agencyFilter: 'ESA',
    status: 'Active in LEO',
    highlight: 'Tandem Sentinel-3C launch measuring global plant fluorescence',
    image: '/images/evolution/ch98-climate-change-biodiversity-anthropocene.jpg',
  },
  {
    id: 'mmx',
    date: '20 OCT 2026',
    name: 'JAXA MMX',
    agency: 'JAXA',
    agencyFilter: 'JAXA',
    status: 'En Route',
    highlight: 'H3 launch; targeting 10g Phobos sample return by 2031',
    image: '/images/planets/mars.webp',
  },
  {
    id: 'hera',
    date: 'NOV–DEC 2026',
    name: 'Hera & NVS-03',
    agency: 'ESA / ISRO',
    agencyFilter: 'ESA',
    status: 'Active Ops',
    highlight: 'Hera surveying Didymos (17 km); NVS-03 operational in NavIC',
    image: '/images/evolution/ch23-arrokoth-new-horizons.jpg',
  },
];

const ERA_NODES = [
  {
    year: '1977',
    label: 'Voyager 1 & 2',
    detail: 'Grand Tour of the outer planets and interstellar entry past the heliopause (>24B km).',
    x: 45,
  },
  {
    year: '1990',
    label: 'Hubble Optical Era',
    detail: 'Pinned cosmic age (13.8 Gyr) and revolutionized ultraviolet-to-near-IR deep field astronomy.',
    x: 145,
  },
  {
    year: '2013',
    label: 'Mangalyaan (MOM)',
    detail: 'First Asian spacecraft at Mars and maiden-attempt orbital insertion milestone.',
    x: 245,
  },
  {
    year: '2021–23',
    label: 'JWST · DART · C3',
    detail: 'Infrared deep-field breakthroughs, Dimorphos kinetic deflection, and Chandrayaan-3 south pole landing.',
    x: 350,
  },
  {
    year: '2026',
    label: 'Roman · MMX · EOS-05',
    detail: 'Historic launch surge: Roman at L2, MMX to Phobos, Vikram-I private flight, FLEX & Hera ops.',
    x: 455,
  },
  {
    year: '2031',
    label: 'MMX Return Target',
    detail: 'Scheduled Earth return of pristine Phobos samples + Europa Clipper outer Jovian science.',
    x: 555,
  },
];

export const LaunchWatch2026Studio: React.FC<LaunchWatch2026StudioProps> = ({
  onSelectAgency,
  onSelectCategory,
}) => {
  const [eraIdx, setEraIdx] = useState<number>(4); // Highlight 2026 current year cluster
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  useEffect(() => {
    if (!isAnimating) return;
    const t = window.setInterval(() => {
      setEraIdx((prev) => (prev + 1) % ERA_NODES.length);
    }, 3600);
    return () => window.clearInterval(t);
  }, [isAnimating]);

  const activeEra = ERA_NODES[eraIdx];

  const jumpToFilteredDirectory = (agency: string, category = 'ALL') => {
    onSelectAgency?.(agency);
    onSelectCategory?.(category);
    document.getElementById('mission-cards')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="launch-watch-2026" className="space-y-6">
      {/* ── 1. 2026 LAUNCH WATCH & HIGHLIGHTED DOSSIERS ──────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>2026 SPACEFLIGHT CHRONICLE · MULTI-AGENCY ARCHIVE</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              2026 Launch Watch &amp; Breakthrough Milestones
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md">
            Tap any 2026 highlight below to open its dossier or filter the multi-agency directory by program.
          </p>
        </div>

        {/* Horizontal Snap Strip on Mobile -> 3x2 Tablet -> 6-col Desktop (0 Orphans) */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1 sm:grid sm:grid-cols-3 lg:grid-cols-6 sm:overflow-visible">
          {LAUNCH_WATCH_2026.map((item) => (
            <Link
              key={item.id}
              to={`/missions/${item.id}`}
              className="shrink-0 w-[210px] sm:w-auto snap-start group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 hover:border-sky-500/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-24 bg-slate-950 overflow-hidden">
                  <SafeImage
                    src={item.image}
                    fallbackSrc="/images/missions/chandrayaan-3.webp"
                    alt={item.name}
                    loading="eager"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-85" />
                  <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-slate-950/90 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                    <Calendar className="w-2.5 h-2.5" />
                    {item.date}
                  </span>
                </div>
                <div className="p-2.5 space-y-1">
                  <div className="flex items-center justify-between gap-1 text-[9px] font-mono">
                    <span className="font-bold text-sky-700 dark:text-sky-300 truncate">{item.agency}</span>
                    <span className="text-emerald-700 dark:text-emerald-300 font-bold shrink-0">{item.status}</span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-display font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 truncate">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug line-clamp-2">
                    {item.highlight}
                  </p>
                </div>
              </div>
              <div className="px-2.5 pb-2.5 text-[10px] font-mono font-semibold text-sky-700 dark:text-sky-400 inline-flex items-center gap-1">
                <span>Open Dossier</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 2. INTERACTIVE TRAJECTORY TIMELINE SVG + AGENCY HUBS ─────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Timeline Arc Animator */}
        <section className="lg:col-span-7 bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800 text-white space-y-4 shadow-xl">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-wider">
                INTERACTIVE MISSION CHRONOLOGY · 1977 TO 2031
              </span>
              <h3 className="text-base sm:text-xl font-display font-bold text-white">
                Humanity’s Expanding Deep-Space Reach
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsAnimating((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-mono font-semibold bg-slate-900 border border-slate-700 text-cyan-300 hover:border-cyan-400 shrink-0"
            >
              {isAnimating ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isAnimating ? 'Pause' : 'Play Arc'}</span>
            </button>
          </div>

          <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-2.5 overflow-hidden">
            <svg viewBox="0 0 600 105" className="w-full h-24 sm:h-28 block" role="img" aria-label="Mission chronology from 1977 to 2031">
              <defs>
                <linearGradient id="missionArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="55%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <path
                d="M 45 55 Q 300 12 555 55"
                fill="none"
                stroke="#334155"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
              <path
                d="M 45 55 Q 300 12 555 55"
                fill="none"
                stroke="url(#missionArcGrad)"
                strokeWidth="3"
                strokeOpacity="0.85"
              />
              {ERA_NODES.map((node, idx) => {
                const active = idx === eraIdx;
                // Y curve approximation
                const t = (node.x - 45) / 510;
                const y = (1 - t) * (1 - t) * 55 + 2 * (1 - t) * t * 12 + t * t * 55;
                return (
                  <g key={node.year} onClick={() => setEraIdx(idx)} className="cursor-pointer">
                    <circle
                      cx={node.x}
                      cy={y}
                      r={active ? 10 : 6}
                      fill={active ? '#fbbf24' : '#0ea5e9'}
                      stroke="#ffffff"
                      strokeWidth={active ? 2.5 : 1}
                    />
                    <text
                      x={node.x}
                      y="86"
                      textAnchor="middle"
                      fill={active ? '#fde047' : '#cbd5e1'}
                      fontSize="10.5"
                      fontFamily="monospace"
                      fontWeight={active ? '700' : '500'}
                    >
                      {node.year}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-amber-300">{activeEra.year} ERA · {activeEra.label}</span>
              <span className="text-slate-400 text-[10px]">Tap nodes to inspect</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">{activeEra.detail}</p>
          </div>
        </section>

        {/* Agency Program Hubs (4 uniform cards -> 2x2 grid, 0 orphans) */}
        <section className="lg:col-span-5 glass-panel rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-1">
            <span className="text-[11px] font-mono font-bold text-sky-700 dark:text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>AGENCY PROGRAM HUBS</span>
            </span>
            <h3 className="text-base sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Filter by Spaceflight Operator
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <button
              type="button"
              onClick={() => jumpToFilteredDirectory('NASA')}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 hover:border-sky-500/50 text-left space-y-1 transition-all"
            >
              <span className="font-mono font-bold text-sky-700 dark:text-sky-300 block">NASA Flagships</span>
              <span className="text-[11px] text-slate-600 dark:text-slate-400 block leading-snug">
                JWST, Roman, Perseverance, Europa Clipper, DART, Voyager
              </span>
            </button>

            <button
              type="button"
              onClick={() => jumpToFilteredDirectory('ISRO')}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 hover:border-amber-500/50 text-left space-y-1 transition-all"
            >
              <span className="font-mono font-bold text-amber-700 dark:text-amber-300 block">ISRO India Atlas</span>
              <span className="text-[11px] text-slate-600 dark:text-slate-400 block leading-snug">
                Chandrayaan-3, Aditya-L1, EOS-05, NVS-03, Mangalyaan
              </span>
            </button>

            <button
              type="button"
              onClick={() => jumpToFilteredDirectory('ESA')}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 hover:border-emerald-500/50 text-left space-y-1 transition-all"
            >
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 block">ESA Science &amp; Earth</span>
              <span className="text-[11px] text-slate-600 dark:text-slate-400 block leading-snug">
                Hera Didymos, FLEX, EarthCARE, Euclid
              </span>
            </button>

            <button
              type="button"
              onClick={() => jumpToFilteredDirectory('JAXA')}
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 hover:border-purple-500/50 text-left space-y-1 transition-all"
            >
              <span className="font-mono font-bold text-purple-700 dark:text-purple-300 block">JAXA &amp; Commercial</span>
              <span className="text-[11px] text-slate-600 dark:text-slate-400 block leading-snug">
                MMX Phobos Sample Return &amp; Private Orbital Rockets
              </span>
            </button>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1">
              <Rocket className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>Cross-Explore Destinations:</span>
            </span>
            <div className="flex gap-2.5 font-semibold">
              <Link to="/solar-system" className="text-sky-700 dark:text-sky-300 hover:underline">Solar System</Link>
              <Link to="/earth" className="text-emerald-700 dark:text-emerald-300 hover:underline">Earth 3D</Link>
              <Link to="/deep-space" className="text-amber-700 dark:text-amber-300 hover:underline">Deep Space</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
