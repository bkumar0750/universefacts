export interface ReptiliaFamilyEntry {
  family: string;
  commonGroup: string;
}

export interface ReptiliaOrderEntry {
  id: 'testudines' | 'crocodilia' | 'squamata' | 'rhynchocephalia';
  number: number;
  order: 'Testudines' | 'Crocodilia' | 'Squamata' | 'Rhynchocephalia';
  label: string;
  commonName: string;
  summary: string;
  families: ReptiliaFamilyEntry[];
}

export const REPTILIA_ORDERS: ReptiliaOrderEntry[] = [
  {
    id: 'testudines',
    number: 1,
    order: 'Testudines',
    label: 'TESTUDINES',
    commonName: 'Turtles and tortoises',
    summary: 'Shelled anapsid-like reptiles encased in fused dorsal carapace and ventral plastron ribs across marine, freshwater, and terrestrial biomes.',
    families: [
      { family: 'Cheloniidae', commonGroup: 'sea turtles' },
      { family: 'Dermochelyidae', commonGroup: 'leatherback turtle' },
      { family: 'Chelydridae', commonGroup: 'snapping turtles' },
      { family: 'Emydidae', commonGroup: 'pond turtles and box turtles' },
      { family: 'Testudinidae', commonGroup: 'tortoises' },
      { family: 'Geoemydidae', commonGroup: 'Asian river turtles' },
      { family: 'Carettochelyidae', commonGroup: 'pignose turtle' },
      { family: 'Trionychidae', commonGroup: 'softshell turtles' },
      { family: 'Dermatemydidae', commonGroup: 'Central American river turtle' },
      { family: 'Kinosternidae', commonGroup: 'mud and musk turtles' },
      { family: 'Pelomedusidae', commonGroup: 'African side-necked turtles' },
      { family: 'Podocnemididae', commonGroup: 'South American side-necked turtles' },
    ],
  },
  {
    id: 'crocodilia',
    number: 2,
    order: 'Crocodilia',
    label: 'CROCODILIA',
    commonName: 'Crocodilians',
    summary: 'Semi-aquatic archosaurian ambush predators possessing four-chambered hearts, secondary palates, and dermal pressure receptors.',
    families: [
      { family: 'Crocodylidae', commonGroup: 'crocodiles' },
      { family: 'Alligatoridae', commonGroup: 'alligators and caimans' },
      { family: 'Gavialidae', commonGroup: 'gharials' },
    ],
  },
  {
    id: 'squamata',
    number: 3,
    order: 'Squamata',
    label: 'SQUAMATA',
    commonName: 'Lizards, snakes, worm lizards',
    summary: 'Most speciose living reptile order characterized by movable quadrate skull kinesis and periodic skin shedding across 52 families.',
    families: [
      { family: 'Agamidae', commonGroup: 'agamas' },
      { family: 'Chamaeleonidae', commonGroup: 'chameleons' },
      { family: 'Iguanidae', commonGroup: 'iguanas and allies' },
      { family: 'Crotaphytidae', commonGroup: 'collared and leopard lizards' },
      { family: 'Phrynosomatidae', commonGroup: 'horned lizards' },
      { family: 'Polychrotidae', commonGroup: 'anoles' },
      { family: 'Hoplocercidae', commonGroup: 'wood lizards' },
      { family: 'Tropiduridae', commonGroup: 'Neotropical ground lizards' },
      { family: 'Gekkonidae', commonGroup: 'geckos' },
      { family: 'Pygopodidae', commonGroup: 'legless lizards' },
      { family: 'Dibamidae', commonGroup: 'blind lizards' },
      { family: 'Cordylidae', commonGroup: 'spinytail lizards' },
      { family: 'Gerrhosauridae', commonGroup: 'plated lizards' },
      { family: 'Gymnophthalmidae', commonGroup: 'spectacled lizards' },
      { family: 'Teiidae', commonGroup: 'whiptails and tegus' },
      { family: 'Lacertidae', commonGroup: 'wall lizards' },
      { family: 'Amphisbaenidae', commonGroup: 'worm lizards' },
      { family: 'Trogonophidae', commonGroup: 'shorthead worm lizards' },
      { family: 'Bipedidae', commonGroup: 'two-legged worm lizards' },
      { family: 'Scincidae', commonGroup: 'skinks' },
      { family: 'Xantusiidae', commonGroup: 'night lizards' },
      { family: 'Anguidae', commonGroup: 'glass lizards' },
      { family: 'Anniellidae', commonGroup: 'American legless lizards' },
      { family: 'Xenosauridae', commonGroup: 'knob-scaled lizards' },
      { family: 'Helodermatidae', commonGroup: 'Gila monster and beaded lizard' },
      { family: 'Lanthanotidae', commonGroup: 'earless monitor' },
      { family: 'Varanidae', commonGroup: 'monitor lizards' },
      { family: 'Acrochordidae', commonGroup: 'file snakes' },
      { family: 'Aniliidae', commonGroup: 'false coral snakes' },
      { family: 'Anomochilidae', commonGroup: 'dwarf pipe snakes' },
      { family: 'Atractaspididae', commonGroup: 'burrowing asps' },
      { family: 'Boidae', commonGroup: 'boas' },
      { family: 'Bolyeriidae', commonGroup: 'Round Island boas' },
      { family: 'Colubridae', commonGroup: 'typical snakes' },
      { family: 'Cyclocoridae', commonGroup: 'Philippine burrowing snakes' },
      { family: 'Cylindrophiidae', commonGroup: 'Asian pipe snakes' },
      { family: 'Elapidae', commonGroup: 'cobras, kraits, sea snakes' },
      { family: 'Homalopsidae', commonGroup: 'mud snakes' },
      { family: 'Lamprophiidae', commonGroup: 'African house snakes' },
      { family: 'Loxocemidae', commonGroup: 'Mexican burrowing python' },
      { family: 'Pareidae', commonGroup: 'slug-eating snakes' },
      { family: 'Prosymnidae', commonGroup: 'shovel-snout snakes' },
      { family: 'Psammophiidae', commonGroup: 'sand snakes' },
      { family: 'Pseudaspididae', commonGroup: 'mole snakes' },
      { family: 'Pseudoxyrhophiidae', commonGroup: 'Madagascar snakes' },
      { family: 'Pythonidae', commonGroup: 'pythons' },
      { family: 'Tropidophiidae', commonGroup: 'dwarf boas' },
      { family: 'Typhlopidae', commonGroup: 'blind snakes' },
      { family: 'Uropeltidae', commonGroup: 'shieldtail snakes' },
      { family: 'Viperidae', commonGroup: 'vipers' },
      { family: 'Xenodermidae', commonGroup: 'dragon snakes' },
      { family: 'Xenopeltidae', commonGroup: 'sunbeam snakes' },
    ],
  },
  {
    id: 'rhynchocephalia',
    number: 4,
    order: 'Rhynchocephalia',
    label: 'RHYNCHOCEPHALIA',
    commonName: 'Tuatara',
    summary: 'Last surviving sister lineage to all squamates—cold-adapted New Zealand diapsids retaining a light-sensitive parietal "third eye" and unique 5 billion-bp genome.',
    families: [
      { family: 'Sphenodontidae', commonGroup: 'tuatara' },
    ],
  },
];

export const TOTAL_REPTILIA_FAMILIES = REPTILIA_ORDERS.reduce((sum, ord) => sum + ord.families.length, 0);
