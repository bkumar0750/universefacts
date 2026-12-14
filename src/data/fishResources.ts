export interface FishResourcePortal {
  id: string;
  number: number;
  title: string;
  badge: string;
  url: string;
  actionLabel: string;
  description: string;
}

export const FISHBASE_GLOBAL_STATS = {
  asOf: '2026 FishBase Statistics',
  speciesCount: '36,761',
  generaCount: '5,276',
  familiesCount: '629',
  ordersCount: '84',
  classesCount: '10',
  imagesCount: '66,300+',
  commonNamesCount: '333,200+',
  languagesCount: '360',
  marineTotal: '35,002',
  marineTeleostPct: '96.3%',
  marineTeleostCount: '33,702',
  marineElasmobranchPct: '3.6%',
  marineElasmobranchCount: '1,243',
  iucnAssessedSince2019: '6,062',
};

export const FISH_CORE_RESOURCES: FishResourcePortal[] = [
  {
    id: 'fishbase-primary',
    number: 1,
    title: 'FishBase Global Fish Database',
    badge: '36,761 Species · 66,300+ Images',
    url: 'https://www.fishbase.se/',
    actionLabel: 'Open FishBase Portal',
    description:
      'Most complete global ichthyology system covering taxonomy, biology, regional distribution, over 66,300 photographs, and 333,200+ vernacular names across 360 languages.',
  },
  {
    id: 'fishbase-regions',
    number: 2,
    title: 'Regional & Country Species Lists',
    badge: 'Filter by Ocean / Country',
    url: 'https://www.fishbase.se/identification/CountrySpeciesList.php',
    actionLabel: 'Browse Regional Checklists',
    description:
      'Filter recorded fish species by ocean basin or region (e.g., Indian Ocean, Western Pacific) with scientific binomials, English names, range, and max length.',
  },
  {
    id: 'gbif-fish',
    number: 3,
    title: 'GBIF Fish Occurrence & Map Backbone',
    badge: 'Distribution Points & Occurrence Maps',
    url: 'https://www.gbif.org/',
    actionLabel: 'Open GBIF Registry',
    description:
      'Cross-indexed FishBase occurrence records supporting coordinate distribution mapping and taxonomic verification across global museums and surveys.',
  },
  {
    id: 'iucn-fish',
    number: 4,
    title: 'IUCN Red List Marine & Freshwater Fish',
    badge: '+6,062 Assessments Since 2019',
    url: 'https://www.iucnredlist.org/',
    actionLabel: 'Check IUCN Status',
    description:
      'Authoritative extinction risk assessments, population trends, and overfishing/climate threat dossiers across freshwater and marine fish species.',
  },
];

export function getFishBaseSummaryUrl(scientificName: string): string {
  const clean = scientificName.trim().split(/\s+/).slice(0, 2);
  if (clean.length === 2) {
    return `https://www.fishbase.se/summary/${encodeURIComponent(`${clean[0]}-${clean[1]}`)}.html`;
  }
  return 'https://www.fishbase.se/';
}

export function getIucnRedListSearchUrl(scientificName: string): string {
  const clean = scientificName.trim();
  if (!clean) return 'https://www.iucnredlist.org/';
  return `https://www.iucnredlist.org/search?query=${encodeURIComponent(clean)}`;
}

export const BIODUMPY_PYTHON_SNIPPET = `# Install
pip install biodumpy

# Example: Download distribution data for a specified fish list from GBIF
from biodumpy import GBIF

# Define species list
species_list = ["Thunnus albacares", "Sardinops sagax", "Gadus morhua"]
gbif = GBIF(bulk=True, occ=True)
gbif.download(species_list)`;
