export interface InsectOrderEvidence {
  order: 'Hymenoptera' | 'Diptera' | 'Coleoptera';
  commonGroups: string;
  evidenceSummary: string;
  referenceTaxa: {
    name: string;
    roleOrSource: string;
    curatedSlug?: string;
    liveLookupTerm?: string;
  }[];
}

export const INSECTS_GLOBAL_ESTIMATES = {
  disclaimer:
    'Neither a complete global species checklist nor a canonical "Top 50" insect ranking can be assembled from summary search records. Instead, authoritative 2026 PNAS & Nature estimates and GBIF/ITIS taxonomic classifications establish the global scale of Class Insecta.',
  gbifBackbone: 'Kingdom Animalia → Phylum Arthropoda → Class Insecta',
  describedSpecies: '~1 million',
  describedShare: 'Nearly half (~50%) of all formally named species on Earth',
  pnasStudySummary:
    'A 2026 PNAS DNA-barcoding study of >1.6 million insect specimens from Costa Rica’s Guanacaste Conservation Area extrapolated 14–20 million global species (median ~20.3 million; 2–3× the prior ~6 million consensus), with alternative statistical bounds approaching 30 million.',
  pnasMetrics: {
    barcodedSpecimens: '>1.6 million',
    studySite: 'Guanacaste Conservation Area, Costa Rica',
    extrapolatedRange: '14–20 million',
    medianEstimate: '~20.3 million',
    priorConsensus: '6 million (2–3× increase)',
    upperStatisticalBound: '~30 million',
  },
  natureEditorialSummary:
    'A 2026 Nature editorial places true global insect richness between 6 million and 30 million species, with a recent mean estimate of ~20 million (13 million lower bound, 25 million upper bound).',
  natureMetrics: {
    broadRange: '6 – 30 million',
    recentAverage: '~20 million',
    confidenceBounds: '13 – 25 million',
  },
};

export const INSECT_CONFIRMED_ORDERS: InsectOrderEvidence[] = [
  {
    order: 'Hymenoptera',
    commonGroups: 'Ants, bees & wasps',
    evidenceSummary:
      'Confirmed via complete GBIF taxonomic hierarchy for Ammophila gracillima (Sphecidae thread-waisted wasp) alongside Microgastrinae parasitoid wasps used as the core calibration clade for estimating total global insect richness.',
    referenceTaxa: [
      { name: 'Ammophila gracillima', roleOrSource: 'Sphecidae wasp — complete GBIF/ITIS hierarchy', curatedSlug: 'ammophila-gracillima' },
      { name: 'Microgastrinae (Cotesia glomerata)', roleOrSource: 'Parasitoid wasp calibration subfamily (PNAS 2026)', curatedSlug: 'cotesia-glomerata' },
      { name: 'Apis mellifera', roleOrSource: 'Western Honeybee — key eusocial pollinator', curatedSlug: 'western-honeybee' },
    ],
  },
  {
    order: 'Diptera',
    commonGroups: 'True flies',
    evidenceSummary:
      'Verified across multiple ITIS taxonomic records including family Tephritidae (true fruit flies) as well as genera Empis (dance flies) and Drosophila.',
    referenceTaxa: [
      { name: 'Drosophila (Drosophila melanogaster)', roleOrSource: 'ITIS model genus (Drosophilidae)', curatedSlug: 'common-fruit-fly' },
      { name: 'Tephritidae', roleOrSource: 'True fruit flies family (ITIS)', liveLookupTerm: 'Tephritidae' },
      { name: 'Empis', roleOrSource: 'Dance flies genus (ITIS)', liveLookupTerm: 'Empis' },
    ],
  },
  {
    order: 'Coleoptera',
    commonGroups: 'Beetles',
    evidenceSummary:
      'Supported by GBIF’s "Checklist of Beetles (Coleoptera) of Canada and Alaska" plus chrysomelid hispine leaf-beetle records for genera Dactylispa and Agonita in ITIS.',
    referenceTaxa: [
      { name: 'Dactylispa', roleOrSource: 'Leaf beetles genus (Chrysomelidae, ITIS)', liveLookupTerm: 'Dactylispa' },
      { name: 'Agonita', roleOrSource: 'Leaf beetles genus (Chrysomelidae, ITIS)', liveLookupTerm: 'Agonita' },
      { name: 'Dynastes hercules', roleOrSource: 'Hercules Beetle (Scarabaeidae, GBIF)', curatedSlug: 'hercules-beetle' },
      { name: 'Coccinella septempunctata', roleOrSource: 'Seven-spotted Lady Beetle (Canada/Alaska & Eurasia)', curatedSlug: 'seven-spotted-lady-beetle' },
    ],
  },
];
