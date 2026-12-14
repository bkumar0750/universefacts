import type { ConservationStatus, SpeciesCategory, SpeciesRecord } from '../types/species';
import { SPECIES_AMPHIBIA } from './speciesAmphibia';
import { SPECIES_ARACHNIDS } from './speciesArachnids';
import { SPECIES_AVES } from './speciesAves';
import { SPECIES_DAILY_MAMMALS } from './speciesDailyMammals';
import { SPECIES_DIVERSITY } from './speciesDiversity';
import { SPECIES_FUNGI } from './speciesFungi';
import { SPECIES_INSECTS } from './speciesInsects';
import { SPECIES_MAMMALS } from './speciesMammals';
import { SPECIES_MARINE } from './speciesMarine';
import { SPECIES_MICROORGANISMS } from './speciesMicroorganisms';
import { SPECIES_PISCES } from './speciesPisces';
import { SPECIES_PLANTS } from './speciesPlants';
import { SPECIES_REPTILIA } from './speciesReptilia';
import { SPECIES_SPICES } from './speciesSpices';
import { SPECIES_VERTEBRATES } from './speciesVertebrates';

const NOSTOC_CYANOBACTERIA: SpeciesRecord = {
  slug: 'nostoc-cyanobacteria',
  commonName: 'Nostoc (Star Jelly Cyanobacterium)',
  scientificName: 'Nostoc commune',
  alternativeNames: ['Witch’s Butter (Colloquial)', 'Star Jelly', 'Ge-Xian-Mi'],
  category: 'Microorganisms',
  tags: ['fascinating'],
  shortFact: 'Among Earth’s oldest photosynthetic nitrogen-fixing bacterial lineages (~2.4+ BYA ancestry), forming gelatinous UV-shielded mats that revive within hours after years of bone-dry desert desiccation.',
  description:
    'Nostoc commune is a colonial filamentous cyanobacterium capable of both oxygenic photosynthesis and atmospheric nitrogen fixation inside specialized anoxic heterocyst cells. Shielded by mycosporine-like amino acids and polysaccharides, it colonizes bare soil crusts, deserts, limestone pavements, and polar tundra globally.',
  taxonomy: {
    kingdom: 'Bacteria',
    phylum: 'Cyanobacteriota',
    class: 'Cyanophyceae',
    order: 'Nostocales',
    family: 'Nostocaceae',
    genus: 'Nostoc',
    species: 'Nostoc commune',
  },
  discoveryHistory:
    'Formally published by Jean Pierre Étienne Vaucher ex Bornet & Flahault (1888), with folklore naming hydrated gelatinous colonies “Star Jelly” (*mare’s eggs*) after sudden rainfalls.',
  physical: {
    averageSize: 'Microscopic cell filaments ~4–6 μm wide forming visible gelatinous colonies ~1–15 cm across',
    maxRecordedSize: 'Gelatinous soil mats up to ~20+ cm wide when hydrated',
    averageWeight: 'Unknown (variable hydrated polysaccharide sheath weight)',
    maxRecordedWeight: 'Unknown',
    lifespan: 'Dry herbarium crusts have been documented reviving viable growth after 50–100+ years of desiccation!',
    bodyStructure: 'Beaded prokaryotic filaments lacking cell nuclei, embedding vegetative photosynthetic cells alongside thicker-walled heterocysts inside thick mucilage sheath',
    colorAndAppearance: 'Translucent olive-green, brownish-teal, or golden-black swollen leathery ribbons when wet; crispy papery black flakes when dry',
    sexualDimorphism: 'Prokaryotic asexual fragmentation (hormogonia), spore-like akinetes, and binary fission',
    specialAdaptations: ['Scytonemin & mycosporine-like UV sunscreen pigments protecting DNA from harsh solar radiation', 'Specialized O₂-free heterocyst cells running oxygen-sensitive nitrogenase enzyme'],
  },
  senses: {
    vision: { status: 'Not well studied', summary: 'Non-visual prokaryotic photo-receptors gauge light wavelengths for gliding hormogonia dispersal.' },
    hearing: { status: 'Unknown', summary: 'Bacteria lack auditory mechanisms.' },
    smell: { status: 'Unknown', summary: 'Chemotactic mineral & ammonium gradient sensing across wet films.' },
    taste: { status: 'Unknown', summary: 'Not applicable.' },
    touch: { status: 'Unknown', summary: 'Gliding motility responds to soil moisture hydration.' },
    otherSenses: [
      { capability: 'Nitrogen Status Switch', status: 'Measured', description: 'When fixed environmental nitrogen runs scarce, roughly 1 in every 10 cells differentiates into a dedicated nitrogen-fixing heterocyst factory.' },
    ],
  },
  specialAbilities: {
    speedAndMovement: 'Dispersal filaments (hormogonia) glide slowly across wet substrates (~micrometers/sec)',
    locomotionModes: ['Colonial surface gliding (hormogonia)'],
    camouflageAndMimicry: 'Dry crusts blend indistinguishably into dark gravel & rock lichens.',
    regeneration: 'Fragmented desiccated crumbs revive rapidly into growing green colonies upon rainwater hydration.',
    venomOrPoison: 'Edible historically in East Asian/Andean cuisine (though caution needed regarding water toxins BMAA/microcystins in polluted waters).',
    defenseMechanisms: ['Polysaccharide hydrogel matrix resisting freezing, salt, and >100 years dormancy', 'Scytonemin UV-absorbing shield'],
    huntingOrSurvivalStrategies: 'Solves biology’s classic chemical paradox—running oxygen-producing photosynthesis inside vegetative cells while isolating oxygen-poisoned nitrogen fixation inside sealed heterocysts along the same microscopic filament.',
    communicationMethods: ['Extracellular cyclic peptides spacing heterocyst intervals ~10 cells apart along filaments.'],
    intelligenceAndProblemSolving: 'Single-filament metabolic pattern formation (PatS/HetR developmental spacing system).',
    uniqueAdaptations: ['Pioneer crust organism fertilizing sterile volcanic soils, Arctic tundra, and desert cryptobiotic crusts globally'],
  },
  habitat: {
    primaryHabitat: 'Limestone gravel, desert biocrusts, Arctic/Antarctic soils, alpine scree, and moist lawns',
    habitats: ['Desert', 'Tundra', 'Grassland', 'Mountains'],
    nativeRange: 'Cosmopolitan across every continent including polar nunataks and hyper-arid deserts',
    countriesOrRegions: ['Worldwide (North America, Asia, Europe, Polar Regions)'],
    continents: ['North America', 'South America', 'Europe', 'Asia', 'Africa', 'Oceania', 'Antarctica'],
    climatePreferences: 'Withstands extreme desiccation, freeze-thaw cycles, and intense UV illumination',
    ecologicalRole: 'Essential terrestrial nitrogen fixer converting inert atmospheric N₂ gas directly into bioavailable ammonia for neighboring desert mosses and grasses.',
    approximateCoordinates: [{ label: 'Arctic & Dryland Soil Crusts', lat: 64.0, lon: -19.0 }],
  },
  dietAndBehavior: {
    feedingType: 'Photoautotroph',
    foodSources: ['Atmospheric CO₂ photosynthesis', 'Atmospheric N₂ gas enzymatic fixation'],
    feedingBehavior: 'Synthesizes own carbohydrates and nitrogenous amino acids purely from sunlight, water, air, and trace minerals.',
    predatorsAndThreats: 'Amoebae, terrestrial snails, tardigrades, soil mites.',
    socialStructure: 'Multicellular-like prokaryotic colonial biofilms and symbiotic associations inside lichens (Peltigera) and cycad roots.',
    reproductionAndLifeCycle: 'Asexual cell division, mobile hormogonia filaments, and thick-walled resting akinetes.',
    migrationAndSeasonality: 'Explodes visibly across wet soil within hours after autumn/spring downpours.',
  },
  conservation: {
    status: 'Not Evaluated',
    code: 'NE',
    populationEstimate: 'Ubiquitous globally across soil crusts and freshwaters',
    estimateDate: 'AlgaeBase / Microbial Ecology Literature',
    populationSource: 'AlgaeBase / GBIF',
    majorThreats: ['Trampling and mechanical disturbance of fragile desert biological soil crusts'],
    habitatAndClimateImpact: 'Crust microbes help stabilize arid topsoils against wind erosion.',
    conservationEfforts: ['Protection of desert cryptobiotic crusts in US Southwest & dryland reserves'],
  },
  amazingFacts: [
    { fact: 'Dried Nostoc herbarium museum specimens sealed on paper in the 19th century have been rehydrated >100 years later and resumed photosynthesis and division.', status: 'Observed', source: 'British Phycological Journal / Potts (1994)' },
    { fact: 'Cyanobacteria ancestors of Nostoc drove Earth’s ~2.4 billion-year-old Great Oxidation Event—transforming our barren anoxic planet into an oxygen-breathing biosphere.', status: 'Measured', source: 'NASA Astrobiology / Science' },
    { fact: 'Because oxygen destroys the nitrogen-fixing enzyme nitrogenase, Nostoc threads partition labor: photosynthesis happens in green cells while nitrogen fixation occurs inside sealed thick-walled heterocysts.', status: 'Measured', source: 'Microbiology & Molecular Biology Reviews' },
    { fact: 'Before modern microscopy, sudden translucent Nostoc swells appearing on wet grass overnight sparked centuries of European folklore claiming they fell from “shooting stars” (“Star Jelly”).', status: 'Observed', source: 'Journal of Phycology' },
    { fact: 'It synthesizes scytonemin in its outer gelatinous sheath, blocking ~90% of damaging UV-A radiation in alpine and polar habitats.', status: 'Measured', source: 'Astrobiology / Photochemistry Research' },
  ],
  media: [
    {
      url: 'https://inaturalist-open-data.s3.amazonaws.com/photos/323996208/large.png',
      thumbnailUrl: 'https://inaturalist-open-data.s3.amazonaws.com/photos/323996208/medium.png',
      type: 'Micrograph / SEM',
      caption: 'Microscopic beaded cyanobacterial filaments of Nostoc showing larger nitrogen-fixing heterocyst cells.',
      attribution: 'amayakan',
      license: 'CC BY-NC',
      sourceName: 'iNaturalist',
      sourceUrl: 'https://www.inaturalist.org/taxa/1513634',
    },
    {
      url: 'https://inaturalist-open-data.s3.amazonaws.com/photos/323994080/large.jpg',
      thumbnailUrl: 'https://inaturalist-open-data.s3.amazonaws.com/photos/323994080/medium.jpg',
      type: 'Photograph',
      caption: 'Hydrated gelatinous olive-green Nostoc colony expanding across moist stone substrate.',
      attribution: 'amayakan',
      license: 'CC BY-NC',
      sourceName: 'iNaturalist',
      sourceUrl: 'https://www.inaturalist.org/taxa/1513634',
    },
  ],
  externalIds: { gbifUsageKey: 3219498, inatTaxonId: 1513634 },
  references: [
    { title: 'Nostocaceae Stress Tolerance (NASA Astrobiology)', url: 'https://astrobiology.nasa.gov/', publisher: 'NASA Astrobiology' },
    { title: 'iNaturalist Taxon 1513634', url: 'https://www.inaturalist.org/taxa/1513634', publisher: 'iNaturalist' },
  ],
};

export const speciesData: SpeciesRecord[] = [
  ...SPECIES_VERTEBRATES,
  ...SPECIES_AVES,
  ...SPECIES_PISCES,
  ...SPECIES_REPTILIA,
  ...SPECIES_AMPHIBIA,
  ...SPECIES_MICROORGANISMS,
  ...SPECIES_FUNGI,
  ...SPECIES_MARINE,
  ...SPECIES_INSECTS,
  ...SPECIES_ARACHNIDS,
  ...SPECIES_PLANTS,
  ...SPECIES_MAMMALS,
  ...SPECIES_DAILY_MAMMALS,
  ...SPECIES_DIVERSITY,
  ...SPECIES_SPICES,
  NOSTOC_CYANOBACTERIA,
];

export const SPECIES_CATEGORIES: SpeciesCategory[] = [
  'Mammals',
  'Birds',
  'Reptiles',
  'Amphibians',
  'Fish',
  'Insects',
  'Arachnids',
  'Marine Animals',
  'Plants',
  'Fungi',
  'Microorganisms',
];

export const SPECIES_HABITATS = [
  'Forest',
  'Rainforest',
  'Savanna',
  'Grassland',
  'Desert',
  'Mountains',
  'Ocean',
  'Coastal',
  'Coral Reef',
  'Deep Sea',
  'Freshwater',
  'Wetland',
  'Tundra',
  'Urban / Farmland',
];

export const SPECIES_CONTINENTS = [
  'Africa',
  'Asia',
  'Europe',
  'North America',
  'South America',
  'Oceania',
  'Antarctica',
  'Global Oceans',
];

export const CONSERVATION_STATUSES: ConservationStatus[] = [
  'Critically Endangered',
  'Endangered',
  'Vulnerable',
  'Near Threatened',
  'Least Concern',
  'Data Deficient',
  'Not Evaluated',
];

export function getSpeciesBySlug(slug: string): SpeciesRecord | undefined {
  const normalized = slug.trim().toLowerCase();
  return speciesData.find((s) => s.slug.toLowerCase() === normalized);
}
