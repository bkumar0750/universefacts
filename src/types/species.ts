export type SpeciesCategory =
  | 'Mammals'
  | 'Birds'
  | 'Reptiles'
  | 'Amphibians'
  | 'Fish'
  | 'Insects'
  | 'Arachnids'
  | 'Marine Animals'
  | 'Plants'
  | 'Fungi'
  | 'Microorganisms';

export type ConservationStatus =
  | 'Least Concern'
  | 'Near Threatened'
  | 'Vulnerable'
  | 'Endangered'
  | 'Critically Endangered'
  | 'Data Deficient'
  | 'Not Evaluated';

export type ConservationCode = 'LC' | 'NT' | 'VU' | 'EN' | 'CR' | 'DD' | 'NE';

export type DataConfidence = 'Measured' | 'Observed' | 'Estimated' | 'Unknown' | 'Not well studied';

export type DiscoveryTag = 'featured' | 'rare' | 'endangered' | 'fascinating' | 'recent-study' | 'spice';

export interface SpeciesTaxonomy {
  kingdom: string;
  phylum: string;
  class: string;
  order: string;
  family: string;
  genus: string;
  species: string;
}

export interface SpeciesMediaItem {
  url: string;
  thumbnailUrl?: string;
  type: 'Photograph' | 'Scientific Illustration' | 'Micrograph / SEM';
  caption: string;
  attribution: string;
  license: string;
  sourceName: string;
  sourceUrl: string;
}

export interface SensoryEntry {
  status: DataConfidence;
  summary: string;
  measuredRange?: string;
  adaptations?: string[];
  sourceNote?: string;
}

export interface SpeciesReference {
  title: string;
  url: string;
  publisher: string;
}

export interface SpeciesRecord {
  slug: string;
  commonName: string;
  scientificName: string;
  alternativeNames: string[];
  category: SpeciesCategory;
  secondaryCategories?: SpeciesCategory[];
  tags: DiscoveryTag[];
  shortFact: string;
  description: string;
  taxonomy: SpeciesTaxonomy;
  discoveryHistory: string;

  // Physical Characteristics
  physical: {
    averageSize: string;
    maxRecordedSize: string;
    averageWeight: string;
    maxRecordedWeight: string;
    lifespan: string;
    bodyStructure: string;
    colorAndAppearance: string;
    sexualDimorphism: string;
    specialAdaptations: string[];
  };

  // Senses & Abilities (strictly distinguishing Measured/Observed vs Unknown/Not well studied)
  senses: {
    vision: SensoryEntry;
    hearing: SensoryEntry;
    smell: SensoryEntry;
    taste: SensoryEntry;
    touch: SensoryEntry;
    otherSenses: {
      capability: string;
      status: DataConfidence;
      description: string;
    }[];
  };

  // Special Abilities
  specialAbilities: {
    speedAndMovement: string;
    locomotionModes: string[];
    camouflageAndMimicry: string;
    regeneration: string;
    venomOrPoison: string;
    defenseMechanisms: string[];
    huntingOrSurvivalStrategies: string;
    communicationMethods: string[];
    intelligenceAndProblemSolving: string;
    uniqueAdaptations: string[];
  };

  // Habitat & Distribution
  habitat: {
    primaryHabitat: string;
    habitats: string[];
    nativeRange: string;
    countriesOrRegions: string[];
    continents: string[];
    climatePreferences: string;
    ecologicalRole: string;
    approximateCoordinates: {
      label: string;
      lat: number;
      lon: number;
    }[];
  };

  // Diet & Behaviour
  dietAndBehavior: {
    feedingType: 'Carnivore' | 'Herbivore' | 'Omnivore' | 'Filter Feeder' | 'Photoautotroph' | 'Saprotroph / Parasite' | 'Insectivore' | 'Mixotroph';
    foodSources: string[];
    feedingBehavior: string;
    predatorsAndThreats: string;
    socialStructure: string;
    reproductionAndLifeCycle: string;
    migrationAndSeasonality: string;
  };

  // Conservation
  conservation: {
    status: ConservationStatus;
    code: ConservationCode;
    populationEstimate: string;
    estimateDate: string;
    populationSource: string;
    majorThreats: string[];
    habitatAndClimateImpact: string;
    conservationEfforts: string[];
  };

  // Verified Amazing Facts (5-10)
  amazingFacts: {
    fact: string;
    status: 'Observed' | 'Measured' | 'Estimated';
    source: string;
  }[];

  // Authentic Images & Attribution
  media: SpeciesMediaItem[];
  externalIds: {
    gbifUsageKey?: number;
    inatTaxonId?: number;
  };
  references: SpeciesReference[];
}

export interface LiveTaxonSearchResult {
  source: 'iNaturalist' | 'GBIF';
  taxonId: string;
  scientificName: string;
  commonName: string;
  rank: string;
  taxonomySummary: string;
  observationsCount?: number;
  imageUrl?: string;
  attribution?: string;
  license?: string;
  sourceUrl: string;
  matchedCuratedSlug?: string;
}

export interface LiveSpeciesEnrichment {
  gbif: {
    usageKey: number | null;
    scientificName: string | null;
    taxonomicStatus: string | null;
    countryDistributions: {
      countryCode: string;
      count: number;
    }[];
    totalOccurrences: number | null;
    sourceUrl: string | null;
  };
  inaturalist: {
    taxonId: number | null;
    observationsCount: number | null;
    wikipediaUrl: string | null;
    conservationStatus: string | null;
    photos: SpeciesMediaItem[];
    sourceUrl: string | null;
  };
  cached: boolean;
  fetchedAt: string | null;
}
