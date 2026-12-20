import type { SpaceMission, ExtendedMission } from '../types';

export const EXTENDED_MISSIONS_DATA: ExtendedMission[] = [
  {
    id: 'james-webb',
    name: 'James Webb Space Telescope (JWST)',
    agency: 'NASA',
    partnerAgencies: ['ESA', 'CSA'],
    launchDate: '25 Dec 2021',
    destination: 'Sun-Earth L2 Lagrange Point (1.5M km)',
    status: 'Active',
    missionType: 'Space Telescope',
    distance: '1.5 Million km',
    duration: '20+ Years (Planned)',
    rocket: 'Ariane 5 (VA256)',
    description: 'The premier space science observatory in the world. Equipped with a 6.5-meter beryllium primary mirror and infrared detectors to study early stars, galaxies, and exoplanet atmospheres.',
    majorDiscoveries: [
      'Imaged earliest distant galaxies formed just 280 million years after the Big Bang (MoM-z14)',
      'Detected water vapor, methane, and CO2 in exoplanet atmospheres like WASP-96b and K2-18b',
      'Measured asymmetric morning mineral clouds vs clear hot evening water-vapor limbs on hot Jupiter WASP-94A b (~450 K contrast)',
      'Unprecedented infrared views of Carina, Southern Ring, and Pillars of Creation nebulae'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/James_Webb_Space_Telescope_Mirror_37.jpg/1024px-James_Webb_Space_Telescope_Mirror_37.jpg',
    imageType: 'REAL IMAGE',
    imageCredit: 'NASA / Chris Gunn',
    sourceUrl: 'https://webbtelescope.org/',
    lastVerified: '29 Aug 2026',
    dna: {
      riskLevel: 'CRITICAL (344 single-point failures)',
      scienceScore: 10,
      discoveriesCount: 450,
      dataAvailable: true
    }
  },
  {
    id: 'chandrayaan-3',
    name: 'Chandrayaan-3',
    agency: 'ISRO',
    launchDate: '14 July 2023',
    destination: 'Lunar South Pole (70°S Latitude - Shiv Shakti Point)',
    status: 'Completed',
    missionType: 'Lunar Lander & Rover',
    distance: '384,400 km',
    duration: '14 Lunar Days (Active ops complete)',
    rocket: 'LVM3-M4',
    description: 'ISRO’s historic lunar mission that made India the first nation in human history to soft-land near the lunar south pole and the 4th nation to soft-land on the Moon.',
    majorDiscoveries: [
      'In-situ elemental composition confirmation of sulfur (S), iron (Fe), and titanium (Ti) via LIBS',
      'First direct thermal conductivity profile measurement of topsoil near south pole via ChaSTE',
      'RAMBHA-LP measured dense energized polar plasma (380–600 e⁻/cm³, 3,000–8,000 K), earning the 2026 AIAA Goddard Astronautics Award',
      'Successful hop experiment of Vikram lander proving lunar sample return launch capability'
    ],
    image: '/images/missions/chandrayaan-3.webp',
    imageType: 'REAL IMAGE',
    imageCredit: 'ISRO / Pragyan Rover Camera',
    sourceUrl: 'https://www.isro.gov.in/Chandrayaan3_New.html',
    lastVerified: '29 Aug 2026',
    dna: {
      riskLevel: 'HIGH (Autonomous South Pole Descent)',
      scienceScore: 9,
      discoveriesCount: 35,
      dataAvailable: true
    }
  },
  {
    id: 'aditya-l1',
    name: 'Aditya-L1',
    agency: 'ISRO',
    launchDate: '2 Sept 2023',
    destination: 'Sun-Earth Lagrange Point 1 (L1)',
    status: 'Active',
    missionType: 'Solar Observatory',
    distance: '1.5 Million km',
    duration: '5+ Years (Operating)',
    rocket: 'PSLV-C57',
    description: 'India’s flagship halo-orbit solar observatory at L1 studying asymmetric CME expansion, coronal magnetic reconnection heating, ICME particle regimes, and broadband flare spectroscopy.',
    majorDiscoveries: [
      'Revealed asymmetric lateral CME expansion via VELC 530.3 nm Fe XIV Doppler spectroscopy',
      'Quantified that magnetic reconnection supplies ~93% of coronal energy against CME losses',
      'Classified 10 ASPEX/STEPS ICME shocks into dispersed, dispersionless, and mixed regimes',
      'SoLEXS & HEL1OS logged 10,000+ flares at >95% duty cycle & resolved confined 22 MK X2.0 flares'
    ],
    image: '/images/missions/aditya-l1-observatory.jpg',
    imageType: 'ARTIST CONCEPT',
    imageCredit: 'ISRO / L1 Halo Synthesis',
    sourceUrl: 'https://www.isro.gov.in/Aditya_L1.html',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'MODERATE',
      scienceScore: 9,
      discoveriesCount: 38,
      dataAvailable: true
    }
  },
  {
    id: 'perseverance-rover',
    name: 'Perseverance Rover & Ingenuity',
    agency: 'NASA',
    launchDate: '30 July 2020',
    destination: 'Jezero Crater, Mars',
    status: 'Active',
    missionType: 'Martian Rover & Helicopter',
    distance: '225 Million km',
    duration: 'Extended Through 2028+',
    rocket: 'Atlas V 541',
    description: 'Autonomous Mars astrobiology laboratory exploring Jezero Crater’s volcanic basement, ancient Neretva Vallis mudstones, and crater rim spherules—setting a 45.22+ km driving record.',
    majorDiscoveries: [
      'Mapped “leopard spots” (vivianite & greigite) with organic carbon in Cheyava Falls mudstone',
      'Surpassed Opportunity’s off-world record at 45.22+ km on Sol 2006 (Oct 2026) via AutoNav',
      'Ingenuity executed 72 historic powered flights and MOXIE generated breathable oxygen on Mars',
      'Extracted & sealed 24+ pristine core samples including Sapphire Canyon for Mars Sample Return'
    ],
    image: '/images/missions/perseverance-jezero-rim.jpg',
    imageType: 'ARTIST CONCEPT',
    imageCredit: 'NASA / JPL-Caltech Synthesis',
    sourceUrl: 'https://mars.nasa.gov/mars2020/',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'HIGH (Sky Crane Landing)',
      scienceScore: 10,
      discoveriesCount: 120,
      dataAvailable: true
    }
  },
  {
    id: 'voyager-1',
    name: 'Voyager 1 & 2',
    agency: 'NASA',
    launchDate: '5 Sept 1977',
    destination: 'Interstellar Space',
    status: 'Active',
    missionType: 'Interstellar Probe',
    distance: '25.9 Billion km',
    duration: '49+ Years (Operating)',
    rocket: 'Titan IIIE / Centaur',
    description: 'Humanity’s farthest operating interstellar explorer. Voyager 1 crossed the heliopause in 2012 and reached one full light-day (25.9 billion km) from Earth on November 18, 2026.',
    majorDiscoveries: [
      'Crossed 1 Light-Day (25.9 billion km / ~173 AU Earth distance) on Nov 18, 2026 (~24-hr one-way signal)',
      'First close-up reconnaissance of Jupiter, Saturn, Uranus, and Neptune alongside active volcanism on Io',
      'Measured 5+ yr GMIR solar pressure persistence & persistent PWS plasma wave hum past the heliopause',
      'Carries the 55-language Golden Record curated to remain readable for 1+ billion years across the Milky Way'
    ],
    image: '/images/planets/neptune.webp',
    imageType: 'REAL IMAGE',
    imageCredit: 'NASA / JPL Voyager Archive',
    sourceUrl: 'https://voyager.jpl.nasa.gov/',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'HIGH (Interstellar Environment)',
      scienceScore: 10,
      discoveriesCount: 300,
      dataAvailable: true
    }
  },
  {
    id: 'mangalyaan',
    name: 'Mars Orbiter Mission (Mangalyaan)',
    agency: 'ISRO',
    launchDate: '5 Nov 2013',
    destination: 'Mars Orbit',
    status: 'Completed',
    missionType: 'Martian Orbiter',
    distance: '225 Million km',
    duration: '8 Years (Completed)',
    rocket: 'PSLV-C25',
    description: 'ISRO’s maiden interplanetary mission. Made India the first Asian nation to reach Mars orbit and the first nation in the world to do so on its very first attempt.',
    majorDiscoveries: [
      'Mapped full-disk Martian surface ice/cloud dynamics and seasonal dust storm patterns',
      'Captured spectacular full-globe high-resolution photographs of Mars and moon Deimos'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Mars_Orbiter_Mission_spacecraft_model.jpg/1024px-Mars_Orbiter_Mission_spacecraft_model.jpg',
    imageType: 'REAL IMAGE',
    imageCredit: 'ISRO / Mars Colour Camera (MCC)',
    sourceUrl: 'https://www.isro.gov.in/ISRO_EN/MOM.html',
    lastVerified: '29 Aug 2026',
    dna: {
      riskLevel: 'HIGH',
      scienceScore: 9,
      discoveriesCount: 40,
      dataAvailable: true
    }
  },
  {
    id: 'euclid',
    name: 'Euclid Space Telescope',
    agency: 'ESA',
    partnerAgencies: ['NASA'],
    launchDate: '1 July 2023',
    destination: 'Sun-Earth L2 Lagrange Point',
    status: 'Active',
    missionType: 'Cosmology Space Telescope',
    distance: '1.5 Million km',
    duration: '6 Years',
    rocket: 'Falcon 9',
    description: 'ESA cosmological space mission mapping the geometry of the Dark Universe by measuring weak gravitational lensing and galaxy clustering across 10 billion light-years.',
    majorDiscoveries: [
      'Released first 208-gigapixel cosmic atlas mosaic capturing 14 million galaxies',
      'Discovered millions of orphan stars drifting between galaxy clusters'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Euclid_spacecraft_model.jpg/1024px-Euclid_spacecraft_model.jpg',
    imageType: 'REAL IMAGE',
    imageCredit: 'ESA / Thales Alenia Space',
    sourceUrl: 'https://www.esa.int/Science_Technology/Space_Science/Euclid',
    lastVerified: '29 Aug 2026',
    dna: {
      riskLevel: 'MODERATE',
      scienceScore: 10,
      discoveriesCount: 85,
      dataAvailable: true
    }
  },
  {
    id: 'hubble',
    name: 'Hubble Space Telescope',
    agency: 'NASA',
    partnerAgencies: ['ESA'],
    launchDate: '24 Apr 1990',
    destination: 'Low Earth Orbit (540 km)',
    status: 'Active',
    missionType: 'Space Telescope',
    distance: '540 km',
    duration: '34+ Years',
    rocket: 'Space Shuttle Discovery (STS-31)',
    description: 'The legendary optical and ultraviolet space observatory that revolutionized humanity’s understanding of the cosmos, from the expansion rate of the universe to deep field galaxies.',
    majorDiscoveries: [
      'Determined the precise age of the universe (13.8 billion years) via Cepheid variable stars',
      'Discovered the accelerating expansion of the universe driven by dark energy',
      'Captured iconic Hubble Deep Field and Pillars of Creation imagery'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/HST-SM3B.jpg/1024px-HST-SM3B.jpg',
    imageType: 'REAL IMAGE',
    imageCredit: 'NASA / STS-109 Crew',
    sourceUrl: 'https://science.nasa.gov/mission/hubble/',
    lastVerified: '29 Aug 2026',
    dna: {
      riskLevel: 'MODERATE',
      scienceScore: 10,
      discoveriesCount: 1500,
      dataAvailable: true
    }
  },
  {
    id: 'nancy-grace-roman',
    name: 'Nancy Grace Roman Space Telescope',
    agency: 'NASA',
    launchDate: '30 Aug 2026',
    destination: 'Sun-Earth L2 Lagrange Point (1.5M km)',
    status: 'Active',
    missionType: 'Space Telescope',
    distance: '1.5 Million km',
    duration: '5+ Years (Primary)',
    rocket: 'SpaceX Falcon Heavy',
    description: 'NASA wide-field infrared survey observatory featuring a 2.4-meter mirror and 300-megapixel Wide Field Instrument delivering a panoramic sky view dramatically wider than Hubble to probe dark energy and census thousands of exoplanets.',
    majorDiscoveries: [
      'Deployed to Sun-Earth L2 after August 30, 2026 Falcon Heavy liftoff from Kennedy Space Center',
      'Conducting deep wide-field infrared surveys and coronagraphic exoplanet imaging'
    ],
    image: '/images/evolution/ch94-hubble-james-webb-deepest-views-universe.jpg',
    imageType: 'ARTIST CONCEPT',
    imageCredit: 'NASA / GSFC / STScI',
    sourceUrl: 'https://science.nasa.gov/mission/roman-space-telescope/',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'MODERATE',
      scienceScore: 10,
      discoveriesCount: 25,
      dataAvailable: true
    }
  },
  {
    id: 'mmx',
    name: 'MMX (Martian Moons eXploration)',
    agency: 'JAXA',
    partnerAgencies: ['CNES', 'DLR', 'NASA', 'ESA'],
    launchDate: '20 Oct 2026',
    destination: 'Phobos & Deimos (Mars System)',
    status: 'Active',
    missionType: 'Planetary Sample Return',
    distance: '225 Million km',
    duration: '5 Years (Return 2031)',
    rocket: 'JAXA H3 (Flight No. 10)',
    description: 'Japan Aerospace Exploration Agency sample-return mission en route to Mars moons Phobos and Deimos, carrying 13 scientific instruments and the European Idefix rover to return 10+ grams of Phobos regolith by 2031.',
    majorDiscoveries: [
      'First sample-return mission targeting the Martian moon system to resolve giant-impact vs captured-asteroid origins',
      'Carries CNES/DLR Idefix surface rover for in-situ Phobos microgravity exploration'
    ],
    image: '/images/planets/mars.webp',
    imageType: 'ARTIST CONCEPT',
    imageCredit: 'JAXA / CNES / DLR',
    sourceUrl: 'https://www.mmx.jaxa.jp/en/',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'HIGH (Phobos Touch-and-Go Sampling)',
      scienceScore: 10,
      discoveriesCount: 12,
      dataAvailable: true
    }
  },
  {
    id: 'hera',
    name: 'Hera Planetary Defense Mission',
    agency: 'ESA',
    partnerAgencies: ['JAXA'],
    launchDate: '7 Oct 2024',
    destination: 'Didymos–Dimorphos Binary Asteroid',
    status: 'Active',
    missionType: 'Planetary Defense',
    distance: '190+ Million km (17 km ops)',
    duration: '3+ Years',
    rocket: 'Falcon 9',
    description: 'ESA detailed post-impact crime-scene reconnaissance spacecraft surveying Dimorphos from ~17 km in late 2026 alongside Milani and Juventas CubeSats and JAXA TIRI thermal imager to evaluate NASA DART kinetic deflection.',
    majorDiscoveries: [
      'Arrived at the Didymos binary asteroid system in late autumn 2026 and entered close characterization operations',
      'Imaging the aftermath crater and ejecta mechanics left on Dimorphos by NASA DART'
    ],
    image: '/images/evolution/ch23-arrokoth-new-horizons.jpg',
    imageType: 'ARTIST CONCEPT',
    imageCredit: 'ESA / Science Office',
    sourceUrl: 'https://www.esa.int/Space_Safety/Hera',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'HIGH (Binary Asteroid Proximity Ops)',
      scienceScore: 9,
      discoveriesCount: 30,
      dataAvailable: true
    }
  },
  {
    id: 'eos-05',
    name: 'EOS-05 (GISAT Geosynchronous Imager)',
    agency: 'ISRO',
    launchDate: '4 Sept 2026',
    destination: 'Geosynchronous Transfer / GEO Orbit',
    status: 'Active',
    missionType: 'Earth Observation & Climate',
    distance: '35,786 km',
    duration: '7+ Years',
    rocket: 'GSLV-F17',
    description: 'India’s first geosynchronous Earth observation imaging satellite launched from Sriharikota aboard GSLV-F17, delivering near-real-time persistent multi-spectral imaging across the Indian subcontinent.',
    majorDiscoveries: [
      'Provides continuous geostationary monitoring for disaster warning, agriculture, forestry, and coastal dynamics',
      'Operates far above standard low-Earth sun-synchronous weather satellites for rapid event response'
    ],
    image: '/images/planets/earth.webp',
    imageType: 'REAL IMAGE',
    imageCredit: 'ISRO / NRSC',
    sourceUrl: 'https://www.isro.gov.in/',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'MODERATE',
      scienceScore: 9,
      discoveriesCount: 18,
      dataAvailable: true
    }
  },
  {
    id: 'nvs-03',
    name: 'NVS-03 / NavIC Constellation',
    agency: 'ISRO',
    launchDate: '30 Oct 2026',
    destination: 'Geosynchronous Orbit (111.75° E)',
    status: 'Active',
    missionType: 'Navigation & Timing (PNT)',
    distance: '35,786 km',
    duration: '12 Years',
    rocket: 'GSLV-F18',
    description: 'Second-generation NavIC regional navigation satellite equipped with indigenous rubidium atomic clocks, restoring full 4-satellite Indian Positioning, Navigation and Timing autonomy by December 2026.',
    majorDiscoveries: [
      'Restored operational NavIC PNT services across India and a 1,500 km surrounding region in December 2026',
      'Incorporates encrypted L1 civilian signal alongside L5 and S bands for smartphone & maritime receivers'
    ],
    image: '/images/evolution/ch93-satellites-observing-understanding-planet.jpg',
    imageType: 'ARTIST CONCEPT',
    imageCredit: 'ISRO / ISTRAC',
    sourceUrl: 'https://www.isro.gov.in/',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'MODERATE',
      scienceScore: 8,
      discoveriesCount: 15,
      dataAvailable: true
    }
  },
  {
    id: 'vikram-i',
    name: 'Vikram-I (Private Orbital Launch)',
    agency: 'Commercial',
    partnerAgencies: ['ISRO', 'IN-SPACe'],
    launchDate: '18 July 2026',
    destination: 'Low Earth Orbit (LEO)',
    status: 'Completed',
    missionType: 'Commercial Orbital Launch',
    distance: '500 km',
    duration: 'Orbital Insertion Mission',
    rocket: 'Vikram-I (Skyroot Aerospace)',
    description: 'Built by Hyderabad-based Skyroot Aerospace with ISRO and IN-SPACe support, Vikram-I achieved India’s first private orbital launch from Sriharikota—deploying payloads such as SCOPE and Grahaa into orbit.',
    majorDiscoveries: [
      'Milestone proving private carbon-composite multi-stage orbital launch capability in India',
      'Validated commercial small-satellite deployment architecture alongside public national launchpads'
    ],
    image: '/images/evolution/ch99-interplanetary-civilization-cosmic-expansion.jpg',
    imageType: 'ARTIST CONCEPT',
    imageCredit: 'Skyroot Aerospace / IN-SPACe',
    sourceUrl: 'https://www.inspace.gov.in/',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'HIGH (Maiden Orbital Flight)',
      scienceScore: 8,
      discoveriesCount: 10,
      dataAvailable: true
    }
  },
  {
    id: 'flex-earth',
    name: 'FLEX (Fluorescence Explorer)',
    agency: 'ESA',
    launchDate: '15 Sept 2026',
    destination: 'Sun-Synchronous Orbit (814 km)',
    status: 'Active',
    missionType: 'Earth Observation & Climate',
    distance: '814 km',
    duration: '3.5+ Years',
    rocket: 'Vega-C',
    description: 'European Space Agency Earth Explorer flying in tandem with Sentinel-3C to capture faint solar-induced chlorophyll fluorescence directly from space, mapping global terrestrial plant photosynthesis health.',
    majorDiscoveries: [
      'First orbital mission specifically built to measure faint photosynthetic fluorescence spectra globally',
      'Operates in tandem formation just seconds ahead of Copernicus Sentinel-3C'
    ],
    image: '/images/evolution/ch98-climate-change-biodiversity-anthropocene.jpg',
    imageType: 'ARTIST CONCEPT',
    imageCredit: 'ESA / Airbus',
    sourceUrl: 'https://www.esa.int/Applications/Observing_the_Earth/FutureEO/FLEX',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'LOW',
      scienceScore: 9,
      discoveriesCount: 20,
      dataAvailable: true
    }
  },
  {
    id: 'earthcare',
    name: 'EarthCARE Climate Observatory',
    agency: 'ESA',
    partnerAgencies: ['JAXA'],
    launchDate: '28 May 2024',
    destination: 'Sun-Synchronous Orbit (393 km)',
    status: 'Active',
    missionType: 'Earth Observation & Climate',
    distance: '393 km',
    duration: '3+ Years',
    rocket: 'Falcon 9',
    description: 'Joint ESA-JAXA atmospheric mission combining lidar, cloud profiling radar, multispectral imager, and broadband radiometer to quantify how clouds and aerosols balance Earth’s thermal budget.',
    majorDiscoveries: [
      'Delivers simultaneous vertical profiles of cloud droplets, ice crystals, and aerosol layers',
      'Measurements are assimilated directly into global numerical weather & climate forecasting models'
    ],
    image: '/images/evolution/ch29-evolution-of-earths-early-atmosphere.jpg',
    imageType: 'ARTIST CONCEPT',
    imageCredit: 'ESA / JAXA',
    sourceUrl: 'https://www.esa.int/Applications/Observing_the_Earth/FutureEO/EarthCARE',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'LOW',
      scienceScore: 9,
      discoveriesCount: 45,
      dataAvailable: true
    }
  },
  {
    id: 'dart',
    name: 'DART (Planetary Defense Test)',
    agency: 'NASA',
    launchDate: '24 Nov 2021',
    destination: 'Dimorphos (Didymos Asteroid Moon)',
    status: 'Completed',
    missionType: 'Planetary Defense',
    distance: '11 Million km (at impact)',
    duration: '10 Months (Impacted Sep 2022)',
    rocket: 'Falcon 9',
    description: 'Humanity’s first full-scale planetary defense demonstration, intentionally impacting asteroid moonlet Dimorphos at 6.1 km/s and altering its orbital period around Didymos by 33 minutes.',
    majorDiscoveries: [
      'Proved kinetic impact momentum transfer plus rocky ejecta recoil effectively deflects asteroids',
      'Target site now under close follow-up inspection by ESA Hera mission in 2026'
    ],
    image: '/images/evolution/ch23-vesta-dawn.jpg',
    imageType: 'REAL IMAGE',
    imageCredit: 'NASA / JHUAPL',
    sourceUrl: 'https://science.nasa.gov/mission/dart/',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'CRITICAL (Autonomous Kinetic Impact)',
      scienceScore: 10,
      discoveriesCount: 65,
      dataAvailable: true
    }
  },
  {
    id: 'europa-clipper',
    name: 'Europa Clipper',
    agency: 'NASA',
    launchDate: '14 Oct 2024',
    destination: 'Jupiter System (Europa Ice-Ocean Moon)',
    status: 'Active',
    missionType: 'Ocean World Flagship',
    distance: '778 Million km (En Route · Arrives 2030)',
    duration: '10 Years (Cruise + 49 Flybys)',
    rocket: 'Falcon Heavy',
    description: 'NASA’s largest planetary science flagship spacecraft on an interplanetary gravity-assist cruise toward Jupiter to perform 49 close flybys evaluating habitable ocean chemistry beneath Europa’s ice shell.',
    majorDiscoveries: [
      'Carries 9 dedicated instruments including ice-penetrating radar, mass spectrometer & thermal imager',
      'Completed early solar-array deployment and Mars gravity-assist cruise calibration'
    ],
    image: '/images/planets/jupiter.webp',
    imageType: 'ARTIST CONCEPT',
    imageCredit: 'NASA / JPL-Caltech',
    sourceUrl: 'https://science.nasa.gov/mission/europa-clipper/',
    lastVerified: '20 Dec 2026',
    dna: {
      riskLevel: 'HIGH (Jovian Radiation Belts)',
      scienceScore: 10,
      discoveriesCount: 14,
      dataAvailable: true
    }
  }
];

export const missionsData: SpaceMission[] = EXTENDED_MISSIONS_DATA.map((m) => ({
  id: m.id,
  name: m.name,
  agency: m.agency as any,
  launchDate: m.launchDate,
  destination: m.destination,
  status: m.status as any,
  description: m.description,
  majorDiscoveries: m.majorDiscoveries,
  image: m.image,
  officialUrl: m.sourceUrl,
  sources: [{ name: (['NASA', 'ISRO', 'ESA', 'JAXA'].includes(m.agency) ? m.agency : 'Scientific Institution') as any, url: m.sourceUrl }]
}));
