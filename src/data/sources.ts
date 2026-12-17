// ─── CENTRALIZED SOURCE REGISTRY ─────────────────────────────────────────────
// Every external data source used by UniverseFact is declared here.
// Never add an image or fact without a corresponding source entry.

export type SourceCategory = 'Space Agency' | 'Astronomy Database' | 'Earth Data' | 'Scientific Authority' | 'Observatory';

export interface ImageSource {
  id: string;
  title: string;
  description: string;
  /** Direct image URL — locally optimized WebP verified from authoritative agency source */
  imageUrl: string;
  /** Lower-res thumbnail for list views */
  thumbnailUrl?: string;
  /** Original page at the source website */
  originalUrl: string;
  sourceName: string;
  sourceUrl: string;
  /** Human-readable credit line, e.g. "NASA/JPL-Caltech" */
  credit: string;
  mediaKind?: 'Real Spacecraft Photo' | 'Processed Spacecraft Image' | 'Radar-Derived Image' | 'Telescope Photograph' | 'Artist Impression';
  copyright: string;
  license: string;
  objectId?: string;
  dateAcquired?: string;
}

export interface DataSource {
  id: string;
  name: string;
  shortName: string;
  category: SourceCategory;
  description: string;
  whatWeUseItFor: string;
  officialUrl: string;
  logoEmoji: string;
  dataTypes: string[];
}

// ─── ALL SOURCES USED BY UNIVERSEFACT ────────────────────────────────────────

export const ALL_SOURCES: DataSource[] = [
  // Space Agencies
  {
    id: 'nasa',
    name: 'National Aeronautics and Space Administration',
    shortName: 'NASA',
    category: 'Space Agency',
    description: 'The United States federal space agency responsible for the civilian space program, as well as aeronautics and space research.',
    whatWeUseItFor: 'Planet facts, mission data, Earth imagery, solar system data, exoplanet archive, 3D assets, and cosmic statistics.',
    officialUrl: 'https://www.nasa.gov',
    logoEmoji: '🚀',
    dataTypes: ['Planet Data', 'Mission Data', 'Earth Science', 'Exoplanets', 'Images', '3D Models'],
  },
  {
    id: 'isro',
    name: 'Indian Space Research Organisation',
    shortName: 'ISRO',
    category: 'Space Agency',
    description: 'India\'s national space agency, responsible for the development and application of space technology for national development.',
    whatWeUseItFor: 'Chandrayaan missions, Mangalyaan, Aditya-L1, Gaganyaan mission data and imagery.',
    officialUrl: 'https://www.isro.gov.in',
    logoEmoji: '🛰️',
    dataTypes: ['Mission Data', 'Moon Data', 'Mars Data', 'Solar Data'],
  },
  {
    id: 'esa',
    name: 'European Space Agency',
    shortName: 'ESA',
    category: 'Space Agency',
    description: 'An intergovernmental organisation of 22 member states dedicated to the exploration of space.',
    whatWeUseItFor: 'Galaxy imagery (ESA/Hubble), Webb telescope images, Earth observation, mission data.',
    officialUrl: 'https://www.esa.int',
    logoEmoji: '🇪🇺',
    dataTypes: ['Galaxy Images', 'Mission Data', 'Webb Images', 'Earth Observation'],
  },
  {
    id: 'jaxa',
    name: 'Japan Aerospace Exploration Agency',
    shortName: 'JAXA',
    category: 'Space Agency',
    description: 'Japan\'s national aerospace agency, engaged in research, development and utilization of space and aeronautics.',
    whatWeUseItFor: 'Hayabusa asteroid mission data, Akatsuki Venus data.',
    officialUrl: 'https://global.jaxa.jp',
    logoEmoji: '🌸',
    dataTypes: ['Asteroid Data', 'Mission Data'],
  },
  // Astronomy Databases
  {
    id: 'nasa-exoplanet-archive',
    name: 'NASA Exoplanet Archive',
    shortName: 'Exoplanet Archive',
    category: 'Astronomy Database',
    description: 'An online astronomical exoplanet and stellar catalog, data service, and data analysis toolset operated by the California Institute of Technology.',
    whatWeUseItFor: 'Confirmed exoplanet counts, discovery methods, orbital parameters, host star data.',
    officialUrl: 'https://exoplanetarchive.ipac.caltech.edu',
    logoEmoji: '🔭',
    dataTypes: ['Exoplanet Data', 'Star Catalogs'],
  },
  {
    id: 'jpl-sbdb',
    name: 'JPL Small-Body Database',
    shortName: 'JPL SBDB',
    category: 'Astronomy Database',
    description: 'NASA Jet Propulsion Laboratory\'s authoritative database for asteroid and comet orbital and physical properties.',
    whatWeUseItFor: 'Asteroid designations, orbital elements, close approach data, physical properties.',
    officialUrl: 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html',
    logoEmoji: '☄️',
    dataTypes: ['Asteroid Data', 'Comet Data', 'Orbital Elements'],
  },
  {
    id: 'simbad',
    name: 'SIMBAD Astronomical Database',
    shortName: 'SIMBAD',
    category: 'Astronomy Database',
    description: 'The Set of Identifications, Measurements and Bibliography for Astronomical Data — operated by the Centre de Données astronomiques de Strasbourg (CDS).',
    whatWeUseItFor: 'Star identifiers, galaxy data, object cross-referencing, astronomical measurements.',
    officialUrl: 'https://simbad.u-strasbg.fr/simbad/',
    logoEmoji: '⭐',
    dataTypes: ['Star Data', 'Galaxy Data', 'Object Identifiers'],
  },
  {
    id: 'esasky',
    name: 'ESASky',
    shortName: 'ESASky',
    category: 'Astronomy Database',
    description: 'ESA\'s science-driven discovery portal providing access to the full sky as observed by space astronomy missions.',
    whatWeUseItFor: 'Full-sky maps, deep space object imagery and coordinates.',
    officialUrl: 'https://sky.esa.int',
    logoEmoji: '🌌',
    dataTypes: ['Sky Maps', 'Deep Space Images', 'Object Coordinates'],
  },
  {
    id: 'eso-archive',
    name: 'ESO Science Archive',
    shortName: 'ESO Archive',
    category: 'Observatory',
    description: 'The European Southern Observatory\'s archive of raw and processed astronomical data.',
    whatWeUseItFor: 'Galaxy images, nebula images, stellar observations.',
    officialUrl: 'https://www.eso.org/public/science/archive/',
    logoEmoji: '🏔️',
    dataTypes: ['Galaxy Images', 'Nebula Images', 'Stellar Data'],
  },
  // Earth Data
  {
    id: 'nasa-earthdata',
    name: 'NASA Earthdata',
    shortName: 'Earthdata',
    category: 'Earth Data',
    description: 'NASA\'s Earth science data search and access portal providing satellite-based Earth observation data.',
    whatWeUseItFor: 'Earth surface data, climate measurements, ocean coverage, atmospheric composition.',
    officialUrl: 'https://search.earthdata.nasa.gov',
    logoEmoji: '🌍',
    dataTypes: ['Earth Science', 'Climate Data', 'Ocean Data'],
  },
  {
    id: 'noaa',
    name: 'National Oceanic and Atmospheric Administration',
    shortName: 'NOAA',
    category: 'Earth Data',
    description: 'A U.S. scientific agency focused on the conditions of the oceans, waterways, and the atmosphere.',
    whatWeUseItFor: 'Earth geomagnetic data, atmospheric composition, ocean statistics.',
    officialUrl: 'https://www.noaa.gov',
    logoEmoji: '🌊',
    dataTypes: ['Atmospheric Data', 'Ocean Data', 'Magnetic Field Data'],
  },
  {
    id: 'usgs',
    name: 'United States Geological Survey',
    shortName: 'USGS',
    category: 'Earth Data',
    description: 'A scientific agency of the United States government focused on natural hazards, environment, and Earth resources.',
    whatWeUseItFor: 'Earth geology facts, tidal friction measurements.',
    officialUrl: 'https://www.usgs.gov',
    logoEmoji: '⛰️',
    dataTypes: ['Geology Data', 'Geophysics Data'],
  },
  // Scientific Authority
  {
    id: 'iau',
    name: 'International Astronomical Union',
    shortName: 'IAU',
    category: 'Scientific Authority',
    description: 'The globally recognized authority for astronomical nomenclature, including the definition of planets, dwarf planets, and small bodies.',
    whatWeUseItFor: 'Planet definitions, naming conventions, classification standards.',
    officialUrl: 'https://www.iau.org',
    logoEmoji: '🏛️',
    dataTypes: ['Classifications', 'Naming Standards'],
  },
];

// ─── PLANETARY IMAGE REGISTRY ─────────────────────────────────────────────────
// Real NASA/ESA images — all NASA images are public domain unless noted.
// Source: NASA Image and Video Library (https://images.nasa.gov/)
// NASA media guidelines: https://www.nasa.gov/nasa-brand-center/images-and-media/

export const PLANET_IMAGES: Record<string, ImageSource> = {
  mercury: {
    id: 'mercury-messenger-pia15162',
    title: 'Mercury — MESSENGER Monochrome Global Mosaic',
    description: 'Heavily cratered silicate crust of Mercury imaged globally by NASA MESSENGER MDIS cameras.',
    imageUrl: '/images/planets/mercury.webp',
    thumbnailUrl: '/images/planets/mercury.webp',
    originalUrl: 'https://science.nasa.gov/resource/mercury-messenger-globe/',
    sourceName: 'NASA / JHUAPL / CIW',
    sourceUrl: 'https://science.nasa.gov/mercury/',
    credit: 'NASA/Johns Hopkins APL/Carnegie Institution of Washington',
    mediaKind: 'Processed Spacecraft Image',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'mercury',
    dateAcquired: '2011-03-29',
  },
  venus: {
    id: 'venus-mariner10-clouds',
    title: 'Venus — Sulfuric Acid Cloud Layer (True Color)',
    description: 'Global optical view of Venus’ thick, yellowish sulfuric-acid cloud decks processed from Mariner 10 imagery.',
    imageUrl: '/images/planets/venus.webp',
    thumbnailUrl: '/images/planets/venus.webp',
    originalUrl: 'https://science.nasa.gov/venus/',
    sourceName: 'NASA / JPL-Caltech',
    sourceUrl: 'https://science.nasa.gov/venus/',
    credit: 'NASA/JPL-Caltech (Mariner 10)',
    mediaKind: 'Processed Spacecraft Image',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'venus',
    dateAcquired: '1974-02-05',
  },
  earth: {
    id: 'earth-blue-marble-pia18033',
    title: 'Earth — Blue Marble Composite',
    description: 'High-resolution true-color Earth global composite captured by NASA Suomi NPP / Terra instrumentation showing oceans, continents, and cloud systems.',
    imageUrl: '/images/planets/earth.webp',
    thumbnailUrl: '/images/planets/earth.webp',
    originalUrl: 'https://visibleearth.nasa.gov/images/57723/the-blue-marble',
    sourceName: 'NASA / GSFC',
    sourceUrl: 'https://science.nasa.gov/earth/',
    credit: 'NASA/Goddard Space Flight Center',
    mediaKind: 'Processed Spacecraft Image',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'earth',
    dateAcquired: '2012-01-23',
  },
  mars: {
    id: 'mars-viking-pia00407',
    title: 'Mars — Viking Global True-Color Mosaic',
    description: 'Global Martian hemisphere centered on the 4,000-km Valles Marineris canyon system and north polar ice cap.',
    imageUrl: '/images/planets/mars.webp',
    thumbnailUrl: '/images/planets/mars.webp',
    originalUrl: 'https://science.nasa.gov/resource/mars-viking-mosaic-pia00407/',
    sourceName: 'NASA / JPL / USGS',
    sourceUrl: 'https://science.nasa.gov/mars/',
    credit: 'NASA/JPL-Caltech/USGS',
    mediaKind: 'Processed Spacecraft Image',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'mars',
    dateAcquired: '1980-02-01',
  },
  jupiter: {
    id: 'jupiter-hubble-opal',
    title: 'Jupiter — Hubble Full-Disk & Great Red Spot',
    description: 'Sharp optical view of Jupiter’s equatorial ammonia cloud belts and the anticyclonic Great Red Spot captured by the Hubble Space Telescope.',
    imageUrl: '/images/planets/jupiter.webp',
    thumbnailUrl: '/images/planets/jupiter.webp',
    originalUrl: 'https://science.nasa.gov/jupiter/',
    sourceName: 'NASA / ESA / Hubble',
    sourceUrl: 'https://science.nasa.gov/jupiter/',
    credit: 'NASA/ESA/A. Simon (GSFC)',
    mediaKind: 'Telescope Photograph',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'jupiter',
    dateAcquired: '2017-04-03',
  },
  saturn: {
    id: 'saturn-cassini-pia11141',
    title: 'Saturn — Cassini Equinox Mosaic',
    description: 'Wide-angle Cassini mosaic showing Saturn’s banded atmosphere and expansive water-ice ring plane illuminated near equinox.',
    imageUrl: '/images/planets/saturn.webp',
    thumbnailUrl: '/images/planets/saturn.webp',
    originalUrl: 'https://science.nasa.gov/saturn/',
    sourceName: 'NASA / JPL / SSI',
    sourceUrl: 'https://science.nasa.gov/saturn/',
    credit: 'NASA/JPL-Caltech/Space Science Institute',
    mediaKind: 'Real Spacecraft Photo',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'saturn',
    dateAcquired: '2009-08-12',
  },
  uranus: {
    id: 'uranus-voyager2-pia18182',
    title: 'Uranus — Voyager 2 True-Color View',
    description: 'Pale cyan-blue disk of Uranus captured by NASA’s Voyager 2 spacecraft during its 1986 flyby, caused by atmospheric methane absorption.',
    imageUrl: '/images/planets/uranus.webp',
    thumbnailUrl: '/images/planets/uranus.webp',
    originalUrl: 'https://science.nasa.gov/uranus/',
    sourceName: 'NASA / JPL-Caltech',
    sourceUrl: 'https://science.nasa.gov/uranus/',
    credit: 'NASA/JPL-Caltech (Voyager 2)',
    mediaKind: 'Real Spacecraft Photo',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'uranus',
    dateAcquired: '1986-01-14',
  },
  neptune: {
    id: 'neptune-voyager2-pia01492',
    title: 'Neptune — Voyager 2 Global Portrait',
    description: 'Deep azure atmosphere of Neptune revealing the Great Dark Spot and high-altitude methane cirrus streaks captured by Voyager 2.',
    imageUrl: '/images/planets/neptune.webp',
    thumbnailUrl: '/images/planets/neptune.webp',
    originalUrl: 'https://science.nasa.gov/neptune/',
    sourceName: 'NASA / JPL-Caltech',
    sourceUrl: 'https://science.nasa.gov/neptune/',
    credit: 'NASA/JPL-Caltech (Voyager 2)',
    mediaKind: 'Real Spacecraft Photo',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'neptune',
    dateAcquired: '1989-08-20',
  },
  ceres: {
    id: 'ceres-dawn-pia21906',
    title: 'Ceres — Dawn Mosaic Highlighting Occator Crater',
    description: 'Heavily cratered surface of Ceres captured by NASA’s Dawn orbiter, showing the bright sodium carbonate deposits inside Occator Crater.',
    imageUrl: '/images/planets/ceres.webp',
    thumbnailUrl: '/images/planets/ceres.webp',
    originalUrl: 'https://science.nasa.gov/dwarf-planets/ceres/',
    sourceName: 'NASA / JPL / UCLA / MPS',
    sourceUrl: 'https://science.nasa.gov/dwarf-planets/ceres/',
    credit: 'NASA/JPL-Caltech/UCLA/MPS/DLR/IDA (Dawn)',
    mediaKind: 'Processed Spacecraft Image',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'ceres',
    dateAcquired: '2016-05-04',
  },
  pluto: {
    id: 'pluto-new-horizons-pia19952',
    title: 'Pluto — New Horizons High-Resolution Flyby',
    description: 'True-color mosaic of Pluto captured by NASA’s New Horizons spacecraft displaying nitrogen-ice plains of Tombaugh Regio (Sputnik Planitia).',
    imageUrl: '/images/planets/pluto.webp',
    thumbnailUrl: '/images/planets/pluto.webp',
    originalUrl: 'https://science.nasa.gov/dwarf-planets/pluto/',
    sourceName: 'NASA / JHUAPL / SwRI',
    sourceUrl: 'https://science.nasa.gov/dwarf-planets/pluto/',
    credit: 'NASA/JHUAPL/SwRI (New Horizons)',
    mediaKind: 'Processed Spacecraft Image',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'pluto',
    dateAcquired: '2015-07-14',
  },
  haumea: {
    id: 'haumea-artist-concept',
    title: 'Haumea — Elongated Ellipsoid & Moons (Artist Impression)',
    description: 'Scientific artist impression depicting Haumea’s rapid-rotation triaxial ellipsoid geometry alongside its moons Hiʻiaka and Namaka.',
    imageUrl: '/images/planets/haumea.webp',
    thumbnailUrl: '/images/planets/haumea.webp',
    originalUrl: 'https://science.nasa.gov/dwarf-planets/haumea/',
    sourceName: 'NASA / Wikimedia Scientific Art',
    sourceUrl: 'https://science.nasa.gov/dwarf-planets/haumea/',
    credit: 'NASA Science Reference / Artist Impression',
    mediaKind: 'Artist Impression',
    copyright: 'CC BY / Public Domain Scientific Art',
    license: 'Educational Visualization',
    objectId: 'haumea',
  },
  makemake: {
    id: 'makemake-eso-artist-concept',
    title: 'Makemake — Kuiper Belt Dwarf World (Artist Impression)',
    description: 'European Southern Observatory artist impression showing reddish-brown tholin and methane-coated icy terrain of Makemake far from the Sun.',
    imageUrl: '/images/planets/makemake.webp',
    thumbnailUrl: '/images/planets/makemake.webp',
    originalUrl: 'https://www.eso.org/public/images/eso1246a/',
    sourceName: 'ESO / L. Calçada',
    sourceUrl: 'https://science.nasa.gov/dwarf-planets/makemake/',
    credit: 'ESO/L. Calçada (Artist Impression)',
    mediaKind: 'Artist Impression',
    copyright: 'CC BY 4.0 — ESO',
    license: 'Creative Commons Attribution 4.0',
    objectId: 'makemake',
    dateAcquired: '2012-11-21',
  },
  eris: {
    id: 'eris-eso-artist-concept',
    title: 'Eris — Distant Icy Scattered-Disc World (Artist Impression)',
    description: 'ESO artist impression illustrating Eris’s bright nitrogen-methane frost surface in the distant Scattered Disc.',
    imageUrl: '/images/planets/eris.webp',
    thumbnailUrl: '/images/planets/eris.webp',
    originalUrl: 'https://www.eso.org/public/images/eso1142a/',
    sourceName: 'ESO / L. Calçada & N. Risinger',
    sourceUrl: 'https://science.nasa.gov/dwarf-planets/eris/',
    credit: 'ESO/L. Calçada & Nick Risinger (Artist Impression)',
    mediaKind: 'Artist Impression',
    copyright: 'CC BY 4.0 — ESO',
    license: 'Creative Commons Attribution 4.0',
    objectId: 'eris',
    dateAcquired: '2011-10-26',
  },
};

// ─── GALAXY IMAGES ────────────────────────────────────────────────────────────

export const GALAXY_IMAGES: Record<string, ImageSource> = {
  andromeda: {
    id: 'andromeda-hubble',
    title: 'Andromeda Galaxy (M31) — Hubble Mosaic',
    description: 'The largest Hubble mosaic of the Andromeda Galaxy, assembled from over 7,000 images.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Andromeda_Galaxy_%28with_h-alpha%29.jpg/1280px-Andromeda_Galaxy_%28with_h-alpha%29.jpg',
    originalUrl: 'https://esahubble.org/images/heic1502a/',
    sourceName: 'NASA/ESA Hubble',
    sourceUrl: 'https://esahubble.org',
    credit: 'NASA, ESA, J. Dalcanton (University of Washington)',
    copyright: 'Public Domain — NASA/ESA (freely reproducible with credit)',
    license: 'NASA/ESA Usage Guidelines',
    objectId: 'M31',
  },
  milky_way: {
    id: 'milky-way-center',
    title: 'Milky Way Galactic Center',
    description: 'Multi-wavelength view of the Milky Way\'s galactic center.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Milky_Way_IR_Spitzer.jpg/1280px-Milky_Way_IR_Spitzer.jpg',
    originalUrl: 'https://www.nasa.gov/image-article/milky-way-galaxy/',
    sourceName: 'NASA/JPL-Caltech/R. Hurt (SSC)',
    sourceUrl: 'https://www.nasa.gov',
    credit: 'NASA/JPL-Caltech/R. Hurt (SSC)',
    copyright: 'Public Domain — NASA',
    license: 'NASA Media Usage Guidelines',
    objectId: 'Milky Way',
  },
};

// ─── NEBULA IMAGES ────────────────────────────────────────────────────────────

export const NEBULA_IMAGES: Record<string, ImageSource> = {
  pillars_of_creation: {
    id: 'pillars-jwst-2022',
    title: 'Pillars of Creation — James Webb Space Telescope (2022)',
    description: 'JWST\'s near-infrared view of the Pillars of Creation in the Eagle Nebula (M16).',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/800px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg',
    originalUrl: 'https://esawebb.org/images/weic2216a/',
    sourceName: 'NASA/ESA/CSA JWST',
    sourceUrl: 'https://www.nasa.gov/image-article/nasas-webb-captures-iconic-pillars-of-creation/',
    credit: 'NASA, ESA, CSA, STScI; J. DePasquale, A. Koekemoer (STScI)',
    copyright: 'Public Domain — NASA/ESA',
    license: 'NASA/ESA Media Usage Guidelines',
    objectId: 'M16',
    dateAcquired: '2022-10-19',
  },
  orion: {
    id: 'orion-nebula-hubble',
    title: 'Orion Nebula (M42) — Hubble',
    description: 'Hubble\'s sharpest view of the Orion Nebula.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg/1024px-Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg',
    originalUrl: 'https://esahubble.org/images/opo0603a/',
    sourceName: 'NASA/ESA Hubble',
    sourceUrl: 'https://esahubble.org',
    credit: 'NASA, ESA, M. Robberto (STScI/ESA) and the Hubble Space Telescope Orion Treasury Project Team',
    copyright: 'Public Domain — NASA/ESA',
    license: 'NASA/ESA Media Usage Guidelines',
    objectId: 'M42',
  },
};

// ─── IMAGE ATTRIBUTION HELPER ─────────────────────────────────────────────────

/** Returns the best available image URL with fallback chain */
export function getImageWithFallback(
  primary: string,
  fallbacks: string[] = [],
  placeholder = 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800&auto=format&fit=crop'
): { url: string; index: number } {
  // In a client environment, just return the primary.
  // Actual fallback logic happens in the ImageWithAttribution component.
  return { url: primary || (fallbacks[0] ?? placeholder), index: 0 };
}

/** Returns a display-ready credit string */
export function formatCredit(source: ImageSource): string {
  return `${source.credit} — ${source.sourceName}`;
}

/** Source display name lookup */
export function getSourceById(id: string): DataSource | undefined {
  return ALL_SOURCES.find((s) => s.id === id);
}
