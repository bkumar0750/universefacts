export interface AvianResourcePortal {
  id: string;
  number: number;
  title: string;
  badge: string;
  url: string;
  actionLabel: string;
  description: string;
}

export const AVIAN_GLOBAL_STATS = {
  iocVersion: 'v15.2',
  iocSpeciesCount: '11,227',
  birdNetSpeciesCount: '18,093',
  note: 'Covers over 11,200+ recognized extant and recently extinct bird species across Earth.',
};

export const AVIAN_CORE_RESOURCES: AvianResourcePortal[] = [
  {
    id: 'ioc-master-list',
    number: 1,
    title: 'IOC World Bird List (Master Checklist)',
    badge: '11,227 Species · v15.2 XLSX',
    url: 'https://www.worldbirdnames.org/ioc-lists/master-list-2/',
    actionLabel: 'Open Master List v15.2',
    description:
      'Official authoritative global avian checklist containing 11,227 species (including extinct species) downloadable as Master List v15.2 Excel XLSX.',
  },
  {
    id: 'macaulay-library',
    number: 2,
    title: 'Macaulay Library (Cornell Lab)',
    badge: 'Photos, Video & Bioacoustics',
    url: 'https://search.macaulaylibrary.org/',
    actionLabel: 'Search Macaulay Media',
    description:
      'World’s largest scientific archive of bird photography, videos, and sound recordings—filterable by scientific or common name and "Best Quality".',
  },
  {
    id: 'birdlife-datazone',
    number: 3,
    title: 'BirdLife DataZone Species Factsheets',
    badge: 'IUCN Red List · Population & Range',
    url: 'https://datazone.birdlife.org/species/factsheet/montagus-harrier-circus-pygargus',
    actionLabel: 'Browse Factsheet Example',
    description:
      'Dedicated scientific fact sheets per species with IUCN status, global population estimates, threats, and distribution maps.',
  },
  {
    id: 'birdnet-taxonomy',
    number: 4,
    title: 'BirdNET+ Taxonomy Dataset',
    badge: '18,093 Entries · CSV/JSON',
    url: 'https://birdnet.cornell.edu/taxonomy/download',
    actionLabel: 'Download Taxonomy CSV/JSON',
    description:
      'Structured downloadable dataset covering 18,093 avian taxa with image URLs plus mapped iNaturalist, GBIF, and eBird identifiers.',
  },
];

function slugifyBirdPart(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Generates direct BirdLife DataZone factsheet URLs matching formats like:
 * https://datazone.birdlife.org/species/factsheet/montagus-harrier-circus-pygargus
 */
export function getBirdLifeFactsheetUrl(commonName: string, scientificName: string): string {
  const combined = [commonName, scientificName].map(slugifyBirdPart).filter(Boolean).join('-');
  return `https://datazone.birdlife.org/species/factsheet/${combined || 'montagus-harrier-circus-pygargus'}`;
}

/**
 * Generates direct Macaulay Library search link for any bird species.
 */
export function getMacaulayLibrarySearchUrl(scientificOrCommonName: string): string {
  const clean = scientificOrCommonName.trim();
  if (!clean) return 'https://search.macaulaylibrary.org/';
  return `https://search.macaulaylibrary.org/catalog?q=${encodeURIComponent(clean)}`;
}

export const INATPICK_R_SNIPPET = `# Install and load the package
remotes::install_github("andresarb/inatpick")
library(inatpick)

# Find the taxon ID (using the Peregrine Falcon as an example)
inat_search_taxon("Falco peregrinus")

# Fetch research-grade open-licensed observations
obs <- inat_fetch(taxon_id = 12345, quality_grade = "research", licensed = TRUE)

# Download images and metadata CSV to a local folder
inat_download(obs, out_dir = "falcon_photos", size = "large")`;
