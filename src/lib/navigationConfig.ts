import type { ComponentType } from 'react';
import {
  Atom,
  BookOpen,
  CircleDot,
  Clock,
  Compass,
  Dna,
  Flame,
  Globe,
  Info,
  Layers,
  Mail,
  Moon,
  Orbit,
  PawPrint,
  Rocket,
  ShieldCheck,
  Sparkles,
  Sun,
  Telescope,
} from 'lucide-react';
import { GalaxySpiralIcon, RingedPlanetIcon } from '../components/AstronomyIcons';

export interface NavSubLink {
  navKey?: string;
  label: string;
  path: string;
  description: string;
  badge?: string;
}

export interface HeaderDropdownGroup {
  id: string;
  label: string;
  path: string;
  matchPaths: string[];
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  alignRight?: boolean;
  items: NavSubLink[];
}

export interface AtlasDirectoryEntry {
  navKey?: string;
  footerKey?: string;
  title: string;
  path: string;
  category: 'Earth & Life' | 'Solar System' | 'Deep Space' | 'Missions' | 'Knowledge Base';
  description: string;
  keywords: string[];
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
}

export const HEADER_NAV_GROUPS: HeaderDropdownGroup[] = [
  {
    id: 'explore',
    label: 'Explore',
    path: '/',
    matchPaths: ['/', '/facts', '/timeline', '/planet-compare', '/sources'],
    icon: Compass,
    items: [
      { navKey: 'home', label: 'Home / Explore All', path: '/', description: 'Main Cosmic Atlas discovery hub and live feeds' },
      { navKey: 'facts', label: 'Facts', path: '/facts', description: 'Browse peer-reviewed astronomy & space facts' },
      { navKey: 'timeline', label: 'Timeline', path: '/timeline', description: '13.8 billion years from Big Bang to the Space Age' },
      { navKey: 'evolutionOfEverything', label: 'Evolution of Everything', path: '/evolution-of-everything', description: 'Chapter-by-chapter 13.8B year interactive science documentary', badge: 'Series' },
      { navKey: 'compare', label: 'Compare', path: '/planet-compare', description: 'Side-by-side planetary size, mass, and gravity lab' },
      { navKey: 'sources', label: 'Scientific Sources', path: '/sources', description: 'Agency citations and reference data provenance' },
    ],
  },
  {
    id: 'earth',
    label: 'Earth',
    path: '/earth',
    matchPaths: ['/earth'],
    icon: Globe,
    items: [
      { navKey: 'earth3d', label: 'Earth 3D Digital Twin', path: '/earth', description: 'Interactive globe, atmosphere, and orbital telemetry' },
      { navKey: 'satellites', label: 'Satellite Control Room', path: '/earth#satellites', description: 'NASA & NOAA active Earth-observing satellites' },
      { navKey: 'oceans', label: 'Deep Oceans & Geology', path: '/earth#oceans', description: 'Bathymetry, mid-ocean ridges, and plate tectonics' },
      { navKey: 'earthSpecies', label: 'Earth Biosphere (Species)', path: '/species', description: 'Biodiversity across Earth habitats & biomes' },
      { navKey: 'evolutionOfLife', label: 'Evolution of Life', path: '/evolution', description: '4+ billion years from prebiotic oceans to Homo sapiens' },
    ],
  },
  {
    id: 'solar-system',
    label: 'Solar System',
    path: '/solar-system',
    matchPaths: ['/solar-system', '/planets', '/moons'],
    icon: RingedPlanetIcon,
    items: [
      { navKey: 'solarSystem', label: 'Solar System', path: '/solar-system', description: 'Interactive 3D orbits, Sun physics, and belts' },
      { navKey: 'planets', label: 'Planets', path: '/planets', description: 'Mercury through Neptune plus dwarf worlds' },
      { navKey: 'moons', label: 'Moons', path: '/moons', description: 'Ocean worlds, Titan, Europa, Io, and Earth’s Moon' },
      { navKey: 'planetCompare', label: 'Planet Compare', path: '/planet-compare', description: 'Quantitative planetary engineering comparison' },
    ],
  },
  {
    id: 'species',
    label: 'Species',
    path: '/species',
    matchPaths: ['/species', '/evolution', '/evolution-of-everything'],
    icon: PawPrint,
    items: [
      { navKey: 'speciesExplorer', label: 'Species Explorer', path: '/species', description: 'Taxonomy, senses, adaptations, and IUCN status' },
      { navKey: 'evolutionBiodiversity', label: 'Evolution and Biodiversity', path: '/evolution', description: 'Scale chart & deep-time evolutionary milestones' },
      { navKey: 'evolutionNew', label: 'Evolution of Everything', path: '/evolution-of-everything', description: '10 eras, interactive chapters, quizzes & timelines', badge: 'New' },
      { navKey: 'planetEarth', label: 'Planet Earth', path: '/earth', description: 'Planetary environment supporting terrestrial life' },
    ],
  },
  {
    id: 'deep-space',
    label: 'Deep Space',
    path: '/universe',
    matchPaths: ['/stars', '/galaxies', '/nebulae', '/black-holes', '/exoplanets', '/universe', '/multiverse'],
    icon: Telescope,
    alignRight: true,
    items: [
      { navKey: 'stars', label: 'Stars', path: '/stars', description: 'Main-sequence dwarfs, supergiants, and pulsars' },
      { navKey: 'galaxies', label: 'Galaxies', path: '/galaxies', description: 'Milky Way, Andromeda, clusters, and rotation labs' },
      { navKey: 'nebulae', label: 'Nebulae', path: '/nebulae', description: 'Star-forming pillars, planetary shells, and remnants' },
      { navKey: 'blackHoles', label: 'Black Holes', path: '/black-holes', description: 'Event horizons, EHT shadows, and Sagittarius A*' },
      { navKey: 'exoplanets', label: 'Exoplanets', path: '/exoplanets', description: '5,600+ confirmed alien worlds from Caltech TAP' },
      { navKey: 'universe', label: 'Universe', path: '/universe', description: 'Observable 93B ly horizon, CMB, and dark energy' },
      { navKey: 'multiverse', label: 'Multiverse', path: '/multiverse', description: 'Eternal inflation & theoretical physics models' },
    ],
  },
  {
    id: 'missions',
    label: 'Missions',
    path: '/missions',
    matchPaths: ['/missions'],
    icon: Rocket,
    alignRight: true,
    items: [
      { navKey: 'missionsArchive', label: 'Missions Archive', path: '/missions', description: 'All NASA, ESA, ISRO & JAXA spacecraft dossiers' },
      { navKey: 'jwst', label: 'James Webb Space Telescope', path: '/missions/james-webb', badge: 'NASA/ESA', description: 'Infrared deep-field observatory at Sun-Earth L2' },
      { navKey: 'chandrayaan3', label: 'Chandrayaan-3', path: '/missions/chandrayaan-3', badge: 'ISRO', description: 'Historic lunar south pole soft-landing mission' },
      { navKey: 'perseverance', label: 'Mars Perseverance', path: '/missions/perseverance-rover', badge: 'NASA', description: 'Jezero Crater astrobiology & sample cache rover' },
      { navKey: 'adityaL1', label: 'Aditya-L1', path: '/missions/aditya-l1', badge: 'ISRO', description: 'Continuous solar corona & space weather observatory' },
      { navKey: 'voyager1', label: 'Voyager 1', path: '/missions/voyager-1', badge: 'NASA', description: 'Farthest human-made spacecraft in interstellar space' },
    ],
  },
];

export const ATLAS_DIRECTORY_ITEMS: AtlasDirectoryEntry[] = [
  {
    navKey: 'earth3d',
    footerKey: 'earth3d',
    title: 'Planet Earth 3D',
    path: '/earth',
    category: 'Earth & Life',
    description: 'Real-time 3D Earth visualization, atmospheric shells, oceans, and tectonic plates.',
    keywords: ['earth', 'atmosphere', 'oceans', 'tectonics', 'satellites'],
    icon: Globe,
  },
  {
    navKey: 'speciesExplorer',
    footerKey: 'species',
    title: 'Species Explorer',
    path: '/species',
    category: 'Earth & Life',
    description: 'Explore biodiversity across 11 biological groups with verified senses and IUCN data.',
    keywords: ['biology', 'animals', 'plants', 'fungi', 'microorganisms', 'taxonomy'],
    icon: PawPrint,
  },
  {
    navKey: 'evolutionBiodiversity',
    footerKey: 'evolution',
    title: 'Evolution & Biodiversity',
    path: '/evolution',
    category: 'Earth & Life',
    description: 'Cosmic element origins through 8 evolutionary epochs and scale comparisons.',
    keywords: ['evolution', 'dna', 'diversity', 'luca', 'cambrian'],
    icon: Dna,
  },
  {
    navKey: 'solarSystem',
    footerKey: 'solarSystem',
    title: 'Solar System Atlas',
    path: '/solar-system',
    category: 'Solar System',
    description: '3D orbital simulation, Sun telemetry, Kuiper Belt, and asteroid dynamics.',
    keywords: ['orbits', 'sun', 'asteroids', 'solar system'],
    icon: Orbit,
  },
  {
    navKey: 'planets',
    footerKey: 'planets',
    title: 'Planets Catalog',
    path: '/planets',
    category: 'Solar System',
    description: 'Detailed profiles for Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, and Pluto.',
    keywords: ['mars', 'jupiter', 'saturn', 'planets', 'dwarf worlds'],
    icon: RingedPlanetIcon,
  },
  {
    navKey: 'moons',
    footerKey: 'moons',
    title: 'Moons Explorer',
    path: '/moons',
    category: 'Solar System',
    description: 'Natural satellites from subsurface oceans on Europa & Enceladus to Titan and Io.',
    keywords: ['europa', 'titan', 'enceladus', 'io', 'moon'],
    icon: Moon,
  },
  {
    navKey: 'compare',
    footerKey: 'compare',
    title: 'Planet Comparison Lab',
    path: '/planet-compare',
    category: 'Solar System',
    description: 'Quantitative comparison of planetary diameter, mass, surface gravity, and temperature.',
    keywords: ['compare', 'gravity', 'mass', 'diameter'],
    icon: Layers,
  },
  {
    navKey: 'stars',
    footerKey: 'stars',
    title: 'Stars & Stellar Evolution',
    path: '/stars',
    category: 'Deep Space',
    description: 'Main-sequence stars, red supergiants, Betelgeuse, Sirius, and white dwarfs.',
    keywords: ['stars', 'supergiant', 'sirius', 'betelgeuse', 'proxima'],
    icon: Sun,
  },
  {
    navKey: 'galaxies',
    footerKey: 'galaxies',
    title: 'Galaxies & Extragalactic Atlas',
    path: '/galaxies',
    category: 'Deep Space',
    description: 'Milky Way cutaway, Andromeda, dark matter rotation curves, and merger labs.',
    keywords: ['milky way', 'andromeda', 'clusters', 'dark matter'],
    icon: GalaxySpiralIcon,
  },
  {
    navKey: 'nebulae',
    footerKey: 'nebulae',
    title: 'Nebulae & Nurseries',
    path: '/nebulae',
    category: 'Deep Space',
    description: 'Emission nebulae, planetary remnants, Orion M42, and Pillars of Creation.',
    keywords: ['nebula', 'orion', 'crab', 'eagle nebula'],
    icon: Sparkles,
  },
  {
    navKey: 'blackHoles',
    footerKey: 'blackHoles',
    title: 'Black Holes Archive',
    path: '/black-holes',
    category: 'Deep Space',
    description: 'Relativistic singularities, Sagittarius A*, M87*, and Ton 618 measurements.',
    keywords: ['black hole', 'event horizon', 'm87', 'sagittarius'],
    icon: CircleDot,
  },
  {
    navKey: 'exoplanets',
    footerKey: 'exoplanets',
    title: 'Confirmed Exoplanets',
    path: '/exoplanets',
    category: 'Deep Space',
    description: 'Live Caltech NASA Exoplanet Archive TAP search across 5,600+ discovered worlds.',
    keywords: ['exoplanet', 'trappist', 'habitable zone', 'kepler'],
    icon: Atom,
  },
  {
    navKey: 'universe',
    footerKey: 'universe',
    title: 'Observable Universe',
    path: '/universe',
    category: 'Deep Space',
    description: '93-billion-light-year observable horizon, cosmic web filaments, CMB, and inflation.',
    keywords: ['universe', 'cmb', 'dark energy', 'cosmology'],
    icon: Telescope,
  },
  {
    navKey: 'multiverse',
    footerKey: 'multiverse',
    title: 'Multiverse Hypotheses',
    path: '/multiverse',
    category: 'Deep Space',
    description: 'Eternal inflation, Many-Worlds, string landscapes, and observational constraints.',
    keywords: ['multiverse', 'inflation', 'theoretical physics'],
    icon: Flame,
  },
  {
    navKey: 'missionsArchive',
    footerKey: 'missions',
    title: 'Space Missions Archive',
    path: '/missions',
    category: 'Missions',
    description: 'NASA, ESA, ISRO, and JAXA mission timelines, objectives, and discoveries.',
    keywords: ['nasa', 'isro', 'esa', 'jwst', 'chandrayaan'],
    icon: Rocket,
  },
  {
    navKey: 'facts',
    footerKey: 'facts',
    title: 'Verified Astronomy Facts',
    path: '/facts',
    category: 'Knowledge Base',
    description: 'Curated, searchable library of science-verified facts with institutional citations.',
    keywords: ['facts', 'trivia', 'verified', 'citations'],
    icon: BookOpen,
  },
  {
    navKey: 'timeline',
    footerKey: 'timeline',
    title: '13.8B Year Cosmic Timeline',
    path: '/timeline',
    category: 'Knowledge Base',
    description: 'Chronological epochs from Planck time to modern space observatories.',
    keywords: ['timeline', 'big bang', 'history'],
    icon: Clock,
  },
  {
    navKey: 'evolutionNew',
    title: 'Evolution of Everything (Documentary)',
    path: '/evolution-of-everything',
    category: 'Earth & Life',
    description: 'Interactive 10-era chapter series from the Big Bang to life, Homo sapiens, and modern science.',
    keywords: ['evolution of everything', 'chapters', 'big bang', 'homo sapiens', 'science history'],
    icon: Dna,
  },
  {
    navKey: 'sources',
    footerKey: 'sources',
    title: 'Scientific Data Sources',
    path: '/sources',
    category: 'Knowledge Base',
    description: 'Institutional repositories: NASA, JPL, ESA, ISRO, IAU, GBIF, iNaturalist, and IUCN.',
    keywords: ['sources', 'references', 'api', 'nasa'],
    icon: ShieldCheck,
  },
  {
    footerKey: 'about',
    title: 'About UniverseFacts',
    path: '/about',
    category: 'Knowledge Base',
    description: 'Mission, editorial accuracy standards, and observatory architecture.',
    keywords: ['about', 'editorial', 'platform'],
    icon: Info,
  },
  {
    footerKey: 'contact',
    title: 'Contact & Inquiries',
    path: '/contact',
    category: 'Knowledge Base',
    description: 'Submit scientific corrections, mission suggestions, or platform inquiries.',
    keywords: ['contact', 'feedback', 'support'],
    icon: Mail,
  },
];

export interface BreadcrumbCrumb {
  label: string;
  path?: string;
}

interface StaticRouteMeta {
  section: BreadcrumbCrumb;
  label: string;
  relatedPaths: string[];
}

export const ROUTE_BREADCRUMB_MAP: Record<string, StaticRouteMeta> = {
  '/facts': {
    section: { label: 'Explore', path: '/' },
    label: 'Verified Astronomy Facts',
    relatedPaths: ['/timeline', '/planet-compare', '/sources'],
  },
  '/timeline': {
    section: { label: 'Explore', path: '/' },
    label: 'Cosmic Timeline',
    relatedPaths: ['/evolution', '/universe', '/facts'],
  },
  '/planet-compare': {
    section: { label: 'Solar System', path: '/solar-system' },
    label: 'Compare Worlds',
    relatedPaths: ['/planets', '/solar-system', '/moons'],
  },
  '/earth': {
    section: { label: 'Earth', path: '/earth' },
    label: 'Digital Twin of Earth',
    relatedPaths: ['/species', '/evolution', '/moons'],
  },
  '/solar-system': {
    section: { label: 'Solar System', path: '/solar-system' },
    label: 'Solar System Atlas',
    relatedPaths: ['/planets', '/moons', '/planet-compare'],
  },
  '/planets': {
    section: { label: 'Solar System', path: '/solar-system' },
    label: 'Planets Catalog',
    relatedPaths: ['/solar-system', '/planet-compare', '/moons'],
  },
  '/moons': {
    section: { label: 'Solar System', path: '/solar-system' },
    label: 'Moons Explorer',
    relatedPaths: ['/planets', '/solar-system', '/missions'],
  },
  '/species': {
    section: { label: 'Earth', path: '/earth' },
    label: 'Species Explorer',
    relatedPaths: ['/evolution', '/earth', '/facts'],
  },
  '/evolution': {
    section: { label: 'Species', path: '/species' },
    label: 'Evolution & Biodiversity',
    relatedPaths: ['/evolution-of-everything', '/species', '/timeline'],
  },
  '/evolution-of-everything': {
    section: { label: 'Evolution & Biodiversity', path: '/evolution' },
    label: 'Evolution of Everything',
    relatedPaths: ['/evolution', '/species', '/universe'],
  },
  '/stars': {
    section: { label: 'Deep Space', path: '/universe' },
    label: 'Stars & Stellar Evolution',
    relatedPaths: ['/exoplanets', '/nebulae', '/galaxies'],
  },
  '/galaxies': {
    section: { label: 'Deep Space', path: '/universe' },
    label: 'Galaxies Atlas',
    relatedPaths: ['/universe', '/black-holes', '/stars'],
  },
  '/nebulae': {
    section: { label: 'Deep Space', path: '/universe' },
    label: 'Nebulae & Nurseries',
    relatedPaths: ['/stars', '/galaxies', '/black-holes'],
  },
  '/black-holes': {
    section: { label: 'Deep Space', path: '/universe' },
    label: 'Black Holes Archive',
    relatedPaths: ['/galaxies', '/universe', '/stars'],
  },
  '/exoplanets': {
    section: { label: 'Deep Space', path: '/universe' },
    label: 'Confirmed Exoplanets',
    relatedPaths: ['/stars', '/planets', '/missions'],
  },
  '/universe': {
    section: { label: 'Deep Space', path: '/universe' },
    label: 'Observable Universe',
    relatedPaths: ['/galaxies', '/timeline', '/multiverse'],
  },
  '/multiverse': {
    section: { label: 'Deep Space', path: '/universe' },
    label: 'Multiverse Hypotheses',
    relatedPaths: ['/universe', '/black-holes', '/timeline'],
  },
  '/missions': {
    section: { label: 'Missions', path: '/missions' },
    label: 'Space Missions Archive',
    relatedPaths: ['/solar-system', '/exoplanets', '/earth'],
  },
  '/about': {
    section: { label: 'Knowledge Base', path: '/sources' },
    label: 'About UniverseFacts',
    relatedPaths: ['/sources', '/contact', '/facts'],
  },
  '/sources': {
    section: { label: 'Knowledge Base', path: '/sources' },
    label: 'Scientific Sources',
    relatedPaths: ['/about', '/facts', '/missions'],
  },
  '/contact': {
    section: { label: 'Knowledge Base', path: '/sources' },
    label: 'Contact & Inquiries',
    relatedPaths: ['/about', '/sources', '/privacy'],
  },
  '/privacy': {
    section: { label: 'Legal & Governance', path: '/privacy' },
    label: 'Privacy Policy',
    relatedPaths: ['/terms', '/disclaimer', '/credits'],
  },
  '/terms': {
    section: { label: 'Legal & Governance', path: '/terms' },
    label: 'Terms of Use',
    relatedPaths: ['/privacy', '/disclaimer', '/credits'],
  },
  '/disclaimer': {
    section: { label: 'Legal & Governance', path: '/disclaimer' },
    label: 'Scientific Disclaimer',
    relatedPaths: ['/sources', '/privacy', '/credits'],
  },
  '/credits': {
    section: { label: 'Legal & Governance', path: '/credits' },
    label: 'Image & Media Credits',
    relatedPaths: ['/sources', '/disclaimer', '/contact'],
  },
};
