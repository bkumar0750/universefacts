import type { SpeciesCategory } from '../types/species';

export interface MarineNamedTaxon {
  commonName: string;
  scientificName: string;
  subgroup: 'Whales' | 'Dolphins & Porpoises' | 'Seals & Sea Lions' | 'Sea Turtles' | 'Other Marine Reptiles' | 'Marine Fish' | 'Coastal Mollusks';
  cmsCategory: SpeciesCategory;
  note?: string;
}

export interface MarineInvertebratePhylum {
  phylum: string;
  representativeTaxa: string;
  notes: string;
  speciesCountHint?: string;
}

export const MARINE_ANIMALS_DISCLAIMER =
  'A complete checklist of all marine animal species cannot be compiled from summary sources alone. This structured framework brings together authoritative taxonomic records from NOAA Fisheries, CITES, the UN Atlas of the Oceans, academic marine invertebrate classification (Branch, 2001), and NOAA / Mediterranean regional manuals, with FishBase cited as the primary authority for global marine fishes.';

export const MARINE_MAMMALS_GROUPS: {
  id: 'whales' | 'dolphins-porpoises' | 'pinnipeds';
  label: string;
  entries: MarineNamedTaxon[];
}[] = [
  {
    id: 'whales',
    label: 'Whales (Cetaceans)',
    entries: [
      { commonName: 'Blue Whale', scientificName: 'Balaenoptera musculus', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
      { commonName: 'Humpback Whale', scientificName: 'Megaptera novaeangliae', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
      { commonName: 'Sperm Whale', scientificName: 'Physeter macrocephalus', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
      { commonName: 'Gray Whale', scientificName: 'Eschrichtius robustus', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
      { commonName: 'Sei Whale', scientificName: 'Balaenoptera borealis', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
      { commonName: 'Minke Whale', scientificName: 'Balaenoptera acutorostrata', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
      { commonName: 'Killer Whale / Orca', scientificName: 'Orcinus orca', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
      { commonName: 'Short-finned Pilot Whale', scientificName: 'Globicephala macrorhynchus', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
      { commonName: 'Narwhal', scientificName: 'Monodon monoceros', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
      { commonName: 'North Atlantic Right Whale', scientificName: 'Eubalaena glacialis', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
      { commonName: 'North Pacific Right Whale', scientificName: 'Eubalaena japonica', subgroup: 'Whales', cmsCategory: 'Marine Animals' },
    ],
  },
  {
    id: 'dolphins-porpoises',
    label: 'Dolphins & Porpoises (Cetaceans)',
    entries: [
      { commonName: 'Bottlenose Dolphin', scientificName: 'Tursiops truncatus', subgroup: 'Dolphins & Porpoises', cmsCategory: 'Marine Animals' },
      { commonName: 'Common Dolphin', scientificName: 'Delphinus delphis', subgroup: 'Dolphins & Porpoises', cmsCategory: 'Marine Animals' },
      { commonName: 'Spotted Dolphin', scientificName: 'Stenella attenuata', subgroup: 'Dolphins & Porpoises', cmsCategory: 'Marine Animals' },
      { commonName: 'Striped Dolphin', scientificName: 'Stenella coeruleoalba', subgroup: 'Dolphins & Porpoises', cmsCategory: 'Marine Animals' },
      { commonName: "Risso's Dolphin", scientificName: 'Grampus griseus', subgroup: 'Dolphins & Porpoises', cmsCategory: 'Marine Animals' },
      { commonName: "Hector's Dolphin", scientificName: 'Cephalorhynchus hectori', subgroup: 'Dolphins & Porpoises', cmsCategory: 'Marine Animals' },
      { commonName: 'Vaquita', scientificName: 'Phocoena sinus', subgroup: 'Dolphins & Porpoises', cmsCategory: 'Marine Animals', note: 'Critically Endangered endemic porpoise' },
    ],
  },
  {
    id: 'pinnipeds',
    label: 'Seals & Sea Lions (Pinnipeds)',
    entries: [
      { commonName: 'Northern Fur Seal', scientificName: 'Callorhinus ursinus', subgroup: 'Seals & Sea Lions', cmsCategory: 'Marine Animals' },
      { commonName: 'Steller Sea Lion', scientificName: 'Eumetopias jubatus', subgroup: 'Seals & Sea Lions', cmsCategory: 'Marine Animals' },
      { commonName: 'Northern Elephant Seal', scientificName: 'Mirounga angustirostris', subgroup: 'Seals & Sea Lions', cmsCategory: 'Marine Animals' },
      { commonName: 'Hawaiian Monk Seal', scientificName: 'Neomonachus schauinslandi', subgroup: 'Seals & Sea Lions', cmsCategory: 'Marine Animals' },
      { commonName: 'Harbor Seal', scientificName: 'Phoca vitulina', subgroup: 'Seals & Sea Lions', cmsCategory: 'Marine Animals' },
      { commonName: 'Harp Seal', scientificName: 'Pagophilus groenlandicus', subgroup: 'Seals & Sea Lions', cmsCategory: 'Marine Animals' },
    ],
  },
];

export const MARINE_REPTILES_TAXA: MarineNamedTaxon[] = [
  { commonName: 'Loggerhead Turtle', scientificName: 'Caretta caretta', subgroup: 'Sea Turtles', cmsCategory: 'Reptiles', note: '1 of 7 recognized global sea turtle species' },
  { commonName: 'Olive Ridley Turtle', scientificName: 'Lepidochelys olivacea', subgroup: 'Sea Turtles', cmsCategory: 'Reptiles', note: '1 of 7 recognized global sea turtle species' },
  { commonName: 'Green Turtle', scientificName: 'Chelonia mydas', subgroup: 'Sea Turtles', cmsCategory: 'Reptiles', note: '1 of 7 recognized global sea turtle species' },
  { commonName: 'Hawksbill Turtle', scientificName: 'Eretmochelys imbricata', subgroup: 'Sea Turtles', cmsCategory: 'Reptiles', note: '1 of 7 recognized global sea turtle species' },
  { commonName: 'Leatherback Turtle', scientificName: 'Dermochelys coriacea', subgroup: 'Sea Turtles', cmsCategory: 'Reptiles', note: '1 of 7 recognized global sea turtle species' },
  { commonName: 'Flatback Turtle', scientificName: 'Natator depressus', subgroup: 'Sea Turtles', cmsCategory: 'Reptiles', note: '1 of 7 recognized global sea turtle species' },
  { commonName: "Kemp's Ridley Turtle", scientificName: 'Lepidochelys kempii', subgroup: 'Sea Turtles', cmsCategory: 'Reptiles', note: '1 of 7 recognized global sea turtle species' },
  { commonName: 'Marine Iguana', scientificName: 'Amblyrhynchus cristatus', subgroup: 'Other Marine Reptiles', cmsCategory: 'Reptiles', note: 'The only sea-going lizard, found in the Galápagos' },
  { commonName: 'Saltwater Crocodile', scientificName: 'Crocodylus porosus', subgroup: 'Other Marine Reptiles', cmsCategory: 'Reptiles', note: 'Largest living reptile; can reach 10 meters' },
  { commonName: 'Yellow-bellied Sea Snake', scientificName: 'Pelamis platurus', subgroup: 'Other Marine Reptiles', cmsCategory: 'Reptiles', note: 'Part of ~55 sea snake species worldwide' },
];

export const MARINE_INVERTEBRATE_PHYLA: MarineInvertebratePhylum[] = [
  { phylum: 'Porifera', representativeTaxa: 'Sponges', notes: 'Approximately 5,000 species', speciesCountHint: '~5,000 species' },
  { phylum: 'Cnidaria', representativeTaxa: 'Jellyfish, sea anemones, corals, hydroids', notes: 'Includes stinging cells (cnidocytes)' },
  { phylum: 'Ctenophora', representativeTaxa: 'Comb jellies', notes: 'Pelagic biradial swimmers propelled by ciliary comb rows' },
  { phylum: 'Annelida', representativeTaxa: 'Bristle worms, leeches', notes: 'Marine bristle worms approximately 12,000 species', speciesCountHint: '~12,000 marine bristle worms' },
  { phylum: 'Arthropoda (Crustacea)', representativeTaxa: 'Copepods, crabs, shrimps, lobsters, barnacles', notes: 'Crustaceans approximately 40,000 species', speciesCountHint: '~40,000 crustaceans' },
  { phylum: 'Mollusca', representativeTaxa: 'Snails, clams, oysters, squid, octopus, chitons, nudibranchs', notes: 'Soft-bodied benthic and pelagic lineages' },
  { phylum: 'Echinodermata', representativeTaxa: 'Starfish, sea urchins, sea cucumbers, brittle stars', notes: 'Exclusively marine pentaradial benthic deuterostomes' },
  { phylum: 'Bryozoa', representativeTaxa: 'Moss animals', notes: 'Colonial suspension feeders' },
  { phylum: 'Brachiopoda', representativeTaxa: 'Lamp shells', notes: 'Bivalved lophophorates anchored by a pedicle' },
];

export const MARINE_FISH_AND_COASTAL_TAXA: MarineNamedTaxon[] = [
  { commonName: 'Bluefin Tuna', scientificName: 'Thunnus thynnus', subgroup: 'Marine Fish', cmsCategory: 'Fish' },
  { commonName: 'European Eel', scientificName: 'Anguilla anguilla', subgroup: 'Marine Fish', cmsCategory: 'Fish' },
  { commonName: 'Gilthead Sea Bream', scientificName: 'Sparus aurata', subgroup: 'Marine Fish', cmsCategory: 'Fish' },
  { commonName: 'European Sea Bass', scientificName: 'Dicentrarchus labrax', subgroup: 'Marine Fish', cmsCategory: 'Fish' },
  { commonName: 'Bluefish', scientificName: 'Pomatomus saltatrix', subgroup: 'Marine Fish', cmsCategory: 'Fish' },
  { commonName: 'Turbot', scientificName: 'Scophthalmus maximus', subgroup: 'Marine Fish', cmsCategory: 'Fish' },
  { commonName: 'Garfish', scientificName: 'Belone belone', subgroup: 'Marine Fish', cmsCategory: 'Fish' },
  { commonName: 'Bogue', scientificName: 'Boops boops', subgroup: 'Marine Fish', cmsCategory: 'Fish' },
  { commonName: 'Mediterranean Mussel', scientificName: 'Mytilus galloprovincialis', subgroup: 'Coastal Mollusks', cmsCategory: 'Marine Animals', note: 'Mollusk (Bivalvia)' },
  { commonName: 'Common Octopus', scientificName: 'Octopus vulgaris', subgroup: 'Coastal Mollusks', cmsCategory: 'Marine Animals', note: 'Mollusk (Cephalopoda)' },
];

export const MARINE_FISH_ATTRIBUTION_NOTE =
  'Partial regional sample compiled from Turkish marine species records and NOAA manuals; FishBase (fishbase.se) remains the authoritative global checklist for marine fishes.';

export const TOTAL_MARINE_REFERENCE_SPECIES =
  MARINE_MAMMALS_GROUPS.reduce((sum, g) => sum + g.entries.length, 0) +
  MARINE_REPTILES_TAXA.length +
  MARINE_FISH_AND_COASTAL_TAXA.length;
