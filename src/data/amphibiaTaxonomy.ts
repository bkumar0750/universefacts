export interface AmphibianOrderInfo {
  id: 'anura' | 'caudata' | 'gymnophiona';
  order: string;
  searchOrder: string;
  commonName: string;
  speciesCount: string;
  definingTraits: string;
  examples: string[];
}

export const AMPHIBIA_STATS = {
  approxTotal: '~9,100',
  amphibiaWebMid2026: '9,064',
  anuraCount: '7,996',
  caudataCount: '836',
  gymnophionaCount: '232',
  milestoneNote:
    'The 9,000th recognized amphibian species was formally described in early 2026, with thousands more cryptic lineages estimated awaiting formal description.',
};

export const AMPHIBIA_ORDERS: AmphibianOrderInfo[] = [
  {
    id: 'anura',
    order: 'Anura',
    searchOrder: 'Anura',
    commonName: 'Frogs and toads',
    speciesCount: '~7,996',
    definingTraits:
      'No tail as adults; elongated hind legs adapted for jumping; external fertilization in most species',
    examples: ['Poison dart frogs', 'Tree frogs', 'Bullfrogs', 'Cane toads'],
  },
  {
    id: 'caudata',
    order: 'Caudata / Urodela',
    searchOrder: 'Caudata',
    commonName: 'Salamanders and newts',
    speciesCount: '~836',
    definingTraits:
      'Long tail retained as adults; four similar limbs; extensive epimorphic regeneration of limbs, tail, and tissues',
    examples: ['Axolotl', 'Chinese giant salamander', 'Fire salamander'],
  },
  {
    id: 'gymnophiona',
    order: 'Gymnophiona',
    searchOrder: 'Gymnophiona',
    commonName: 'Caecilians',
    speciesCount: '~232',
    definingTraits:
      'Limbless, segmented worm-like burrowers; nearly blind with eyes under skin/bone; inhabit humid tropical soils & freshwater',
    examples: ['Ringed caecilian', 'Rubber eel'],
  },
];

export const AMPHIBIA_BIOLOGY_NOTES: string[] = [
  'Biphasic life cycle: most begin life in freshwater as gill-breathing larvae (tadpoles or aquatic larvae), then metamorphose into air-breathing adults.',
  'Thin, moist, vascularized and permeable skin performs cutaneous respiration (gas exchange), making amphibians exceptionally sensitive to pollution and desiccation.',
  'Freshwater breeding dependency makes amphibian populations frontline bioindicators of watershed and wetland ecosystem health.',
  'Ectothermic physiology relies on damp leaf litter, subterranean burrows, rock crevices, or rotting logs to regulate body heat and moisture.',
  'Dermal granular glands synthesize potent defensive alkaloids and peptide secretions—most famously in poison dart frogs (Dendrobatidae) and salamandrids.',
];

export const AMPHIBIA_CONSERVATION_NOTE =
  'Amphibians remain the most threatened vertebrate class globally. Habitat loss, chytridiomycosis fungal disease (Batrachochytrium dendrobatidis / B. salamandrivorans), climate warming, chemical runoff, and invasive predators drive ongoing global declines.';
