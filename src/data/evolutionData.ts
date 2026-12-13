export interface EvolutionaryEpoch {
  id: string;
  era: string;
  timeAgo: string;
  title: string;
  domain: 'Cosmic' | 'Prebiotic' | 'Microbial' | 'Multicellular' | 'Hominin';
  summary: string;
  milestone: string;
  keyEvidence: string;
  atmosphereState: string;
  sortOrder?: number;
  status?: 'draft' | 'published' | 'archived';
}

export const EVOLUTION_EPOCHS_DATA: EvolutionaryEpoch[] = [
  {
    id: 'nucleosynthesis',
    era: 'Stellar & Solar Origins',
    timeAgo: '13.8 – 4.6 BYA',
    title: 'Cosmic Element Forging & Solar Accretion',
    domain: 'Cosmic',
    summary:
      'Hydrogen and helium formed after the Big Bang were fused inside massive stars and dispersed by supernovae and neutron-star mergers into carbon, nitrogen, oxygen, phosphorus, and sulfur—the core biogenic elements.',
    milestone: 'Heavy elements condense into the protoplanetary disk of the young Solar System.',
    keyEvidence: 'Isotopic ratios in primitive carbonaceous chondrite meteorites and solar spectroscopy.',
    atmosphereState: 'Proto-solar nebula dominated by H₂ and He.',
    sortOrder: 1,
  },
  {
    id: 'abiogenesis',
    era: 'Hadean Eon',
    timeAgo: '4.5 – 4.0 BYA',
    title: 'Planetary Cooling, Oceans & Prebiotic Chemistry',
    domain: 'Prebiotic',
    summary:
      'Following the Moon-forming giant impact, Earth cooled enough for liquid oceans to stabilize by ~4.4 billion years ago. Alkaline hydrothermal vents, UV radiation, and mineral clays catalyzed amino acids, nucleotides, and lipid membranes.',
    milestone: 'Self-replicating RNA-like polymers emerge as early catalytic information carriers.',
    keyEvidence: '4.4 BYA Jack Hills zircon oxygen isotopes (Australia); Murchison meteorite nucleobases.',
    atmosphereState: 'Reducing N₂, CO₂, H₂O, and CH₄ atmosphere; zero free O₂.',
    sortOrder: 2,
  },
  {
    id: 'luca',
    era: 'Archean Eon',
    timeAgo: '3.8 – 3.5 BYA',
    title: 'LUCA & Early Prokaryotic Life',
    domain: 'Microbial',
    summary:
      'The Last Universal Common Ancestor (LUCA) unified all living organisms around the same genetic code (DNA to RNA to protein), ATP energy currency, and lipid bilayer membranes. Photosynthetic bacteria soon built layered reefs called stromatolites.',
    milestone: 'Branching of Bacteria and Archaea as Earth’s earliest enduring cellular domains.',
    keyEvidence: '3.48 BYA stromatolites in the Dresser Formation (Pilbara Craton) and universal ribosomal RNA homology.',
    atmosphereState: 'Anoxic CO₂-rich atmosphere and iron-saturated oceans.',
    sortOrder: 3,
  },
  {
    id: 'goe',
    era: 'Paleoproterozoic',
    timeAgo: '2.4 BYA',
    title: 'The Great Oxidation Event',
    domain: 'Microbial',
    summary:
      'Marine cyanobacteria evolved oxygenic photosynthesis, splitting water molecules with sunlight and releasing free molecular oxygen (O₂). Free oxygen oxidized dissolved iron into banded iron formations before accumulating in the sky and forming the stratospheric ozone shield.',
    milestone: 'Earth transitions to an oxygen-bearing biosphere capable of high-yield aerobic respiration.',
    keyEvidence: 'Global Banded Iron Formations (BIFs) and the disappearance of mass-independent sulfur fractionation.',
    atmosphereState: 'Atmospheric O₂ rises permanently above ~1–2% and forms O₃ UV shielding.',
    sortOrder: 4,
  },
  {
    id: 'eukaryotes',
    era: 'Proterozoic Eon',
    timeAgo: '1.8 – 1.6 BYA',
    title: 'Endosymbiosis & Complex Eukaryotic Cells',
    domain: 'Multicellular',
    summary:
      'An archaeal host engulfed an aerobic bacterium without digesting it, forging a permanent symbiosis: the mitochondrion. Later cyanobacterial engulfment produced chloroplasts in algae and plants, giving complex cells the energy budget for larger genomes and multicellularity.',
    milestone: 'Origin of the membrane-bound nucleus, mitochondria, chloroplasts, and sexual recombination.',
    keyEvidence: 'Circular mitochondrial/chloroplast DNA matching Alphaproteobacteria and Cyanobacteria.',
    atmosphereState: 'Moderately oxygenated oceans and cooling continental shelves.',
    sortOrder: 5,
  },
  {
    id: 'cambrian',
    era: 'Early Paleozoic',
    timeAgo: '538 – 485 MYA',
    title: 'The Cambrian Diversification',
    domain: 'Multicellular',
    summary:
      'Higher marine oxygen levels, calcium carbonate ocean chemistry, and complex Hox developmental genes triggered an unprecedented evolutionary radiation. Almost every modern animal phylum—arthropods, mollusks, chordates, echinoderms—appeared alongside eyes and mineralized shells.',
    milestone: 'Emergence of modern animal body plans, active predation, and complex food webs.',
    keyEvidence: 'Burgess Shale (Canada) and Chengjiang (China) soft-bodied Konservat-Lagerstätten fossils.',
    atmosphereState: 'O₂ rising toward ~15–20%; shallow tropical epicontinental seas.',
    sortOrder: 6,
  },
  {
    id: 'terrestrial',
    era: 'Silurian – Mesozoic',
    timeAgo: '470 – 66 MYA',
    title: 'Colonization of Land & Mesozoic Radiations',
    domain: 'Multicellular',
    summary:
      'Non-vascular plants stabilized soils, followed by vascular forests, terrestrial arthropods, and Devonian lobe-finned tetrapods (`Tiktaalik`). After the Permian mass extinction, dinosaurs, flowering angiosperms, and small nocturnal mammals radiated across Pangaea.',
    milestone: 'Vertebrates adapt weight-bearing limbs, amniotic eggs, vascular wood, and powered flight.',
    keyEvidence: 'Devonian transitional tetrapods, Carboniferous coal forests, and avian theropod fossils.',
    atmosphereState: 'Peak ~30–35% O₂ in Carboniferous; warm greenhouse climates in the Cretaceous.',
    sortOrder: 7,
  },
  {
    id: 'anthropocene',
    era: 'Cenozoic Era',
    timeAgo: '66 MYA – Present',
    title: 'Mammalian Radiation, Hominins & Self-Aware Cosmos',
    domain: 'Hominin',
    summary:
      'After the Chicxulub asteroid ended non-avian dinosaurs 66 million years ago, placental mammals expanded into vacant ecological niches. Bipedal hominins diverged in Africa ~6–7 MYA, leading to `Homo sapiens` (~300,000 years ago), cumulative science, and spacecraft surveying distant worlds.',
    milestone: 'Biological evolution produces species capable of decoding DNA and probing cosmic origins.',
    keyEvidence: 'K-Pg iridium boundary layer, East African hominin fossil sequence, and comparative genomics.',
    atmosphereState: 'Modern 78% N₂, 21% O₂ atmosphere shielding ~8.7M eukaryotic species.',
    sortOrder: 8,
  },
];
