import type { EvolutionChapter } from '../types/evolution';
import { EVOLUTION_CHAPTERS_PART1 } from './evolutionChaptersPart1';
import { EVOLUTION_CHAPTERS_PART2A } from './evolutionChaptersPart2A';
import { EVOLUTION_CHAPTERS_PART2B } from './evolutionChaptersPart2B';

export const EVOLUTION_CHAPTERS_DATA: EvolutionChapter[] = [
  ...EVOLUTION_CHAPTERS_PART1,
  ...EVOLUTION_CHAPTERS_PART2A,
  ...EVOLUTION_CHAPTERS_PART2B,
];

export const EVOLUTION_100_ROADMAP_OUTLINE: {
  eraId: string;
  eraNumber: number;
  range: string;
  plannedMilestones: string[];
}[] = [
  {
    eraId: 'era-01-beginning',
    eraNumber: 1,
    range: 'Chapters 1–10',
    plannedMilestones: [
      '1. Cosmic Inflation & Space-Time',
      '2. Splitting of Fundamental Forces',
      '3. Quarks & Antimatter Asymmetry',
      '4. Big Bang Nucleosynthesis',
      '5. The Opaque Cosmic Fog',
      '6. Recombination & First Light (CMB)',
      '7. The Cosmic Dark Ages',
      '8. Dark Matter & Cosmic Web',
      '9. First Chemical Bonds (HeH⁺ & H₂)',
      '10. Cosmic Expansion & Acceleration',
    ],
  },
  {
    eraId: 'era-02-stars-galaxies',
    eraNumber: 2,
    range: 'Chapters 11–20',
    plannedMilestones: [
      '11. Population III Stars & Cosmic Dawn (Published)',
      '12–13. Reionization & Early Quasars',
      '14. Supernovae & Cosmic Alchemy (Published)',
      '15–17. Supermassive Black Holes & Galaxy Mergers',
      '18. Assembling the Milky Way (Published)',
      '19–20. Globular Clusters & Interstellar Medium',
    ],
  },
  {
    eraId: 'era-03-solar-system',
    eraNumber: 3,
    range: 'Chapters 21–30',
    plannedMilestones: [
      '21. Birth of the Sun & Disk (Published)',
      '22–23. Terrestrial Planets & Gas Giants',
      '24. Earth & Giant Impact Moon (Published)',
      '25–27. Bombardment, Core Dynamo & Shield',
      '28. Hadean Oceans & Zircons (Published)',
      '29–30. Early Crust & Faint Young Sun',
    ],
  },
  {
    eraId: 'era-04-origin-of-life',
    eraNumber: 4,
    range: 'Chapters 31–40',
    plannedMilestones: [
      '31. Prebiotic Chemistry & Vents (Published)',
      '32–34. Membranes, Chirality & RNA World',
      '35. LUCA & Universal Genetic Code (Published)',
      '36–37. Methanogens & Early Carbon Cycles',
      '38. Cyanobacteria & Great Oxidation (Published)',
      '39–40. Snowball Earth & Ozone Shield',
    ],
  },
  {
    eraId: 'era-05-evolution-of-life',
    eraNumber: 5,
    range: 'Chapters 41–50',
    plannedMilestones: [
      '41. Rise of Eukaryotic Architecture',
      '42. Endosymbiosis & Cambrian Diversification (Published)',
      '43–46. Shells, Jawed Fish, Coral Reefs & Land Spores',
      '47. Green Continents & Tetrapods (Published)',
      '48–50. Amniote Eggs, Seed Forests & Coal Age',
    ],
  },
  {
    eraId: 'era-06-age-of-dinosaurs',
    eraNumber: 6,
    range: 'Chapters 51–60',
    plannedMilestones: [
      '51. Rise of Dinosaurs & Mammals (Published)',
      '52–57. Sauropods, Marine Reptiles, Feathers & Flowers',
      '58. Chicxulub Impact & Avian Survivors (Published)',
      '59–60. K–Pg Recovery & Placental Radiations',
    ],
  },
  {
    eraId: 'era-07-human-evolution',
    eraNumber: 7,
    range: 'Chapters 61–70',
    plannedMilestones: [
      '61. Primates in Paleogene Forests',
      '62. Bipedal Hominins & Branching Bush (Published)',
      '63–66. Homo erectus, Fire Mastery, Neanderthals & Denisovans',
      '67. Emergence of Homo sapiens (Published)',
      '68–70. Symbolic Culture, Art & Ice Age Voyaging',
    ],
  },
  {
    eraId: 'era-08-civilizations',
    eraNumber: 8,
    range: 'Chapters 71–80',
    plannedMilestones: [
      '71. Agriculture & Settlements (Published)',
      '72–74. Irrigation, Bronze & Early Cities',
      '75. Writing, Math & Observatories (Published)',
      '76–80. Zero, Navigation, Compass & Paper',
    ],
  },
  {
    eraId: 'era-09-scientific-industrial',
    eraNumber: 9,
    range: 'Chapters 81–90',
    plannedMilestones: [
      '81. Printing, Telescopes & Thermodynamics (Published)',
      '82–87. Electromagnetism, Chemistry, Evolution Theory & Flight',
      '88. Germ Theory, DNA, Quantum & Silicon (Published)',
      '89–90. Information Theory & World Wide Web',
    ],
  },
  {
    eraId: 'era-10-modern-beyond',
    eraNumber: 10,
    range: 'Chapters 91–100',
    plannedMilestones: [
      '91. Spaceflight, JWST & Exoplanets (Published)',
      '92–99. Rovers, Gravitational Waves, CRISPR & Renewable Grids',
      '100. AI, Biotech, Climate & Cosmic Futures (Published)',
    ],
  },
];
