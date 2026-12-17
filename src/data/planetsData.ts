import type { Planet } from '../types';
import { PLANET_IMAGES } from './sources';

/**
 * Authoritative Solar System catalog covering the 8 official planets in heliocentric
 * order (Mercury -> Neptune) followed by the 5 IAU-recognized dwarf planets ordered
 * by mean orbital semi-major axis (Ceres -> Pluto -> Haumea -> Makemake -> Eris).
 *
 * Primary references:
 * - NASA Planetary Fact Sheets (NSSDC / GSFC): https://nssdc.gsfc.nasa.gov/planetary/factsheet/
 * - NASA Science Solar System & Dwarf Planets: https://science.nasa.gov/solar-system/planets/
 * - JPL Solar System Dynamics (SSD / SBDB): https://ssd.jpl.nasa.gov/
 * - International Astronomical Union (IAU / MPC): https://www.iau.org/
 */
export const planetsData: Planet[] = [
  // ── 1. MERCURY ──────────────────────────────────────────────────────────────
  {
    id: 'mercury',
    solarOrder: 1,
    name: 'Mercury',
    type: 'Terrestrial',
    subtitle: 'Smallest Planet & Innermost Heavily Cratered World',
    summary:
      'Mercury is the closest planet to the Sun and the smallest of the eight major planets. Lacking a dense heat-retaining atmosphere, its ancient silicate crust swings from +430°C on sunlit equatorial plains down to -180°C at night, while harboring water ice inside permanently shadowed polar craters.',
    image: PLANET_IMAGES.mercury.imageUrl,
    heroImage: PLANET_IMAGES.mercury.imageUrl,
    mediaKind: PLANET_IMAGES.mercury.mediaKind,
    mediaCredit: PLANET_IMAGES.mercury.credit,
    discoveryInfo: 'Observed from antiquity; first spacecraft flyby by Mariner 10 (1974), orbited by MESSENGER (2011–2015).',
    ringsInfo: 'No planetary ring system.',
    interiorConfidence: 'Gravity & Magnetic Models',
    physical: {
      diameter: '4,879 km',
      mass: '3.301 × 10²³ kg',
      gravity: '3.70 m/s²',
      averageTemp: '167°C mean (-180°C to +430°C)',
      surfaceArea: '74.8 million km²',
      density: '5.427 g/cm³',
      escapeVelocity: '4.25 km/s',
      radius: '2,439.7 km',
    },
    orbit: {
      distanceFromSun: '57.91 million km (0.39 AU)',
      orbitalPeriod: '87.97 Earth days',
      orbitalSpeed: '47.36 km/s',
      eccentricity: '0.2056',
      axialTilt: '0.034°',
      dayLength: '58.65 Earth days (sidereal)',
      solarDayLength: '175.94 Earth days (1 solar day = 2 Mercurian years)',
    },
    atmosphere: {
      composition: ['~42% Oxygen (exosphere)', '~29% Sodium', '~22% Hydrogen', '~6% Helium', '~0.5% Potassium'],
      pressure: '< 10⁻¹⁴ bar (Surface-bounded exosphere)',
      description:
        'Mercury possesses no true atmosphere; instead it has an ultra-tenuous surface-bounded exosphere fed by solar-wind sputtering and micrometeoroid vaporization.',
    },
    surface: {
      geology:
        'Ancient basaltic plains and impact basins traversed by global thrust-fault scarps (rupēs) formed as Mercury’s oversized metallic core cooled and contracted by ~7 km in radius.',
      features: ['Caloris Basin (~1,550 km wide)', 'Rembrandt Basin (715 km)', 'Discovery Rupes (650 km scarp)', 'Polar Permanently Shadowed Water-Ice Craters'],
    },
    compositionLayers: [
      {
        name: 'Silicate Crust',
        depth: '0 – 35 km (approx.)',
        description: 'Sulfur-rich, magnesium-bearing volcanic and impact-brecciated rocky outer shell mapped by MESSENGER X-ray/gamma spectrometers.',
        color: '#94a3b8',
      },
      {
        name: 'Thin Silicate Mantle',
        depth: '35 – 400 km (approx.)',
        description: 'Comparatively thin solid silicate layer (~400 km thick) enclosing Mercury’s disproportionately large metallic interior.',
        color: '#d97706',
      },
      {
        name: 'Liquid Outer Core + Solid Inner Core (Fe-Ni)',
        depth: '400 – 2,440 km (~85% of planetary radius)',
        description: 'Gravity and libration measurements from MESSENGER confirm a molten outer iron alloy shell over a solid inner core sustaining a weak (~1% Earth) dipole magnetic field.',
        color: '#facc15',
      },
    ],
    moonCount: 0,
    moonsUpdatedAt: 'Dec 2026',
    moons: [],
    notableMissions: ['Mariner 10', 'MESSENGER', 'BepiColombo (ESA/JAXA en route)'],
    verifiedFacts: [
      {
        fact: 'Mercury’s 3:2 spin-orbit resonance causes one solar day (sunrise to sunrise) to last 175.94 Earth days—twice as long as its 87.97-day orbital year.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/mercury/facts/' },
      },
      {
        fact: 'MESSENGER gravity and Earth-based radar spin measurements established that Mercury’s metallic core fills ~85% of its radius—the largest core-to-radius ratio of any terrestrial planet.',
        source: { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html' },
      },
      {
        fact: 'Because Mercury’s axial tilt is just 0.034°, deep polar crater floors never receive direct sunlight and preserve deposits of water ice and dark organic volatiles.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/mercury/' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/mercury/facts/', articleTitle: 'Mercury Facts — NASA Science' },
      { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html', articleTitle: 'NSSDC Mercury Fact Sheet' },
      { name: 'ESA', url: 'https://www.esa.int/Science_Exploration/Space_Science/BepiColombo', articleTitle: 'ESA BepiColombo Mission' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 2. VENUS ────────────────────────────────────────────────────────────────
  {
    id: 'venus',
    solarOrder: 2,
    name: 'Venus',
    type: 'Terrestrial',
    subtitle: 'Retrograde-Spinning Runaway Greenhouse World',
    summary:
      'Venus is nearly the size and mass of Earth, making it our closest structural twin—yet a crushing carbon-dioxide atmosphere traps heat at 464°C, hotter than Mercury, beneath opaque global decks of sulfuric-acid clouds.',
    image: PLANET_IMAGES.venus.imageUrl,
    heroImage: PLANET_IMAGES.venus.imageUrl,
    mediaKind: PLANET_IMAGES.venus.mediaKind,
    mediaCredit: PLANET_IMAGES.venus.credit,
    discoveryInfo: 'Observed since antiquity; first successful planetary landing achieved by Venera 7 (1970) and radar-mapped by Magellan (1990–1994).',
    ringsInfo: 'No planetary ring system.',
    interiorConfidence: 'Gravity & Magnetic Models',
    physical: {
      diameter: '12,104 km',
      mass: '4.867 × 10²⁴ kg',
      gravity: '8.87 m/s²',
      averageTemp: '464°C (737 K, uniform day/night)',
      surfaceArea: '460.2 million km²',
      density: '5.243 g/cm³',
      escapeVelocity: '10.36 km/s',
      radius: '6,051.8 km',
    },
    orbit: {
      distanceFromSun: '108.21 million km (0.72 AU)',
      orbitalPeriod: '224.70 Earth days',
      orbitalSpeed: '35.02 km/s',
      eccentricity: '0.0067 (most circular planetary orbit)',
      axialTilt: '177.36° (Retrograde)',
      dayLength: '243.02 Earth days (retrograde sidereal)',
      solarDayLength: '116.75 Earth days',
    },
    atmosphere: {
      composition: ['96.5% Carbon Dioxide (CO₂)', '3.5% Nitrogen (N₂)', '0.015% Sulfur Dioxide (SO₂)', 'Sulfuric acid aerosol clouds (~48–70 km altitude)'],
      pressure: '92 bar (9,200 kPa — equivalent to ~900 m Earth ocean depth)',
      description:
        'A super-rotating dense CO₂ envelope creates an extreme runaway greenhouse effect, while upper cloud layers circle Venus every ~4 Earth days at ~360 km/h.',
    },
    surface: {
      geology:
        'Radar mapping by NASA’s Magellan spacecraft shows ~80% volcanic basaltic plains, fractured highland continents (terra), shield volcanoes, and circular coronae—with archival Magellan radar re-analysis revealing recent volcanic vent deformation at Maat Mons.',
      features: ['Maxwell Montes (11 km above mean radius)', 'Maat Mons Volcano', 'Ishtar Terra & Aphrodite Terra', 'Baltis Vallis (~6,800 km lava channel)'],
    },
    compositionLayers: [
      {
        name: 'Basaltic Crust',
        depth: '0 – 30 km (estimated; lacks Earth-style global plate tectonics)',
        description: 'Rigid basaltic lithosphere heated from below, producing widespread volcanism and localized lithospheric recycling.',
        color: '#f59e0b',
      },
      {
        name: 'Rocky Silicate Mantle',
        depth: '30 – 2,900 km (modelled)',
        description: 'Convecting hot rocky mantle driving surface coronae, tesserae uplifts, and volcanic outgassing.',
        color: '#ea580c',
      },
      {
        name: 'Iron-Nickel Core (Modelled)',
        depth: '2,900 – 6,052 km (~3,100–3,200 km radius, estimated)',
        description: 'Likely at least partially liquid iron alloy; lacks an internally generated global dipole magnetic field due to slow rotation and weak core convection.',
        color: '#facc15',
      },
    ],
    moonCount: 0,
    moonsUpdatedAt: 'Dec 2026',
    moons: [],
    notableMissions: ['Venera 7 & 13', 'Magellan', 'Venus Express (ESA)', 'Akatsuki (JAXA)', 'VERITAS & DAVINCI (NASA planned)', 'EnVision (ESA planned)'],
    verifiedFacts: [
      {
        fact: 'Venus rotates clockwise (retrograde) around an axis tilted 177.36°, so the Sun rises in the west and sets in the east.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/venus/facts/' },
      },
      {
        fact: 'A sidereal rotation on Venus takes 243.02 Earth days—longer than its 224.70-day orbital year—while a solar day lasts 116.75 Earth days.',
        source: { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html' },
      },
      {
        fact: '2023 re-analysis of NASA Magellan synthetic-aperture radar imagery identified shape changes in a volcanic caldera near Maat Mons consistent with active eruption.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/venus/' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/venus/facts/', articleTitle: 'Venus Facts — NASA Science' },
      { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html', articleTitle: 'NSSDC Venus Fact Sheet' },
      { name: 'ESA', url: 'https://www.esa.int/Science_Exploration/Space_Science/Venus_Express', articleTitle: 'ESA Venus Express' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 3. EARTH ────────────────────────────────────────────────────────────────
  {
    id: 'earth',
    solarOrder: 3,
    name: 'Earth',
    type: 'Terrestrial',
    subtitle: 'Ocean-Covered Tectonic Planet & Biosphere',
    summary:
      'Earth is the third planet from the Sun, the densest major planet in the Solar System, and the only world confirmed to harbor liquid surface oceans at scale, active global plate tectonics, and a living biosphere.',
    image: PLANET_IMAGES.earth.imageUrl,
    heroImage: PLANET_IMAGES.earth.imageUrl,
    mediaKind: PLANET_IMAGES.earth.mediaKind,
    mediaCredit: PLANET_IMAGES.earth.credit,
    discoveryInfo: 'Direct in-situ geophysical, satellite, and seismic reference world; first full-disk color portrait captured by Apollo 17 (1972).',
    ringsInfo: 'No planetary ring system.',
    interiorConfidence: 'Direct / Seismic & Gravity',
    physical: {
      diameter: '12,742 km',
      mass: '5.972 × 10²⁴ kg',
      gravity: '9.807 m/s²',
      averageTemp: '15°C mean (-89°C polar min to +56°C arid max)',
      surfaceArea: '510.1 million km² (70.8% liquid ocean)',
      density: '5.514 g/cm³ (densest planet in Solar System)',
      escapeVelocity: '11.186 km/s',
      radius: '6,371 km',
    },
    orbit: {
      distanceFromSun: '149.60 million km (1.00 AU)',
      distanceFromEarth: '0 km (Reference)',
      orbitalPeriod: '365.256 Earth days',
      orbitalSpeed: '29.78 km/s',
      eccentricity: '0.0167',
      axialTilt: '23.44°',
      dayLength: '23h 56m 4s (sidereal)',
      solarDayLength: '24h 00m 00s (mean solar day)',
    },
    atmosphere: {
      composition: ['78.08% Nitrogen (N₂)', '20.95% Oxygen (O₂)', '0.93% Argon', '0.04% Carbon Dioxide (CO₂)', 'Variable Water Vapor (0–4%)'],
      pressure: '101.325 kPa (1.0 atm at sea level)',
      description:
        'A biologically Oxygen-enriched nitrogen atmosphere with a stratospheric ozone shield that attenuates ultraviolet radiation and regulates liquid surface water.',
    },
    surface: {
      geology:
        'Driven by mobile oceanic and continental tectonic plates cycling silicates and volatiles between the hydrosphere, crust, and convecting mantle.',
      features: ['Mariana Trench (~10,994 m depth)', 'Mid-Ocean Ridge System (>65,000 km)', 'Himalayan Orogenic Belt', 'Antarctic & Greenland Ice Sheets'],
    },
    compositionLayers: [
      {
        name: 'Crust (Continental & Oceanic)',
        depth: '0 – 70 km (oceanic ~7 km, continental ~35–70 km)',
        description: 'Rigid outer silicate shell confirmed by seismic refraction and crustal drilling.',
        color: '#38bdf8',
      },
      {
        name: 'Silicate Mantle',
        depth: '70 – 2,890 km (~84% of Earth’s volume)',
        description: 'Hot solid peridotite and high-pressure silicate mineral phases driving slow convective plate motion.',
        color: '#ea580c',
      },
      {
        name: 'Liquid Outer Core (Fe-Ni)',
        depth: '2,890 – 5,150 km',
        description: 'Electrically conducting liquid iron-nickel alloy whose convective geodynamo creates Earth’s protective magnetosphere.',
        color: '#f97316',
      },
      {
        name: 'Solid Inner Core (Fe-Ni)',
        depth: '5,150 – 6,371 km',
        description: 'Crystallized iron-nickel sphere discovered seismically (Inge Lehmann, 1936) under >330 GPa pressure.',
        color: '#facc15',
      },
    ],
    moonCount: 1,
    moonsUpdatedAt: 'Dec 2026',
    moons: ['Moon (Luna)'],
    notableMissions: ['Apollo Program', 'International Space Station', 'Landsat 9 (NASA/USGS)', 'Copernicus Sentinel Series (ESA)', 'DSCOVR / EPIC'],
    verifiedFacts: [
      {
        fact: 'Earth is the only known planet supporting sustained global plate tectonics and persistent liquid oceans across billions of years.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/earth/facts/' },
      },
      {
        fact: 'With a bulk density of 5.514 g/cm³, Earth is the densest major planet in the Solar System.',
        source: { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html' },
      },
      {
        fact: 'Tidal angular momentum exchange with the Moon lengthens Earth’s solar day by approximately 1.7 milliseconds per century.',
        source: { name: 'USGS', url: 'https://www.usgs.gov/' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/earth/facts/', articleTitle: 'Earth Facts — NASA Science' },
      { name: 'ESA', url: 'https://www.esa.int/Applications/Observing_the_Earth', articleTitle: 'ESA Observing the Earth' },
      { name: 'NOAA', url: 'https://www.noaa.gov/', articleTitle: 'NOAA Earth Observations' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 4. MARS ─────────────────────────────────────────────────────────────────
  {
    id: 'mars',
    solarOrder: 4,
    name: 'Mars',
    type: 'Terrestrial',
    subtitle: 'Iron-Oxide Desert Planet with Ancient Fluvial Terrain',
    summary:
      'Mars is the fourth planet from the Sun, colored rusty red by iron-oxide dust. Its thin carbon-dioxide atmosphere once coexisted with liquid river deltas and crater lakes billions of years ago, and today hosts the largest volcano and deepest canyon system in the planetary Solar System.',
    image: PLANET_IMAGES.mars.imageUrl,
    heroImage: PLANET_IMAGES.mars.imageUrl,
    mediaKind: PLANET_IMAGES.mars.mediaKind,
    mediaCredit: PLANET_IMAGES.mars.credit,
    discoveryInfo: 'Observed since antiquity; seismically probed directly by NASA’s InSight lander (2018–2022).',
    ringsInfo: 'No rings (tidal decay of Phobos may yield a temporary dust ring in ~30–50 million years).',
    interiorConfidence: 'Direct / Seismic & Gravity',
    physical: {
      diameter: '6,779 km',
      mass: '6.417 × 10²³ kg',
      gravity: '3.721 m/s²',
      averageTemp: '-63°C mean (-140°C polar winter to +20°C equatorial midday)',
      surfaceArea: '144.4 million km²',
      density: '3.933 g/cm³',
      escapeVelocity: '5.027 km/s',
      radius: '3,389.5 km',
    },
    orbit: {
      distanceFromSun: '227.94 million km (1.52 AU)',
      orbitalPeriod: '686.98 Earth days',
      orbitalSpeed: '24.07 km/s',
      eccentricity: '0.0934',
      axialTilt: '25.19°',
      dayLength: '24h 37m 22s (sidereal)',
      solarDayLength: '24h 39m 35s (1 Sol)',
    },
    atmosphere: {
      composition: ['95.32% Carbon Dioxide (CO₂)', '2.6% Nitrogen (N₂)', '1.9% Argon (Ar)', '0.16% Oxygen (O₂)'],
      pressure: '~0.61 kPa (<1% of Earth’s sea-level pressure)',
      description:
        'A cold, thin CO₂ envelope capable of supporting planet-encircling dust storms and seasonal CO₂ condensation onto polar ice caps.',
    },
    surface: {
      geology:
        'Sharp dichotomy between ancient cratered southern highlands and smoother northern lowlands, carved by giant outflow channels, Jezero Delta sediments, and volcanic shields.',
      features: ['Olympus Mons (~21.9 km summit height)', 'Valles Marineris (~4,000 km canyon)', 'Hellas Planitia (~2,300 km impact basin)', 'Jezero & Gale Crater Lakebeds'],
    },
    compositionLayers: [
      {
        name: 'Basaltic Crust',
        depth: '0 – 39–72 km (measured seismically by NASA InSight)',
        description: 'Rigid, non-plate-tectonic volcanic crust preserving ancient magnetic anomalies from an extinguished dynamo.',
        color: '#b91c1c',
      },
      {
        name: 'Silicate Mantle (plus Molten Basal Silicate Layer)',
        depth: '50 – 1,560 km',
        description: 'InSight marsquake seismic inversions revealed a largely solid mantle overlying a ~150 km dense molten silicate blanket around the core.',
        color: '#ea580c',
      },
      {
        name: 'Liquid Metallic Core (Fe-Ni-S-O)',
        depth: '1,560 – 3,390 km (~1,650–1,830 km radius)',
        description: 'Seismic shear-wave reflections confirm a fully liquid iron-nickel core enriched with light elements (sulfur, oxygen, carbon).',
        color: '#facc15',
      },
    ],
    moonCount: 2,
    moonsUpdatedAt: 'Dec 2026',
    moons: ['Phobos', 'Deimos'],
    notableMissions: ['Viking 1 & 2', 'Mars Reconnaissance Orbiter', 'Curiosity Rover', 'ISRO Mangalyaan (MOM)', 'InSight Lander', 'Perseverance & Ingenuity', 'Hope (UAE)'],
    verifiedFacts: [
      {
        fact: 'NASA’s InSight seismometer directly measured Mars’ liquid iron-alloy core (~1,650–1,830 km radius) and ~39–72 km crust via marsquakes.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/mars/facts/' },
      },
      {
        fact: 'ISRO’s Mars Orbiter Mission (Mangalyaan, 2013–2022) achieved Martian orbit on India’s first interplanetary attempt.',
        source: { name: 'ISRO', url: 'https://www.isro.gov.in/pslv-c25-mars-orbiter-mission.html' },
      },
      {
        fact: 'Perseverance’s MOXIE experiment converted Martian atmospheric CO₂ into breathable molecular oxygen 16 times across Jezero Crater.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/mars/' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/mars/facts/', articleTitle: 'Mars Facts — NASA Science' },
      { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html', articleTitle: 'NSSDC Mars Fact Sheet' },
      { name: 'ISRO', url: 'https://www.isro.gov.in/', articleTitle: 'ISRO Mars Missions' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 5. JUPITER ──────────────────────────────────────────────────────────────
  {
    id: 'jupiter',
    solarOrder: 5,
    name: 'Jupiter',
    type: 'Gas Giant',
    subtitle: 'Largest Planet & Magnetospheric Giant',
    summary:
      'Jupiter is the fifth planet from the Sun and contains more than twice the mass of all other Solar System planets combined. Its banded ammonia clouds host the anticyclonic Great Red Spot, while deep inside extreme pressure compresses hydrogen into an electrically conducting liquid metal.',
    image: PLANET_IMAGES.jupiter.imageUrl,
    heroImage: PLANET_IMAGES.jupiter.imageUrl,
    mediaKind: PLANET_IMAGES.jupiter.mediaKind,
    mediaCredit: PLANET_IMAGES.jupiter.credit,
    discoveryInfo: 'Observed since antiquity; Galilean moons Io, Europa, Ganymede, and Callisto resolved by Galileo Galilei in January 1610.',
    ringsInfo: 'Faint, tenuous dust ring system (Halo, Main, Amalthea Gossamer, and Thebe Gossamer rings, discovered 1979 by Voyager 1).',
    interiorConfidence: 'Gravity & Magnetic Models',
    physical: {
      diameter: '139,820 km (mean; equatorial 142,984 km at 1 bar)',
      mass: '1.898 × 10²⁷ kg',
      gravity: '24.79 m/s² (at 1-bar level)',
      averageTemp: '-110°C (at 1-bar cloud level)',
      density: '1.326 g/cm³',
      escapeVelocity: '59.5 km/s',
      radius: '69,911 km',
    },
    orbit: {
      distanceFromSun: '778.48 million km (5.20 AU)',
      orbitalPeriod: '11.86 Earth years',
      orbitalSpeed: '13.07 km/s',
      eccentricity: '0.0489',
      axialTilt: '3.13°',
      dayLength: '9h 55m 30s (System III rotation)',
    },
    atmosphere: {
      composition: ['89.8% Molecular Hydrogen (H₂)', '10.2% Helium (He)', 'Trace Methane, Ammonia, Water Vapor, Hydrogen Sulfide'],
      pressure: 'No solid surface; increases continuously past 1 bar (~10⁵ kPa to millions of bars)',
      description:
        'Counter-flowing zonal jet streams separate bright ammonia-ice zones from darker belts, hosting lightning storms and long-lived vortices like the Great Red Spot.',
    },
    surface: {
      geology:
        'Jupiter has no solid crust or solid surface; descending beneath its clouds compresses gas smoothly into supercritical liquid hydrogen and conductive metallic hydrogen.',
      features: ['Great Red Spot (~16,350 km wide anticyclone)', 'Polar Cyclone Polygons (Juno)', 'Subsurface Oceans on Europa & Ganymede', 'Volcanic Moon Io'],
    },
    compositionLayers: [
      {
        name: 'Molecular H₂ / He Atmosphere & Cloud Decks',
        depth: '0 – ~1,000–3,000 km',
        description: 'Gaseous hydrogen-helium envelope hosting stacked clouds of ammonia, ammonium hydrosulfide, and deep water vapor.',
        color: '#fdba74',
      },
      {
        name: 'Liquid Molecular & Metallic Hydrogen Envelope',
        depth: '~3,000 – 55,000 km (modelled)',
        description: 'At pressures above ~200 GPa, hydrogen ionizes into a liquid metal whose rapid rotation powers the strongest planetary magnetosphere in the Solar System.',
        color: '#60a5fa',
      },
      {
        name: 'Fuzzy / Dilute Heavy-Element Core (Inferred)',
        depth: 'Inner ~20–45% of radius (Juno gravity data)',
        description: 'Juno gravity harmonics indicate an extended, partially mixed "dilute core" of rocks, ices, and metallic hydrogen rather than a sharp solid boundary.',
        color: '#cbd5e1',
      },
    ],
    moonCount: 95,
    moonsUpdatedAt: 'Dec 2026 (95 officially recognized)',
    moons: ['Ganymede', 'Europa', 'Io', 'Callisto', 'Amalthea', 'Himalia'],
    notableMissions: ['Pioneer 10 & 11', 'Voyager 1 & 2', 'Galileo', 'Juno (active)', 'JUICE (ESA en route)', 'Europa Clipper (NASA en route)'],
    verifiedFacts: [
      {
        fact: 'NASA’s Juno mission showed that Jupiter’s magnetic field originates asymmetrically and that its core appears "fuzzy" or diluted outward into deep metallic hydrogen.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/jupiter/' },
      },
      {
        fact: 'Jupiter’s moon Ganymede (5,268 km) is larger than Mercury and is the only moon known to generate its own intrinsic magnetic field.',
        source: { name: 'ESA', url: 'https://www.esa.int/Science_Exploration/Space_Science/Juice' },
      },
      {
        fact: 'Rotating once every 9h 55m 30s, Jupiter has the shortest sidereal rotation period of any planet in the Solar System.',
        source: { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/jupiter/facts/', articleTitle: 'Jupiter Facts — NASA Science' },
      { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html', articleTitle: 'NSSDC Jupiter Fact Sheet' },
      { name: 'ESA', url: 'https://www.esa.int/Science_Exploration/Space_Science/Juice', articleTitle: 'ESA JUICE Mission' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 6. SATURN ───────────────────────────────────────────────────────────────
  {
    id: 'saturn',
    solarOrder: 6,
    name: 'Saturn',
    type: 'Gas Giant',
    subtitle: 'Ringed Gas Giant & Moon-System Powerhouse',
    summary:
      'Saturn is the sixth planet from the Sun and boasts the Solar System’s most spectacular icy ring system, spanning ~282,000 km while averaging just tens of meters thick. With a bulk density of 0.687 g/cm³, it is the only major planet less dense than liquid water.',
    image: PLANET_IMAGES.saturn.imageUrl,
    heroImage: PLANET_IMAGES.saturn.imageUrl,
    mediaKind: PLANET_IMAGES.saturn.mediaKind,
    mediaCredit: PLANET_IMAGES.saturn.credit,
    discoveryInfo: 'Observed since antiquity; rings resolved by Christiaan Huygens (1655) and explored intimately by Cassini–Huygens (2004–2017).',
    ringsInfo: 'Extensive water-ice (>99% pure ice) main rings D, C, B, Cassini Division, A, F, G, and E spanning ~282,000 km.',
    interiorConfidence: 'Gravity & Magnetic Models',
    physical: {
      diameter: '116,460 km (mean; equatorial 120,536 km at 1 bar)',
      mass: '5.683 × 10²⁶ kg',
      gravity: '10.44 m/s² (at 1-bar level)',
      averageTemp: '-140°C (at 1-bar cloud level)',
      density: '0.687 g/cm³ (less dense than water)',
      escapeVelocity: '35.5 km/s',
      radius: '58,232 km',
    },
    orbit: {
      distanceFromSun: '1.434 billion km (9.58 AU)',
      orbitalPeriod: '29.45 Earth years',
      orbitalSpeed: '9.68 km/s',
      eccentricity: '0.0565',
      axialTilt: '26.73°',
      dayLength: '10h 33m 38s (Cassini ring seismology)',
    },
    atmosphere: {
      composition: ['96.3% Molecular Hydrogen (H₂)', '3.25% Helium (He)', 'Trace Methane, Ammonia, Ethane'],
      pressure: 'No solid surface; 1-bar cloud top transitions continuously inward',
      description:
        'Subtle golden ammonia haze layers driven by ~1,800 km/h equatorial winds and a persistent 30,000-km hexagonal jet stream circling the north pole.',
    },
    surface: {
      geology:
        'No solid surface; hydrogen and helium compress smoothly into liquid molecular hydrogen, helium rain layers, and liquid metallic hydrogen deep within.',
      features: ['282,000 km Water-Ice Ring Plane', 'North Polar Hexagonal Jet Stream', 'Enceladus Cryovolcanic Geysers', 'Titan Hydrocarbon Seas'],
    },
    compositionLayers: [
      {
        name: 'Molecular H₂ / He Atmosphere',
        depth: '0 – ~2,000 km',
        description: 'Upper ammonia cloud decks and deep hydrogen-helium envelope sculpted by seasonal heating and equatorial super-winds.',
        color: '#fde047',
      },
      {
        name: 'Liquid Metallic Hydrogen & Helium Rain Zone',
        depth: '~20,000 – 45,000 km (modelled)',
        description: 'Liquid metallic hydrogen sustains an unusually axisymmetric magnetic field; helium precipitation releases extra infrared heat.',
        color: '#60a5fa',
      },
      {
        name: 'Diffuse Rock-Ice Core (Inferred from Ring Seismology)',
        depth: 'Inner ~60% diffuse core region (Cassini gravity/kronoseismology)',
        description: 'Ring-wave seismology during Cassini’s Grand Finale pointed to a diffuse, stably stratified rock-ice core extending tens of thousands of kilometers.',
        color: '#e2e8f0',
      },
    ],
    moonCount: 146,
    moonsUpdatedAt: 'Dec 2026 (146+ IAU confirmed)',
    moons: ['Titan', 'Enceladus', 'Mimas', 'Iapetus', 'Rhea', 'Dione', 'Tethys'],
    notableMissions: ['Pioneer 11', 'Voyager 1 & 2', 'Cassini–Huygens (ESA/NASA/ASI)'],
    verifiedFacts: [
      {
        fact: 'Saturn’s mean bulk density of 0.687 g/cm³ makes it the only planet in the Solar System less dense than liquid water (1.0 g/cm³).',
        source: { name: 'NASA', url: 'https://science.nasa.gov/saturn/facts/' },
      },
      {
        fact: 'Cassini analyzed waves inside Saturn’s rings ("ring seismology") to determine Saturn’s internal rotation period of 10h 33m 38s.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/mission/cassini/' },
      },
      {
        fact: 'Saturn’s moons Titan and Enceladus host liquid hydrocarbon lakes (Titan) and active water-vapor hydrothermal plumes (Enceladus).',
        source: { name: 'ESA', url: 'https://www.esa.int/Science_Exploration/Space_Science/Cassini-Huygens' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/saturn/facts/', articleTitle: 'Saturn Facts — NASA Science' },
      { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html', articleTitle: 'NSSDC Saturn Fact Sheet' },
      { name: 'ESA', url: 'https://www.esa.int/Science_Exploration/Space_Science/Cassini-Huygens', articleTitle: 'Cassini-Huygens Overview' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 7. URANUS ───────────────────────────────────────────────────────────────
  {
    id: 'uranus',
    solarOrder: 7,
    name: 'Uranus',
    type: 'Ice Giant',
    subtitle: 'Sideways-Tilted Cyan Ice Giant with Extreme Seasons',
    summary:
      'Uranus is the seventh planet from the Sun and the first planet discovered with a telescope (1781). Tilted 97.77° on its side—likely by an ancient planetary collision—each pole endures 42 continuous Earth years of sunlight followed by 42 years of polar darkness.',
    image: PLANET_IMAGES.uranus.imageUrl,
    heroImage: PLANET_IMAGES.uranus.imageUrl,
    mediaKind: PLANET_IMAGES.uranus.mediaKind,
    mediaCredit: PLANET_IMAGES.uranus.credit,
    discoveryInfo: 'Discovered March 13, 1781 by Sir William Herschel using a reflecting telescope from Bath, England.',
    ringsInfo: '13 narrow, faint, dark rings (including bright inner rings and outer mu/nu rings discovered via Voyager 2 & Hubble).',
    interiorConfidence: 'Gravity & Magnetic Models',
    physical: {
      diameter: '50,724 km',
      mass: '8.681 × 10²⁵ kg',
      gravity: '8.69 m/s² (at 1-bar level)',
      averageTemp: '-195°C (tropopause minimum -224°C — coldest planetary atmosphere)',
      density: '1.270 g/cm³',
      escapeVelocity: '21.3 km/s',
      radius: '25,362 km',
    },
    orbit: {
      distanceFromSun: '2.873 billion km (19.20 AU)',
      orbitalPeriod: '84.02 Earth years',
      orbitalSpeed: '6.80 km/s',
      eccentricity: '0.0472',
      axialTilt: '97.77° (Orbits sideways / technically retrograde)',
      dayLength: '17h 14m 24s (retrograde magnetic interior rotation)',
    },
    atmosphere: {
      composition: ['82.5% Hydrogen (H₂)', '15.2% Helium (He)', '2.3% Methane (CH₄)', 'Trace Hydrogen Sulfide (H₂S clouds)'],
      pressure: 'No solid surface; cold tropopause reaches 49 K (-224°C)',
      description:
        'Atmospheric methane absorbs red solar wavelengths and reflects blue-green cyan light. Hydrogen sulfide clouds were confirmed spectroscopically above deep ammonia/water layers.',
    },
    surface: {
      geology:
        'No solid surface; bulk mass sits in a hot, electrically conducting "icy mantle" of dense water, ammonia, and methane fluids.',
      features: ['97.77° Sideways Spin Axis', '13 Dark Narrow Rings', 'Off-Center Tilted Magnetosphere (59° tilt)', 'Miranda’s 20-km Verona Rupes Cliff'],
    },
    compositionLayers: [
      {
        name: 'Hydrogen-Helium-Methane Envelope',
        depth: 'Outer ~20% of radius (modelled)',
        description: 'Gaseous atmosphere and icy cloud decks creating Uranus’ pale cyan coloration.',
        color: '#22d3ee',
      },
      {
        name: 'Hot Water-Ammonia-Methane Superionic Mantle',
        depth: '~20% – 80% of radius (inferred model)',
        description: 'Dense, high-pressure fluid mixture ("planetary ices") whose off-axis convection generates a magnetic field tilted 59° from the spin axis.',
        color: '#0284c7',
      },
      {
        name: 'Silicate-Iron Core (Inferred — Unconstrained Mass)',
        depth: 'Central ~20% of radius (uncertain exact density)',
        description: 'Compact rocky/metallic core inferred from Voyager 2 gravitational moments, though exact boundary sharpness remains uncertain.',
        color: '#94a3b8',
      },
    ],
    moonCount: 28,
    moonsUpdatedAt: 'Dec 2026 (28 confirmed incl. S/2023 U1)',
    moons: ['Titania', 'Oberon', 'Umbriel', 'Ariel', 'Miranda'],
    notableMissions: ['Voyager 2 (1986 flyby — only spacecraft to visit)', 'JWST Infrared Ring & Polar Cyclone Imaging'],
    verifiedFacts: [
      {
        fact: 'With a minimum atmospheric temperature of -224°C (49 K), Uranus radiates almost no measurable excess internal heat compared with Neptune.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/uranus/facts/' },
      },
      {
        fact: 'Voyager 2 found Uranus’ magnetic field axis tilted ~59° relative to its rotational axis and offset from the planet’s center by one-third of its radius.',
        source: { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/uranus/facts/', articleTitle: 'Uranus Facts — NASA Science' },
      { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html', articleTitle: 'NSSDC Uranus Fact Sheet' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 8. NEPTUNE ──────────────────────────────────────────────────────────────
  {
    id: 'neptune',
    solarOrder: 8,
    name: 'Neptune',
    type: 'Ice Giant',
    subtitle: 'Wind-Swept Outer Ice Giant Predicted by Mathematics',
    summary:
      'Neptune is the eighth and farthest known major planet from the Sun. Discovered in 1846 through mathematical gravity predictions before ever being seen in a telescope, it hosts supersonic equatorial winds above 2,100 km/h and captures the cryogenic moon Triton.',
    image: PLANET_IMAGES.neptune.imageUrl,
    heroImage: PLANET_IMAGES.neptune.imageUrl,
    mediaKind: PLANET_IMAGES.neptune.mediaKind,
    mediaCredit: PLANET_IMAGES.neptune.credit,
    discoveryInfo: 'Mathematically predicted by Urbain Le Verrier & John Couch Adams; observed Sept 23, 1846 by Johann Gottfried Galle.',
    ringsInfo: '5 principal narrow dusty rings (Galle, Le Verrier, Lassell, Arago, Adams) with bright clumpy arcs in the Adams ring.',
    interiorConfidence: 'Gravity & Magnetic Models',
    physical: {
      diameter: '49,244 km',
      mass: '1.024 × 10²⁶ kg',
      gravity: '11.15 m/s² (at 1-bar level)',
      averageTemp: '-200°C (73 K at 1 bar)',
      density: '1.638 g/cm³ (densest giant planet)',
      escapeVelocity: '23.5 km/s',
      radius: '24,622 km',
    },
    orbit: {
      distanceFromSun: '4.495 billion km (30.05 AU)',
      orbitalPeriod: '164.79 Earth years',
      orbitalSpeed: '5.43 km/s',
      eccentricity: '0.0086',
      axialTilt: '28.32°',
      dayLength: '16h 6m 36s',
    },
    atmosphere: {
      composition: ['80% Hydrogen (H₂)', '19% Helium (He)', '1.5% Methane (CH₄)'],
      pressure: 'No solid surface; dynamic dark storm systems & methane cirrus clouds',
      description:
        'Radiating ~2.6 times more internal heat than it receives from the distant Sun fuels the fastest sustained planetary winds in the Solar System.',
    },
    surface: {
      geology:
        'No solid surface; deep supercritical fluid mantle of water, ammonia, and methane above a hot rocky core.',
      features: ['Supersonic Winds (>2,100 km/h)', 'Transient Dark Vortices', 'Retrograde Moon Triton’s Nitrogen Geysers', 'Clumpy Adams Ring Arcs'],
    },
    compositionLayers: [
      {
        name: 'Hydrogen-Helium-Methane Atmosphere',
        depth: 'Outer ~15–20% of radius (modelled)',
        description: 'High-altitude methane ice clouds casting visible shadows onto deeper azure cloud decks observed by Voyager 2.',
        color: '#3b82f6',
      },
      {
        name: 'Superionic Water-Ammonia-Methane Mantle',
        depth: '~20% – 80% of radius (inferred model)',
        description: 'Electrically conductive dense fluid where extreme pressure/temperature may dissociate methane into diamond precipitation.',
        color: '#1d4ed8',
      },
      {
        name: 'Rocky Iron-Nickel Core (Inferred — ~1.2 Earth Masses)',
        depth: 'Central ~20% of radius (uncertain exact stratification)',
        description: 'High bulk density (1.638 g/cm³) requires a substantial rocky-metallic interior compared with gas giants.',
        color: '#94a3b8',
      },
    ],
    moonCount: 16,
    moonsUpdatedAt: 'Dec 2026 (16 confirmed incl. S/2021 N1 & S/2002 N5)',
    moons: ['Triton', 'Proteus', 'Nereid', 'Larissa', 'Hippocamp'],
    notableMissions: ['Voyager 2 (1989 flyby — only spacecraft to visit)', 'Hubble & JWST Long-Term Atmospheric Monitoring'],
    verifiedFacts: [
      {
        fact: 'Neptune completed its first full 164.79-year solar orbit since its 1846 discovery in July 2011.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/neptune/facts/' },
      },
      {
        fact: 'Neptune’s largest moon Triton orbits backward (retrograde), strongly indicating it is a captured Kuiper Belt world.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/neptune/moons/triton/' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/neptune/facts/', articleTitle: 'Neptune Facts — NASA Science' },
      { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/neptunefact.html', articleTitle: 'NSSDC Neptune Fact Sheet' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 9. CERES (DWARF PLANET — MAIN ASTEROID BELT) ───────────────────────────
  {
    id: 'ceres',
    solarOrder: 9,
    name: 'Ceres',
    type: 'Dwarf Planet',
    subtitle: 'Dwarf Planet of the Main Asteroid Belt & Brine Deposits',
    summary:
      'Ceres is the smallest officially recognized dwarf planet and the only one orbiting inside the inner Solar System’s main Asteroid Belt between Mars and Jupiter. Explored in detail by NASA’s Dawn spacecraft (2015–2018), bright sodium-carbonate domes in Occator Crater point to recent cryo-brine activity.',
    image: PLANET_IMAGES.ceres.imageUrl,
    heroImage: PLANET_IMAGES.ceres.imageUrl,
    mediaKind: PLANET_IMAGES.ceres.mediaKind,
    mediaCredit: PLANET_IMAGES.ceres.credit,
    discoveryInfo: 'Discovered January 1, 1801 by Giuseppe Piazzi at Palermo Observatory; reclassified by the IAU as a dwarf planet in 2006.',
    ringsInfo: 'No ring system.',
    interiorConfidence: 'Gravity & Magnetic Models',
    physical: {
      diameter: '939.4 km (mean)',
      axialDimensions: '964.4 × 964.2 × 891.8 km (slightly oblate spheroid)',
      mass: '9.38 × 10²⁰ kg',
      gravity: '0.28 m/s²',
      averageTemp: '-105°C mean (sunlit equator peak ~-38°C)',
      density: '2.162 g/cm³',
      escapeVelocity: '0.51 km/s',
      radius: '469.7 km',
    },
    orbit: {
      distanceFromSun: '414.0 million km (2.77 AU — Main Asteroid Belt)',
      orbitalPeriod: '4.60 Earth years',
      orbitalSpeed: '17.90 km/s',
      eccentricity: '0.0758',
      axialTilt: '4.0°',
      dayLength: '9h 4m 27s',
    },
    atmosphere: {
      composition: ['Transient Water Vapor Exosphere'],
      pressure: 'Negligible (~microbars only in localized vapor plumes)',
      description:
        'Herschel Space Observatory and Dawn detected fleeting water-vapor outgassing around surface warm spots and impact exposures.',
    },
    surface: {
      geology:
        'Clay-rich phyllosilicates, carbonates, ammonium-bearing minerals, and water ice crust punctured by bright salt domes (Cerealia Facula) and the 4-km cryovolcanic dome Ahuna Mons.',
      features: ['Occator Crater & Cerealia Facula (bright sodium-carbonate salts)', 'Ahuna Mons (4 km ice-mud cryovolcano)', 'Kerwan Basin (284 km wide)'],
    },
    compositionLayers: [
      {
        name: 'Ice-Clay-Salt Crust',
        depth: '0 – ~40 km (Dawn gravity/topography)',
        description: 'Mechanically strong crust enriched (~30–40%) with water ice, hydrated clay minerals, and carbonate salts.',
        color: '#94a3b8',
      },
      {
        name: 'Brine-Enriched Mud / Hydrated Transition Zone',
        depth: '~40 – 100 km (modelled)',
        description: 'Gravity anomalies under Occator Crater indicate a deep brine reservoir persisting beneath the rocky-icy shell.',
        color: '#38bdf8',
      },
      {
        name: 'Hydrated Rocky Core (Inferred)',
        depth: '100 – 470 km',
        description: 'Porous hydrated silicate mineral interior (~75% of Ceres’ mass) inferred from Dawn moment-of-inertia measurements.',
        color: '#64748b',
      },
    ],
    moonCount: 0,
    moonsUpdatedAt: 'Dec 2026',
    moons: [],
    notableMissions: ['NASA Dawn Orbiter (2015–2018)'],
    verifiedFacts: [
      {
        fact: 'Containing roughly a third of the entire Asteroid Belt’s mass, Ceres is classified as a dwarf planet—not a major planet or ordinary asteroid.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/dwarf-planets/ceres/facts/' },
      },
      {
        fact: 'Dawn’s close-approach gravity data revealed bright sodium-carbonate deposits inside Occator Crater fed from a subsurface brine reservoir.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/mission/dawn/' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/dwarf-planets/ceres/', articleTitle: 'Ceres Overview — NASA Science' },
      { name: 'NASA', url: 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=1', articleTitle: 'JPL Small-Body Database: 1 Ceres' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 10. PLUTO (DWARF PLANET — KUIPER BELT) ──────────────────────────────────
  {
    id: 'pluto',
    solarOrder: 10,
    name: 'Pluto',
    type: 'Dwarf Planet',
    subtitle: 'Heart-Shaped Nitrogen Glacier Dwarf World of the Kuiper Belt',
    summary:
      'Pluto is the largest known dwarf planet by diameter (2,376.6 km) and orbits inside the Kuiper Belt beyond Neptune. NASA’s 2015 New Horizons flyby revealed actively convecting nitrogen-ice glaciers inside Tombaugh Regio, water-ice mountains, and haze layers in its thin atmosphere.',
    image: PLANET_IMAGES.pluto.imageUrl,
    heroImage: PLANET_IMAGES.pluto.imageUrl,
    mediaKind: PLANET_IMAGES.pluto.mediaKind,
    mediaCredit: PLANET_IMAGES.pluto.credit,
    discoveryInfo: 'Discovered February 18, 1930 by Clyde Tombaugh at Lowell Observatory; reclassified as a dwarf planet by IAU in 2006.',
    ringsInfo: 'No rings detected (searched down to sub-kilometer sensitivity by New Horizons).',
    interiorConfidence: 'Inferred Interior Model',
    physical: {
      diameter: '2,376.6 km',
      mass: '1.303 × 10²² kg',
      gravity: '0.62 m/s²',
      averageTemp: '-229°C (44 K)',
      density: '1.854 g/cm³',
      escapeVelocity: '1.21 km/s',
      radius: '1,188.3 km',
    },
    orbit: {
      distanceFromSun: '5.906 billion km (39.48 AU mean; 29.7–49.3 AU)',
      orbitalPeriod: '247.94 Earth years',
      orbitalSpeed: '4.74 km/s',
      eccentricity: '0.2488 (17.16° orbital inclination)',
      axialTilt: '122.53° (Retrograde)',
      dayLength: '153.29 hours (6.39 Earth days retrograde, tidally locked with Charon)',
    },
    atmosphere: {
      composition: ['~99% Nitrogen (N₂)', '~0.5% Methane (CH₄)', '~0.05% Carbon Monoxide (CO)', 'Photochemical Tholin Haze Layers'],
      pressure: '~1 Pa (~10 microbars — expands and partially freezes seasonally)',
      description:
        'A tenuous blue nitrogen atmosphere layered with 20+ concentric photochemical haze strata extending over 200 km above the icy surface.',
    },
    surface: {
      geology:
        'Bedrock of rigid water ice at 44 K supporting 3–5 km mountain ranges (Norgay & Tenzing Montes), surrounded by a ~1,000-km convecting glacier basin of solid nitrogen and carbon monoxide ice.',
      features: ['Sputnik Planitia (Western lobe of Tombaugh Regio heart)', 'Tenzing Montes (water-ice peaks up to ~6 km)', 'Cthulhu Macula (dark reddish tholins)'],
    },
    compositionLayers: [
      {
        name: 'Nitrogen, Methane & Water-Ice Crust',
        depth: '0 – ~250–300 km (modelled)',
        description: 'Rigid water-ice shell overlaid in basins by soft, flowing nitrogen and carbon monoxide glaciers.',
        color: '#e2e8f0',
      },
      {
        name: 'Subsurface Liquid Water-Ammonia Ocean (Inferred)',
        depth: '~250 – 350 km (inferred, unconfirmed)',
        description: 'Extensional tectonic faults and Sputnik Planitia’s mass anomaly strongly support a preserved subsurface liquid layer insulated by gas hydrates.',
        color: '#38bdf8',
      },
      {
        name: 'Silicate Rocky Core (Inferred — ~70% of diameter)',
        depth: '~350 – 1,188 km (~850 km radius)',
        description: 'Pluto’s ~1.854 g/cm³ density implies a large differentiated silicate core supplying slow radiogenic heat.',
        color: '#64748b',
      },
    ],
    moonCount: 5,
    moonsUpdatedAt: 'Dec 2026',
    moons: ['Charon (binary companion)', 'Styx', 'Nix', 'Kerberos', 'Hydra'],
    notableMissions: ['New Horizons (2015 flyby)'],
    verifiedFacts: [
      {
        fact: 'Pluto and Charon orbit a shared barycenter located in empty space outside Pluto itself, making them a true binary system.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/dwarf-planets/pluto/' },
      },
      {
        fact: 'Polygonal convection cells in Sputnik Planitia overturn solid nitrogen ice on ~500,000-year timescales, erasing impact craters.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/mission/new-horizons/' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/dwarf-planets/pluto/facts/', articleTitle: 'Pluto Facts — NASA Science' },
      { name: 'NASA', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/plutofact.html', articleTitle: 'NSSDC Pluto Fact Sheet' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 11. HAUMEA (DWARF PLANET — KUIPER BELT) ─────────────────────────────────
  {
    id: 'haumea',
    solarOrder: 11,
    name: 'Haumea',
    type: 'Dwarf Planet',
    subtitle: 'Ultra-Fast Spinning Triaxial Ellipsoid & Ringed Kuiper World',
    summary:
      'Haumea is a Kuiper Belt dwarf planet distorted into a dramatic football-like triaxial ellipsoid by its extreme 3.92-hour rotation—the fastest spin of any known large Solar System world. A 2017 stellar occultation also confirmed a dense, narrow ring orbiting Haumea.',
    image: PLANET_IMAGES.haumea.imageUrl,
    heroImage: PLANET_IMAGES.haumea.imageUrl,
    mediaKind: PLANET_IMAGES.haumea.mediaKind,
    mediaCredit: PLANET_IMAGES.haumea.credit,
    discoveryInfo: 'Observed in 2003/2004 (Ortiz et al. / Brown et al.); recognized as an IAU dwarf planet and named after the Hawaiian goddess of fertility in 2008.',
    ringsInfo: 'Confirmed narrow ring (~70 km wide at ~2,287 km orbital radius), discovered via stellar occultation in 2017.',
    interiorConfidence: 'Inferred Interior Model',
    physical: {
      diameter: '~1,560 km eq. (~2,100 × 1,680 × 1,074 km triaxial axes)',
      axialDimensions: '~2,100 × 1,680 × 1,074 km (non-spherical triaxial ellipsoid)',
      mass: '4.01 × 10²¹ kg (estimated from moon orbits)',
      gravity: '~0.40 m/s² (estimated; varies strongly between equator and poles)',
      averageTemp: '~-241°C (~32 K estimated)',
      density: '~2.0 g/cm³ (estimated from occultation volume)',
      escapeVelocity: '~0.81 km/s (estimated)',
      radius: '~780 km volume-equivalent',
    },
    orbit: {
      distanceFromSun: '6.452 billion km (43.13 AU mean)',
      orbitalPeriod: '283.8 Earth years',
      orbitalSpeed: '4.53 km/s',
      eccentricity: '0.195',
      axialTilt: '~126° (estimated from ring/moon orbital plane)',
      dayLength: '3h 55m (3.92 hours — rapid rotational flattening)',
    },
    atmosphere: {
      composition: ['None detected (upper limit <10 nanobars)'],
      pressure: 'No detectable atmosphere',
      description:
        'Stellar occultation observations detected no measurable atmosphere, consistent with volatile loss during an ancient collision that spun Haumea up and shed its collisional family.',
    },
    surface: {
      geology:
        'High-albedo crust (~0.5–0.7) covered almost entirely in bright crystalline water ice plus a dark reddish organic/mineral spot detected rotationally.',
      features: ['Triaxial Ellipsoid (~2:1 axis ratio)', '2,287-km Ring System (1:3 spin resonance)', 'Crystalline Water-Ice Shell & Red Spot'],
    },
    compositionLayers: [
      {
        name: 'Pure Crystalline Water-Ice Shell',
        depth: 'Thin outer ice veneer (inferred from spectroscopy)',
        description: 'Spectra show >90% pure crystalline water ice, likely renewed thermally or stripped down during an ancient giant impact.',
        color: '#e2e8f0',
      },
      {
        name: 'Silicate-Ice Transition Zone (Uncertain)',
        depth: 'Intermediate layers (unconstrained directly)',
        description: 'No spacecraft has visited Haumea; transition sharpness between outer ice and rocky core remains inferred from spin shape and density.',
        color: '#38bdf8',
      },
      {
        name: 'Dense Rocky Core (~2.0 g/cm³ bulk system density)',
        depth: 'Interior ~70–85% by mass (modelled)',
        description: 'Higher bulk density than typical comets indicates an asteroid-like rocky interior retaining only an icy outer mantle.',
        color: '#64748b',
      },
    ],
    moonCount: 2,
    moonsUpdatedAt: 'Dec 2026',
    moons: ['Hiʻiaka', 'Namaka'],
    notableMissions: ['None (studied via Hubble, Keck, Spitzer, and 2017 European occultation network)'],
    verifiedFacts: [
      {
        fact: 'Haumea spins once every 3.92 hours—nearly six times faster than Earth—stretching it into an elongated ellipsoid roughly 2,100 km across its long axis.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/dwarf-planets/haumea/' },
      },
      {
        fact: 'In 2017, stellar occultation astronomers discovered a narrow ring orbiting Haumea—the first ring system ever found around a Kuiper Belt dwarf planet.',
        source: { name: 'Peer-Reviewed Literature', url: 'https://www.nature.com/articles/nature24051' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/dwarf-planets/haumea/', articleTitle: 'Haumea Overview — NASA Science' },
      { name: 'NASA', url: 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=136108', articleTitle: 'JPL SBDB: 136108 Haumea' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 12. MAKEMAKE (DWARF PLANET — KUIPER BELT) ───────────────────────────────
  {
    id: 'makemake',
    solarOrder: 12,
    name: 'Makemake',
    type: 'Dwarf Planet',
    subtitle: 'Bright Methane-Coated Kuiper Belt Dwarf World',
    summary:
      'Makemake is the second-brightest Kuiper Belt object visible from Earth after Pluto. Orbiting ~45.8 AU from the Sun with a reddish methane- and ethane-frosted surface, it has one faint, dark companion moon nicknamed MK2 discovered by Hubble in 2015.',
    image: PLANET_IMAGES.makemake.imageUrl,
    heroImage: PLANET_IMAGES.makemake.imageUrl,
    mediaKind: PLANET_IMAGES.makemake.mediaKind,
    mediaCredit: PLANET_IMAGES.makemake.credit,
    discoveryInfo: 'Discovered March 31, 2005 by Michael E. Brown, Chad Trujillo, and David Rabinowitz at Palomar Observatory.',
    ringsInfo: 'No rings detected.',
    interiorConfidence: 'Inferred Interior Model',
    physical: {
      diameter: '~1,430 km (estimated via occultation: ~1,502 × 1,430 km)',
      mass: '~3.1 × 10²¹ kg (estimated; poorly constrained without full MK2 orbit)',
      gravity: '~0.50 m/s² (estimated)',
      averageTemp: '~-241°C (~32 K estimated; range ~-239°C to -243°C)',
      density: '~1.7–2.1 g/cm³ (estimated)',
      escapeVelocity: '~0.74 km/s (estimated)',
      radius: '~715 km (estimated)',
    },
    orbit: {
      distanceFromSun: '6.847 billion km (45.79 AU mean)',
      orbitalPeriod: '306.2 Earth years',
      orbitalSpeed: '4.42 km/s',
      eccentricity: '0.161',
      axialTilt: 'Unknown (pole orientation unconstrained)',
      dayLength: '22.83 hours (lightcurve rotation period)',
    },
    atmosphere: {
      composition: ['No global nitrogen atmosphere (upper limit ~4–12 nanobars); potential tenuous local methane outgassing'],
      pressure: 'Largely airless at 32 K (possible localized transient vapor)',
      description:
        'A 2011 stellar occultation showed Makemake lacks a global atmosphere like Pluto’s, though JWST infrared spectra suggest localized methane/volatile activity.',
    },
    surface: {
      geology:
        'High reflectivity (~0.77–0.81 albedo) covered in large pellets of frozen methane and ethane stained reddish-brown by solar-irradiated tholins.',
      features: ['Methane & Ethane Frosted Plains', 'Photochemical Reddish Tholin Tint', 'Faint Moon MK2 (~175 km dark companion)'],
    },
    compositionLayers: [
      {
        name: 'Methane, Ethane & Tholin Ice Surface Layer',
        depth: 'Thin spectroscopic surface crust (inferred)',
        description: 'Dominated by methane and ethane ices rather than abundant nitrogen ice seen on Pluto and Triton.',
        color: '#fb923c',
      },
      {
        name: 'Water-Ice Mantle (Inferred Model)',
        depth: 'Intermediate icy shell (unconfirmed directly)',
        description: 'No spacecraft has visited Makemake; interior differentiation is modeled by analogy with similarly sized Kuiper worlds.',
        color: '#38bdf8',
      },
      {
        name: 'Silicate Rocky Interior (Estimated)',
        depth: 'Central core (mass remains uncertain within ~30%)',
        description: 'A rocky core likely comprises a substantial mass fraction, though exact bulk density awaits tighter MK2 orbital tracking.',
        color: '#64748b',
      },
    ],
    moonCount: 1,
    moonsUpdatedAt: 'Dec 2026',
    moons: ['S/2015 (136472) 1 (MK2)'],
    notableMissions: ['None (studied via Hubble Space Telescope, JWST, and 2011 stellar occultation)'],
    verifiedFacts: [
      {
        fact: 'Makemake’s visual brightness comes from high reflectivity (~80% albedo), even though its low surface temperature freezes out any global atmosphere.',
        source: { name: 'ESO', url: 'https://www.eso.org/public/news/eso1246/' },
      },
      {
        fact: 'NASA’s Hubble Space Telescope discovered Makemake’s small, dark moon MK2 in 2015 orbiting roughly 21,000 km away.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/dwarf-planets/makemake/' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/dwarf-planets/makemake/', articleTitle: 'Makemake Overview — NASA Science' },
      { name: 'ESO', url: 'https://www.eso.org/public/news/eso1246/', articleTitle: 'ESO Press Release eso1246' },
      { name: 'NASA', url: 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=136472', articleTitle: 'JPL SBDB: 136472 Makemake' },
    ],
    lastUpdated: '2026-12-17',
  },

  // ── 13. ERIS (DWARF PLANET — SCATTERED DISC) ────────────────────────────────
  {
    id: 'eris',
    solarOrder: 13,
    name: 'Eris',
    type: 'Dwarf Planet',
    subtitle: 'Most Massive Dwarf Planet & Catalyst for IAU Classification',
    summary:
      'Eris orbits far beyond the main Kuiper Belt in the distant Scattered Disc. Nearly identical in diameter to Pluto (~2,326 km) yet ~27% more massive due to a higher rock fraction, its 2005 discovery prompted the International Astronomical Union to establish the dwarf planet category.',
    image: PLANET_IMAGES.eris.imageUrl,
    heroImage: PLANET_IMAGES.eris.imageUrl,
    mediaKind: PLANET_IMAGES.eris.mediaKind,
    mediaCredit: PLANET_IMAGES.eris.credit,
    discoveryInfo: 'Discovered January 5, 2005 by Michael E. Brown, Chad Trujillo, and David Rabinowitz; mass pinned via Dysnomia orbit.',
    ringsInfo: 'No rings detected.',
    interiorConfidence: 'Inferred Interior Model',
    physical: {
      diameter: '2,326 ± 12 km (2010 stellar occultation)',
      mass: '1.646 × 10²² kg (~27% more massive than Pluto)',
      gravity: '0.82 m/s²',
      averageTemp: '~-243°C (30 K near aphelion; range ~-217°C to -253°C)',
      density: '2.43 g/cm³',
      escapeVelocity: '1.38 km/s',
      radius: '1,163 km',
    },
    orbit: {
      distanceFromSun: '10.13 billion km (67.67 AU mean; 38.3–97.5 AU range)',
      orbitalPeriod: '559 Earth years',
      orbitalSpeed: '3.43 km/s',
      eccentricity: '0.436 (44.04° inclined scattered-disc orbit)',
      axialTilt: '~78° (estimated from Dysnomia’s orbital plane; uncertain)',
      dayLength: '~15.79 Earth days (tidally synchronized with Dysnomia, 2023 observation)',
    },
    atmosphere: {
      composition: ['Frozen Nitrogen & Methane Surface Layer (no global gas atmosphere at aphelion)'],
      pressure: '< 1 nanobar at ~96 AU (collapses onto surface far from the Sun)',
      description:
        'At ~96 AU near aphelion, Eris’ surface is so cold (~30 K) that nitrogen and methane freeze solid into one of the most reflective surfaces known (~96% albedo).',
    },
    surface: {
      geology:
        'Mirror-bright frost (~96% reflectivity) of frozen nitrogen and methane, comparable to fresh Earth snow, overlying a thick water-ice lithosphere.',
      features: ['Ultra-Bright Reflective Nitrogen Frost (~0.96 Albedo)', 'Dysnomia (~700 km tidally locked moon)', '44° Tilted Scattered-Disc Orbit'],
    },
    compositionLayers: [
      {
        name: 'Bright Nitrogen & Methane Frost Layer',
        depth: 'Thin condensed volatile frost + ice crust',
        description: 'Occultation & spectroscopy reveal an ultra-reflective icy skin that likely vaporizes partially near its 38 AU perihelion.',
        color: '#f1f5f9',
      },
      {
        name: 'Water-Ice Mantle (~150–250 km estimated)',
        depth: 'Outer icy mantle inferred from density & thermal modeling',
        description: '2023 tidal dissipation studies (Dysnomia synchronization) point to a warm/convecting icy shell separating crust and rock.',
        color: '#38bdf8',
      },
      {
        name: 'Dense Silicate-Metal Core (~2.43 g/cm³ system density)',
        depth: 'Central rocky core (~85% rock by mass)',
        description: 'Mass from Dysnomia’s orbit combined with occultation diameter indicates a rock-rich interior denser than Pluto or Ceres.',
        color: '#64748b',
      },
    ],
    moonCount: 1,
    moonsUpdatedAt: 'Dec 2026',
    moons: ['Dysnomia'],
    notableMissions: ['None (studied via Keck, Hubble, JWST, ALMA, and 2010 stellar occultation)'],
    verifiedFacts: [
      {
        fact: 'Discovering Eris in 2005 with more mass than Pluto directly led the International Astronomical Union to define "planet" and "dwarf planet" in 2006.',
        source: { name: 'NASA', url: 'https://science.nasa.gov/dwarf-planets/eris/' },
      },
      {
        fact: 'A 2010 stellar occultation pinned Eris’ diameter at 2,326 ± 12 km with an astonishingly bright surface albedo (~96%), matching fresh snow.',
        source: { name: 'ESO', url: 'https://www.eso.org/public/news/eso1142/' },
      },
    ],
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/dwarf-planets/eris/', articleTitle: 'Eris Overview — NASA Science' },
      { name: 'ESO', url: 'https://www.eso.org/public/news/eso1142/', articleTitle: 'ESO Stellar Occultation of Eris' },
      { name: 'NASA', url: 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=136199', articleTitle: 'JPL SBDB: 136199 Eris' },
    ],
    lastUpdated: '2026-12-17',
  },
];
