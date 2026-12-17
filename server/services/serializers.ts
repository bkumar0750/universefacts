export function safeJsonParse<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== 'string') return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface FactRow extends Record<string, unknown> {
  id: string;
  slug: string;
  fact: string;
  category: string;
  source_name: string;
  source_url: string;
  article_title: string | null;
  status: 'draft' | 'published' | 'archived';
  featured: number;
  created_at: string;
  updated_at: string;
}

export function serializeFact(row: FactRow) {
  return {
    id: row.id,
    slug: row.slug,
    fact: row.fact,
    category: row.category,
    source: {
      name: row.source_name,
      url: row.source_url,
      articleTitle: row.article_title || undefined,
    },
    status: row.status,
    featured: row.featured === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface PlanetRow extends Record<string, unknown> {
  id: string;
  slug: string;
  name: string;
  type: string;
  subtitle: string;
  summary: string;
  image: string;
  hero_image: string | null;
  physical_json: string;
  orbit_json: string;
  atmosphere_json: string;
  surface_json: string;
  composition_layers_json: string;
  moon_count: number;
  moons_json: string;
  notable_missions_json: string;
  verified_facts_json: string;
  sources_json: string;
  status: 'draft' | 'published' | 'archived';
  last_updated: string;
  created_at: string;
  updated_at: string;
}

const PLANET_SOLAR_ORDER: Record<string, number> = {
  mercury: 1,
  venus: 2,
  earth: 3,
  mars: 4,
  jupiter: 5,
  saturn: 6,
  uranus: 7,
  neptune: 8,
  ceres: 9,
  pluto: 10,
  haumea: 11,
  makemake: 12,
  eris: 13,
};

export function serializePlanet(row: PlanetRow) {
  const rawSurface = safeJsonParse<{
    geology?: string;
    features?: string[];
    __meta?: {
      solarOrder?: number;
      mediaKind?: string;
      mediaCredit?: string;
      discoveryInfo?: string;
      ringsInfo?: string;
      interiorConfidence?: string;
      moonsUpdatedAt?: string;
    };
  }>(row.surface_json, { geology: '', features: [] });
  const meta = rawSurface.__meta || {};
  return {
    id: row.id,
    slug: row.slug,
    solarOrder: meta.solarOrder ?? PLANET_SOLAR_ORDER[row.id.toLowerCase()] ?? 99,
    name: row.name,
    type: row.type,
    subtitle: row.subtitle,
    summary: row.summary,
    image: row.image,
    heroImage: row.hero_image || row.image,
    mediaKind: meta.mediaKind,
    mediaCredit: meta.mediaCredit,
    discoveryInfo: meta.discoveryInfo,
    ringsInfo: meta.ringsInfo,
    interiorConfidence: meta.interiorConfidence,
    moonsUpdatedAt: meta.moonsUpdatedAt,
    physical: safeJsonParse(row.physical_json, {
      diameter: '',
      mass: '',
      gravity: '',
      averageTemp: '',
    }),
    orbit: safeJsonParse(row.orbit_json, {
      distanceFromSun: '',
      orbitalPeriod: '',
      dayLength: '',
    }),
    atmosphere: safeJsonParse(row.atmosphere_json, {
      composition: [],
      description: '',
    }),
    surface: {
      geology: rawSurface.geology || '',
      features: Array.isArray(rawSurface.features) ? rawSurface.features : [],
    },
    compositionLayers: safeJsonParse(row.composition_layers_json, []),
    moonCount: Number(row.moon_count || 0),
    moons: safeJsonParse<string[]>(row.moons_json, []),
    notableMissions: safeJsonParse<string[]>(row.notable_missions_json, []),
    verifiedFacts: safeJsonParse(row.verified_facts_json, []),
    sources: safeJsonParse(row.sources_json, []),
    status: row.status,
    lastUpdated: row.last_updated,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface GalaxyRow extends Record<string, unknown> {
  id: string;
  slug: string;
  name: string;
  type: string;
  distance: string;
  diameter: string;
  star_count_estimate: string;
  description: string;
  notable_features_json: string;
  image: string;
  sources_json: string;
  constellation: string | null;
  central_black_hole: string | null;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
}

export function serializeGalaxy(row: GalaxyRow) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    type: row.type,
    distance: row.distance,
    diameter: row.diameter,
    starCountEstimate: row.star_count_estimate,
    description: row.description,
    notableFeatures: safeJsonParse<string[]>(row.notable_features_json, []),
    image: row.image,
    sources: safeJsonParse(row.sources_json, []),
    constellation: row.constellation || 'Deep Sky',
    centralBlackHole: row.central_black_hole || null,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface StarRow extends Record<string, unknown> {
  id: string;
  slug: string;
  name: string;
  type: string;
  constellation: string;
  distance_from_earth: string;
  mass: string;
  radius: string;
  temperature: string;
  luminosity: string;
  description: string;
  evolution_stage: string;
  image: string;
  sources_json: string;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
}

export function serializeStar(row: StarRow) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    type: row.type,
    constellation: row.constellation,
    distanceFromEarth: row.distance_from_earth,
    mass: row.mass,
    radius: row.radius,
    temperature: row.temperature,
    luminosity: row.luminosity,
    description: row.description,
    evolutionStage: row.evolution_stage,
    image: row.image,
    sources: safeJsonParse(row.sources_json, []),
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface MissionRow extends Record<string, unknown> {
  id: string;
  slug: string;
  name: string;
  agency: string;
  partner_agencies_json: string;
  launch_date: string;
  destination: string;
  mission_status: string;
  mission_type: string;
  distance: string;
  duration: string;
  rocket: string;
  description: string;
  major_discoveries_json: string;
  image: string;
  image_type: string;
  image_credit: string;
  official_url: string;
  sources_json: string;
  dna_json: string;
  status: 'draft' | 'published' | 'archived';
  last_verified: string;
  created_at: string;
  updated_at: string;
}

export function serializeMission(row: MissionRow) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    agency: row.agency,
    partnerAgencies: safeJsonParse<string[]>(row.partner_agencies_json, []),
    launchDate: row.launch_date,
    destination: row.destination,
    status: row.mission_status,
    publishStatus: row.status,
    missionType: row.mission_type,
    distance: row.distance,
    duration: row.duration,
    rocket: row.rocket,
    description: row.description,
    majorDiscoveries: safeJsonParse<string[]>(row.major_discoveries_json, []),
    image: row.image,
    imageType: row.image_type,
    imageCredit: row.image_credit,
    sourceUrl: row.official_url,
    officialUrl: row.official_url,
    sources: safeJsonParse(row.sources_json, []),
    dna: safeJsonParse(row.dna_json, {
      riskLevel: 'MODERATE',
      scienceScore: 8,
      discoveriesCount: 0,
      dataAvailable: true,
    }),
    lastVerified: row.last_verified,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface SpeciesRow extends Record<string, unknown> {
  id: string;
  slug: string;
  common_name: string;
  scientific_name: string;
  alternative_names_json: string;
  category: string;
  secondary_categories_json: string;
  tags_json: string;
  short_fact: string;
  description: string;
  taxonomy_json: string;
  discovery_history: string;
  physical_json: string;
  senses_json: string;
  special_abilities_json: string;
  habitat_json: string;
  diet_and_behavior_json: string;
  conservation_json: string;
  amazing_facts_json: string;
  media_json: string;
  external_ids_json: string;
  references_json: string;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
}

export function serializeSpecies(row: SpeciesRow) {
  return {
    id: row.id,
    slug: row.slug,
    commonName: row.common_name,
    scientificName: row.scientific_name,
    alternativeNames: safeJsonParse<string[]>(row.alternative_names_json, []),
    category: row.category,
    secondaryCategories: safeJsonParse<string[]>(row.secondary_categories_json, []),
    tags: safeJsonParse<string[]>(row.tags_json, []),
    shortFact: row.short_fact,
    description: row.description,
    taxonomy: safeJsonParse(row.taxonomy_json, {
      kingdom: 'Animalia',
      phylum: '',
      class: '',
      order: '',
      family: '',
      genus: '',
      species: row.scientific_name,
    }),
    discoveryHistory: row.discovery_history,
    physical: safeJsonParse(row.physical_json, {
      averageSize: 'Unknown',
      maxRecordedSize: 'Unknown',
      averageWeight: 'Unknown',
      maxRecordedWeight: 'Unknown',
      lifespan: 'Unknown',
      bodyStructure: '',
      colorAndAppearance: '',
      sexualDimorphism: 'Unknown',
      specialAdaptations: [],
    }),
    senses: safeJsonParse(row.senses_json, {
      vision: { status: 'Not well studied', summary: 'Not well studied.' },
      hearing: { status: 'Not well studied', summary: 'Not well studied.' },
      smell: { status: 'Not well studied', summary: 'Not well studied.' },
      taste: { status: 'Not well studied', summary: 'Not well studied.' },
      touch: { status: 'Not well studied', summary: 'Not well studied.' },
      otherSenses: [],
    }),
    specialAbilities: safeJsonParse(row.special_abilities_json, {
      speedAndMovement: 'Not well studied',
      locomotionModes: [],
      camouflageAndMimicry: 'Unknown',
      regeneration: 'Standard repair',
      venomOrPoison: 'None',
      defenseMechanisms: [],
      huntingOrSurvivalStrategies: '',
      communicationMethods: [],
      intelligenceAndProblemSolving: 'Not well studied',
      uniqueAdaptations: [],
    }),
    habitat: safeJsonParse<{
      primaryHabitat: string;
      habitats: string[];
      nativeRange: string;
      countriesOrRegions: string[];
      continents: string[];
      climatePreferences: string;
      ecologicalRole: string;
      approximateCoordinates: { label: string; lat: number; lon: number }[];
    }>(row.habitat_json, {
      primaryHabitat: '',
      habitats: [],
      nativeRange: '',
      countriesOrRegions: [],
      continents: [],
      climatePreferences: '',
      ecologicalRole: '',
      approximateCoordinates: [],
    }),
    dietAndBehavior: safeJsonParse(row.diet_and_behavior_json, {
      feedingType: 'Omnivore',
      foodSources: [],
      feedingBehavior: '',
      predatorsAndThreats: '',
      socialStructure: '',
      reproductionAndLifeCycle: '',
      migrationAndSeasonality: '',
    }),
    conservation: safeJsonParse(row.conservation_json, {
      status: 'Not Evaluated',
      code: 'NE',
      populationEstimate: 'Unknown',
      estimateDate: 'Current IUCN assessment',
      populationSource: 'IUCN Red List',
      majorThreats: [],
      habitatAndClimateImpact: '',
      conservationEfforts: [],
    }),
    amazingFacts: safeJsonParse(row.amazing_facts_json, []),
    media: safeJsonParse(row.media_json, []),
    externalIds: safeJsonParse<{ gbifUsageKey?: number; inatTaxonId?: number }>(row.external_ids_json, {}),
    references: safeJsonParse(row.references_json, []),
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface EvolutionEpochRow extends Record<string, unknown> {
  id: string;
  slug: string;
  sort_order: number;
  era: string;
  time_ago: string;
  title: string;
  domain: string;
  summary: string;
  milestone: string;
  key_evidence: string;
  atmosphere_state: string;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
}

export function serializeEvolutionEpoch(row: EvolutionEpochRow) {
  return {
    id: row.id,
    slug: row.slug,
    sortOrder: Number(row.sort_order || 0),
    era: row.era,
    timeAgo: row.time_ago,
    title: row.title,
    domain: row.domain,
    summary: row.summary,
    milestone: row.milestone,
    keyEvidence: row.key_evidence,
    atmosphereState: row.atmosphere_state,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface AtlasItemRow extends Record<string, unknown> {
  id: string;
  slug: string;
  item_type: 'moon' | 'nebula' | 'black-hole' | 'timeline';
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  metadata_json: string;
  sources_json: string;
  sort_order: number;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
}

export function serializeAtlasItem(row: AtlasItemRow) {
  return {
    id: row.id,
    slug: row.slug,
    itemType: row.item_type,
    title: row.title,
    subtitle: row.subtitle,
    category: row.category,
    description: row.description,
    image: row.image,
    metadata: safeJsonParse<Record<string, unknown>>(row.metadata_json, {}),
    sources: safeJsonParse(row.sources_json, []),
    sortOrder: Number(row.sort_order || 0),
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface EvolutionEraRow extends Record<string, unknown> {
  id: string;
  slug: string;
  era_number: number;
  sort_order: number;
  title: string;
  subtitle: string;
  time_span: string;
  chapter_range: string;
  summary: string;
  hero_image: string;
  hero_image_credit: string;
  hero_image_type: 'scientific-photo' | 'educational-illustration';
  hero_image_license: string;
  hero_image_source_url: string;
  accent_color: string;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
}

export function serializeEvolutionEra(row: EvolutionEraRow) {
  return {
    id: row.id,
    slug: row.slug,
    eraNumber: Number(row.era_number || 1),
    sortOrder: Number(row.sort_order || 0),
    title: row.title,
    subtitle: row.subtitle,
    timeSpan: row.time_span,
    chapterRange: row.chapter_range,
    summary: row.summary,
    heroImage: row.hero_image,
    heroImageCredit: row.hero_image_credit,
    heroImageType: row.hero_image_type || 'scientific-photo',
    heroImageLicense: row.hero_image_license,
    heroImageSourceUrl: row.hero_image_source_url,
    accentColor: row.accent_color || '#0ea5e9',
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface EvolutionChapterRow extends Record<string, unknown> {
  id: string;
  slug: string;
  era_id: string;
  chapter_number: number;
  sort_order: number;
  title: string;
  subtitle: string;
  short_description: string;
  time_period: string;
  hero_image: string;
  hero_image_alt: string;
  hero_image_credit: string;
  hero_image_source_url: string;
  hero_image_license: string;
  hero_image_type: 'scientific-photo' | 'educational-illustration';
  introduction: string;
  estimated_read_minutes: number;
  timeline_json: string;
  discoveries_json: string;
  interesting_facts_json: string;
  scientific_evidence: string;
  evidence_category: 'established' | 'mixed' | 'hypothesis';
  related_chapters_json: string;
  next_preview_hook: string;
  visual_theme: string;
  seo_title: string;
  seo_description: string;
  view_count: number;
  completion_count: number;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface ChapterContentBlockRow extends Record<string, unknown> {
  id: string;
  chapter_id: string;
  block_type: string;
  sort_order: number;
  payload_json: string;
}

export interface ChapterReferenceRow extends Record<string, unknown> {
  id: string;
  chapter_id: string;
  sort_order: number;
  title: string;
  source: string;
  url: string;
  year: string;
  evidence_type: string;
}

export interface ChapterQuizRow extends Record<string, unknown> {
  id: string;
  chapter_id: string;
  sort_order: number;
  question: string;
  options_json: string;
  correct_index: number;
  explanation: string;
}

export function serializeEvolutionChapter(
  row: EvolutionChapterRow,
  blocks: ChapterContentBlockRow[] = [],
  references: ChapterReferenceRow[] = [],
  quizzes: ChapterQuizRow[] = [],
) {
  return {
    id: row.id,
    slug: row.slug,
    eraId: row.era_id,
    chapterNumber: Number(row.chapter_number || 1),
    sortOrder: Number(row.sort_order || 0),
    title: row.title,
    subtitle: row.subtitle,
    shortDescription: row.short_description,
    timePeriod: row.time_period,
    heroImage: row.hero_image,
    heroImageAlt: row.hero_image_alt,
    heroImageCredit: row.hero_image_credit,
    heroImageSourceUrl: row.hero_image_source_url,
    heroImageLicense: row.hero_image_license,
    heroImageType: row.hero_image_type || 'scientific-photo',
    introduction: row.introduction,
    estimatedReadMinutes: Number(row.estimated_read_minutes || 5),
    blocks: blocks.map((b) => {
      const payload = safeJsonParse<Record<string, unknown>>(b.payload_json, {});
      return {
        ...payload,
        id: b.id,
        type: b.block_type,
        sortOrder: Number(b.sort_order || 0),
      };
    }),
    timeline: safeJsonParse(row.timeline_json, []),
    discoveries: safeJsonParse(row.discoveries_json, []),
    interestingFacts: safeJsonParse(row.interesting_facts_json, []),
    scientificEvidence: row.scientific_evidence,
    evidenceCategory: row.evidence_category || 'established',
    references: references.map((r) => ({
      id: r.id,
      title: r.title,
      source: r.source,
      url: r.url,
      year: r.year || undefined,
      evidenceType: (r.evidence_type as 'observation' | 'fossil-record' | 'peer-reviewed' | 'synthesis') || 'peer-reviewed',
    })),
    quiz: quizzes.map((q) => ({
      id: q.id,
      question: q.question,
      options: safeJsonParse<string[]>(q.options_json, []),
      correctIndex: Number(q.correct_index || 0),
      explanation: q.explanation,
    })),
    relatedChapterSlugs: safeJsonParse<string[]>(row.related_chapters_json, []),
    nextPreviewHook: row.next_preview_hook,
    visualTheme: row.visual_theme || 'cosmic',
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    viewCount: Number(row.view_count || 0),
    completionCount: Number(row.completion_count || 0),
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
