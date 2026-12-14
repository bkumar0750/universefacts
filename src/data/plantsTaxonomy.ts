export interface PlantDiversityStatRow {
  source: string;
  count: string;
  notes: string;
}

export interface PlantNamedTaxon {
  commonName?: string;
  scientificName: string;
  familyOrNote: string;
}

export interface PlantCoreResource {
  id: string;
  title: string;
  role: string;
  description: string;
  url: string;
}

export const PLANTS_DISCLAIMER =
  'Compiling 100 complete plant dossiers solely from summary search excerpts is not scientifically possible because no universal species checklist is embedded directly in search snippets. Authoritative global plant richness statistics, FAOSTAT 2024 crop rankings, Australian Nyctaginaceae/Lythraceae flora, Tropical African Smithsonian/Tropicos specimens, and POWO/World Plants portals are preserved below.';

export const PLANTS_DISCREPANCY_NOTE =
  'Taxonomic Splitting vs. Lumping Note: Depending on taxonomic treatment, accepted higher plant diversity is generally placed around 360,000–365,000 species, increasing by ~1,500–2,000 newly described species every year.';

export const PLANTS_STATS_TABLE: PlantDiversityStatRow[] = [
  {
    source: 'World Plants (2026)',
    count: '360,745 accepted higher plant species',
    notes: 'Includes ferns, gymnosperms & angiosperms; ~1,500–2,000 new species added annually',
  },
  {
    source: 'CSIC (2026)',
    count: '~390,000 known plant species',
    notes: 'Figure widely cited in botanical outreach',
  },
  {
    source: 'ScienceDirect (2026)',
    count: '369,054 – 374,262 vascular plant species',
    notes: 'Different taxonomic treatments yield varying accepted counts',
  },
  {
    source: 'Plants of the World Online (POWO)',
    count: '328,565 known flowering plant species',
    notes: 'As of March 2026: 1.44 million names and 509,900 (~510,000) curated images',
  },
];

export const PLANTS_FAO_TOP_CROPS: string[] = [
  'Sugarcane',
  'Maize',
  'Rice',
  'Wheat',
  'Oil palm fruit',
  'Soya beans',
  'Potatoes',
  'Cassava',
  'Sugar beet',
  'Tomatoes',
  'Barley',
  'Bananas',
  'Onions',
  'Watermelons',
  'Apples',
  'Yams',
  'Sweet potatoes',
  'Rapeseed',
  'Cucumbers',
  'Grapes',
  'Cabbages',
  'Cotton',
  'Oranges',
  'Coconuts',
  'Sorghum',
  'Mangoes',
  'Groundnuts',
  'Eggplants',
  'Sunflower seed',
  'Tangerines',
  'Carrots',
  'Chillies and peppers',
  'Tea leaves',
  'Millet',
  'Beans',
  'Pineapples',
  'Lettuce',
  'Peaches',
  'Cauliflowers and broccoli',
  'Olives',
  'Lemons and limes',
  'Oats',
  'Peas',
  'Taro',
  'Rye',
  'Avocados',
  'Pepper (Piper)',
];

export const PLANTS_VEGETABLE_GRAIN_CROPS: PlantNamedTaxon[] = [
  { commonName: 'Tomato', scientificName: 'Solanum lycopersicum', familyOrNote: 'Solanaceae — FAOSTAT top vegetable fruit crop' },
  { commonName: 'Basil', scientificName: 'Ocimum basilicum', familyOrNote: 'Lamiaceae — Culinary aromatic herb' },
  { commonName: 'Bean', scientificName: 'Fabaceae spp.', familyOrNote: 'Fabaceae — Nitrogen-fixing legume pulses' },
  { commonName: 'Kale', scientificName: 'Brassica oleracea', familyOrNote: 'Brassicaceae — Acephala cultivar group' },
  { commonName: 'Squash', scientificName: 'Cucurbita pepo', familyOrNote: 'Cucurbitaceae — Summer & winter squashes' },
  { commonName: 'Pepper', scientificName: 'Capsicum spp.', familyOrNote: 'Solanaceae — Sweet & pungent chili peppers' },
  { commonName: 'Lettuce', scientificName: 'Lactuca sativa', familyOrNote: 'Asteraceae — Temperate leafy salad crop' },
  { commonName: 'Eggplant', scientificName: 'Solanum melongena', familyOrNote: 'Solanaceae — Warm-season aubergine berry' },
  { commonName: 'Cucumber', scientificName: 'Cucumis sativus', familyOrNote: 'Cucurbitaceae — Vining pepo fruit' },
  { commonName: 'Onion', scientificName: 'Allium cepa', familyOrNote: 'Amaryllidaceae — Biennial storage bulb' },
  { commonName: 'Potato', scientificName: 'Solanum tuberosum', familyOrNote: 'Solanaceae — Global staple stem tuber' },
  { commonName: 'Carrot', scientificName: 'Daucus carota', familyOrNote: 'Apiaceae — Beta-carotene root vegetable' },
  { commonName: 'Pea', scientificName: 'Pisum sativum', familyOrNote: 'Fabaceae — Cool-season pod legume' },
  { commonName: 'Cabbage', scientificName: 'Brassica oleracea', familyOrNote: 'Brassicaceae — Capitata heading cultivar' },
  { commonName: 'Garlic', scientificName: 'Allium sativum', familyOrNote: 'Amaryllidaceae — Clove-forming bulb' },
  { commonName: 'Parsley', scientificName: 'Petroselinum crispum', familyOrNote: 'Apiaceae — Biennial aromatic umbel' },
  { commonName: 'Sunflower', scientificName: 'Helianthus annuus', familyOrNote: 'Asteraceae — Heliotropic oilseed crop' },
  { commonName: 'Beet', scientificName: 'Beta vulgaris', familyOrNote: 'Amaranthaceae — Sugar & root cultivar lineages' },
  { commonName: 'Broccoli', scientificName: 'Brassica oleracea var. italica', familyOrNote: 'Brassicaceae — Edible flower head cultivar' },
  { commonName: 'Corn / Maize', scientificName: 'Zea mays', familyOrNote: 'Poaceae — Leading global grain crop' },
  { commonName: 'Radish', scientificName: 'Raphanus sativus', familyOrNote: 'Brassicaceae — Fast-maturing taproot' },
  { commonName: 'Okra', scientificName: 'Abelmoschus esculentus', familyOrNote: 'Malvaceae — Tropical mucilaginous capsule' },
  { commonName: 'Turnip', scientificName: 'Brassica rapa', familyOrNote: 'Brassicaceae — Cold-hardy brassica root' },
  { commonName: 'Sorrel', scientificName: 'Rumex acetosa', familyOrNote: 'Polygonaceae — Oxalate-rich leafy perennial' },
];

export const PLANTS_AUSTRALIAN_NATIVES: PlantNamedTaxon[] = [
  'Boerhavia burbidgeana',
  'Boerhavia coccinea',
  'Boerhavia diffusa',
  'Boerhavia dominii',
  'Boerhavia glabrata',
  'Boerhavia paludosa',
  'Boerhavia repens',
  'Bougainvillea glabra',
  'Ceodes umbellifera',
  'Commicarpus australis',
  'Mirabilis jalapa',
  'Pisonia aculeata',
  'Pisonia brunoniana',
  'Pisonia grandis',
  'Pisonia umbellifera',
  'Ammannia arnhemica',
  'Ammannia baccifera',
  'Ammannia multiflora',
  'Ammannia auriculata',
  'Ammannia pubiflora',
  'Ammannia muelleri',
  'Cuphea carthagenensis',
  'Lagerstroemia archeriana',
  'Lawsonia inermis',
  'Lythrum hyssopifolia',
  'Lythrum junceum',
  'Lythrum salicaria',
  'Lythrum wilsonii',
  'Lythrum paradoxum',
  'Pemphis acidula',
  'Punica granatum',
  'Rotala diandra',
  'Rotala tripartita',
  'Rotala occultiflora',
  'Rotala mexicana',
  'Rotala rotundifolia',
  'Rotala rosea',
  'Rotala indica',
  'Sonneratia alba',
  'Sonneratia lanceolata',
].map((sci, idx) => ({
  scientificName: sci,
  familyOrNote: idx < 15 ? 'Nyctaginaceae (Four o’clock family)' : 'Lythraceae (Loosestrife & Mangrove ally)',
}));

export const PLANTS_TROPICAL_AFRICAN: PlantNamedTaxon[] = [
  'Klainedoxa gabonensis',
  'Laccodiscus klaineanus',
  'Lasianthus batangensis',
  'Lasiodiscus fasciculiflorus',
  'Leptactina arnoldiana',
  'Macaranga monandra',
  'Maesobotrya pauciflora',
  'Maesopsis eminii',
  'Magnistipula bimarsupiata',
  'Maprounea membranacea',
  'Memcyclon nodosum',
].map((sci) => ({
  scientificName: sci,
  familyOrNote: 'Smithsonian / Tropicos Tropical African Flora',
}));

export const PLANTS_CORE_RESOURCES: PlantCoreResource[] = [
  {
    id: 'powo',
    title: 'Plants of the World Online (POWO — Kew Gardens)',
    role: 'Most Authoritative Global Plant Portal',
    description:
      'Royal Botanic Gardens, Kew database holding ~1.44 million plant names, 328,565 known flowering species (March 2026), distribution maps, and 509,900 images.',
    url: 'https://powo.science.kew.org/',
  },
  {
    id: 'world-plants',
    title: 'World Plants (Accepted Species Checklist)',
    role: '360,745 Higher Plant Species (2026)',
    description:
      'Complete downloadable global checklist covering ferns, gymnosperms, and angiosperms updated continuously with ~1,500–2,000 new species per year.',
    url: 'https://www.worldplants.de/',
  },
  {
    id: 'tropicos',
    title: 'Tropicos (Smithsonian / Missouri Botanical Garden)',
    role: 'Specimen & Image Records',
    description:
      'Primary herbarium specimen registry and high-resolution image archive supporting Smithsonian tropical African forest datasets.',
    url: 'https://tropicos.org/',
  },
];

export const TOTAL_PLANT_NAMED_TAXA =
  PLANTS_VEGETABLE_GRAIN_CROPS.length + PLANTS_AUSTRALIAN_NATIVES.length + PLANTS_TROPICAL_AFRICAN.length;
