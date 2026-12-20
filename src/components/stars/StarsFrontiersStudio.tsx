import React, { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Compass,
  Disc,
  Flame,
  Orbit,
  Pause,
  Play,
  Radio,
  Sparkles,
  Sun,
  Waves,
  Zap,
} from 'lucide-react';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../SafeImage';
import { ScienceMediaBadge, type ScienceMediaKind } from '../ScienceMediaBadge';

interface StarFrontier {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  observatory: string;
  epochBadge: string;
  icon: React.ElementType;
  image: string;
  imageAlt: string;
  mediaKind: ScienceMediaKind;
  mediaCredit: string;
  sourceLabel: string;
  coreTheory: string;
  findings: string[];
  metrics: { label: string; value: string }[];
  animationLabel: string;
  animationCaption: string;
}

const STAR_FRONTIERS: StarFrontier[] = [
  {
    id: 'pop3-hebe',
    number: '01',
    shortLabel: 'Pop III ("Hebe")',
    title: 'Population III Stars Confirmed in Pristine Galaxy Hebe',
    observatory: 'JWST NIRSpec (Dec 2026)',
    epochBadge: '440 Myr Post-Big Bang · z ~ 10.6',
    icon: Sparkles,
    image: '/images/evolution/ch11-pop3-cosmic-dawn.jpg',
    imageAlt: 'Cluster of massive blue-white Population III stars illuminating primordial hydrogen-helium gas',
    mediaKind: "Artist's Concept",
    mediaCredit: 'Universe Facts / Hebe Pop III Synthesis',
    sourceLabel: 'JWST / A&A / MNRAS / ApJL',
    coreTheory:
      'Decades after first being theorized, Webb observations of the pristine galaxy Hebe (440 Myr post-Big Bang) revealed star clusters where at least 50% of stars are metal-free Population III giants exceeding 100 solar masses.',
    findings: [
      'Population III stars contain less than 0.0001% metals, forging elements heavier than hydrogen and helium only after rapid core collapse.',
      'Extreme ultraviolet luminosities confirm these first stars formed in bound clusters rather than solitary isolation.',
      'An independent 2026 study confirmed a He II emitter free of metal lines at z = 10.6, reinforcing primordial nucleosynthesis.',
    ],
    metrics: [
      { label: 'Mean Stellar Mass', value: '>100 M☉' },
      { label: 'Metal Fraction', value: '<0.0001%' },
      { label: 'Cluster Pop III', value: '>= 50%' },
    ],
    animationLabel: 'Primordial Cluster Ignition & Metal Seeding',
    animationCaption: 'The first stars seeded every heavier element that followed.',
  },
  {
    id: 'magnetic-braking',
    number: '02',
    shortLabel: 'Magnetic Braking',
    title: 'ALMA Detects Magnetic Braking Inside Protostar HH 111 VLA 1',
    observatory: 'ALMA C18O (J=2-1)',
    epochBadge: 'Orion · 160 au Disk / 6,000 au Envelope',
    icon: Radio,
    image: '/images/evolution/ch21-hl-tauri-alma.jpg',
    imageAlt: 'ALMA submillimeter continuum view of ringed protoplanetary accretion disk',
    mediaKind: 'Scientific Observation',
    mediaCredit: 'ALMA (ESO/NAOJ/NRAO) Protostellar Disk Analog',
    sourceLabel: 'ALMA Observatory',
    coreTheory:
      'Without torque extraction, conservation of angular momentum would spin collapsing envelopes fast enough to halt star birth. ALMA mapped a clear "rotation dip" in HH 111 VLA 1 where twisted magnetic lines slow infalling gas to ~95% at 600 au.',
    findings: [
      'Gas across the 5,200 to 160 au transition divides into outer infall slowing (~60% freefall), sharp angular-momentum braking, and inner Keplerian recovery.',
      'Quantitative velocity drops match magnetohydrodynamic (MHD) simulations of twisted poloidal field lines acting like magnetic rubber bands.',
    ],
    metrics: [
      { label: 'Rotation Dip (600 au)', value: '~95% v_cons' },
      { label: 'Disk Diameter Scale', value: '160 au' },
      { label: 'Envelope Span', value: '6,000 au' },
    ],
    animationLabel: 'Twisted Field-Line Angular Momentum Brake',
    animationCaption: 'Magnetic field lines twist and brake infalling gas so stars can grow.',
  },
  {
    id: 'm83-hmxb',
    number: '03',
    shortLabel: 'M83 Survivors',
    title: 'Half of M83 Supernova Remnants Hide Surviving Binary Companions',
    observatory: 'NASA Chandra X-Ray (14-Yr Baseline)',
    epochBadge: 'M83 · 15 Million Light-Years',
    icon: Zap,
    image: '/images/evolution/ch14-gw170817-kilonova.jpg',
    imageAlt: 'Compact binary remnant accreting matter from a surviving stellar companion',
    mediaKind: "Artist's Concept",
    mediaCredit: 'NASA / CXC Binary Remnant Context',
    sourceLabel: 'NASA Chandra X-Ray',
    coreTheory:
      'Fourteen years of Chandra monitoring across 22 supernova remnants in M83 uncovered dramatic X-ray variability in nearly half of century-old remnants—pointing to surviving massive stars feeding neutron stars or black holes as high-mass X-ray binaries (HMXBs).',
    findings: [
      'Only SN 1957D fits simple blast-wave collision with dense circumstellar gas; the remaining fluctuating sources signal accretion variability.',
      'Locating 20+ strong HMXB-remnant candidates inside a single spiral galaxy multiplies the known census of post-supernova binary survivors.',
    ],
    metrics: [
      { label: 'Chandra Baseline', value: '14 Years' },
      { label: 'Remnants Audited', value: '22 SNRs' },
      { label: 'HMXB Candidates', value: '~50% Variable' },
    ],
    animationLabel: 'Surviving Companion Mass Transfer onto Remnant',
    animationCaption: 'A surviving companion still feeds superheated X-ray bursts onto the remnant.',
  },
  {
    id: 'trappist-flares',
    number: '04',
    shortLabel: 'TRAPPIST-1 Flares',
    title: 'Red Dwarf Flares Strip Atmospheres — TRAPPIST-1 h Under Webb',
    observatory: 'JWST NIRSpec-PRISM',
    epochBadge: '2550 K Ultracool M Dwarf · 150-Day Cadence',
    icon: Flame,
    image: '/images/evolution/ch20-alpha-proxima-centauri.jpg',
    imageAlt: 'Red dwarf host star illuminating rocky exoplanet terrain under stellar radiation',
    mediaKind: "Artist's Concept",
    mediaCredit: 'ESO / M. Kornmesser (Red Dwarf Exoplanet Analog)',
    sourceLabel: 'JWST NIRSpec-PRISM',
    coreTheory:
      'Habitable-zone orbital distance means little without high-energy stability. Two JWST transits of TRAPPIST-1 h separated by 150 days captured a magnetic flare with quasiperiodic pulsations and ruled out clear low-mean-molecular-weight skies.',
    findings: [
      'Fully convective 2550 K red dwarfs sustain violent UV/X-ray flaring across billions of years, eroding unshielded planetary volatiles.',
      'Atmospheric retrievals exclude puffy H2/He-rich clear atmospheres up to ~1000x solar metallicity while leaving compact N2/CH4 Titan-like skies testable.',
    ],
    metrics: [
      { label: 'Host Star Temp', value: '2,550 K' },
      { label: 'Metallicity Limit', value: '~1,000x Solar' },
      { label: 'Transit Gap', value: '150 Days' },
    ],
    animationLabel: 'Ultraviolet Flare Impact & Atmospheric Escape',
    animationCaption: 'Active red dwarfs test whether close-in rocky worlds can keep air.',
  },
  {
    id: 'gaia-dr4-binaries',
    number: '05',
    shortLabel: 'Gaia 28M Binaries',
    title: 'Gaia DR4 Maps 28 Million Binary & Multiple Star Systems',
    observatory: 'ESA Gaia DR4 (Dec 2, 2026)',
    epochBadge: '66 Months All-Sky Astrometry',
    icon: Orbit,
    image: '/images/evolution/ch20-pleiades-wise.jpg',
    imageAlt: 'All-sky infrared star field resolved into binary and cluster stellar members',
    mediaKind: 'Scientific Observation',
    mediaCredit: 'NASA / JPL-Caltech / WISE Stellar Census Context',
    sourceLabel: 'ESA Gaia DR4',
    coreTheory:
      'Single stars like the Sun are the exception, not the rule. Released December 2, 2026 from 66 months of sky scanning, Gaia DR4 expands non-single star catalogs from 800,000 in DR3 to over 28 million pairs, triples, and quadruples.',
    findings: [
      'Includes 22.8M resolved binary pairs, 1.8M systems with measurable orbital drift, plus 5,000 accelerating and 2,000 "jerk" systems yielding dynamical masses.',
      'Astometric wobbles across nearly one million pairs expose unseen third and fourth stellar or substellar companions.',
    ],
    metrics: [
      { label: 'Non-Single Census', value: '28M+ Systems' },
      { label: 'Resolved Pairs', value: '22.8 Million' },
      { label: 'Curved/Jerk Pairs', value: '7,000 Mass-Solved' },
    ],
    animationLabel: 'Gaia Orbital Sweep & Unseen Companion Wobble',
    animationCaption: 'Most stars dance in bound binaries, triples, or quadruples.',
  },
  {
    id: 'early-supernovae',
    number: '06',
    shortLabel: 'Early SNe (z=3.2)',
    title: 'High-Redshift Core-Collapse Supernovae Glow Brighter & Denser',
    observatory: 'JWST COSMOS-Web',
    epochBadge: 'SN 2023aeaf · z = 3.195',
    icon: Activity,
    image: '/images/evolution/ch13-hypernova-jet.jpg',
    imageAlt: 'Luminous high-redshift stellar explosion beside its distant star-forming host galaxy',
    mediaKind: 'Scientific Observation',
    mediaCredit: 'NASA / ESA / JWST High-z Supernova Analog',
    sourceLabel: 'JWST COSMOS-Web',
    coreTheory:
      'JWST COSMOS-Web captured SN 2023aeaf at spectroscopic redshift z = 3.195 alongside dusty interacting progenitor SN 2026sqf—revealing early massive-star deaths encased in denser circumstellar shells.',
    findings: [
      'Photometry indicates a ~12 solar-mass Type II progenitor shedding ~0.5 M☉ of circumstellar gas inside a ~10^9 M☉ metal-poor galaxy (12+log(O/H) = 7.82).',
      'Dusty AGB-like precursor signatures prior to Type Ia-CSM SN 2026sqf trace violent common-envelope binary evolution.',
    ],
    metrics: [
      { label: 'Record SN Redshift', value: 'z = 3.195' },
      { label: 'Progenitor / CSM', value: '12 M☉ / 0.5 M☉' },
      { label: 'Gas Metallicity', value: '7.82 O/H' },
    ],
    animationLabel: 'High-z vs Local Core-Collapse Light Curve',
    animationCaption: 'Dense circumstellar cocoons boosted the light of early cosmic explosions.',
  },
  {
    id: 'young-sun-activity',
    number: '07',
    shortLabel: 'Young Sun Activity',
    title: 'The Violent Young Sun Shaped Planetary Atmospheres',
    observatory: 'eROSITA X-Ray + Solar Analogs',
    epochBadge: '4.5 Gyr Spin-Down & Hazard Zones',
    icon: Sun,
    image: '/images/evolution/era03-sun-sdo.jpg',
    imageAlt: 'NASA SDO extreme ultraviolet view of active solar magnetic regions and coronal loops',
    mediaKind: 'Real Photograph',
    mediaCredit: 'NASA / Solar Dynamics Observatory (AIA)',
    sourceLabel: 'NASA SDO / eROSITA',
    coreTheory:
      'Four and a half billion years ago, our Sun rotated rapidly and fired intense X-ray superflares. Comparing T Tauri spin-down, eROSITA X-ray hazard zones, and 9 variable habitable-zone stars (>100 ppm) reveals how early stellar wind sculpted Venus, Earth, and Mars.',
    findings: [
      'Late M dwarfs maintain rapid rotation and active dynamos for billions of years, prolonging atmospheric photoevaporation risk compared to Sun-like G stars.',
      '2026 T Tauri observations show fluctuating surface magnetic fields braking pre-main-sequence stellar spin.',
    ],
    metrics: [
      { label: 'Active HZ Stars', value: '9 (>100 ppm)' },
      { label: 'X-Ray Survey', value: 'eROSITA Zones' },
      { label: 'Solar Evolution', value: '4.5 Gyr Spin-Down' },
    ],
    animationLabel: '4.5-Billion-Year Flare Decay & Atmosphere Retention',
    animationCaption: 'Early solar turbulence sculpted planetary oceans and skies.',
  },
  {
    id: 'massive-star-jets',
    number: '08',
    shortLabel: 'Massive Star Jets',
    title: 'Protostellar Jets Throttle the Spin of Massive Stars',
    observatory: '3D MHD Radiation Models + ALMA',
    epochBadge: 'Unmagnetized OB Protostars',
    icon: Compass,
    image: '/images/evolution/ch15-l1527-protostar.jpg',
    imageAlt: 'JWST NIRCam image of protostar launching bipolar outflow cavities through infalling gas',
    mediaKind: 'Scientific Observation',
    mediaCredit: 'NASA, ESA, CSA, STScI / JWST L1527',
    sourceLabel: 'JWST / MHD Simulations',
    coreTheory:
      'Most massive O/B stars lack strong detectable surface fields, making classical low-mass magnetic disk braking insufficient. Magneto-centrifugally launched bipolar jets act as cosmic exhaust valves that carry off excess spin below break-up.',
    findings: [
      'Self-gravity and radiation-transport MHD simulations confirm protostellar jets remove angular momentum continuously during accretion.',
      'Variation in collimated jet power directly sets the diversity of rotation speeds measured when massive stars ignite on the main sequence.',
    ],
    metrics: [
      { label: 'Spin Control', value: 'Bipolar Jets' },
      { label: 'Launch Physics', value: 'Magneto-Centrifugal' },
      { label: 'Anchor Data', value: 'ALMA + MHD' },
    ],
    animationLabel: 'Interactive Jet Strength vs Protostar Rotation Throttle',
    animationCaption: 'The bipolar jet acts as the throttle setting how fast a massive star spins.',
  },
  {
    id: 'casa-dust-factory',
    number: '09',
    shortLabel: 'Cas A Dust Factory',
    title: 'Supernovae Forge Cosmic Dust Through Pre-Collapse Shell Mergers',
    observatory: 'JWST MIRI (Cassiopeia A)',
    epochBadge: '~350-Year-Old O-Rich Remnant',
    icon: Disc,
    image: '/images/evolution/ch14-cassiopeia-a.jpg',
    imageAlt: 'JWST MIRI mid-infrared view of Cassiopeia A supernova ejecta and Green Monster filament',
    mediaKind: 'Scientific Observation',
    mediaCredit: 'NASA, ESA, CSA, STScI / Milisavljevic (Purdue)',
    sourceLabel: 'NASA / JWST MIRI',
    coreTheory:
      'Webb MIRI maps of ~350-year-old Cassiopeia A resolve silica, pure carbon, and complex magnesium-silicate grains condensing inside reverse shocks—pointing to a violent C–O shell merger inside a ~13 M☉ progenitor just hours before detonation.',
    findings: [
      'Three resolved dust zones show chemically segregated mineral factories inside inward-moving reverse shocks.',
      'Webb’s "Green Monster" ejecta web proves magnesium silicates survive shock passage and seed future rocky worlds.',
    ],
    metrics: [
      { label: 'Remnant Age', value: '~350 Years' },
      { label: 'Progenitor Mass', value: '~13 M☉ Stripped' },
      { label: 'Interior Event', value: 'C–O Shell Merger' },
    ],
    animationLabel: 'C–O Shell Merger & Reverse-Shock Grain Condensation',
    animationCaption: 'Hours before collapse, stellar shells merged to forge future planetary dust.',
  },
  {
    id: 'gw250114-no-hair',
    number: '10',
    shortLabel: 'GW250114 No-Hair',
    title: 'GW250114 Tests General Relativity’s No-Hair Theorem with Two Ringdown Modes',
    observatory: 'LIGO–Virgo–KAGRA (Jan 14, 2025)',
    epochBadge: 'Network SNR 76 · 10^-2 GR Precision',
    icon: Waves,
    image: '/images/evolution/ch14-sgr1806-20-magnetar.jpg',
    imageAlt: 'Compact relativistic source field illustrating spacetime ringdown precision',
    mediaKind: 'Scientific Illustration',
    mediaCredit: 'Universe Facts / GW250114 QNM Telemetry Analog',
    sourceLabel: 'LVK Collaboration',
    coreTheory:
      'Einstein’s no-hair theorem dictates every black hole spacetime is uniquely fixed by mass and spin. At network SNR 76—three times louder than GW150914—GW250114 resolved two quasinormal ringdown modes, locking Kerr consistency to the 10^-2 level.',
    findings: [
      'Separating the newly isolated direct-wave pulse directly constrains horizon rotation frequency and surface gravity during merger recoil.',
      'Bayesian mode comparison finds zero statistically significant "hair" deviations between fundamental and damped overtone frequencies.',
    ],
    metrics: [
      { label: 'Network SNR', value: '76 (3x GW150914)' },
      { label: 'Measured QNMs', value: '2 Confident Modes' },
      { label: 'Kerr Precision', value: '10^-2 Level' },
    ],
    animationLabel: 'Dual-Mode Ringdown Waveform & Kerr Consistency',
    animationCaption: 'Two damped gravitational chimes confirm a hairless Kerr spacetime.',
  },
];

export const StarsFrontiersStudio: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animPlaying, setAnimPlaying] = useState(true);
  const [jetPower, setJetPower] = useState(65); // Frontier 08 interactive throttle
  const [solarAgeGyr, setSolarAgeGyr] = useState(0.5); // Frontier 07 interactive age (0.1 -> 4.6 Gyr)

  const active = STAR_FRONTIERS[activeIndex];
  const IconComp = active.icon;

  // Derived interactive telemetry for Frontier 07 & 08
  const flareRate = Math.max(8, Math.round(100 - ((solarAgeGyr - 0.1) / 4.5) * 90));
  const spinRatePct = Math.max(18, Math.round(98 - jetPower * 0.72));

  const renderAnimatedSimulation = () => {
    switch (active.id) {
      case 'pop3-hebe':
        return (
          <svg viewBox="0 0 360 120" className="w-full h-28" role="img" aria-label="Animated Population III star cluster collapse and supernova enrichment">
            <rect width="360" height="120" rx="10" fill="#030712" />
            <circle cx="95" cy="60" r="34" fill="#38bdf8" fillOpacity={animPlaying ? '0.16' : '0.24'}>
              {animPlaying && <animate attributeName="r" values="20;44;20" dur="3.6s" repeatCount="indefinite" />}
            </circle>
            <circle cx="95" cy="60" r="14" fill="#e0f2fe" />
            <circle cx="72" cy="46" r="7" fill="#7dd3fc" />
            <circle cx="116" cy="74" r="6" fill="#93c5fd" />
            <path d="M 145 60 L 205 60" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3">
              {animPlaying && <animate attributeName="stroke-dashoffset" values="14;0" dur="1.2s" repeatCount="indefinite" />}
            </path>
            <circle cx="245" cy="60" r="22" fill="none" stroke="#f59e0b" strokeWidth="2" strokeOpacity="0.8">
              {animPlaying && <animate attributeName="r" values="8;36;8" dur="3s" repeatCount="indefinite" />}
            </circle>
            <circle cx="245" cy="60" r="7" fill="#fde047" />
            <text x="16" y="20" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">&gt;100 M☉ · &lt;0.0001% Metals</text>
            <text x="210" y="106" fill="#fcd34d" fontSize="9.5" fontFamily="monospace">SN Seeding → Pop II</text>
          </svg>
        );
      case 'magnetic-braking':
        return (
          <svg viewBox="0 0 360 120" className="w-full h-28" role="img" aria-label="Animated twisted magnetic field lines slowing protostellar envelope rotation to 95 percent at 600 au">
            <rect width="360" height="120" rx="10" fill="#030712" />
            <ellipse cx="140" cy="60" rx="75" ry="22" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 4">
              {animPlaying && <animate attributeName="stroke-dashoffset" values="20;0" dur="2.2s" repeatCount="indefinite" />}
            </ellipse>
            <ellipse cx="140" cy="60" rx="42" ry="12" fill="#f59e0b" fillOpacity="0.28" stroke="#fbbf24" strokeWidth="1.5" />
            <circle cx="140" cy="60" r="8" fill="#fef08a" />
            <path d="M 110 14 Q 140 60 110 106 M 170 14 Q 140 60 170 106" fill="none" stroke="#60a5fa" strokeWidth="2">
              {animPlaying && <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />}
            </path>
            <text x="230" y="45" fill="#93c5fd" fontSize="10" fontFamily="monospace">v_rot at 600 au:</text>
            <text x="230" y="65" fill="#34d399" fontSize="14" fontFamily="monospace" fontWeight="bold">100% → ~95%</text>
            <text x="230" y="84" fill="#94a3b8" fontSize="9" fontFamily="monospace">MHD Magnetic Torque</text>
          </svg>
        );
      case 'm83-hmxb':
        return (
          <svg viewBox="0 0 360 120" className="w-full h-28" role="img" aria-label="Animated high-mass X-ray binary with surviving donor star streaming matter onto compact remnant">
            <rect width="360" height="120" rx="10" fill="#030712" />
            <circle cx="88" cy="60" r="22" fill="#38bdf8" />
            <path d="M 108 56 Q 148 44 178 60 Q 148 76 108 64 Z" fill="#a855f7" fillOpacity="0.55">
              {animPlaying && <animate attributeName="fill-opacity" values="0.25;0.85;0.25" dur="1.4s" repeatCount="indefinite" />}
            </path>
            <circle cx="182" cy="60" r="14" fill="none" stroke="#c084fc" strokeWidth="2" />
            <circle cx="182" cy="60" r="5" fill="#000000" stroke="#e9d5ff" strokeWidth="1.5" />
            <polyline points="225,84 242,46 258,76 276,28 294,72 312,38 335,66" fill="none" stroke="#e879f9" strokeWidth="2">
              {animPlaying && <animate attributeName="stroke-opacity" values="0.45;1;0.45" dur="1s" repeatCount="indefinite" />}
            </polyline>
            <text x="225" y="104" fill="#f0abfc" fontSize="9.5" fontFamily="monospace">Variable X-Ray Flux</text>
          </svg>
        );
      case 'trappist-flares':
        return (
          <svg viewBox="0 0 360 120" className="w-full h-28" role="img" aria-label="Animated M-dwarf UV flare hitting TRAPPIST-1 h atmosphere">
            <rect width="360" height="120" rx="10" fill="#030712" />
            <circle cx="60" cy="60" r="28" fill="#ef4444" />
            <path d="M 86 52 Q 160 36 226 56 L 226 64 Q 160 80 86 68 Z" fill="#fb923c" fillOpacity="0.55">
              {animPlaying && <animate attributeName="fill-opacity" values="0.2;0.9;0.2" dur="1.3s" repeatCount="indefinite" />}
            </path>
            <circle cx="242" cy="60" r="11" fill="#64748b" stroke="#93c5fd" strokeWidth="1.5" />
            <path d="M 255 48 Q 280 38 308 32 M 258 60 Q 285 60 315 58 M 255 72 Q 280 82 306 88" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 3">
              {animPlaying && <animate attributeName="stroke-dashoffset" values="12;0" dur="1s" repeatCount="indefinite" />}
            </path>
            <text x="14" y="108" fill="#fca5a5" fontSize="9.5" fontFamily="monospace">2,550 K Flare Storm</text>
            <text x="218" y="108" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">H2/He Eroded</text>
          </svg>
        );
      case 'gaia-dr4-binaries':
        return (
          <svg viewBox="0 0 360 120" className="w-full h-28" role="img" aria-label="Animated Gaia binary star orbit and unseen companion astrometric wobble">
            <rect width="360" height="120" rx="10" fill="#030712" />
            <ellipse cx="95" cy="60" rx="46" ry="26" fill="none" stroke="#38bdf8" strokeDasharray="4 3" />
            <circle cx="141" cy="60" r="7" fill="#fde047">
              {animPlaying && <animateMotion dur="4s" repeatCount="indefinite" path="M0,0 A46,26 0 1,0 -92,0 A46,26 0 1,0 0,0" />}
            </circle>
            <circle cx="95" cy="60" r="8" fill="#60a5fa" />
            <path d="M 185 65 Q 210 40 235 65 T 285 65 T 335 65" fill="none" stroke="#34d399" strokeWidth="2.2">
              {animPlaying && <animate attributeName="stroke-dasharray" values="6 3;10 2;6 3" dur="2s" repeatCount="indefinite" />}
            </path>
            <text x="186" y="34" fill="#6ee7b7" fontSize="10" fontFamily="monospace">28M+ Non-Single Stars</text>
            <text x="186" y="102" fill="#93c5fd" fontSize="9" fontFamily="monospace">~1M Wobble Triples</text>
          </svg>
        );
      case 'early-supernovae':
        return (
          <svg viewBox="0 0 360 120" className="w-full h-28" role="img" aria-label="Animated high-redshift supernova light curve boosted by dense circumstellar matter">
            <rect width="360" height="120" rx="10" fill="#030712" />
            <path d="M 30 96 Q 90 18 175 68 T 320 96" fill="none" stroke="#38bdf8" strokeWidth="2.5">
              {animPlaying && <animate attributeName="stroke-opacity" values="0.5;1;0.5" dur="1.8s" repeatCount="indefinite" />}
            </path>
            <path d="M 30 96 Q 95 54 175 84 T 320 96" fill="none" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 4" />
            <circle cx="98" cy="40" r="5" fill="#7dd3fc" />
            <text x="122" y="38" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">z = 3.195 + 0.5 M☉ CSM Boost</text>
            <text x="122" y="90" fill="#94a3b8" fontSize="9" fontFamily="monospace">Local Low-CSM Type II Baseline</text>
          </svg>
        );
      case 'young-sun-activity':
        return (
          <div className="space-y-2.5 bg-[#030712] rounded-xl p-3 border border-white/10">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-amber-300">Solar Age: {solarAgeGyr.toFixed(1)} Gyr</span>
              <span className="text-cyan-300">UV/X-Ray Hazard: {flareRate}%</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={4.6}
              step={0.1}
              value={solarAgeGyr}
              onChange={(e) => setSolarAgeGyr(parseFloat(e.target.value))}
              aria-label="Solar age in billions of years"
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${flareRate}%` }}
              />
            </div>
            <p className="text-[11px] font-mono text-slate-300">
              {solarAgeGyr < 1.2
                ? 'Hyperactive T Tauri / Young Sun phase: intense flare stripping threatens Mars & Venus volatiles.'
                : 'Mature Main Sequence: stable dynamo luminosity permits long-term terrestrial climate balance.'}
            </p>
          </div>
        );
      case 'massive-star-jets':
        return (
          <div className="space-y-2.5 bg-[#030712] rounded-xl p-3 border border-white/10">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-cyan-300">Protostellar Jet Power: {jetPower}%</span>
              <span className="text-amber-300">Residual Spin Rate: {spinRatePct}% v_crit</span>
            </div>
            <input
              type="range"
              min={15}
              max={95}
              step={5}
              value={jetPower}
              onChange={(e) => setJetPower(parseInt(e.target.value, 10))}
              aria-label="Protostellar jet outflow strength"
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-300">
              <span>Weak Jet → Near Breakup</span>
              <span className="text-emerald-300 font-bold">Balanced Star</span>
              <span>Strong Jet → Slow Spin</span>
            </div>
          </div>
        );
      case 'casa-dust-factory':
        return (
          <svg viewBox="0 0 360 120" className="w-full h-28" role="img" aria-label="Animated Cassiopeia A shell merger and reverse-shock dust condensation">
            <rect width="360" height="120" rx="10" fill="#030712" />
            <circle cx="80" cy="60" r="28" fill="none" stroke="#10b981" strokeWidth="3" />
            <circle cx="80" cy="60" r="18" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="5 3">
              {animPlaying && <animateTransform attributeName="transform" type="rotate" from="0 80 60" to="360 80 60" dur="5s" repeatCount="indefinite" />}
            </circle>
            <circle cx="80" cy="60" r="7" fill="#38bdf8" />
            <circle cx="240" cy="60" r="34" fill="none" stroke="#ec4899" strokeWidth="2" strokeDasharray="3 3" />
            <circle cx="228" cy="48" r="3" fill="#fcd34d" />
            <circle cx="256" cy="54" r="3" fill="#34d399" />
            <circle cx="244" cy="74" r="3" fill="#7dd3fc" />
            <text x="22" y="108" fill="#fbbf24" fontSize="9.5" fontFamily="monospace">C–O Shell Merger</text>
            <text x="195" y="108" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">SiO₂ / C / Mg-Silicates</text>
          </svg>
        );
      case 'gw250114-no-hair':
      default:
        return (
          <svg viewBox="0 0 360 120" className="w-full h-28" role="img" aria-label="Animated damped quasinormal mode ringdown waveform of GW250114">
            <rect width="360" height="120" rx="10" fill="#030712" />
            <line x1="20" y1="60" x2="340" y2="60" stroke="#1e293b" strokeWidth="1" />
            <path
              d="M 24 60 L 65 24 L 88 94 L 114 34 L 140 82 L 166 44 L 194 72 L 224 52 L 256 66 L 290 58 L 336 60"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.4"
            >
              {animPlaying && <animate attributeName="stroke-opacity" values="0.5;1;0.5" dur="1.4s" repeatCount="indefinite" />}
            </path>
            <text x="24" y="20" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">GW250114 Merger Ringdown (SNR 76)</text>
            <text x="176" y="104" fill="#34d399" fontSize="9.5" fontFamily="monospace">2 QNMs → Kerr No-Hair Checked (10⁻²)</text>
          </svg>
        );
    }
  };

  return (
    <section
      id="stars-2026-frontiers"
      className="rounded-2xl border border-slate-200 dark:border-amber-500/30 bg-white dark:bg-[#070d1b] p-4 sm:p-6 shadow-sm space-y-5"
    >
      {/* Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>2026 STELLAR ASTROPHYSICS · 10 BREAKTHROUGH FRONTIERS</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
            Interactive Stellar Frontiers &amp; Animated Physics Lab
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setAnimPlaying((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-slate-900 text-xs font-mono font-bold text-slate-800 dark:text-amber-300 hover:border-amber-500/50 self-start sm:self-auto cursor-pointer"
        >
          {animPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{animPlaying ? 'Pause Simulations' : 'Play Simulations'}</span>
        </button>
      </div>

      {/* Zero-Orphan 10-Tab Switcher */}
      <div
        role="tablist"
        aria-label="Stars 2026 Research Frontiers"
        className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 sm:grid sm:grid-cols-2 md:grid-cols-5 sm:overflow-visible sm:pb-0"
      >
        {STAR_FRONTIERS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          const ItemIcon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`snap-start shrink-0 sm:shrink min-w-[152px] sm:min-w-0 text-left px-3 py-2 rounded-xl border transition-all cursor-pointer flex items-center gap-2 ${
                isSelected
                  ? 'bg-sky-600 border-sky-500 text-white shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:border-sky-400/60'
              }`}
            >
              <ItemIcon
                className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-amber-600 dark:text-amber-400'}`}
              />
              <div className="min-w-0">
                <div
                  className={`text-[10px] font-mono font-bold ${
                    isSelected ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  PAGE {item.number}
                </div>
                <div className="text-xs font-bold truncate">{item.shortLabel}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Frontier Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Visual Card */}
        <div className="lg:col-span-5 flex flex-col rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-950">
          <div className="relative h-56 sm:h-64 lg:h-full lg:min-h-[310px] overflow-hidden">
            <SafeImage
              src={active.image}
              fallbackSrc={DEFAULT_COSMIC_FALLBACK}
              alt={active.imageAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            <div className="absolute top-3 left-3 rounded-full bg-slate-950/85">
              <ScienceMediaBadge kind={active.mediaKind} source={active.sourceLabel} />
            </div>
            <div className="absolute bottom-3 left-3 right-3 space-y-1">
              <span className="inline-block px-2 py-0.5 rounded bg-slate-950/85 text-[10px] font-mono font-bold text-amber-300 border border-amber-500/30">
                {active.epochBadge}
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

        {/* Animated Simulation + Scientific Evidence */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-700 dark:text-amber-400">
              <IconComp className="w-4 h-4 shrink-0" />
              <span>FRONTIER {active.number} OF 10</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white leading-snug">
              {active.title}
            </h3>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {active.coreTheory}
            </p>

            {/* Live Animation Box */}
            <div className="p-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-900/75 space-y-2">
              <div className="flex items-center justify-between gap-2 text-[10px] font-mono font-bold uppercase text-sky-700 dark:text-cyan-300">
                <span>LIVE SIMULATION · {active.animationLabel}</span>
              </div>
              {renderAnimatedSimulation()}
              <p className="text-[11px] font-mono text-slate-600 dark:text-slate-300 italic">
                “{active.animationCaption}”
              </p>
            </div>

            {/* Key Findings */}
            <ul className="space-y-1.5">
              {active.findings.map((point, idx) => (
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
                <div className="text-sm font-mono font-bold text-slate-900 dark:text-amber-300 mt-0.5">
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
