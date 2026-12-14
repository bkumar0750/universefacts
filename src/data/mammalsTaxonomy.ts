export interface MammalTaxonEntry {
  commonName: string;
  scientificName: string;
  group: 'Primates' | 'Rodents' | 'Carnivora' | 'Cetaceans & Artiodactyls' | 'Others';
}

export interface MammalCoreResource {
  id: string;
  title: string;
  role: string;
  description: string;
  url: string;
}

export const MAMMALS_GLOBAL_STATS = {
  source: 'Mammal Diversity Database (MDD) — American Society of Mammalogists',
  snapshotDate: 'September 2025',
  totalSpecies: '6,836',
  recentlyExtinct: '113',
  extantSpecies: '6,723',
  wildExtantSpecies: '6,705',
  disclaimer:
    'Search summaries cannot compile a complete list of all 6,836 mammal species with full individual dossiers. Authoritative totals are anchored by the American Society of Mammalogists Mammal Diversity Database (MDD, September 2025), paired with the 52 scientific names verified below and live iNaturalist / EOL portals.',
};

export const MAMMAL_GROUPS: {
  id: 'primates' | 'rodents' | 'carnivora' | 'cetaceans-artiodactyls' | 'others';
  label: string;
  summary: string;
  entries: MammalTaxonEntry[];
}[] = [
  {
    id: 'primates',
    label: 'Primates',
    summary: 'Great apes, gibbons, Old & New World monkeys, tarsiers, lemurs, and galagos.',
    entries: [
      { commonName: 'Western Gorilla', scientificName: 'Gorilla gorilla', group: 'Primates' },
      { commonName: 'Human', scientificName: 'Homo sapiens', group: 'Primates' },
      { commonName: 'Sumatran Orangutan', scientificName: 'Pongo abelii', group: 'Primates' },
      { commonName: 'Northern White-cheeked Gibbon', scientificName: 'Nomascus leucogenys', group: 'Primates' },
      { commonName: 'Rhesus Macaque', scientificName: 'Macaca mulatta', group: 'Primates' },
      { commonName: 'Olive Baboon', scientificName: 'Papio anubis', group: 'Primates' },
      { commonName: 'Green Monkey', scientificName: 'Chlorocebus sabaeus', group: 'Primates' },
      { commonName: 'Common Marmoset', scientificName: 'Callithrix jacchus', group: 'Primates' },
      { commonName: 'Philippine Tarsier', scientificName: 'Tarsius syrichta', group: 'Primates' },
      { commonName: 'Gray Mouse Lemur', scientificName: 'Microcebus murinus', group: 'Primates' },
      { commonName: 'Northern Greater Galago', scientificName: 'Otolemur garnettii', group: 'Primates' },
    ],
  },
  {
    id: 'rodents',
    label: 'Rodents',
    summary: 'Cosmopolitan murids, subterranean naked mole rats, desert kangaroo rats, squirrels & Sulawesi/Mindanao endemics.',
    entries: [
      { commonName: 'House Mouse', scientificName: 'Mus musculus', group: 'Rodents' },
      { commonName: 'Brown Rat', scientificName: 'Rattus norvegicus', group: 'Rodents' },
      { commonName: 'Domestic Guinea Pig', scientificName: 'Cavia porcellus', group: 'Rodents' },
      { commonName: 'Naked Mole Rat', scientificName: 'Heterocephalus glaber', group: 'Rodents' },
      { commonName: 'Ord’s Kangaroo Rat', scientificName: 'Dipodomys ordii', group: 'Rodents' },
      { commonName: 'Thirteen-lined Ground Squirrel', scientificName: 'Ictidomys tridecemlineatus', group: 'Rodents' },
      { commonName: 'Yellow-tailed Rat', scientificName: 'Rattus xanthurus', group: 'Rodents' },
      { commonName: 'Annandale’s Sundamys', scientificName: 'Sundamys annandalei', group: 'Rodents' },
      { commonName: 'Sulawesi Taeromys', scientificName: 'Taeromys celebensis', group: 'Rodents' },
      { commonName: 'Mount Apo Tarsomys', scientificName: 'Tarsomys apoensis', group: 'Rodents' },
      { commonName: 'Sulawesi Water Rat', scientificName: 'Waiomys mamasae', group: 'Rodents' },
    ],
  },
  {
    id: 'carnivora',
    label: 'Carnivora',
    summary: 'Canids, felids, bears, and mustelids spanning apex terrestrial/Arctic predators and domestic lineages.',
    entries: [
      { commonName: 'Domestic Dog', scientificName: 'Canis familiaris', group: 'Carnivora' },
      { commonName: 'Domestic Cat', scientificName: 'Felis catus', group: 'Carnivora' },
      { commonName: 'Giant Panda', scientificName: 'Ailuropoda melanoleuca', group: 'Carnivora' },
      { commonName: 'Domestic Ferret', scientificName: 'Mustela putorius furo', group: 'Carnivora' },
      { commonName: 'Lion', scientificName: 'Panthera leo', group: 'Carnivora' },
      { commonName: 'Leopard', scientificName: 'Panthera pardus', group: 'Carnivora' },
      { commonName: 'Polar Bear', scientificName: 'Ursus maritimus', group: 'Carnivora' },
      { commonName: 'Red Fox', scientificName: 'Vulpes vulpes', group: 'Carnivora' },
      { commonName: 'Stoat', scientificName: 'Mustela erminea', group: 'Carnivora' },
      { commonName: 'Raccoon Dog', scientificName: 'Nyctereutes procyonoides', group: 'Carnivora' },
    ],
  },
  {
    id: 'cetaceans-artiodactyls',
    label: 'Cetaceans & Artiodactyls',
    summary: 'Even-toed ungulates, camelids, cervids, bovids, and aquatic cetaceans (Artiodactyla).',
    entries: [
      { commonName: 'Bottlenose Dolphin', scientificName: 'Tursiops truncatus', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Bowhead Whale', scientificName: 'Balaena mysticetus', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Domestic Cattle', scientificName: 'Bos taurus', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Domestic Sheep', scientificName: 'Ovis aries', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Wild Boar / Domestic Pig', scientificName: 'Sus scrofa', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Alpaca', scientificName: 'Vicugna pacos', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Vicuña', scientificName: 'Vicugna vicugna', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Bactrian Deer', scientificName: 'Cervus elaphus yarkandensis', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Giraffe', scientificName: 'Giraffa camelopardalis', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Goitered Gazelle', scientificName: 'Gazella subgutturosa', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Mongolian Gazelle', scientificName: 'Procapra gutturosa', group: 'Cetaceans & Artiodactyls' },
      { commonName: 'Siberian Roe Deer', scientificName: 'Capreolus pygargus', group: 'Cetaceans & Artiodactyls' },
    ],
  },
  {
    id: 'others',
    label: 'Others (Lagomorpha, Xenarthra, Chiroptera & Arvicolinae)',
    summary: 'Hares, rabbits, alpine pikas, armadillos, insectivorous bats, and subterranean voles/lemmings.',
    entries: [
      { commonName: 'European Rabbit', scientificName: 'Oryctolagus cuniculus', group: 'Others' },
      { commonName: 'American Pika', scientificName: 'Ochotona princeps', group: 'Others' },
      { commonName: 'Nine-banded Armadillo', scientificName: 'Dasypus novemcinctus', group: 'Others' },
      { commonName: 'Little Brown Bat', scientificName: 'Myotis lucifugus', group: 'Others' },
      { commonName: 'Mountain Hare', scientificName: 'Lepus timidus', group: 'Others' },
      { commonName: 'Eurasian Red Squirrel', scientificName: 'Sciurus vulgaris', group: 'Others' },
      { commonName: 'Steppe Lemming', scientificName: 'Lagurus lagurus', group: 'Others' },
      { commonName: 'Northern Mole Vole', scientificName: 'Ellobius talpinus', group: 'Others' },
    ],
  },
];

export const MAMMALS_CORE_RESOURCES: MammalCoreResource[] = [
  {
    id: 'mdd',
    title: 'Mammal Diversity Database (MDD — American Society of Mammalogists)',
    role: 'Most Authoritative Global Checklist',
    description:
      'Maintains 6,836 accepted global mammal species (Sept 2025) with full downloadable CSV datasets containing scientific names, common names, taxonomic notes, and literature links.',
    url: 'https://mammaldiversity.org/',
  },
  {
    id: 'inaturalist-mammals',
    title: 'iNaturalist — Global Mammal Imagery & Observations',
    role: 'Research-Grade Field Photography',
    description:
      'Search any mammal binomial (including gorals, felids, primates, or rodents) for verified georeferenced sightings and Creative Commons wildlife photographs.',
    url: 'https://www.inaturalist.org/',
  },
  {
    id: 'eol-mammals',
    title: 'Encyclopedia of Life (EOL) — Mammal Media',
    role: 'Taxonomic Traits & Media Hub',
    description:
      'Aggregates trait summaries and museum/field media for regional and alpine mammals including caprine gorals and rare rodents.',
    url: 'https://eol.org/',
  },
];

export const TOTAL_MAMMAL_EXTRACTED_TAXA = MAMMAL_GROUPS.reduce((sum, g) => sum + g.entries.length, 0);
