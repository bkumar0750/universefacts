import { planetsData } from '../../data/planetsData';
import { galaxiesData } from '../../data/galaxiesData';
import { EXTENDED_MISSIONS_DATA } from '../../data/missionsData';
import { EVOLUTION_CHAPTERS_DATA } from '../../data/evolutionChapters';
import { EVOLUTION_ERAS_DATA } from '../../data/evolutionEras';
import { speciesData } from '../../data/speciesData';

export const SITE_URL = 'https://www.universefacts.space';
export const BRAND_NAME = 'Universe Facts';
export const BRAND_ALTERNATE_NAME = 'UniverseFacts';
export const CONTACT_EMAIL = 'imbhuvi91@gmail.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/universefacts-app-icon.jpg`;
export const BRAND_LOGO_URL = `${SITE_URL}/icons/icon-512x512.png`;
export const SEO_LASTMOD = '2026-12-17';

export interface BreadcrumbItem {
  name: string;
  path?: string;
}

export interface RouteSeoData {
  path: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  image: string;
  imageAlt: string;
  noindex?: boolean;
  pageType: 'WebPage' | 'Article';
  h1: string;
  lead: string;
  highlights?: string[];
  breadcrumbs: BreadcrumbItem[];
  internalLinks: { label: string; path: string }[];
}

interface StaticRouteEntry {
  title: string;
  description: string;
  ogType: 'website' | 'article';
  pageType: 'WebPage' | 'Article';
  image?: string;
  imageAlt?: string;
  h1: string;
  lead: string;
  highlights: string[];
  breadcrumbs: BreadcrumbItem[];
  internalLinks: { label: string; path: string }[];
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const CORE_EXPLORE_LINKS: { label: string; path: string }[] = [
  { label: 'Solar System Atlas', path: '/solar-system' },
  { label: 'Planet Earth 3D', path: '/earth' },
  { label: 'Verified Space Facts', path: '/facts' },
  { label: 'Galaxies Atlas', path: '/galaxies' },
  { label: 'Black Holes Archive', path: '/black-holes' },
  { label: 'Exoplanets Catalog', path: '/exoplanets' },
  { label: 'Space Missions', path: '/missions' },
  { label: 'Evolution of Everything', path: '/evolution-of-everything' },
  { label: 'Species Explorer', path: '/species' },
  { label: 'Scientific Sources', path: '/sources' },
  { label: 'About Universe Facts', path: '/about' },
];

export const STATIC_PUBLIC_ROUTES: Record<string, StaticRouteEntry> = {
  '/': {
    title: 'Universe Facts | Interactive Cosmic Atlas, Space & Astronomy Facts',
    description:
      'Universe Facts is an independent interactive cosmic atlas and astronomy education platform exploring space facts, 3D planets, galaxies, black holes, NASA/ISRO/ESA missions, and life on Earth.',
    ogType: 'website',
    pageType: 'WebPage',
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'Universe Facts Interactive Cosmic Atlas emblem',
    h1: 'Universe Facts — Interactive Cosmic Atlas & Astronomy Explorer',
    lead: 'An independent science and astronomy education platform exploring space facts, the Solar System, Planet Earth 3D models, galaxies, black holes, exoplanets, and spacecraft missions grounded in NASA, ESA, ISRO, and peer-reviewed data.',
    highlights: [
      'Peer-reviewed astronomy and space facts verified against NASA, ESA, ISRO, JPL, and Planck datasets',
      'Interactive 3D Planet Earth & Solar System orbital models and planetary comparison laboratory',
      '100-chapter cosmic & biological evolution documentary and curated Earth biodiversity explorer',
    ],
    breadcrumbs: [{ name: 'Home', path: '/' }],
    internalLinks: CORE_EXPLORE_LINKS,
    changefreq: 'daily',
    priority: '1.0',
  },
  '/facts': {
    title: 'Verified Astronomy & Space Facts Library | Universe Facts',
    description:
      'Explore scientifically verified space facts, astrophysics constants, planetary records, and cosmic discoveries sourced from NASA, ESA, ISRO, and peer-reviewed journals.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/ch10-hubble-deep-field.jpg`,
    imageAlt: 'Hubble Deep Field galaxies for Universe Facts verified astronomy database',
    h1: 'Verified Astronomy & Space Facts',
    lead: 'Scientifically sourced space and astronomy facts organized by physical certainty (Measured, Observed, Estimated) across planetary science, cosmology, stellar physics, and exploration.',
    highlights: [
      'Cross-referenced with NASA Astrophysics Data System, ESA Gaia, and IUPAC constants',
      'Filterable by cosmic domain with primary source citations on every record',
    ],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Space Facts' }],
    internalLinks: CORE_EXPLORE_LINKS.slice(0, 6),
    changefreq: 'daily',
    priority: '0.9',
  },
  '/earth': {
    title: 'Planet Earth Facts, 3D Interior & Satellite Data | Universe Facts',
    description:
      'Inspect Planet Earth in interactive 3D with verified NASA, NOAA, and USGS data covering geomagnetic fields, atmosphere, tectonic plates, oceans, and orbital mechanics.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/ch100-earth-horizon.jpg`,
    imageAlt: 'Orbital view of Planet Earth atmosphere and ocean horizon',
    h1: 'Planet Earth: Planetary Science & 3D Explorer',
    lead: 'Interactive 3D visualization and institutional planetary metrics for Earth, examining interior core geodynamo physics, atmospheric structure, plate tectonics, and deep-ocean ecosystems.',
    highlights: [
      'Earth orbital parameters (1 AU, 23.44° axial tilt, 5.514 g/cm³ mean density)',
      'NOAA deep-ocean gallery, tectonic boundary maps, and NASA EPIC live Earth telemetry',
    ],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Planet Earth' }],
    internalLinks: [
      { label: 'Solar System Atlas', path: '/solar-system' },
      { label: 'Compare Planets', path: '/planet-compare' },
      { label: 'Species Explorer', path: '/species' },
      { label: 'Evolution on Earth', path: '/evolution' },
    ],
    changefreq: 'weekly',
    priority: '0.9',
  },
  '/solar-system': {
    title: 'Solar System Facts, Orbits & Planetary Atlas | Universe Facts',
    description:
      'Explore interactive Solar System orbital mechanics, Sun physics, inner rocky worlds, outer gas & ice giants, dwarf planets, comets, and NASA JPL imagery.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/era03-sun-sdo.jpg`,
    imageAlt: 'NASA Solar Dynamics Observatory view of the Sun and Solar System scale',
    h1: 'Solar System Orbital Atlas & Facts',
    lead: 'A complete interactive guide to our Solar System—from photospheric solar physics and Keplerian orbital velocities to asteroids, Kuiper Belt objects, and NASA JPL discovery timelines.',
    highlights: [
      'All eight major planets plus dwarf worlds and planetary moons with NASA JPL factsheets',
      'Live NASA NeoWs near-Earth asteroid close-approach monitor and scale laboratory',
    ],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Solar System' }],
    internalLinks: [
      { label: 'Planets Catalog', path: '/planets' },
      { label: 'Compare Planets', path: '/planet-compare' },
      { label: 'Planetary Moons', path: '/moons' },
      { label: 'Space Missions', path: '/missions' },
    ],
    changefreq: 'weekly',
    priority: '0.9',
  },
  '/planets': {
    title: 'Planets & Dwarf Worlds of the Solar System | Universe Facts',
    description:
      'Browse Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, and dwarf planets with 3D viewers, physical constants, and NASA spacecraft imagery.',
    ogType: 'website',
    pageType: 'WebPage',
    image: `${SITE_URL}/images/evolution/ch21-mars-curiosity.jpg`,
    imageAlt: 'Planetary catalog in the Universe Facts cosmic atlas',
    h1: 'Planets & Dwarf Worlds Catalog',
    lead: 'Explore every major world in the Solar System with gravity, atmosphere, orbital period, temperature, and moons verified from NASA Solar System Exploration.',
    highlights: ['Terrestrial, Gas Giant, Ice Giant, and Dwarf Planet classification filters'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Solar System', path: '/solar-system' },
      { name: 'Planets' },
    ],
    internalLinks: [
      { label: 'Compare Planets', path: '/planet-compare' },
      { label: 'Planetary Moons', path: '/moons' },
      { label: 'Exoplanets', path: '/exoplanets' },
    ],
    changefreq: 'weekly',
    priority: '0.9',
  },
  '/planet-compare': {
    title: 'Planet Comparison Tool — Size, Gravity & Orbits | Universe Facts',
    description:
      'Compare any two Solar System planets side-by-side across radius, mass, surface gravity, escape velocity, temperature, and orbital distance using NASA metrics.',
    ogType: 'website',
    pageType: 'WebPage',
    h1: 'Side-by-Side Planet Comparison Tool',
    lead: 'Quantitative planetary comparison tool evaluating diameter, surface gravity ratios, orbital period, and atmospheric composition across Solar System worlds.',
    highlights: ['Interactive parameter comparisons grounded in NASA Planetary Fact Sheets'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Solar System', path: '/solar-system' },
      { name: 'Planet Compare' },
    ],
    internalLinks: [
      { label: 'Planets Catalog', path: '/planets' },
      { label: 'Solar System Atlas', path: '/solar-system' },
    ],
    changefreq: 'weekly',
    priority: '0.8',
  },
  '/moons': {
    title: 'Planetary Moons Explorer — Titan, Europa & More | Universe Facts',
    description:
      'Discover Earth’s Moon, Europa, Ganymede, Io, Titan, Enceladus, Triton, Phobos, and Charon with tidal heating, ocean-world science, and NASA JPL mission records.',
    ogType: 'website',
    pageType: 'WebPage',
    image: `${SITE_URL}/images/evolution/ch92-moon-landing-first-steps-beyond-earth.jpg`,
    imageAlt: 'Planetary moon surface photographed by human and robotic missions',
    h1: 'Planetary Moons & Ocean Worlds Explorer',
    lead: 'Compare major natural satellites orbiting Earth, Mars, Jupiter, Saturn, Neptune, and Pluto—highlighting subsurface saltwater oceans and volcanic resurfacing.',
    highlights: ['Filter moons by host planet with orbital periods and JPL discovery notes'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Solar System', path: '/solar-system' },
      { name: 'Moons' },
    ],
    internalLinks: [
      { label: 'Planets Catalog', path: '/planets' },
      { label: 'Space Missions', path: '/missions' },
    ],
    changefreq: 'weekly',
    priority: '0.8',
  },
  '/stars': {
    title: 'Stars, Stellar Evolution & Hertzsprung–Russell Atlas | Universe Facts',
    description:
      'Explore stellar spectral classes, main-sequence fusion, red supergiants, neutron stars, white dwarfs, and Gaia astrometry metrics on Universe Facts.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/ch13-he1327-2326-star.png`,
    imageAlt: 'Ancient star observation and stellar lifecycle spectroscopy',
    h1: 'Stars & Stellar Evolution Atlas',
    lead: 'Examine how stars form inside molecular clouds, fuse elements across the OBAFGKM Hertzsprung–Russell diagram, and evolve into white dwarfs, neutron stars, or black holes.',
    highlights: ['Interactive stellar lifecycle stages and cataloged stars verified from ESA Gaia & NASA'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Observable Universe', path: '/universe' },
      { name: 'Stars' },
    ],
    internalLinks: [
      { label: 'Nebulae Nurseries', path: '/nebulae' },
      { label: 'Black Holes Archive', path: '/black-holes' },
      { label: 'Galaxies Atlas', path: '/galaxies' },
    ],
    changefreq: 'weekly',
    priority: '0.8',
  },
  '/galaxies': {
    title: 'Galaxies Atlas — Milky Way, Andromeda & Deep Space | Universe Facts',
    description:
      'Explore spiral, elliptical, and irregular galaxies with Hubble and James Webb Space Telescope observations, dark matter halo physics, and the Milky Way 3D cutaway.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/ch12-first-galaxies-cosmic-structure.jpg`,
    imageAlt: 'Deep space galaxies captured by space observatories',
    h1: 'Galaxies & Extragalactic Cosmic Atlas',
    lead: 'Investigate galactic morphology, dark matter rotation curves, supermassive central black holes, and James Webb deep-field galaxy discoveries.',
    highlights: ['Interactive Milky Way 3D cutaway, multi-wavelength views, and galaxy detail dossiers'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Observable Universe', path: '/universe' },
      { name: 'Galaxies' },
    ],
    internalLinks: [
      { label: 'Milky Way Galaxy', path: '/galaxies/milky-way' },
      { label: 'Black Holes', path: '/black-holes' },
      { label: 'Observable Universe', path: '/universe' },
    ],
    changefreq: 'weekly',
    priority: '0.9',
  },
  '/black-holes': {
    title: 'Black Holes Archive — Event Horizons, M87* & Sagittarius A* | Universe Facts',
    description:
      'Understand stellar-mass and supermassive black holes, Event Horizon Telescope imaging, Hawking radiation, relativistic time dilation, and gravitational lensing.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/ch13-hypernova-jet.jpg`,
    imageAlt: 'Relativistic astrophysics visualization near a black hole jet',
    h1: 'Black Holes & Relativistic Astrophysics Archive',
    lead: 'Scientific breakdown of Schwarzschild radii, Event Horizon Telescope VLBI interferometry (M87* and Sagittarius A*), Kerr spin physics, and LIGO black-hole mergers.',
    highlights: ['Interactive black hole accretion & time dilation simulator grounded in general relativity'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Observable Universe', path: '/universe' },
      { name: 'Black Holes' },
    ],
    internalLinks: [
      { label: 'Galaxies Atlas', path: '/galaxies' },
      { label: 'Stars & Supernovae', path: '/stars' },
      { label: 'Observable Universe', path: '/universe' },
    ],
    changefreq: 'weekly',
    priority: '0.9',
  },
  '/exoplanets': {
    title: 'Confirmed Exoplanets Catalog & Habitable Zone Lab | Universe Facts',
    description:
      'Browse confirmed extrasolar worlds queried from the NASA Exoplanet Archive alongside an interactive Earth Similarity Index (ESI) calculator and detection methods.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/ch95-exoplanets-search-other-worlds.png`,
    imageAlt: 'Extrasolar planets catalog and habitable zone analysis',
    h1: 'Confirmed Exoplanets & Habitable Worlds Catalog',
    lead: 'Explore confirmed worlds orbiting distant stars discovered via transit photometry (Kepler, TESS), radial velocity, and JWST atmospheric transmission spectroscopy.',
    highlights: ['Live NASA Exoplanet Archive feed plus habitable zone & detection-method filters'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Observable Universe', path: '/universe' },
      { name: 'Exoplanets' },
    ],
    internalLinks: [
      { label: 'Stars Catalog', path: '/stars' },
      { label: 'Planets Catalog', path: '/planets' },
      { label: 'James Webb Mission', path: '/missions/james-webb' },
    ],
    changefreq: 'weekly',
    priority: '0.8',
  },
  '/nebulae': {
    title: 'Nebulae & Stellar Nurseries — Orion, Carina & Crab | Universe Facts',
    description:
      'Inspect emission nebulae, planetary nebulae, and supernova remnants with emission-line spectroscopy (H-alpha, [O III]) from Hubble and JWST observations.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/era02-carina-cliffs.jpg`,
    imageAlt: 'JWST infrared view of the Carina Nebula cosmic cliffs',
    h1: 'Nebulae & Star-Forming Nurseries Gallery',
    lead: 'Visual and spectroscopic guide to ionized H II regions, dying low-mass stars, and expanding supernova blast waves sculpting interstellar chemistry.',
    highlights: ['Emission-line spectroscopy explorer and Hubble / JWST verified observations'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Observable Universe', path: '/universe' },
      { name: 'Nebulae' },
    ],
    internalLinks: [
      { label: 'Stars & Fusion', path: '/stars' },
      { label: 'Galaxies Atlas', path: '/galaxies' },
    ],
    changefreq: 'weekly',
    priority: '0.8',
  },
  '/missions': {
    title: 'NASA, ESA, ISRO & JAXA Space Missions Archive | Universe Facts',
    description:
      'Follow historic and active spacecraft missions including James Webb (JWST), Chandrayaan-3, Aditya-L1, Apollo, Voyager, Perseverance, Europa Clipper, and Hayabusa2.',
    ogType: 'website',
    pageType: 'WebPage',
    image: `${SITE_URL}/images/evolution/ch94-hubble-james-webb-deepest-views-universe.jpg`,
    imageAlt: 'Spacecraft telescope missions archive on Universe Facts',
    h1: 'Human & Robotic Space Missions Archive',
    lead: 'Comprehensive mission dossier covering active observatories, planetary rovers, lunar landers, and interstellar probes operated by NASA, ESA, ISRO, and JAXA.',
    highlights: ['Agency filters (NASA, ISRO, ESA, JAXA) and detailed mission telemetry pages'],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Space Missions' }],
    internalLinks: [
      { label: 'James Webb Telescope', path: '/missions/james-webb' },
      { label: 'Solar System Atlas', path: '/solar-system' },
      { label: 'Verified Facts', path: '/facts' },
    ],
    changefreq: 'daily',
    priority: '0.9',
  },
  '/universe': {
    title: 'Observable Universe, Big Bang & Cosmology Atlas | Universe Facts',
    description:
      'Understand cosmic inflation, the 93 billion light-year observable horizon, Cosmic Microwave Background (CMB), dark energy, and cosmic structure scales.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/ch06-wmap-cmb.png`,
    imageAlt: 'Cosmic Microwave Background full-sky temperature map',
    h1: 'Observable Universe & Modern Cosmology',
    lead: 'Explore the 13.8-billion-year expansion of spacetime, cosmic distance ladders, ESA Planck/Euclid sky surveys, and the boundary between observable and total cosmos.',
    highlights: ['Observable vs. entire Universe visualizer, Big Bang timeline, and multi-wavelength lab'],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Observable Universe' }],
    internalLinks: [
      { label: 'Cosmic Timeline', path: '/timeline' },
      { label: 'Galaxies Atlas', path: '/galaxies' },
      { label: 'Multiverse Physics', path: '/multiverse' },
    ],
    changefreq: 'weekly',
    priority: '0.9',
  },
  '/timeline': {
    title: '13.8 Billion Year Cosmic Timeline — Big Bang to Present | Universe Facts',
    description:
      'Chronological 13.8-billion-year timeline spanning Planck epoch, nucleosynthesis, first stars, Solar System formation, biological evolution, and space exploration.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/ch01-cosmic-inflation.jpg`,
    imageAlt: '13.8 billion year cosmic expansion timeline illustration',
    h1: '13.8 Billion Year Cosmic Timeline',
    lead: 'Trace major physical, chemical, planetary, and biological milestones from primordial cosmic inflation to Earth’s biosphere and orbital telescopes.',
    highlights: ['Chronological milestones linking cosmology directly to planetary and biological history'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Observable Universe', path: '/universe' },
      { name: 'Cosmic Timeline' },
    ],
    internalLinks: [
      { label: 'Evolution of Everything', path: '/evolution-of-everything' },
      { label: 'Observable Universe', path: '/universe' },
    ],
    changefreq: 'monthly',
    priority: '0.8',
  },
  '/evolution': {
    title: 'Cosmic & Biological Evolution on Earth | Universe Facts',
    description:
      'Discover how stellar nucleosynthesis, prebiotic chemistry, photosynthesis, mass extinctions, and natural selection shaped life on Planet Earth.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/diversity-of-life-evolution.jpg`,
    imageAlt: 'Scale and evolutionary diversity of life on Planet Earth',
    h1: 'Cosmic Origins & Biological Evolution on Earth',
    lead: 'Connecting astrophysics and biology—from heavy-element forging in supernovae to genetic inheritance, Precambrian ecosystems, and modern biodiversity.',
    highlights: ['Full-resolution biological & cosmic scale plate and 8-era story integration'],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Evolution & Biodiversity' }],
    internalLinks: [
      { label: 'Evolution of Everything (100 Chapters)', path: '/evolution-of-everything' },
      { label: 'Species Explorer', path: '/species' },
      { label: 'Planet Earth', path: '/earth' },
    ],
    changefreq: 'monthly',
    priority: '0.8',
  },
  '/evolution-of-everything': {
    title: 'Evolution of Everything — 100 Chapters of Cosmic History | Universe Facts',
    description:
      'Interactive 100-chapter documentary spanning 13.8 billion years across 8 cosmic, geological, biological, and human eras on Universe Facts.',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/ch10-hubble-deep-field.jpg`,
    imageAlt: 'Evolution of Everything 100-chapter cosmic documentary',
    h1: 'Evolution of Everything — 13.8 Billion Year Story',
    lead: 'Read a structured 100-chapter scientific narrative tracing physics, stars, Earth formation, abiogenesis, animals, human civilization, and modern science across 8 eras.',
    highlights: ['8 curated chronological eras and 100 illustrated scientific chapters with progress tracking'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Evolution', path: '/evolution' },
      { name: 'Evolution of Everything' },
    ],
    internalLinks: [
      { label: 'View All 100 Chapters', path: '/evolution-of-everything/all' },
      { label: 'Chapter 1: Cosmic Inflation', path: '/evolution-of-everything/cosmic-inflation-space-time' },
      { label: 'Species Explorer', path: '/species' },
    ],
    changefreq: 'weekly',
    priority: '0.9',
  },
  '/evolution-of-everything/all': {
    title: 'All 100 Chapters — Evolution of Everything Index | Universe Facts',
    description:
      'Complete 100-chapter directory of cosmic, geological, biological, and technological evolution across 8 eras on Universe Facts.',
    ogType: 'website',
    pageType: 'WebPage',
    image: `${SITE_URL}/images/evolution/ch01-cosmic-inflation.jpg`,
    imageAlt: 'Complete 100 chapter cosmic evolution index',
    h1: 'All 100 Chapters — Evolution of Everything',
    lead: 'Complete searchable index of all 100 scientific chapters from Big Bang inflation and first stars through human spaceflight.',
    highlights: ['Instant filtering by era, search keywords, and reading status'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Evolution of Everything', path: '/evolution-of-everything' },
      { name: 'All Chapters' },
    ],
    internalLinks: [
      { label: 'Story Overview', path: '/evolution-of-everything' },
      { label: 'Cosmic Timeline', path: '/timeline' },
    ],
    changefreq: 'weekly',
    priority: '0.8',
  },
  '/species': {
    title: 'Species Explorer — Discover Life on Earth (GBIF & iNaturalist) | Universe Facts',
    description:
      'Browse curated animal, plant, fungal, marine, and microbial species dossiers enriched with live iNaturalist photography, IUCN status, and GBIF distribution maps.',
    ogType: 'website',
    pageType: 'WebPage',
    image: `${SITE_URL}/images/diversity-of-life-evolution.jpg`,
    imageAlt: 'Earth Species Explorer biological diversity guide',
    h1: 'Species Explorer — Biodiversity Atlas of Earth',
    lead: 'Inspect verified morphology, sensory biology, habitat distribution, and IUCN conservation records across mammals, birds, reptiles, marine life, insects, fungi, and microbes.',
    highlights: ['Live GBIF Backbone Taxonomy and iNaturalist photo integration across all curated taxa'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Planet Earth', path: '/earth' },
      { name: 'Species Explorer' },
    ],
    internalLinks: [
      { label: 'Planet Earth 3D', path: '/earth' },
      { label: 'Evolution & Biodiversity', path: '/evolution' },
      { label: 'Scientific Sources', path: '/sources' },
    ],
    changefreq: 'weekly',
    priority: '0.9',
  },
  '/multiverse': {
    title: 'Multiverse Hypotheses & Theoretical Cosmology | Universe Facts',
    description:
      'Careful physics separation between established cosmology and speculative multiverse hypotheses (eternal inflation, Many-Worlds quantum mechanics, Level I–IV horizons).',
    ogType: 'article',
    pageType: 'Article',
    image: `${SITE_URL}/images/evolution/ch02-fundamental-forces.jpg`,
    imageAlt: 'Theoretical cosmology and multiverse hypothesis comparison',
    h1: 'Multiverse Hypotheses & Scientific Boundaries',
    lead: 'An objective physics examination of eternal inflation, quantum Many-Worlds, and cosmic horizon models—explicitly distinguishing testable hypotheses from measured observation.',
    highlights: ['Strict empirical status labels separating unproven theory from CMB measurements'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Observable Universe', path: '/universe' },
      { name: 'Multiverse' },
    ],
    internalLinks: [
      { label: 'Observable Universe', path: '/universe' },
      { label: 'Methodology & Rigor', path: '/about' },
    ],
    changefreq: 'monthly',
    priority: '0.7',
  },
  '/about': {
    title: 'About Universe Facts — Editorial Standards & Scientific Sources | Universe Facts',
    description:
      'Learn about Universe Facts, an independent astronomy and science education platform committed to institutional provenance from NASA, ESA, ISRO, JAXA, NOAA, and GBIF.',
    ogType: 'website',
    pageType: 'WebPage',
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'About Universe Facts science editorial methodology',
    h1: 'About Universe Facts — Mission & Scientific Methodology',
    lead: 'Universe Facts is an independent astronomy and natural science education platform dedicated to verifiable physical telemetry, transparent institutional citations, and honest uncertainty labels.',
    highlights: [
      'Institutional priority hierarchy led by NASA, ESA, ISRO, JAXA, NOAA, USGS, GBIF, and IUCN',
      'Four-tier certainty labeling (Observed, Measured, Estimated, Hypothesis) with zero fabrication',
    ],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'About' }],
    internalLinks: [
      { label: 'Scientific Sources Directory', path: '/sources' },
      { label: 'Contact & Data Corrections', path: '/contact' },
      { label: 'Privacy Policy', path: '/privacy' },
    ],
    changefreq: 'monthly',
    priority: '0.7',
  },
  '/sources': {
    title: 'Verified Scientific Sources & Agencies Directory | Universe Facts',
    description:
      'Complete institutional directory of NASA, ESA, ISRO, JAXA, NOAA, USGS, Caltech Exoplanet Archive, GBIF, iNaturalist, and IUCN data sources cited across Universe Facts.',
    ogType: 'website',
    pageType: 'WebPage',
    h1: 'Scientific Data & Institutional Source Directory',
    lead: 'Inspect every public space agency catalog, astronomical observatory, Earth monitoring network, and biological database powering records across Universe Facts.',
    highlights: ['Direct links to primary NASA JPL, ESA Gaia, ISRO, NOAA, and GBIF institutional archives'],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Sources' }],
    internalLinks: [
      { label: 'About & Methodology', path: '/about' },
      { label: 'Contact Editorial Team', path: '/contact' },
      { label: 'Verified Facts', path: '/facts' },
    ],
    changefreq: 'monthly',
    priority: '0.7',
  },
  '/contact': {
    title: 'Contact Universe Facts — Scientific Corrections & Inquiries | Universe Facts',
    description:
      'Contact the Universe Facts editorial and science engineering team for data corrections, peer-reviewed updates, educational partnerships, or technical feedback.',
    ogType: 'website',
    pageType: 'WebPage',
    h1: 'Contact Universe Facts Editorial Team',
    lead: 'Reach our science editorial team directly at imbhuvi91@gmail.com or submit peer-reviewed citations, error corrections, and educational inquiries online.',
    highlights: ['24–48 hour inquiry review against primary NASA, ESA, ISRO, and GBIF catalogs'],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Contact' }],
    internalLinks: [
      { label: 'About & Editorial Policy', path: '/about' },
      { label: 'Scientific Sources', path: '/sources' },
    ],
    changefreq: 'monthly',
    priority: '0.6',
  },
  '/privacy': {
    title: 'Privacy Policy | Universe Facts',
    description:
      'Read the Universe Facts privacy policy covering aggregate analytics, local preferences, API proxies, and contact inquiry handling.',
    ogType: 'website',
    pageType: 'WebPage',
    h1: 'Privacy Policy — Universe Facts',
    lead: 'Transparency disclosure covering anonymized analytics, local theme/reading-progress storage, and direct contact inquiry privacy on Universe Facts.',
    highlights: ['No invasive third-party advertising trackers or personal data sales'],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Privacy Policy' }],
    internalLinks: [
      { label: 'Terms of Use', path: '/terms' },
      { label: 'Scientific Disclaimer', path: '/disclaimer' },
      { label: 'Credits', path: '/credits' },
    ],
    changefreq: 'monthly',
    priority: '0.4',
  },
  '/terms': {
    title: 'Terms of Use | Universe Facts',
    description: 'Terms of use governing educational access, open scientific citation, and interactive tools on Universe Facts.',
    ogType: 'website',
    pageType: 'WebPage',
    h1: 'Terms of Use — Universe Facts',
    lead: 'Educational usage terms and attribution responsibilities for Universe Facts resources.',
    highlights: ['Free educational and academic research usage guidelines'],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Terms of Use' }],
    internalLinks: [
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Credits', path: '/credits' },
    ],
    changefreq: 'monthly',
    priority: '0.3',
  },
  '/disclaimer': {
    title: 'Scientific Accuracy Disclaimer | Universe Facts',
    description:
      'Understand measurement uncertainty, model estimates, and theoretical astrophysics disclosures on Universe Facts.',
    ogType: 'website',
    pageType: 'WebPage',
    h1: 'Scientific Accuracy & Data Disclaimer',
    lead: 'Disclosures regarding ongoing space-agency revisions, statistical approximations, and conceptual illustrations vs. direct telescope photography.',
    highlights: ['Clear separation between Measured observations and theoretical astrophysics models'],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Scientific Disclaimer' }],
    internalLinks: [
      { label: 'Sources Directory', path: '/sources' },
      { label: 'About Methodology', path: '/about' },
    ],
    changefreq: 'monthly',
    priority: '0.4',
  },
  '/credits': {
    title: 'Space Agency & Media Attribution Credits | Universe Facts',
    description:
      'Attribution credits for NASA, ESA, Hubble, JWST, ISRO, JAXA, NOAA, USGS, Wikimedia Commons, and iNaturalist imagery and datasets.',
    ogType: 'website',
    pageType: 'WebPage',
    h1: 'Image & Institutional Data Credits',
    lead: 'Acknowledgments and licensing credits for open scientific imagery and datasets used across Universe Facts.',
    highlights: ['NASA public-domain imagery, ESA/Hubble/JWST CC-BY assets, and iNaturalist contributor credits'],
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Credits' }],
    internalLinks: [
      { label: 'Sources Directory', path: '/sources' },
      { label: 'About Universe Facts', path: '/about' },
    ],
    changefreq: 'monthly',
    priority: '0.4',
  },
};

export function normalizePathname(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

function toAbsoluteUrl(urlOrPath?: string): string {
  if (!urlOrPath) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  return `${SITE_URL}${urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`}`;
}

export function resolveRouteSeo(rawPathname: string): RouteSeoData {
  const path = normalizePathname(rawPathname);

  if (
    path === '/universefactcontrol' ||
    path === '/admin' ||
    path.startsWith('/admin/')
  ) {
    return {
      path,
      title: `Administration Portal | ${BRAND_NAME}`,
      description: 'Protected editorial management console for Universe Facts.',
      canonicalUrl: `${SITE_URL}${path}`,
      ogType: 'website',
      image: DEFAULT_OG_IMAGE,
      imageAlt: `${BRAND_NAME} Administration`,
      noindex: true,
      pageType: 'WebPage',
      h1: `${BRAND_NAME} Administration`,
      lead: 'Protected administrative portal.',
      breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Admin' }],
      internalLinks: [{ label: 'Return to Public Atlas', path: '/' }],
    };
  }

  const staticEntry = STATIC_PUBLIC_ROUTES[path];
  if (staticEntry) {
    return {
      path,
      title: staticEntry.title,
      description: staticEntry.description,
      canonicalUrl: `${SITE_URL}${path === '/' ? '/' : path}`,
      ogType: staticEntry.ogType,
      image: staticEntry.image || DEFAULT_OG_IMAGE,
      imageAlt: staticEntry.imageAlt || staticEntry.h1,
      pageType: staticEntry.pageType,
      h1: staticEntry.h1,
      lead: staticEntry.lead,
      highlights: staticEntry.highlights,
      breadcrumbs: staticEntry.breadcrumbs,
      internalLinks: staticEntry.internalLinks,
    };
  }

  if (path.startsWith('/planets/')) {
    const slug = path.slice('/planets/'.length).toLowerCase();
    const planet = planetsData.find((p) => p.id.toLowerCase() === slug);
    if (planet) {
      return {
        path,
        title: `${planet.name} Facts, 3D Model, Mass & Orbit | ${BRAND_NAME}`,
        description: `${planet.subtitle}. ${planet.summary}`.slice(0, 160),
        canonicalUrl: `${SITE_URL}/planets/${planet.id}`,
        ogType: 'article',
        image: toAbsoluteUrl(planet.heroImage || planet.image),
        imageAlt: `${planet.name} (${planet.type}) photograph and telemetry`,
        pageType: 'Article',
        h1: `${planet.name} — ${planet.type} Planetary Dossier`,
        lead: planet.summary,
        highlights: [
          `Diameter: ${planet.physical.diameter} · Gravity: ${planet.physical.gravity}`,
          `Distance from Sun: ${planet.orbit.distanceFromSun} · Orbit: ${planet.orbit.orbitalPeriod}`,
        ],
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Solar System', path: '/solar-system' },
          { name: 'Planets', path: '/planets' },
          { name: planet.name },
        ],
        internalLinks: [
          { label: 'All Planets', path: '/planets' },
          { label: 'Compare Planets', path: '/planet-compare' },
          { label: 'Solar System Atlas', path: '/solar-system' },
        ],
      };
    }
  }

  if (path.startsWith('/galaxies/')) {
    const slug = path.slice('/galaxies/'.length).toLowerCase();
    const galaxy = galaxiesData.find((g) => g.id.toLowerCase() === slug);
    if (galaxy) {
      return {
        path,
        title: `${galaxy.name} — Distance, Stars & Structure | ${BRAND_NAME}`,
        description: `${galaxy.type} galaxy at ${galaxy.distance}. ${galaxy.description}`.slice(0, 160),
        canonicalUrl: `${SITE_URL}/galaxies/${galaxy.id}`,
        ogType: 'article',
        image: toAbsoluteUrl(galaxy.image),
        imageAlt: `${galaxy.name} extragalactic observatory view`,
        pageType: 'Article',
        h1: galaxy.name,
        lead: galaxy.description,
        highlights: [
          `Type: ${galaxy.type} · Distance: ${galaxy.distance}`,
          `Estimated stars: ${galaxy.starCountEstimate} · Diameter: ${galaxy.diameter}`,
        ],
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Observable Universe', path: '/universe' },
          { name: 'Galaxies', path: '/galaxies' },
          { name: galaxy.name },
        ],
        internalLinks: [
          { label: 'All Galaxies', path: '/galaxies' },
          { label: 'Black Holes Archive', path: '/black-holes' },
          { label: 'Observable Universe', path: '/universe' },
        ],
      };
    }
  }

  if (path.startsWith('/missions/')) {
    const slug = path.slice('/missions/'.length).toLowerCase();
    const mission = EXTENDED_MISSIONS_DATA.find((m) => m.id.toLowerCase() === slug);
    if (mission) {
      return {
        path,
        title: `${mission.name} (${mission.agency}) Mission Facts & Discoveries | ${BRAND_NAME}`,
        description: `${mission.status} ${mission.agency} ${mission.missionType} launched ${mission.launchDate}. ${mission.description}`.slice(0, 160),
        canonicalUrl: `${SITE_URL}/missions/${mission.id}`,
        ogType: 'article',
        image: toAbsoluteUrl(mission.image),
        imageAlt: `${mission.name} spacecraft imagery`,
        pageType: 'Article',
        h1: mission.name,
        lead: mission.description,
        highlights: mission.majorDiscoveries.slice(0, 3),
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Space Missions', path: '/missions' },
          { name: mission.name },
        ],
        internalLinks: [
          { label: 'All Space Missions', path: '/missions' },
          { label: 'Solar System Atlas', path: '/solar-system' },
          { label: 'Verified Facts', path: '/facts' },
        ],
      };
    }
  }

  if (path.startsWith('/evolution-of-everything/')) {
    const slug = path.slice('/evolution-of-everything/'.length).toLowerCase();
    const chapter = EVOLUTION_CHAPTERS_DATA.find((c) => c.slug.toLowerCase() === slug || c.id.toLowerCase() === slug);
    if (chapter) {
      const era = EVOLUTION_ERAS_DATA.find((e) => e.id === chapter.eraId);
      return {
        path,
        title: `Ch. ${chapter.chapterNumber}: ${chapter.title} | ${BRAND_NAME}`,
        description: `${chapter.timePeriod} — ${chapter.shortDescription || chapter.subtitle}`.slice(0, 160),
        canonicalUrl: `${SITE_URL}/evolution-of-everything/${chapter.slug}`,
        ogType: 'article',
        image: toAbsoluteUrl(chapter.heroImage),
        imageAlt: chapter.heroImageAlt || chapter.title,
        pageType: 'Article',
        h1: `${chapter.title} (Chapter ${chapter.chapterNumber})`,
        lead: chapter.shortDescription || chapter.subtitle,
        highlights: [
          `Era: ${era?.title || 'Cosmic & Biological Evolution'} (${chapter.timePeriod})`,
          ...(chapter.interestingFacts || []).slice(0, 2),
        ],
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Evolution of Everything', path: '/evolution-of-everything' },
          { name: `Ch. ${chapter.chapterNumber}: ${chapter.title}` },
        ],
        internalLinks: [
          { label: 'All 100 Chapters', path: '/evolution-of-everything/all' },
          { label: 'Evolution Hub', path: '/evolution-of-everything' },
          { label: 'Cosmic Timeline', path: '/timeline' },
        ],
      };
    }
  }

  if (path.startsWith('/species/')) {
    const slug = path.slice('/species/'.length).toLowerCase();
    const species = speciesData.find((s) => s.slug.toLowerCase() === slug);
    if (species) {
      return {
        path,
        title: `${species.commonName} (${species.scientificName}) Facts, Habitat & Senses | ${BRAND_NAME}`,
        description: `${species.shortFact} IUCN Status: ${species.conservation.status}.`.slice(0, 160),
        canonicalUrl: `${SITE_URL}/species/${species.slug}`,
        ogType: 'article',
        image: toAbsoluteUrl(species.media[0]?.url),
        imageAlt: `${species.commonName} (${species.scientificName}) photograph`,
        pageType: 'Article',
        h1: `${species.commonName} (${species.scientificName})`,
        lead: species.description,
        highlights: [
          `Category: ${species.category} · IUCN: ${species.conservation.status} (${species.conservation.code})`,
          `Habitat: ${species.habitat.primaryHabitat}`,
        ],
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Planet Earth', path: '/earth' },
          { name: 'Species Explorer', path: '/species' },
          { name: species.commonName },
        ],
        internalLinks: [
          { label: 'All Species', path: '/species' },
          { label: 'Planet Earth', path: '/earth' },
          { label: 'Evolution on Earth', path: '/evolution' },
        ],
      };
    }
  }

  return {
    path,
    title: `Page Not Found (404) | ${BRAND_NAME}`,
    description: `The requested page was not found. Browse verified astronomy, planet, galaxy, mission, and species guides on ${BRAND_NAME}.`,
    canonicalUrl: `${SITE_URL}/`,
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
    imageAlt: BRAND_NAME,
    noindex: true,
    pageType: 'WebPage',
    h1: '404 — Page Not Found',
    lead: 'The page or cosmic record you requested does not exist or may have moved.',
    breadcrumbs: [{ name: 'Home', path: '/' }, { name: '404 Not Found' }],
    internalLinks: CORE_EXPLORE_LINKS.slice(0, 6),
  };
}

export function buildStructuredDataGraph(seo: RouteSeoData): Record<string, unknown> {
  if (seo.noindex) {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: seo.title,
      url: seo.canonicalUrl,
    };
  }

  const orgId = `${SITE_URL}/#organization`;
  const siteId = `${SITE_URL}/#website`;
  const graph: Record<string, unknown>[] = [];

  if (seo.path === '/') {
    graph.push({
      '@type': 'Organization',
      '@id': orgId,
      name: BRAND_NAME,
      alternateName: BRAND_ALTERNATE_NAME,
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      description:
        'Independent interactive astronomy, astrophysics, space mission, and natural science education platform sourced from NASA, ESA, ISRO, JAXA, NOAA, and GBIF.',
      logo: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/#logo`,
        url: BRAND_LOGO_URL,
        width: 512,
        height: 512,
        caption: BRAND_NAME,
      },
    });

    graph.push({
      '@type': 'WebSite',
      '@id': siteId,
      url: `${SITE_URL}/`,
      name: BRAND_NAME,
      alternateName: [BRAND_ALTERNATE_NAME, 'Universe Facts Interactive Cosmic Atlas'],
      description: seo.description,
      publisher: { '@id': orgId },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/facts?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    });

    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#webapp`,
      name: `${BRAND_NAME} — Interactive Cosmic Atlas`,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web, Android',
      url: `${SITE_URL}/`,
      author: { '@id': orgId },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Interactive 3D Planet Earth & Solar System orbital atlas',
        'Verified astronomy, galaxy, black hole, and exoplanet facts',
        'Live NASA APOD, Near-Earth Asteroids, GBIF, and iNaturalist science feeds',
      ],
    });
  } else {
    graph.push({
      '@type': 'Organization',
      '@id': orgId,
      name: BRAND_NAME,
      alternateName: BRAND_ALTERNATE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: BRAND_LOGO_URL,
      },
    });
  }

  const imageObj = {
    '@type': 'ImageObject',
    '@id': `${seo.canonicalUrl}#primaryimage`,
    url: seo.image,
    caption: seo.imageAlt,
  };
  graph.push(imageObj);

  if (seo.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${seo.canonicalUrl}#breadcrumb`,
      itemListElement: seo.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.path ? `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}` : seo.canonicalUrl,
      })),
    });
  }

  const webPageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${seo.canonicalUrl}#webpage`,
    url: seo.canonicalUrl,
    name: seo.title,
    description: seo.description,
    isPartOf: { '@id': siteId },
    primaryImageOfPage: { '@id': `${seo.canonicalUrl}#primaryimage` },
    dateModified: SEO_LASTMOD,
    inLanguage: 'en',
  };
  if (seo.breadcrumbs.length > 0) {
    webPageNode.breadcrumb = { '@id': `${seo.canonicalUrl}#breadcrumb` };
  }
  graph.push(webPageNode);

  if (seo.pageType === 'Article') {
    graph.push({
      '@type': 'Article',
      '@id': `${seo.canonicalUrl}#article`,
      headline: seo.h1,
      description: seo.description,
      image: { '@id': `${seo.canonicalUrl}#primaryimage` },
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      dateModified: SEO_LASTMOD,
      mainEntityOfPage: { '@id': `${seo.canonicalUrl}#webpage` },
      isAccessibleForFree: true,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function getAllIndexableSitemapEntries(): Array<{
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}> {
  const entries: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [];
  const seen = new Set<string>();

  const pushEntry = (path: string, changefreq: string, priority: string) => {
    const clean = normalizePathname(path);
    const loc = `${SITE_URL}${clean === '/' ? '/' : clean}`;
    if (seen.has(loc)) return;
    seen.add(loc);
    entries.push({ loc, lastmod: SEO_LASTMOD, changefreq, priority });
  };

  for (const [path, meta] of Object.entries(STATIC_PUBLIC_ROUTES)) {
    pushEntry(path, meta.changefreq, meta.priority);
  }

  for (const planet of planetsData) {
    pushEntry(`/planets/${planet.id}`, 'weekly', '0.8');
  }

  for (const galaxy of galaxiesData) {
    pushEntry(`/galaxies/${galaxy.id}`, 'weekly', '0.8');
  }

  for (const mission of EXTENDED_MISSIONS_DATA) {
    pushEntry(`/missions/${mission.id}`, 'weekly', '0.8');
  }

  for (const chapter of EVOLUTION_CHAPTERS_DATA) {
    pushEntry(`/evolution-of-everything/${chapter.slug}`, 'monthly', '0.7');
  }

  for (const species of speciesData) {
    pushEntry(`/species/${species.slug}`, 'monthly', '0.7');
  }

  return entries;
}
