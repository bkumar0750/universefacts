export interface ArachnidaStatEntry {
  source: string;
  countSummary: string;
  notes: string;
}

export interface ArachnidaOrderEntry {
  order: string;
  commonName: string;
  characteristics: string;
  curatedSlug?: string;
  liveLookupTerm?: string;
}

export interface ArachnidaCoreResource {
  id: string;
  title: string;
  role: string;
  description: string;
  url: string;
}

export const ARACHNIDA_DISCLAIMER =
  'A complete species-by-species list or universal image directory for all Arachnida cannot be compiled from summary search records. Authoritative totals are anchored by the World Arachnid Catalog (WAC, 2026), Encyclopedia of Life (EOL), GBIF, and recent peer-reviewed checklists.';

export const ARACHNIDA_STATS_TABLE: ArachnidaStatEntry[] = [
  {
    source: 'World Arachnid Catalog (WAC, 2026)',
    countSummary: '>54,000 spider species + ~6,600 other arachnids (4,400 pseudoscorpions, 1,200 solifuges, ~1,000 in 5 minor orders)',
    notes: 'Most current authoritative taxonomic catalog',
  },
  {
    source: 'Encyclopedia of Life (EOL)',
    countSummary: '75,601 species',
    notes: 'Includes all documented arachnids',
  },
  {
    source: 'Encyclopedia of Life (alt entry) / Wikipedia',
    countSummary: '>100,000 named species (~47,000 spiders)',
    notes: 'Earlier broader estimate including extensive mite/tick taxonomy',
  },
  {
    source: 'Academic Literature (Hénaut et al., 2024)',
    countSummary: '51,164 spider species · 2,761 scorpion species',
    notes: '2024 peer-reviewed synthesis baseline',
  },
];

export const ARACHNIDA_ORDERS: ArachnidaOrderEntry[] = [
  {
    order: 'Araneae',
    commonName: 'Spiders',
    characteristics: 'All carnivorous; equipped with abdominal silk spinnerets and cheliceral venom glands.',
    curatedSlug: 'bold-jumping-spider',
  },
  {
    order: 'Scorpiones',
    commonName: 'Scorpions',
    characteristics: 'Enlarged pincer-like pedipalps and segmented metasoma (tail) ending in a venomous telson stinger.',
    curatedSlug: 'emperor-scorpion',
  },
  {
    order: 'Opiliones',
    commonName: 'Harvestmen',
    characteristics: 'Long slender walking legs; abdomen broadly fused cleanly to the cephalothorax without a narrow pedicel waist.',
    curatedSlug: 'rotundum-harvestman',
  },
  {
    order: 'Pseudoscorpiones',
    commonName: 'Pseudoscorpions',
    characteristics: 'Tiny flat arachnids resembling tailless scorpions; venom glands open inside their pinched pedipalps.',
    curatedSlug: 'house-pseudoscorpion',
  },
  {
    order: 'Acari',
    commonName: 'Mites and Ticks',
    characteristics: 'Cephalothorax and abdomen fused into one oval tagma; includes major terrestrial parasites and disease vectors.',
    curatedSlug: 'black-legged-tick',
  },
  {
    order: 'Solifugae',
    commonName: 'Solifuges / Wind Scorpions',
    characteristics: 'Nocturnal rapid runners carrying disproportionately massive two-segmented chelicerae jaws (non-venomous).',
    curatedSlug: 'egyptian-giant-solpugid',
  },
  {
    order: 'Thelyphonida (Uropygi)',
    commonName: 'Whip Scorpions / Vinegaroons',
    characteristics: 'Bear a long segmented sensory tail whip (flagellum) and spray defensive concentrated acetic acid.',
    curatedSlug: 'giant-vinegaroon',
  },
  {
    order: 'Amblypygi',
    commonName: 'Tailless Whip Scorpions',
    characteristics: 'First walking leg pair modified into ultra-long sensory feelers alongside raptorial spiny pedipalps.',
    curatedSlug: 'tanzanian-whipspider',
  },
];

export const ARACHNIDA_CORE_RESOURCES: ArachnidaCoreResource[] = [
  {
    id: 'wac',
    title: 'World Arachnid Catalog (WAC)',
    role: 'Most Authoritative Taxonomic Catalog',
    description:
      'Integrates the World Spider Catalog, Pseudoscorpions of the World, and minor order catalogs continuously curated by expert arachnologists.',
    url: 'https://wac.nmbe.ch/',
  },
  {
    id: 'gbif-arachnida',
    title: 'GBIF Occurrence Records (Arachnida Taxon Key: 367)',
    role: 'Global Distribution & Occurrence Maps',
    description:
      'Provides verified georeferenced arachnid occurrence records, taxonomic hierarchy, and spatial density maps under Class Arachnida (key 367).',
    url: 'https://www.gbif.org/species/367',
  },
  {
    id: 'eol-arachnida',
    title: 'Encyclopedia of Life (EOL — Page 165)',
    role: 'Taxonomic Traits & Media Registry',
    description:
      'Aggregates curated arachnid trait summaries, classifications, and open-licensed scientific imagery.',
    url: 'https://eol.org/pages/165',
  },
];
