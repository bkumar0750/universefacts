import React, { useState } from 'react';
import {
  Activity,
  Award,
  BatteryCharging,
  Compass,
  Disc3,
  ExternalLink,
  Orbit,
  Radio,
  Sparkles,
  Waves,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type VoyagerFrontierId =
  | 'heliopause-reach'
  | 'interstellar-weather'
  | 'one-light-day'
  | 'power-strategy'
  | 'golden-record';

interface VoyagerFrontierTab {
  id: VoyagerFrontierId;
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

const VOYAGER_FRONTIERS: VoyagerFrontierTab[] = [
  {
    id: 'heliopause-reach',
    shortTitle: '1. Beyond Heliopause',
    tag: 'MAG + PWS · 169–173 AU',
    title: 'The Sun’s Influence Does Not End at the Heliopause',
    theory:
      'Although Voyager 1 crossed the heliopause in August 2012, magnetometer readings still have not rotated cleanly into the pristine interstellar magnetic direction. A 2020 Global Merged Interaction Region (GMIR) pressure wave boosted local field strength and plasma density for more than 5 years beyond the boundary.',
    keyMetric: '48+ AU Past Heliopause · 5+ Yr GMIR Surge',
    evidence: [
      'Now 169–173 AU out, Voyager 1 still observes solar-driven magnetic pressure fronts and lingering cosmic ray anisotropies.',
      'Project Scientist Linda Spilker notes the transition zone to undisturbed interstellar space remains surprisingly deep and unresolved.',
      'GMIR shocks slam into the heliopause like drumheads from inside, launching long-lived compression ripples into local interstellar gas.',
    ],
    image: '/images/evolution/ch20-structure-of-solar-neighbourhood.jpg',
    imageAlt: 'Sun surrounded by a vast glowing interstellar bubble and shock boundary layers',
    imageKind: "Artist's Concept",
    imageSource: 'NASA / JPL-Caltech Synthesis',
    sourceUrl: 'https://science.nasa.gov/mission/voyager/',
  },
  {
    id: 'interstellar-weather',
    shortTitle: '2. Interstellar Weather',
    tag: 'PWS HUM · DUAL-PROBE GEOMETRY',
    title: 'Interstellar Space Is Not Empty—It Hummed Through 2022–2024 Shocks',
    theory:
      'Voyager 1’s Plasma Wave Subsystem (PWS) continuously hears a faint, steady hum from vibrating interstellar plasma, punctuated by passing shock-drift acceleration waves. A major cosmic ray modulation disturbance from late 2022 took into 2024 to recover toward baseline interstellar flux.',
    keyMetric: 'Voyager 1 & 2: 80° Apart · 200 AU Separation',
    evidence: [
      'Persistent PWS plasma oscillations trace tenuous interstellar electron density even between major solar storms.',
      'Shock-associated cosmic ray spikes track large-scale magnetic connectivity and electromagnetic drift rather than simple local scattering.',
      'Separated by ~80° on the sky and ~200 AU in distance, Voyager 1 and Voyager 2 give astrophysics stereo measurements of interstellar weather.',
    ],
    image: '/images/evolution/ch07-dark-ages.jpg',
    imageAlt: 'Diffuse plasma waves and concentric density ripples propagating across deep interstellar space',
    imageKind: "Artist's Concept",
    imageSource: 'NASA / Univ. of Iowa / PWS Team',
    sourceUrl: 'https://science.nasa.gov/mission/voyager/',
  },
  {
    id: 'one-light-day',
    shortTitle: '3. One Light-Day',
    tag: '18 NOV 2026 · 25.9 BILLION KM',
    title: 'One Light-Day From Earth: 24 Hours Out, 24 Hours Back',
    theory:
      'At 2:16 a.m. PST on November 18, 2026, Voyager 1 reached one full light-day (~16.09 billion miles / 25.9 billion km) from Earth. Traveling at ~38,000 mph (61,000 km/h), it takes radio telemetry 24 hours to reach JPL’s Deep Space Network dishes and 48 hours for any two-way handshake.',
    keyMetric: '24-Hr One-Way Signal · ~61,000 km/h',
    evidence: [
      'Sunlight crosses Earth–Moon in 1.3 seconds, reaches Neptune in ~4 hours, and needs a full 24 hours to overtake Voyager 1.',
      'Twin probe Voyager 2—sailing a slower interstellar arc—will not reach one light-day distance until around 2035.',
      'On its eternal drift toward Camelopardalis, Voyager 1 will sweep within ~1.7 light-years of red dwarf Gliese 445 in ~40,000 years.',
    ],
    image: '/images/evolution/ch21-solar-siblings-m67.jpg',
    imageAlt: 'Distant Sun and stellar neighborhood along Voyager 1 outbound path toward Gliese 445',
    imageKind: "Artist's Concept",
    imageSource: 'NASA / JPL-Caltech / DSN',
    sourceUrl: 'https://science.nasa.gov/mission/voyager/',
  },
  {
    id: 'power-strategy',
    shortTitle: '4. Fading Power',
    tag: '−4 W/YR RTG · 50TH ANNIVERSARY PLAN',
    title: 'Losing 4 Watts a Year—Yet Reaching Toward the 2030s',
    theory:
      'As plutonium-238 decays (~4 W/yr power loss), JPL turned off the Cosmic Ray Subsystem in February 2025 and moved to retire LECP while switching backup systems cleanly—keeping the Magnetometer (MAG) and Plasma Wave Subsystem (PWS) powered past the 2027 50th anniversary.',
    keyMetric: 'MAG + PWS Active · FDS Restored Dec 2026',
    evidence: [
      'Careful 2025–2026 subsystem swaps and non-essential instrument turn-offs conserve scarce watts without destabilizing spacecraft heating.',
      'When Flight Data Subsystem (FDS) telemetry paused on November 14, 2026 while keeping carrier lock intact, JPL restored data by December 10, 2026.',
      'Sustained power margins give Voyager 1’s surviving fields-and-waves suite a realistic path beyond summer 2027 toward the early 2030s.',
    ],
    image: '/images/planets/neptune.webp',
    imageAlt: 'Iconic Voyager planetary reconnaissance heritage captured by NASA outer solar system cameras',
    imageKind: 'Real Photograph',
    imageSource: 'NASA / JPL-Caltech Voyager Archive',
    sourceUrl: 'https://science.nasa.gov/mission/voyager/',
  },
  {
    id: 'golden-record',
    shortTitle: '5. Golden Record',
    tag: '55 LANGUAGES · 1+ BILLION YR LIFESPAN',
    title: 'The Golden Record & Pale Blue Dot Will Outlast the Mission',
    theory:
      'Long after its RTG cools to silence, Voyager 1 carries a gold-plated copper phonograph disc curated under Carl Sagan—encoding 55 spoken languages, natural Earth sounds, music, and pulsar maps inside an interstellar capsule built to remain readable for over a billion years.',
    keyMetric: '1+ Billion Year Archive · Milky Way Drift',
    evidence: [
      'Encased in a protective aluminum jacket with uranium-238 radiometric clock framing, the gold surface resists oxidation and space corrosion.',
      'Pairs Earth’s Pale Blue Dot cultural legacy (Voyager 1’s 1990 farewell portrait) with pulsar triangulation instructions to our Sun.',
      'Will orbit the Milky Way galaxy indefinitely as humanity’s quietest, longest-lived interstellar monument.',
    ],
    image: '/images/evolution/ch18-milky-way-spitzer.jpg',
    imageAlt: 'Spitzer infrared Milky Way galactic plane where Voyager 1 will drift for billions of years',
    imageKind: 'Scientific Observation',
    imageSource: 'NASA / JPL-Caltech / Spitzer Archive',
    sourceUrl: 'https://science.nasa.gov/mission/voyager/golden-record-contents/',
  },
];

export const Voyager1FrontiersStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<VoyagerFrontierId>('heliopause-reach');
  const [gmirPhase, setGmirPhase] = useState<'pre-2020' | 'post-2020'>('post-2020');
  const [weatherMode, setWeatherMode] = useState<'hum' | 'modulation'>('hum');
  const [signalStep, setSignalStep] = useState<'moon' | 'neptune' | 'voyager1'>('voyager1');
  const [powerView, setPowerView] = useState<'active' | 'retired'>('active');

  const current = VOYAGER_FRONTIERS.find((f) => f.id === activeId) || VOYAGER_FRONTIERS[0];

  return (
    <div id="voyager1-5-frontiers" className="space-y-5">
      {/* ── EXECUTIVE SUMMARY + 5 THEORY TABS ─────────────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-cyan-700 dark:text-cyan-400 uppercase tracking-wider">
              <Orbit className="w-3.5 h-3.5" />
              <span>INTERSTELLAR ARCHIVE · 2026 MILESTONE DOSSIER</span>
            </span>
            <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Five Frontiers From Humanity’s Farthest Spacecraft
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center shrink-0">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-cyan-700 dark:text-cyan-300 block">1 Light-Day</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">18 Nov 2026</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-300 block">25.9B km</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">~173 AU (Earth)</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 block">MAG + PWS</span>
              <span className="text-[9px] text-slate-600 dark:text-slate-400">2027+ Active</span>
            </div>
          </div>
        </div>

        {/* 5-Tab Horizontal Snap-Scroll on Mobile / 5-Col Grid on Tablet & Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible font-mono">
          {VOYAGER_FRONTIERS.map((f) => {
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
                fallbackSrc="/images/evolution/ch20-structure-of-solar-neighbourhood.jpg"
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
                  <span>NASA Voyager Portal</span>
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

          {/* ── INTERACTIVE LAB SPECIFIC TO SELECTED VOYAGER FRONTIER ──────── */}
          <div className="pt-4 border-t border-slate-800">
            {activeId === 'heliopause-reach' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Orbit className="w-3.5 h-3.5 text-amber-400" />
                    <span>HELIOPAUSE GMIR PRESSURE FRONT SIMULATOR</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setGmirPhase('pre-2020')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        gmirPhase === 'pre-2020'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Pre-2020 Baseline
                    </button>
                    <button
                      type="button"
                      onClick={() => setGmirPhase('post-2020')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        gmirPhase === 'post-2020'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Post-2020 GMIR (5+ Yrs)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">MAG FIELD VECTOR</span>
                    <strong className="text-amber-300">
                      {gmirPhase === 'pre-2020' ? 'Heliospheric Tilt Persists' : 'Compressed Field Strength'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">INTERSTELLAR DENSITY</span>
                    <strong className="text-cyan-300">
                      {gmirPhase === 'pre-2020' ? 'Steady Ambient Jump' : 'Elevated >5 Years by Solar Piston'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">BOUNDARY VERDICT</span>
                    <strong className="text-emerald-300">Sun’s Reach Extends Far Past 121 AU</strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'interstellar-weather' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Waves className="w-3.5 h-3.5 text-amber-400" />
                    <span>PWS PLASMA HUM VS. COSMIC RAY MODULATION</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setWeatherMode('hum')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        weatherMode === 'hum'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Persistent Plasma Hum
                    </button>
                    <button
                      type="button"
                      onClick={() => setWeatherMode('modulation')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        weatherMode === 'modulation'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      2022–2024 Shock Event
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">OBSERVED SIGNATURE</span>
                    <strong className="text-amber-300">
                      {weatherMode === 'hum'
                        ? 'Continuous narrow-band interstellar electron oscillations'
                        : 'Shock-drift acceleration spike followed by slow recovery through 2024'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">VOYAGER STEREO BASELINE</span>
                    <strong className="text-cyan-300">
                      Voyager 1 & 2 track dual hemispheres (80° apart · 200 AU span)
                    </strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'one-light-day' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5 text-amber-400" />
                    <span>DEEP SPACE NETWORK LIGHT-TIME TELEMETRY</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setSignalStep('moon')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        signalStep === 'moon'
                          ? 'bg-sky-600 text-white border-sky-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Moon (1.3 s)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSignalStep('neptune')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        signalStep === 'neptune'
                          ? 'bg-cyan-600 text-white border-cyan-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Neptune (4 hrs)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSignalStep('voyager1')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        signalStep === 'voyager1'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Voyager 1 (24 hrs)
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ONE-WAY LIGHT DELAY</span>
                    <strong className="text-amber-300 text-sm">
                      {signalStep === 'moon' ? '1.3 Seconds' : signalStep === 'neptune' ? '~4 Hours' : '24 Hours (1 Light-Day)'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">ROUND-TRIP HANDSHAKE</span>
                    <strong className="text-cyan-300 text-sm">
                      {signalStep === 'moon' ? '2.6 Seconds' : signalStep === 'neptune' ? '~8 Hours' : '48 Hours via DSN'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">NEXT STAR FLYBY</span>
                    <strong className="text-emerald-300">Gliese 445 (~40,000 yrs)</strong>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'power-strategy' && (
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3.5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                    <span>RTG POWER CONSERVATION BOARD (−4 W/YR)</span>
                  </span>
                  <div className="flex gap-1.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={() => setPowerView('active')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        powerView === 'active'
                          ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Surviving Suite
                    </button>
                    <button
                      type="button"
                      onClick={() => setPowerView('retired')}
                      className={`px-2.5 py-1 rounded-lg border ${
                        powerView === 'retired'
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      Power-Saved Shutdowns
                    </button>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {powerView === 'active'
                    ? 'MAG (Magnetometer) and PWS (Plasma Wave Subsystem) remain active through low-power subsystem swaps and recovery from the Nov–Dec 2026 FDS glitch—projected past Voyager’s 50th anniversary in 2027.'
                    : 'To offset ~4 W/year Pu-238 decay, JPL shut down the Cosmic Ray Subsystem (Feb 25, 2025) and sequenced LECP turn-off so remaining watts sustain core fields, plasma waves, and heater control.'}
                </div>
              </div>
            )}

            {activeId === 'golden-record' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">GREETINGS</span>
                  <strong className="text-amber-300 text-sm">55 Languages</strong>
                  <span className="text-[10px] text-slate-400 block">Spoken Earth greetings</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">SUBSTRATE</span>
                  <strong className="text-cyan-300 text-sm">Gold-Plated</strong>
                  <span className="text-[10px] text-slate-400 block">Copper disc + U-238 clock</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">READABILITY</span>
                  <strong className="text-emerald-300 text-sm">1+ Billion Yrs</strong>
                  <span className="text-[10px] text-slate-400 block">Outlasts RTG power</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">LEGACY PORTRAIT</span>
                  <strong className="text-sky-300 text-sm">Pale Blue Dot</strong>
                  <span className="text-[10px] text-slate-400 block">1990 Earth lookback</span>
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
            <Disc3 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Quick Reference: Voyager 1 Interstellar Frontiers</span>
          </h3>
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 hidden sm:inline">
            Tap any frontier to inspect
          </span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible">
          {VOYAGER_FRONTIERS.map((f) => {
            const active = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setActiveId(f.id);
                  document.getElementById('voyager1-5-frontiers')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`shrink-0 w-[180px] sm:w-auto snap-start p-3 rounded-xl border text-left transition-all flex flex-col justify-between space-y-1.5 ${
                  active
                    ? 'border-amber-500 bg-amber-500/10 dark:bg-amber-500/15'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-amber-500/40'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="font-bold text-amber-700 dark:text-amber-300">{f.shortTitle}</span>
                  <Activity className="w-3 h-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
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
            <Compass className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>Sources: NASA / JPL-Caltech · Deep Space Network · Interstellar Mission (2026)</span>
          </span>
          <a
            href="https://science.nasa.gov/mission/voyager/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-700 dark:text-cyan-300 hover:underline font-semibold inline-flex items-center gap-1"
          >
            <Award className="w-3 h-3" />
            <span>Official NASA Voyager Archive →</span>
          </a>
        </div>
      </section>
    </div>
  );
};
