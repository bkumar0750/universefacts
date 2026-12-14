export interface FungiTaxonEntry {
  scientificName: string;
  commonOrNote: string;
  phylumHint: 'Basidiomycota' | 'Ascomycota';
  endangered?: boolean;
  pathogen?: boolean;
}

export interface FungiCategoryGroup {
  id: 'macrofungi' | 'ascomycota' | 'plant-pathogens';
  label: string;
  summary: string;
  entries: FungiTaxonEntry[];
}

export const FUNGI_GLOBAL_STATS = {
  outlineTitle: '2024 Outline of Fungi and Fungus-like Taxa',
  phyla: '19',
  classes: '83',
  families: '1,220',
  genera: '10,685',
  speciesEstimateA: '~140,000',
  speciesEstimateB: '~155,000',
  topTwoShare: '>97%',
  ascomycotaCount: '~99,000',
  basidiomycotaCount: '~53,000',
  disclaimer:
    'No single canonical "top 50 most important fungi" ranking exists. This categorized reference preserves macrofungi, Ascomycota molds/lichens/parasites, and major agricultural plant pathogens grounded in the 2024 Fungal Taxonomy Outline.',
};

export const FUNGI_GROUPS: FungiCategoryGroup[] = [
  {
    id: 'macrofungi',
    label: 'Macrofungi (Mushrooms & Bracket Fungi)',
    summary: 'Predominantly Basidiomycota fruiting bodies spanning ectomycorrhizal forest symbionts, saprotrophs, and Critically Endangered endemics.',
    entries: [
      { scientificName: 'Boletus edulis', commonOrNote: 'Porcini (King Bolete)', phylumHint: 'Basidiomycota' },
      { scientificName: 'Amanita fulva', commonOrNote: 'Tawny Grisette', phylumHint: 'Basidiomycota' },
      { scientificName: 'Amanita gracilissima', commonOrNote: '—', phylumHint: 'Basidiomycota' },
      { scientificName: 'Amanita praecox', commonOrNote: '—', phylumHint: 'Basidiomycota' },
      { scientificName: 'Coprinus comatus', commonOrNote: 'Shaggy Ink Cap', phylumHint: 'Basidiomycota' },
      { scientificName: 'Psilocybe cubensis', commonOrNote: 'Magic Mushroom (psychoactive)', phylumHint: 'Basidiomycota' },
      { scientificName: 'Russula emetica', commonOrNote: 'The Sickener', phylumHint: 'Basidiomycota' },
      { scientificName: 'Russula sardonia', commonOrNote: 'Primrose Brittlegill', phylumHint: 'Basidiomycota' },
      { scientificName: 'Lactarius trivialis', commonOrNote: '—', phylumHint: 'Basidiomycota' },
      { scientificName: 'Lactarius sepiaceus', commonOrNote: '—', phylumHint: 'Basidiomycota' },
      { scientificName: 'Suillus grevillei', commonOrNote: 'Larch Bolete', phylumHint: 'Basidiomycota' },
      { scientificName: 'Cortinarius praestans', commonOrNote: '—', phylumHint: 'Basidiomycota' },
      { scientificName: 'Inocybe mixtilis', commonOrNote: '—', phylumHint: 'Basidiomycota' },
      { scientificName: 'Clitocybe (genus)', commonOrNote: '—', phylumHint: 'Basidiomycota' },
      { scientificName: 'Armillaria (genus)', commonOrNote: 'Honey Fungus (see Armillaria ostoyae)', phylumHint: 'Basidiomycota' },
      { scientificName: 'Fomes (genus)', commonOrNote: 'Bracket fungus', phylumHint: 'Basidiomycota' },
      { scientificName: 'Phlebia tremellosa', commonOrNote: 'Jelly Rot', phylumHint: 'Basidiomycota' },
      { scientificName: 'Calocera guepinioides', commonOrNote: '—', phylumHint: 'Basidiomycota' },
      { scientificName: 'Podoserpula miranda', commonOrNote: 'Barbie Pagoda (Critically Endangered)', phylumHint: 'Basidiomycota', endangered: true },
    ],
  },
  {
    id: 'ascomycota',
    label: 'Ascomycota (Molds, Yeasts, Lichens & Entomopathogens)',
    summary: 'Ascomycota represents roughly ~99,000 described fungal lineages spanning biocontrol molds, caterpillar fungi, and fog-dependent lichens.',
    entries: [
      { scientificName: 'Cladosporium sp.', commonOrNote: 'Mold', phylumHint: 'Ascomycota' },
      { scientificName: 'Fusarium peltigerae', commonOrNote: 'Lichenicolous fungus', phylumHint: 'Ascomycota' },
      { scientificName: 'Cordyceps (genus)', commonOrNote: 'Caterpillar fungus', phylumHint: 'Ascomycota' },
      { scientificName: 'Trichoderma (genus)', commonOrNote: 'Biocontrol fungus', phylumHint: 'Ascomycota' },
      { scientificName: 'Pertusaria colorans', commonOrNote: 'Lichen', phylumHint: 'Ascomycota' },
      { scientificName: 'Erioderma pedicellatum', commonOrNote: 'Boreal Felt Lichen (Critically Endangered)', phylumHint: 'Ascomycota', endangered: true },
    ],
  },
  {
    id: 'plant-pathogens',
    label: 'Plant Pathogens (Rusts & Smuts)',
    summary: 'Mostly Basidiomycota biotrophic crop pathogens impacting global cereal harvests alongside culinary corn smut.',
    entries: [
      { scientificName: 'Puccinia graminis', commonOrNote: 'Stem rust of wheat', phylumHint: 'Basidiomycota', pathogen: true },
      { scientificName: 'Puccinia triticina', commonOrNote: 'Leaf rust of wheat', phylumHint: 'Basidiomycota', pathogen: true },
      { scientificName: 'Ustilago maydis', commonOrNote: 'Corn smut (Huitlacoche)', phylumHint: 'Basidiomycota', pathogen: true },
      { scientificName: 'Tilletia controversa', commonOrNote: 'Dwarf bunt of wheat', phylumHint: 'Basidiomycota', pathogen: true },
    ],
  },
];

export const TOTAL_FUNGI_TAXA = FUNGI_GROUPS.reduce((sum, g) => sum + g.entries.length, 0);
