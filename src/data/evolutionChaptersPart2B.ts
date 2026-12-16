import type { EvolutionChapter } from '../types/evolution';

export const EVOLUTION_CHAPTERS_PART2B: EvolutionChapter[] = [
  {
    id: 'ch-51-rise-of-dinosaurs-mammals',
    slug: 'rise-of-dinosaurs-and-mammals',
    eraId: 'era-06-age-of-dinosaurs',
    chapterNumber: 51,
    sortOrder: 22,
    title: 'Rise of Dinosaurs, Feathers & Early Mammals',
    subtitle: 'Out of the end-Permian catastrophe, archosaurs conquered sunlit ecosystems while early mammals thrived in shadows',
    shortDescription:
      'Discover how dinosaurs evolved upright posture and feathers across the Mesozoic while ancestral mammals innovated warm fur, milk, and sensitive ears.',
    timePeriod: '~252 – 100 Million Years Ago (Mesozoic Era)',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Tyrannosaurus_Rex_Holotype.jpg/1280px-Tyrannosaurus_Rex_Holotype.jpg',
    heroImageAlt: 'Mounted theropod dinosaur fossil specimen illustrating upright bipedal archosaur anatomy',
    heroImageCredit: 'Scott Robert Anselmo / Carnegie Museum of Natural History (Wikimedia Commons)',
    heroImageSourceUrl: 'https://naturalhistory.si.edu/',
    heroImageLicense: 'CC BY-SA 3.0',
    heroImageType: 'scientific-photo',
    introduction:
      'Roughly 252 million years ago, massive Siberian flood basalt eruptions drove rapid warming, ocean acidification, and the end-Permian Great Dying—erasing over 80% of marine species. From that bottleneck radiated two triumphant amniote dynasties that reshaped life forever: dinosaurs (including feathered birds) and our own synapsid mammalian ancestors.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-51-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'From Triassic Competitors to Feathered Flyers',
        headingLevel: 2,
      },
      {
        id: 'b-51-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Early Triassic ecosystems teemed with crocodile-line pseudosuchians alongside small swift dinosaurs. After the end-Triassic volcanism cleared competitors ~201 MYA, dinosaurs inherited the Earth—diversifying into 30-metre sauropod titans, armored herbivore herds, agile feathered coelurosaurs, and Archaeopteryx-style gliding birds by ~150 MYA.',
      },
      {
        id: 'b-51-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'Early Mammals Evolved Tiny High-Sensitivity Superpowers',
        factDetail:
          'While massive dinosaurs patrolled daytime landscapes, Mesozoic mammaliaforms adapted acute nocturnal smell and hearing—repurposing ancestral jaw hinge bones cleanly into our mammalian middle-ear malleus and incus ossicles!',
      },
    ],
    timeline: [
      { timeLabel: '~252 MYA', title: 'End-Permian Great Dying', detail: 'Earth’s most severe mass extinction resets marine and terrestrial food webs.' },
      { timeLabel: '~230 MYA', title: 'Earliest Dinosaurs & Mammaliaforms', detail: 'Both lineages diversify across arid and tropical Pangaea.' },
      { timeLabel: '~150 MYA', title: 'Archaeopteryx & Flowering Angiosperms', detail: 'Feathered avians take flight while flowering plants soon transform terrestrial pollen food webs.' },
    ],
    discoveries: [
      {
        title: 'Yixian & Liaoning Feathered Dinosaur Beds',
        dateOrYear: '1996–Present',
        detail: 'Fine volcanic lake sediments in northeastern China preserved unmistakable protofeathers and flight plumage across dozens of non-avian theropods.',
        locationOrMission: 'Liaoning Province, China',
      },
    ],
    interestingFacts: [
      'Scientifically speaking, birds ARE living theropod dinosaurs—not merely close cousins.',
      'Flowering angiosperm plants co-evolved rapidly with bees, beetles, and butterflies during the Cretaceous (~125–90 MYA), creating the colorful fruits and flowers around us today.',
    ],
    scientificEvidence:
      'Solnhofen Archaeopteryx and Liaoning feathered theropod fossils, mammalian middle-ear embryology/fossils, and Pangaean paleomagnetism.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-51-si',
        title: 'Smithsonian Institution: Dinosaur Hall & Deep Time Evolution',
        source: 'Smithsonian NMNH',
        url: 'https://naturalhistory.si.edu/',
        evidenceType: 'fossil-record',
      },
    ],
    quiz: [
      {
        id: 'q-51-1',
        question: 'Which two extra middle-ear bones in mammals evolved from ancestral synapsid jaw joint bones?',
        options: ['Femur and tibia', 'Malleus and incus', 'Clavicle and sternum', 'Metacarpals'],
        correctIndex: 1,
        explanation: 'Transitional cynodont fossils show jaw hinge bones migrating cleanly into the mammalian middle ear for sharp hearing.',
      },
      {
        id: 'q-51-2',
        question: 'Why did Liaoning fossils revolutionize paleontology starting in the late 1990s?',
        options: [
          'They preserved vivid feathers on non-avian theropod dinosaurs, cementing birds’ evolutionary origin',
          'They held frozen alien ships',
          'They proved dinosaurs lived underwater',
          'They showed plants evolved after humans',
        ],
        correctIndex: 0,
        explanation: 'Downy protofeathers and vaned wing feathers on Sinosauropteryx, Microraptor, and Yutyrannus proved feathers predated powered flight.',
      },
      {
        id: 'q-51-3',
        question: 'When did flowering plants (angiosperms) diversify rapidly alongside pollinating insects?',
        options: ['Cambrian', 'Cretaceous Period', 'Hadean', 'Holocene only'],
        correctIndex: 1,
        explanation: 'Angiosperms expanded dramatically during the Cretaceous (~125–80 MYA), transforming terrestrial diets and ecosystems.',
      },
    ],
    relatedChapterSlugs: ['colonization-of-land-tetrapods', 'chicxulub-impact-and-avian-survivors'],
    nextPreviewHook:
      'For over 160 million years, non-avian dinosaurs ruled continents effortlessly—until an 11-kilometer mountain of cosmic rock struck Yucatan at 20 kilometers per second.',
    visualTheme: 'mesozoic',
    seoTitle: 'Chapter 51: Rise of Dinosaurs & Early Mammals | Evolution of Everything',
    seoDescription: 'Mesozoic dinosaurs, feathered theropod evolution, flowering plants, and early mammals.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-58-chicxulub-extinction',
    slug: 'chicxulub-impact-and-avian-survivors',
    eraId: 'era-06-age-of-dinosaurs',
    chapterNumber: 58,
    sortOrder: 23,
    title: 'The Chicxulub Impact & Survival of Birds and Mammals',
    subtitle: 'One catastrophic afternoon 66 million years ago ended the Cretaceous—and opened the world for mammals',
    shortDescription:
      'Trace the asteroid impact crater off Yucatán, the global iridium clay boundary, and why small burrowing mammals and beaked birds survived.',
    timePeriod: '~66 Million Years Ago (K–Pg Boundary)',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Ilc_9yr_moll4096.png/1280px-Ilc_9yr_moll4096.png',
    heroImageAlt: 'Global planetary energy map representing the Chicxulub impact atmospheric shockwave',
    heroImageCredit: 'NASA / USGS K–Pg Extinction Impact Reference',
    heroImageSourceUrl: 'https://science.nasa.gov/solar-system/asteroids/',
    heroImageLicense: 'Public Domain (NASA)',
    heroImageType: 'scientific-photo',
    introduction:
      'Sixty-six million years ago, a ~10–12 km carbonaceous asteroid slammed into shallow sulfur-rich seas off Mexico’s Yucatán Peninsula. Within hours, ballistic ejecta ignited global wildfires before sulfate aerosols plunged Earth into multi-year impact winter—halting photosynthesis and collapsing dinosaur-dominated food chains.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-58-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Iridium Clay & Why Some Lineages Made It Through',
        headingLevel: 2,
      },
      {
        id: 'b-58-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Luis and Walter Alvarez found a razor-thin worldwide clay layer spiked with asteroid-abundant iridium precisely separating Cretaceous rock below from Paleogene rock above. Large non-avian dinosaurs vanished swiftly when fresh vegetation collapsed, whereas small omnivorous mammals hiding in burrows, freshwater turtles, crocodilians, and ground-foraging toothless beaked birds eating dormant seeds endured the dark years.',
      },
      {
        id: 'b-58-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'A Crucial Scientific Calibration: Extinction Triggered Radiation',
        factDetail:
          'Deccan Traps volcanism in India also stressed climates near 66 MYA, yet high-precision radiometric dates and ocean-drilling cores from the Chicxulub peak ring confirm the Yucatán asteroid delivered the sharpest instantaneous biotic kill trigger.',
      },
    ],
    timeline: [
      { timeLabel: '66.0 MYA (Day 1)', title: 'Chicxulub Impact (~200-km Crater)', detail: 'Mega-tsunamis, molten spherules, and aerosol veil encircle Earth.' },
      { timeLabel: '66.0 – 65.5 MYA', title: 'Global Fern Spike & Mammalian Opportunity', detail: 'Pioneer ferns carpet scorched continents as surviving mammals radiate explosively.' },
    ],
    discoveries: [
      {
        title: 'Chicxulub Buried Crater & Tanis/IODP Cores',
        dateOrYear: '1980–2016',
        detail: 'Alvarez iridium anomaly (1980) paired with Yucatán gravity maps (1991) and IODP peak-ring drilling (2016) confirmed the impact site.',
        locationOrMission: 'Gubbio (Italy) & Chicxulub (Yucatán, Mexico)',
      },
    ],
    interestingFacts: [
      'Directly atop the K–Pg iridium boundary, fossil pollen samples globally switch briefly almost 100% to pioneer fern spores—the unmistakable "fern spike" recording forest regrowth.',
      'Within just a few million years after non-avian dinosaurs disappeared, surviving placental mammals evolved giants, bats, primates, and aquatic whale ancestors.',
    ],
    scientificEvidence:
      'Worldwide K–Pg iridium/shocked-quartz clay horizon, Yucatán crater geophysics, and IODP Core Expedition 364.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-58-iodp',
        title: 'USGS & IODP: Chicxulub Impact Crater & K–Pg Extinction',
        source: 'USGS / International Ocean Discovery Program',
        url: 'https://www.usgs.gov/',
        evidenceType: 'observation',
      },
    ],
    quiz: [
      {
        id: 'q-58-1',
        question: 'Which extraterrestrial element forms a sharp worldwide geochemical spike at the 66-MYA K–Pg boundary?',
        options: ['Neon', 'Iridium', 'Aluminum foil', 'Helium'],
        correctIndex: 1,
        explanation: 'Iridium is scarce in Earth’s crust but enriched in asteroids, giving a thin global clay marker.',
      },
      {
        id: 'q-58-2',
        question: 'Which trait helped early placental mammals and ground birds survive post-impact winter?',
        options: [
          'Small body size, burrowing shelter, and flexible diets including dormant seeds/insects',
          'Needing 500 kg of fresh green leaves daily',
          'Breathing liquid lava',
          'Flying to Mars',
        ],
        correctIndex: 0,
        explanation: 'Small omnivores/insectivores/seed-eaters could shelter underground and eat detritus when sunlit canopy food collapsed.',
      },
      {
        id: 'q-58-3',
        question: 'Where is the ~200-km Chicxulub impact crater centered?',
        options: ['Siberia', 'Yucatán Peninsula, Mexico', 'Australian Outback', 'Mediterranean Sea'],
        correctIndex: 1,
        explanation: 'Half onshore and half under the Gulf of Mexico along the Yucatán coast.',
      },
    ],
    relatedChapterSlugs: ['rise-of-dinosaurs-and-mammals', 'bipedal-hominins-african-mosaic'],
    nextPreviewHook:
      'In tropical forests across Africa, freed from giant reptilian predators, primate hands, stereoscopic eyes, and curious brains began branching across trees and savannas.',
    visualTheme: 'impact',
    seoTitle: 'Chapter 58: Chicxulub Impact & Avian Survivors | Evolution of Everything',
    seoDescription: 'How the 66-million-year-old Yucatán asteroid ended the Cretaceous and catalyzed mammalian radiation.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-62-bipedal-hominins',
    slug: 'bipedal-hominins-african-mosaic',
    eraId: 'era-07-human-evolution',
    chapterNumber: 62,
    sortOrder: 24,
    title: 'Bipedal Hominins & the African Branching Bush',
    subtitle: 'Human evolution was never a neat march forward—multiple upright hominin species coexisted across changing Africa',
    shortDescription:
      'Trace upright walking from ~7–6 MYA African hominins and Laetoli footprints through Australopithecus and early stone tools.',
    timePeriod: '~7.0 – 2.0 Million Years Ago',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Homo_sapiens_lineage.svg/1280px-Homo_sapiens_lineage.svg.png',
    heroImageAlt: 'Evolutionary branching timeline of hominin genera across the last 7 million years',
    heroImageCredit: 'Smithsonian Human Origins Reference / Wikimedia Commons',
    heroImageSourceUrl: 'https://humanorigins.si.edu/',
    heroImageLicense: 'CC BY-SA 4.0',
    heroImageType: 'educational-illustration',
    introduction:
      'One of the biggest myths in popular science is the "March of Progress" diagram showing a hunched ape marching neatly into a modern human. The fossil and genomic records prove the opposite: human evolution grew as a densely branching bush where multiple bipedal hominins lived side-by-side in Africa’s shifting woodlands and grasslands.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-62-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Walking Upright Long Before Giant Brains',
        headingLevel: 2,
      },
      {
        id: 'b-62-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Genetics places our last shared common ancestor with chimpanzees and bonobos roughly ~6 to 8 million years ago in Africa—meaning humans did NOT evolve from modern monkeys or modern chimpanzees, which have continued evolving on their own branches just as long. Crucial anatomical evidence shows bipedalism emerged millions of years BEFORE major brain expansion: 3.66-million-year-old Australopithecus afarensis ("Lucy") walked fully upright while retaining a chimp-sized ~430 cm³ brain.',
      },
      {
        id: 'b-62-sci',
        type: 'science',
        sortOrder: 3,
        scienceTitle: 'Scientific Accuracy Check: Branching Bush, Not Ladder',
        evidenceLevel: 'established',
        scienceBody:
          'At ~2.0 million years ago in East and South Africa, robust nut-crushing Paranthropus boisei, late Australopiths, Homo habilis, and early Homo erectus overlapped in time and shared landscapes—confirming overlapping evolutionary branches rather than a single linear chain.',
      },
    ],
    timeline: [
      { timeLabel: '~7.0 – 4.4 MYA', title: 'Early Upright Pioneers', detail: 'Sahelanthropus tchadensis and Ardipithecus ramidus balance woodland climbing with upright hip/foramen-magnum posture.' },
      { timeLabel: '~3.66 MYA', title: 'Laetoli Volcanic Ash Footprints', detail: 'Australopithecus individuals leave unmistakable arched human-like bipedal tracks in Tanzania.' },
      { timeLabel: '~3.3 – 2.6 MYA', title: 'Earliest Flaked Stone Tools', detail: 'Lomekwi and Oldowan sharp basalt flakes open bone marrow & plant tubers.' },
    ],
    discoveries: [
      {
        title: 'Laetoli Footprints & "Lucy" (AL 288-1)',
        dateOrYear: '1974 / 1978',
        detail: 'Donald Johanson (Hadar, Ethiopia) and Mary Leakey (Laetoli, Tanzania) proved efficient bipedalism predated large brains by over 1.5 million years.',
        locationOrMission: 'Afar Depression, Ethiopia & Laetoli, Tanzania',
      },
    ],
    interestingFacts: [
      'A 3.66-million-year-old Laetoli trail preserves two individuals walking side by side across fresh wet volcanic ash—one placing heel-toe steps directly inside the other’s tracks.',
      'Freeing hands while walking upright enabled carrying food, caring for infants, and later shaping razor-sharp stone flakes.',
    ],
    scientificEvidence:
      'Hadar & Laetoli hominin fossils, Oldowan lithic assemblages (~2.6 MYA), and comparative primate genomics.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-62-si',
        title: 'Smithsonian Human Origins: Early Hominin Family Tree',
        source: 'Smithsonian National Museum of Natural History',
        url: 'https://humanorigins.si.edu/evidence/human-family-tree',
        evidenceType: 'fossil-record',
      },
    ],
    quiz: [
      {
        id: 'q-62-1',
        question: 'Did Homo sapiens evolve directly from modern monkeys or modern chimpanzees?',
        options: [
          'No — humans, chimpanzees, and monkeys share ancient extinct common ancestors along a branching evolutionary tree',
          'Yes, chimpanzees turned into humans last million years',
          'Only after agriculture started',
          'Birds gave rise to hominins',
        ],
        correctIndex: 0,
        explanation: 'Modern apes and monkeys are our evolutionary cousins along separate surviving branches from older extinct Miocene ancestors.',
      },
      {
        id: 'q-62-2',
        question: 'Which trait evolved first in early African hominins?',
        options: ['Habitual upright bipedal walking (before major brain expansion)', 'Printing presses', 'Chimpanzee-level large brains first', 'Wheat agriculture'],
        correctIndex: 0,
        explanation: 'Fossils like Ardipithecus and Lucy confirm upright walking evolved millions of years before modern ~1,350 cm³ brains.',
      },
      {
        id: 'q-62-3',
        question: 'What did Mary Leakey’s team uncover at Laetoli, Tanzania (~3.66 MYA)?',
        options: ['Bronze swords', 'Fossilized upright bipedal footprints in volcanic ash', 'Dinosaur nests', 'Rocket nozzles'],
        correctIndex: 1,
        explanation: 'The Laetoli trackway preserves direct locomotion proof of Australopithecus walking upright.',
      },
    ],
    relatedChapterSlugs: ['chicxulub-impact-and-avian-survivors', 'emergence-of-homo-sapiens'],
    nextPreviewHook:
      'Out of that branching African lineage—alongside fire mastery, Homo erectus dispersals, and Eurasia’s Neanderthals—emerged our own species: Homo sapiens.',
    visualTheme: 'hominin',
    seoTitle: 'Chapter 62: Bipedal Hominins & Branching Evolution | Evolution of Everything',
    seoDescription: 'Why human evolution is a branching family tree and how upright walking preceded large brains.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-67-emergence-homo-sapiens',
    slug: 'emergence-of-homo-sapiens',
    eraId: 'era-07-human-evolution',
    chapterNumber: 67,
    sortOrder: 25,
    title: 'The Emergence of Homo sapiens',
    subtitle: 'Pan-African mosaic origins, cumulative symbolic culture, and shared ancestry across ancient cousins',
    shortDescription:
      'Trace our species from ~315,000-year-old Jebel Irhoud and East African fossils through interbreeding with Neanderthals and Denisovans.',
    timePeriod: '~315,000 Years Ago – ~12,000 Years Ago',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Homo_sapiens_lineage.svg/1280px-Homo_sapiens_lineage.svg.png',
    heroImageAlt: 'Scientific phylogeny illustrating Homo sapiens pan-African emergence and admixture with archaic cousins',
    heroImageCredit: 'Smithsonian Human Origins / Evolutionary Phylogeny Reference',
    heroImageSourceUrl: 'https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens',
    heroImageLicense: 'CC BY-SA 4.0',
    heroImageType: 'educational-illustration',
    introduction:
      'Roughly ~315,000 years ago, no single "Garden of Eden" birthplace produced modern humanity overnight. Instead, fossils and ancient genomes reveal a pan-African mosaic: interconnected populations across Morocco, Ethiopia, and southern Africa exchanged genes and stone-tool innovations while gradually assembling modern Homo sapiens anatomy and cumulative culture.',
    estimatedReadMinutes: 7,
    blocks: [
      {
        id: 'b-67-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Pan-African Roots: Jebel Irhoud, Omo I & Herto',
        headingLevel: 2,
      },
      {
        id: 'b-67-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Before 2017, textbooks often pegged Homo sapiens origins strictly to East Africa around ~200,000 years ago based on Ethiopia’s Omo Kibish (~233 kya revised) and Herto (~160 kya) skulls. Thermoluminescence redating at Jebel Irhoud in Morocco pushed our earliest known lineage morphology back to ~315,000 years ago—combining a surprisingly modern flat face with an elongated ancestral braincase.',
      },
      {
        id: 'b-67-diag',
        type: 'diagram',
        sortOrder: 3,
        diagram: {
          diagramKind: 'branching-hominins',
          title: 'Homo sapiens Shared Pleistocene World (Coexisting Cousins)',
          caption: 'When Homo sapiens dispersed globally ~60–70 kya, Earth still hosted multiple sister human species.',
          nodes: [
            { label: 'Homo sapiens (Africa → Global)', metric: '~315 kya – Present', note: 'Pan-African mosaic; cumulative symbolic art & complex tools' },
            { label: 'Homo neanderthalensis (Eurasia)', metric: '~400 – 40 kya', note: 'Cold-adapted hunters; contributed ~1.5–2% DNA to non-Africans' },
            { label: 'Denisovans (East/Central Asia)', metric: '~200 – 30 kya', note: 'Contributed EPAS1 high-altitude gene & ~4–6% Melanesian DNA' },
            { label: 'H. floresiensis & H. naledi', metric: '~300 – 50 kya', note: 'Island dwarf & small-brained mosaic survivors showing branching diversity' },
          ],
        },
      },
      {
        id: 'b-67-h2',
        type: 'heading',
        sortOrder: 4,
        heading: 'Ancient DNA, Symbolic Minds & Global Voyaging',
        headingLevel: 2,
      },
      {
        id: 'b-67-p2',
        type: 'paragraph',
        sortOrder: 5,
        text: 'Nobel laureate Svante Pääbo’s breakthrough paleogenomic sequencing proved Homo sapiens did not merely replace archaic Eurasia without contact: as our ancestors spread outside Africa (~60,000–70,000 years ago, with earlier smaller pulses like Misliya ~180 kya), they met and interbred with Neanderthals and Asian Denisovans. Today, billions of living people carry legacy gene variants helping regulate immunity and Tibetan high-altitude oxygen efficiency.',
      },
      {
        id: 'b-67-fact',
        type: 'fact',
        sortOrder: 6,
        factTitle: 'Earliest Cross-Hatched Drawing & Sea Crossings',
        factDetail:
          'At Blombos Cave in South Africa (~73,000 years ago), Homo sapiens engraved deliberate red-ochre cross-hatchings and pierced shell beads—and by ~65,000–50,000 years ago, people crossed open ocean channels by watercraft to settle Australia (Sahul).',
      },
      {
        id: 'b-67-sci',
        type: 'science',
        sortOrder: 7,
        scienceTitle: 'Distinguishing Fossil Proof from Timing Debates',
        evidenceLevel: 'mixed',
        scienceBody:
          'Pan-African ancestry (~315 kya Jebel Irhoud, ~233 kya Omo I), Neanderthal/Denisovan admixture (1.5–6% in modern genomes), and settlement of Sahul by ~50–65 kya are strongly established by radiometric dating and paleogenomics. Debate remains active on the exact weighting of regional African populations and whether early Asian dispersals prior to ~65 kya left surviving genetic traces.',
      },
    ],
    timeline: [
      { timeLabel: '~315,000 yrs ago', title: 'Jebel Irhoud Mosaic Morphology', detail: 'Early Homo sapiens populations craft Levallois stone tools in North Africa.' },
      { timeLabel: '~233,000 – 160,000 yrs ago', title: 'Omo I & Herto (Ethiopia)', detail: 'Globular high-domed modern braincases verified in East Africa.' },
      { timeLabel: '~100,000 – 73,000 yrs ago', title: 'Blombos Ochre & Symbolic Beads', detail: 'Engraved geometry, shell necklaces, and heat-treated silcrete tools.' },
      { timeLabel: '~65,000 – 15,000 yrs ago', title: 'Global Dispersals (Sahul, Europe, Americas)', detail: 'Homo sapiens crosses open water into Australia and Beringia into the Americas.' },
    ],
    discoveries: [
      {
        title: 'Sequencing the Neanderthal & Denisovan Genomes',
        dateOrYear: '2010 (Nobel Prize 2022)',
        detail: 'Svante Pääbo and Max Planck researchers extracted endogenous nuclear DNA from Pleistocene bones, revealing archaic human interbreeding.',
        locationOrMission: 'Vindija (Croatia) & Denisova Cave (Siberia)',
      },
      {
        title: 'Jebel Irhoud Redating',
        dateOrYear: '2017 (Hublin et al., Nature)',
        detail: 'Pushed earliest recognized Homo sapiens morphology back ~100,000 years earlier than East African sites alone.',
        locationOrMission: 'Jebel Irhoud, Morocco',
      },
    ],
    interestingFacts: [
      'Even across 8+ billion living people today, human genetic diversity is remarkably low—two unrelated humans share ~99.9% identical nuclear DNA.',
      'Neanderthals cared for injured elderly members, made birch-bark tar adhesives, painted cave motifs, and were no sluggish "cavemen."',
      'Human evolution is strictly branching: Homo sapiens did NOT evolve from modern chimpanzees or monkeys; both lineages evolved independently for ~6–8 million years from shared Miocene ancestors.',
    ],
    scientificEvidence:
      'Thermoluminescence & U-series fossil dating (Jebel Irhoud, Omo Kibish, Blombos), paleogenomic sequencing (Max Planck EVA), and Sahul/Americas archaeology.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-67-si',
        title: 'Smithsonian Human Origins: Homo sapiens Evidence & Timeline',
        source: 'Smithsonian NMNH',
        url: 'https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens',
        evidenceType: 'fossil-record',
      },
      {
        id: 'ref-67-nobel',
        title: 'Max Planck Institute / Nobel Prize 2022: Paleogenomics of Extinct Hominins',
        source: 'Nobel Assembly / MPI-EVA',
        url: 'https://www.eva.mpg.de/',
        year: '2022',
        evidenceType: 'peer-reviewed',
      },
    ],
    quiz: [
      {
        id: 'q-67-1',
        question: 'Where do Jebel Irhoud (~315 kya), Omo I (~233 kya), and Herto fossils suggest Homo sapiens evolved?',
        options: [
          'Across multiple interconnected African regions (pan-African mosaic model)',
          'Inside Antarctica',
          'From modern monkeys 5,000 years ago',
          'Exclusively in Paris',
        ],
        correctIndex: 0,
        explanation: 'Archaeology and skulls across North, East, and Southern Africa point to structured pan-African gene flow.',
      },
      {
        id: 'q-67-2',
        question: 'What surprising discovery did Svante Pääbo’s ancient DNA sequencing prove about Homo sapiens outside Africa?',
        options: [
          'They never met any other hominins',
          'They interbred with Neanderthals and Denisovans, leaving ~1.5–6% archaic DNA in living populations',
          'Neanderthals were actually birds',
          'Human DNA has no mutations',
        ],
        correctIndex: 1,
        explanation: 'Non-African genomes retain ~1.5–2% Neanderthal DNA, and Oceanian/Indigenous Australian populations carry additional Denisovan ancestry.',
      },
      {
        id: 'q-67-3',
        question: 'What was found in ~73,000-year-old layers at Blombos Cave, South Africa?',
        options: ['Steel engines', 'Early engraved red-ochre cross-hatchings and pierced shell beads', 'Cuneiform tablets', 'Telescope mirrors'],
        correctIndex: 1,
        explanation: 'Blombos Cave preserves landmark early evidence of symbolic pigments, engraving, and personal ornaments.',
      },
    ],
    relatedChapterSlugs: ['bipedal-hominins-african-mosaic', 'agricultural-revolutions-and-settlements'],
    nextPreviewHook:
      'As Ice Age glaciers retreated ~11,700 years ago into a remarkably warm stable Holocene climate, small nomadic bands discovered a secret hidden inside wild grass seeds.',
    visualTheme: 'homo-sapiens',
    seoTitle: 'Chapter 67: The Emergence of Homo sapiens | Evolution of Everything',
    seoDescription: 'Pan-African fossils, ancient DNA admixture with Neanderthals, symbolic art, and global human dispersals.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-71-agricultural-revolutions',
    slug: 'agricultural-revolutions-and-settlements',
    eraId: 'era-08-civilizations',
    chapterNumber: 71,
    sortOrder: 26,
    title: 'Agriculture & Permanent Settlements',
    subtitle: 'Independent crop domestications across continents transformed wandering bands into towns and cities',
    shortDescription:
      'See how stable Holocene climates fostered farming independently across Southwest Asia, East Asia, Mesoamerica, the Andes, and Africa.',
    timePeriod: '~12,000 – 5,000 Years Ago (Holocene Transition)',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/1280px-All_Gizah_Pyramids.jpg',
    heroImageAlt: 'Ancient stone monuments of Giza built by grain-supported Nile civilization',
    heroImageCredit: 'Ricardo Liberato / Wikimedia Commons',
    heroImageSourceUrl: 'https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg',
    heroImageLicense: 'CC BY-SA 2.0',
    heroImageType: 'scientific-photo',
    introduction:
      'For over 95% of Homo sapiens existence, everyone lived by foraging, hunting, fishing, and seasonal gathering. Roughly 11,700 years ago—just as erratic Ice Age winters gave way to the mild Holocene—communities in half a dozen separated regions began selecting non-shattering wild grains and herding animals, sparking villages, surplus granaries, and cities.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-71-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Not One Cradle, But Independent Global Inventions',
        headingLevel: 2,
      },
      {
        id: 'b-71-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Archaeobotany proves agriculture arose independently multiple times: wheat, barley, lentils, sheep, and goats in the Fertile Crescent (~11,500–10,000 BP); rice and millet along China’s Yangtze and Yellow Rivers (~9,500–8,500 BP); squash, maize (teosinte), and beans in Mesoamerica (~9,000 BP); potatoes and llamas in the Andes; sorghum and yams across Africa; and taro/bananas in highland New Guinea.',
      },
      {
        id: 'b-71-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'A Double-Edged Nutritional Trade-off',
        factDetail:
          'Early farming fed denser populations and allowed pottery, weaving, and astronomy specialists—yet skeletal bioarchaeology reveals initial farmers were often shorter with more dental cavities and infectious crowd diseases than diverse mobile foragers.',
      },
    ],
    timeline: [
      { timeLabel: '~11,700 yrs ago', title: 'Holocene Climatic Optimum Begins', detail: 'Warm, steady seasonal rains stabilize wild annual grasses across Eurasia and Americas.' },
      { timeLabel: '~9,500 – 7,500 yrs ago', title: 'Early Farming Towns (Çatalhöyük / Banpo)', detail: 'Granaries, domesticated herds, mudbrick architecture, and craft specialization emerge.' },
    ],
    discoveries: [
      {
        title: 'Multi-Center Crop Domestication Archaeology',
        dateOrYear: '1920s–2020s',
        detail: 'Nikolai Vavilov and modern ancient-seed genomics pinpointed independent domestication traits like non-shattering cereal heads across five+ continents.',
        locationOrMission: 'Global Archaeobotany Surveys',
      },
    ],
    interestingFacts: [
      'Domesticated maize looks so radically different from its tough tiny wild ancestor teosinte that botanists debated its origin for decades until genetics settled it.',
      'Even dogs were domesticated far earlier—alongside Ice Age hunter-gatherers over ~15,000–25,000 years ago before any crops were planted.',
    ],
    scientificEvidence:
      'Radiocarbon-dated charred seeds/pollen cores, ancient plant/livestock DNA, and Çatalhöyük/Karahan Tepe excavations.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-71-fao',
        title: 'Smithsonian / PNAS Origins of Agriculture Synthesis',
        source: 'Smithsonian Institution',
        url: 'https://naturalhistory.si.edu/',
        evidenceType: 'synthesis',
      },
    ],
    quiz: [
      {
        id: 'q-71-1',
        question: 'Did agriculture spread outward from only a single village on Earth?',
        options: [
          'No — farming developed independently across at least 6–10 global regions including SW Asia, China, Mesoamerica, Andes, Africa, and New Guinea',
          'Yes, only from ancient Rome',
          'Only in Antarctica',
          'Only after electricity was invented',
        ],
        correctIndex: 0,
        explanation: 'Independent plant domestications transformed rice, maize, wheat, potatoes, and sorghum on separated continents.',
      },
      {
        id: 'q-71-2',
        question: 'Which environmental shift around ~11,700 years ago enabled reliable multi-continent agriculture?',
        options: ['Sudden arrival of the warm, stable Holocene Epoch', 'Asteroid collision', 'Zero rainfall everywhere', 'Oxygen vanishing'],
        correctIndex: 0,
        explanation: 'Younger Dryas cooling ended into the warmer, predictable Holocene climate.',
      },
      {
        id: 'q-71-3',
        question: 'Which animal was humanity’s earliest domesticate long before wheat or rice?',
        options: ['The domestic horse', 'The domestic dog (from Eurasian wolves)', 'Honeybees', 'Cattle'],
        correctIndex: 1,
        explanation: 'Paleolithic foragers partnered with wolf lineages at least 15,000+ years ago.',
      },
    ],
    relatedChapterSlugs: ['emergence-of-homo-sapiens', 'writing-astronomy-mathematics'],
    nextPreviewHook:
      'Managing river irrigation and grain warehouses soon pushed clay tally tokens beyond human memory—sparking written language and mathematics.',
    visualTheme: 'civilization',
    seoTitle: 'Chapter 71: Agricultural Revolutions | Evolution of Everything',
    seoDescription: 'How independent plant and animal domestications enabled permanent towns and civilizations.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-75-writing-astronomy-math',
    slug: 'writing-astronomy-mathematics',
    eraId: 'era-08-civilizations',
    chapterNumber: 75,
    sortOrder: 27,
    title: 'Writing, Mathematics & Ancient Observatories',
    subtitle: 'Externalizing human memory onto clay, papyrus, and sky-tracking stones launched cumulative science',
    shortDescription:
      'Follow Sumerian cuneiform accounting, base-60 astronomy, Indian/Mayan zero breakthroughs, and Eratosthenes measuring Earth’s circumference.',
    timePeriod: '~3200 BCE – 1450 CE',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/1280px-All_Gizah_Pyramids.jpg',
    heroImageAlt: 'Ancient celestial-aligned pyramids and monumental geometry',
    heroImageCredit: 'Ricardo Liberato / Wikimedia Commons',
    heroImageSourceUrl: 'https://commons.wikimedia.org/',
    heroImageLicense: 'CC BY-SA 2.0',
    heroImageType: 'scientific-photo',
    introduction:
      'No human brain—no matter how brilliant—can pass exact eclipse tables or architectural proofs intact across ten generations by spoken word alone. When Mesopotamia (~3200 BCE), Egypt, the Indus Valley, China, and Mesoamerica invented writing and positional arithmetic, human knowledge became immortal outside any single skull.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-75-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'From Barley Ledgers to Measuring a Round Planet',
        headingLevel: 2,
      },
      {
        id: 'b-75-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Babylonian astronomers built systematic century-long lunar and Venus tablets using sexagesimal base-60 arithmetic—leaving us 60-minute hours and 360-degree circles today. Around ~240 BCE in Alexandria, Eratosthenes compared noon sun shadows between Syene and Alexandria with camel-paced distance measurements to calculate Earth’s circumference remarkably accurately. Centuries later, Indian mathematicians like Brahmagupta (628 CE) formalized zero as an operational number alongside Islamic House of Wisdom algebra.',
      },
      {
        id: 'b-75-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'Why Do Our Clocks Have 60 Minutes and 360 Degrees?',
        factDetail:
          'Because 60 divides evenly by 2, 3, 4, 5, 6, 10, 12, 15, 20, and 30! Sumerian and Babylonian scribes adopted base-60 sexagesimal fractions ~4,000 years ago—and astronomers have kept them intact ever since.',
      },
    ],
    timeline: [
      { timeLabel: '~3200 BCE', title: 'Sumerian Cuneiform & Egyptian Hieroglyphs', detail: 'Economic ledgers evolve rapidly into full phonetic literature and law.' },
      { timeLabel: '~240 BCE', title: 'Eratosthenes Measures Earth', detail: 'Sun shadow angles in Egypt demonstrate quantitative spherical planetary geometry.' },
      { timeLabel: '628 CE / 820 CE', title: 'Brahmagupta’s Zero & Al-Khwarizmi’s Algebra', detail: 'Positional decimals and systematic symbolic problem-solving spread globally.' },
    ],
    discoveries: [
      {
        title: 'Eratosthenes’ Solar Shadow Geometry',
        dateOrYear: '~240 BCE',
        detail: 'Measured ~7.2° midday solstice shadow difference between Syene and Alexandria to estimate Earth’s circumference to within a few percent.',
        locationOrMission: 'Library of Alexandria, Egypt',
      },
    ],
    interestingFacts: [
      'Both Ancient Mesopotamian scribes and classical scholars like Aristotle, Eratosthenes, and Aryabhata knew Earth was spherical millennia before Columbus.',
      'The Maya independently invented positional base-20 zero and tracked Venus’s 584-day synodic cycle across centuries to astonishing accuracy.',
    ],
    scientificEvidence:
      'Uruk cuneiform clay archives, Cleomedes’ account of Eratosthenes, Aryabhatiya / Brahmasphutasiddhanta manuscripts.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-75-math',
        title: 'Library of Congress & MacTutor History of Mathematics Archive',
        source: 'Library of Congress / University of St Andrews',
        url: 'https://www.loc.gov/',
        evidenceType: 'synthesis',
      },
    ],
    quiz: [
      {
        id: 'q-75-1',
        question: 'Which ancient civilization originated our 60-minute hour and 360-degree circle?',
        options: ['Sumerians and Babylonians (base-60 sexagesimal math)', 'Victorian train engineers', 'Early hominins in Kenya', 'Apollo astronauts'],
        correctIndex: 0,
        explanation: 'Mesopotamian scribes chose base-60 because of its rich set of clean fractional divisors.',
      },
      {
        id: 'q-75-2',
        question: 'How did Eratosthenes measure Earth’s circumference around ~240 BCE?',
        options: [
          'By comparing midday summer-solstice sun angles in Syene and Alexandria alongside their surface distance',
          'By sailing around Antarctica',
          'By digging a tunnel through Earth’s core',
          'By guessing blindly',
        ],
        correctIndex: 0,
        explanation: 'A vertical well in Syene cast zero shadow while Alexandria’s gnomon measured ~1/50th of a circle (7.2°).',
      },
      {
        id: 'q-75-3',
        question: 'Who authored foundational rules for computing with zero and negative numbers in 628 CE?',
        options: ['Brahmagupta', 'Issac Newton', 'Charles Darwin', 'Galileo'],
        correctIndex: 0,
        explanation: 'Brahmagupta’s Brāhmasphuṭasiddhānta formalized arithmetic rules involving zero.',
      },
    ],
    relatedChapterSlugs: ['agricultural-revolutions-and-settlements', 'scientific-revolution-and-industrial-power'],
    nextPreviewHook:
      'Yet manuscripts were still hand-copied slowly by scribes—until movable metal type and curved glass lenses ignited an explosion of verifiable science.',
    visualTheme: 'ancient-science',
    seoTitle: 'Chapter 75: Writing, Math & Ancient Observatories | Evolution of Everything',
    seoDescription: 'How writing, base-60 astronomy, zero, and geometric Earth measurement launched cumulative science.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-81-scientific-industrial-revolutions',
    slug: 'scientific-revolution-and-industrial-power',
    eraId: 'era-09-scientific-industrial',
    chapterNumber: 81,
    sortOrder: 28,
    title: 'Printing, Telescopes & Industrial Thermodynamics',
    subtitle: 'Replacing isolated hand-labor and untested dogma with controlled experiment, calculus, and steam engines',
    shortDescription:
      'Connect Gutenberg’s press, Galileo’s Jupiter moons, Newton’s universal gravity, and Watt–Carnot heat engines powering modern industry.',
    timePeriod: '1450 – 1840 CE',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Albert_Einstein_Head.jpg/1024px-Albert_Einstein_Head.jpg',
    heroImageAlt: 'Archival portrait symbolizing theoretical and experimental physics revolutions',
    heroImageCredit: 'Oren Jack Turner / Library of Congress (Public Domain)',
    heroImageSourceUrl: 'https://www.loc.gov/pictures/',
    heroImageLicense: 'Public Domain',
    heroImageType: 'scientific-photo',
    introduction:
      'Two twin engines catapulted humanity out of slow organic agrarian energy budgets: the Scientific Method (insisting claims survive public experiment and shared printing presses) and the Industrial Revolution (converting fossil chemical energy into mechanical work via thermodynamics).',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-81-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'From Universal Gravitation to Steam Turbines',
        headingLevel: 2,
      },
      {
        id: 'b-81-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'In 1610, Galileo aimed a modest ~20x refractor skyward—discovering four moons orbiting Jupiter and proving Earth was not the sole center of cosmic motion. Isaac Newton’s Principia (1687) unified falling apples and planetary orbits under one mathematical law of gravitation and calculus. By the late 1700s, James Watt’s separate-condenser steam engine and Sadi Carnot’s thermodynamics unlocked rail transport, steel production, and global telegraphs.',
      },
      {
        id: 'b-81-cmp',
        type: 'comparison',
        sortOrder: 3,
        comparisonTitle: 'Pre-Industrial Bio-Power vs. Industrial Energy Revolution',
        comparisonLeft: {
          label: 'Agrarian Societies (<1750 CE)',
          subtitle: 'Muscle, firewood, wind & waterwheels',
          metrics: [
            { key: 'Max Travel Speed', value: 'Galloping horse / wooden sail (~15–35 km/h)' },
            { key: 'Manuscript Replication', value: 'Weeks of hand copying before Gutenberg press' },
            { key: 'Power Bottleneck', value: 'Limited strictly to daily local photosynthesis yield' },
          ],
        },
        comparisonRight: {
          label: 'Industrial Science (1760–1860 CE)',
          subtitle: 'Steam thermodynamics & peer-reviewed journals',
          metrics: [
            { key: 'Locomotive & Steamships', value: '40–100 km/h across continents & oceans' },
            { key: 'Science Institutions', value: 'Royal Society & reproducible math/physics proof' },
            { key: 'Atmospheric Legacy', value: 'Rapid fossil-coal CO₂ emissions begin rising subtly' },
          ],
        },
      },
    ],
    timeline: [
      { timeLabel: '1450 / 1610 CE', title: 'Movable Type & Galileo’s Telescope', detail: 'Printed astronomical charts and Jovian moons shatter geocentric models.' },
      { timeLabel: '1687 CE', title: 'Newton’s Principia Mathematica', detail: 'Calculus and laws of motion/gravitation unify terrestrial and celestial physics.' },
      { timeLabel: '1769–1824 CE', title: 'Watt Steam Engine & Carnot Cycle', detail: 'Thermodynamics turns thermal differentials into industrial work.' },
    ],
    discoveries: [
      {
        title: 'Galileo Observes the Galilean Moons of Jupiter',
        dateOrYear: 'January 1610',
        detail: 'Io, Europa, Ganymede, and Callisto proved cosmic bodies orbit centers other than Earth.',
        locationOrMission: 'Padua, Italy',
      },
    ],
    interestingFacts: [
      'When Galileo published Sidereus Nuncius in 1610, movable-type printing spread copies across Europe within months—unlike medieval hand scrolls that could take years.',
      'Thermodynamics didn’t precede steam engines; rather, physicists studied coal-fired mine pumps to formulate the laws of heat and entropy!',
    ],
    scientificEvidence:
      'Royal Society archival publications, Galileo’s 1610 Sidereus Nuncius drawings, and atmospheric ice-core CO₂ trends.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-81-newton',
        title: 'The Royal Society: Newton, Galileo & History of Science Collections',
        source: 'The Royal Society (London)',
        url: 'https://royalsociety.org/',
        evidenceType: 'synthesis',
      },
    ],
    quiz: [
      {
        id: 'q-81-1',
        question: 'What telescopic observation in 1610 proved not every celestial body orbits Earth?',
        options: ['Four moons orbiting Jupiter', 'Pluto’s nitrogen glaciers', 'Black hole shadows', 'Radio pulsars'],
        correctIndex: 0,
        explanation: 'Galileo tracked Io, Europa, Ganymede, and Callisto revolving visibly around Jupiter.',
      },
      {
        id: 'q-81-2',
        question: 'What did Isaac Newton’s 1687 Principia unify mathematically?',
        options: ['Ocean whales and mushrooms', 'Terrestrial falling objects and orbital celestial mechanics under universal gravitation', 'Computers and radio waves', 'Plate tectonics'],
        correctIndex: 1,
        explanation: 'The same inverse-square gravitational law governs a falling apple and Moon/planet orbits.',
      },
      {
        id: 'q-81-3',
        question: 'How did the Industrial Revolution alter humanity’s energy ceiling?',
        options: [
          'Heat engines tapped stored geological fossil energy beyond local daily wood/muscle limits',
          'Human muscles grew 10x stronger genetically',
          'Wind stopped blowing permanently',
          'Cities abandoned mathematics',
        ],
        correctIndex: 0,
        explanation: 'Coal-driven steam engines decoupled mechanical output from strictly agrarian sunlight.',
      },
    ],
    relatedChapterSlugs: ['writing-astronomy-mathematics', 'germ-theory-quantum-digital-era'],
    nextPreviewHook:
      'Industrial steel and electricity were just the warm-up—next came invisible microbes conquered by vaccines, relativity, DNA’s double helix, and silicon logic gates.',
    visualTheme: 'industrial',
    seoTitle: 'Chapter 81: Scientific & Industrial Revolutions | Evolution of Everything',
    seoDescription: 'Gutenberg, Galileo, Newton, and steam thermodynamics that remade science and society.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-88-medicine-quantum-computers',
    slug: 'germ-theory-quantum-digital-era',
    eraId: 'era-09-scientific-industrial',
    chapterNumber: 88,
    sortOrder: 29,
    title: 'Germ Theory, DNA, Quantum Physics & Digital Silicon',
    subtitle: 'Doubling human life expectancy while decoding the atom, the double helix, and programmable microprocessors',
    shortDescription:
      'Witness how Pasteur, antibiotics, Einstein, Rosalind Franklin’s X-ray DNA helix, transistors, and the Web reshaped modern civilization.',
    timePeriod: '1860 – 1995 CE',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Albert_Einstein_Head.jpg/1024px-Albert_Einstein_Head.jpg',
    heroImageAlt: 'Portrait of Albert Einstein representing twentieth-century relativity and quantum physics',
    heroImageCredit: 'Oren Jack Turner / Library of Congress',
    heroImageSourceUrl: 'https://www.loc.gov/pictures/',
    heroImageLicense: 'Public Domain',
    heroImageType: 'scientific-photo',
    introduction:
      'In 1850, global life expectancy hovered near 30 years—driven largely by infant mortality and untreatable bacterial infections. Within little more than a single century, microbiology, clean sanitation, antibiotics, quantum physics, molecular genetics, and solid-state microchips transformed daily life into an age of planetary information.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-88-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'From Invisible Microbes & Photo 51 to the Transistor',
        headingLevel: 2,
      },
      {
        id: 'b-88-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Louis Pasteur, Robert Koch, and Alexander Fleming revealed infectious microbes and penicillin—eliminating smallpox globally by 1980 via immunization. Meanwhile, Max Planck, Albert Einstein, Niels Bohr, and Erwin Schrödinger rebuilt physics around quanta and relativistic space-time; Rosalind Franklin’s Photo 51 illuminated DNA’s helical crystal geometry for Watson & Crick (1953); and Bell Labs’ 1947 transistor quietly launched silicon computing and Tim Berners-Lee’s World Wide Web.',
      },
      {
        id: 'b-88-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'GPS Relies on Both Quantum Clocks and Einstein Relativity',
        factDetail:
          'Every time your smartphone locates you within a few meters, GPS atomic clocks orbiting in weaker gravity must correct for ~38 microseconds per day of general + special relativistic time drift—or navigation accuracy would drift by >10 km daily!',
      },
    ],
    timeline: [
      { timeLabel: '1880s / 1928', title: 'Germ Theory & Penicillin', detail: 'Vaccination and antibiotics cut bacterial lethality dramatically.' },
      { timeLabel: '1905 / 1926', title: 'Relativity & Quantum Mechanics', detail: 'Wavefunctions and E=mc² unlock semiconductors, lasers, and nuclear science.' },
      { timeLabel: '1947 / 1953 / 1989', title: 'Transistor, DNA Helix & World Wide Web', detail: 'Biological heredity and digital logic converge globally.' },
    ],
    discoveries: [
      {
        title: 'Double-Helix Structure of DNA',
        dateOrYear: '1953',
        detail: 'Rosalind Franklin & Raymond Gosling’s X-ray diffraction alongside Watson & Crick’s base-pairing model revealed life’s digital copying mechanism.',
        locationOrMission: 'King’s College London & Cambridge',
      },
    ],
    interestingFacts: [
      'A single modern smartphone processor packs over ten billion microscopic silicon transistors—whose nanometer gate junctions depend directly on quantum-mechanical band structure.',
      'Smallpox killed hundreds of millions in the 20th century alone before global coordinated vaccination eradicated it completely by 1980.',
    ],
    scientificEvidence:
      'WHO smallpox eradication archives, 1953 Nature DNA diffraction papers, and GPS relativistic timing validation.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-88-cern-web',
        title: 'CERN: Birth of the World Wide Web & Quantum Physics',
        source: 'CERN',
        url: 'https://home.cern/science/computing/birth-web',
        evidenceType: 'synthesis',
      },
    ],
    quiz: [
      {
        id: 'q-88-1',
        question: 'Which breakthrough X-ray diffraction image was critical to solving DNA’s helical geometry in 1953?',
        options: ['Photo 51 captured by Rosalind Franklin and Raymond Gosling', 'Voyager 1 Pale Blue Dot', 'Chandrayaan lunar scan', 'CERN Higgs event'],
        correctIndex: 0,
        explanation: 'Photo 51 provided clear quantitative helical pitch and radius constraints for DNA.',
      },
      {
        id: 'q-88-2',
        question: 'Why must GPS satellites apply Albert Einstein’s relativity equations every day?',
        options: [
          'Orbital altitude & velocity make satellite atomic clocks run at a slightly different rate (~38 μs/day net offset) than ground clocks',
          'Gravity pulls photons backward',
          'Satellites fly faster than light',
          'Silicon melts without relativity',
        ],
        correctIndex: 0,
        explanation: 'General and special relativity together produce a net ~38 microsecond daily drift corrected automatically in GPS.',
      },
      {
        id: 'q-88-3',
        question: 'What 1947 electronic invention enabled miniaturized digital computers?',
        options: ['Steam piston', 'Solid-state semiconductor transistor', 'Vacuum candle', 'Morse brass lever'],
        correctIndex: 1,
        explanation: 'The semiconductor transistor replaced fragile hot vacuum tubes, enabling integrated microchips.',
      },
    ],
    relatedChapterSlugs: ['scientific-revolution-and-industrial-power', 'spaceflight-jwst-exoplanets'],
    nextPreviewHook:
      'For the first time in 4 billion years of evolution, terrestrial life gained chemical rockets capable of escaping Earth’s gravity well.',
    visualTheme: 'digital',
    seoTitle: 'Chapter 88: Germ Theory, DNA, Quantum & Silicon | Evolution of Everything',
    seoDescription: 'How vaccines, DNA discovery, quantum mechanics, and transistors shaped the modern world.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-91-spaceflight-jwst-exoplanets',
    slug: 'spaceflight-jwst-exoplanets',
    eraId: 'era-10-modern-beyond',
    chapterNumber: 91,
    sortOrder: 30,
    title: 'Spaceflight, Deep-Space Telescopes & Exoplanets',
    subtitle: 'From Sputnik and Apollo moonwalks to ISRO polar missions and 5,600+ discovered worlds beyond our Sun',
    shortDescription:
      'Journey through humanity’s first off-world decades: Apollo lunar geology, Voyager, Hubble, JWST atmospheric spectra, and Chandrayaan/Aditya.',
    timePeriod: '1957 – Present',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Hubble_ultra_deep_field.jpg/1280px-Hubble_ultra_deep_field.jpg',
    heroImageAlt: 'Deep optical cosmos revealed by space telescopes peering billions of years backward in time',
    heroImageCredit: 'NASA / ESA / STScI Hubble & JWST Legacy Archive',
    heroImageSourceUrl: 'https://science.nasa.gov/exoplanets/',
    heroImageLicense: 'Public Domain (NASA)',
    heroImageType: 'scientific-photo',
    introduction:
      'For 13.8 billion years, the universe evolved unobserved by self-aware orbital eyes. Starting in 1957, humanity placed robotic laboratories in orbit around Earth, landed astronauts on the Moon, dispatched Voyager out into interstellar plasma, and confirmed over 5,600 planets orbiting other stars.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-91-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Our Cosmic Neighborhood & Exoplanet Cartography',
        headingLevel: 2,
      },
      {
        id: 'b-91-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'NASA’s Apollo missions returned 382 kg of lunar rock solving the Moon’s origin. NASA’s Kepler and TESS satellites transformed exoplanets from speculation into statistics—proving planets outnumber stars across our Milky Way. Today, NASA/ESA/CSA JWST samples infrared starlight filtering through alien atmospheres, while ISRO’s Chandrayaan-3 achieved historic lunar south-pole touchdown telemetry alongside Mangalyaan and Aditya-L1 solar science.',
      },
      {
        id: 'b-91-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'Voyager 1 Looks Back & Enters Interstellar Space',
        factDetail:
          'At 6 billion kilometers away in 1990, Voyager 1 turned its camera back toward home—capturing Earth as a 0.12-pixel "Pale Blue Dot" suspended in a sunbeam before crossing the heliopause into interstellar space in 2012.',
      },
    ],
    timeline: [
      { timeLabel: '1957 / 1969', title: 'Sputnik 1 → Apollo 11 Moon Landing', detail: 'Humanity achieves orbital flight and returns pristine lunar samples.' },
      { timeLabel: '1995 / 2009', title: '51 Pegasi b & Kepler Survey', detail: 'First Sun-like exoplanet triggers a statistical explosion of >5,600 confirmed exoplanets.' },
      { timeLabel: '2021–2026', title: 'JWST, Chandrayaan-3 & Artemis', detail: 'Infrared exoplanet spectroscopy & lunar polar robotics redefine planetary exploration.' },
    ],
    discoveries: [
      {
        title: '51 Pegasi b & Thousands of Milky Way Exoplanets',
        dateOrYear: '1995 (Nobel Prize 2019)',
        detail: 'Michel Mayor & Didier Queloz detected a planet orbiting another Sun-like star, confirmed later by Kepler/TESS/JWST surveys.',
        locationOrMission: 'OHP Observatory / NASA Kepler & TESS',
      },
    ],
    interestingFacts: [
      'Even after 48+ years of constant flight at ~17 km/s, Voyager 1 is still less than one light-day (~23 light-hours) away from Earth—highlighting interstellar scale.',
      'ISRO’s Chandrayaan-1 instrumentation helped confirm hydroxyl/water molecules across sunlit lunar soil before Chandrayaan-3 landed near the lunar south pole in 2023.',
    ],
    scientificEvidence:
      'NASA Exoplanet Archive (>5,600 confirmed planets), Apollo/Chang’e/Chandrayaan telemetry, and JWST NIRSpec/MIRI spectra.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-91-exo',
        title: 'NASA Exoplanet Archive: 5,600+ Confirmed Alien Worlds',
        source: 'NASA / Caltech IPAC',
        url: 'https://exoplanetarchive.ipac.caltech.edu/',
        evidenceType: 'observation',
      },
    ],
    quiz: [
      {
        id: 'q-91-1',
        question: 'Which space observatories revealed that planets likely outnumber stars in the Milky Way?',
        options: ['Hubble & Chandra only', 'NASA Kepler and TESS exoplanet transit missions', 'Voyager magnetometers', 'Galileo’s glass lens'],
        correctIndex: 1,
        explanation: 'Kepler and TESS monitored hundreds of thousands of stars for tiny planetary transit dips.',
      },
      {
        id: 'q-91-2',
        question: 'About how far from Earth is Voyager 1 in light-travel time today?',
        options: ['~100 light-years', 'Roughly ~22–24 light-hours (under one light-day)', 'Halfway to Andromeda', 'Inside Jupiter’s cloud tops'],
        correctIndex: 1,
        explanation: 'At >24 billion kilometers away, radio signals travel ~22.5+ hours one-way.',
      },
      {
        id: 'q-91-3',
        question: 'Which milestone did ISRO’s Chandrayaan-3 achieve in August 2023?',
        options: ['First orbit around Pluto', 'Soft landing and rover deployment in the lunar south polar region', 'Landing on Venus clouds', 'Launching JWST'],
        correctIndex: 1,
        explanation: 'Vikram lander and Pragyan rover operated in situ near ~69°S lunar latitude.',
      },
    ],
    relatedChapterSlugs: ['germ-theory-quantum-digital-era', 'ai-quantum-climate-and-future'],
    nextPreviewHook:
      'In the final chapter of Evolution of Everything, look squarely at our own pivotal century: artificial intelligence, CRISPR biology, climate stewardship, and speculative cosmic futures.',
    visualTheme: 'spaceflight',
    seoTitle: 'Chapter 91: Spaceflight, JWST & Exoplanets | Evolution of Everything',
    seoDescription: 'Apollo, Voyager, ISRO Chandrayaan, JWST, and the discovery of thousands of exoplanets.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-100-future-ai-quantum-biosphere',
    slug: 'ai-quantum-climate-and-future',
    eraId: 'era-10-modern-beyond',
    chapterNumber: 100,
    sortOrder: 31,
    title: 'AI, Biotechnology, Climate & Cosmic Futures',
    subtitle: 'Separating verified scientific capabilities today from engineering challenges and far-future speculation',
    shortDescription:
      'Reflect on 13.8 billion years culminating in protein-folding AI, gene therapy, climate energy transitions, and deep-time stellar futures.',
    timePeriod: 'Present Century – Trillions of Years Ahead',
    heroImage:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    heroImageAlt: 'Nighttime illuminated Earth from orbit highlighting human civilization’s planetary footprint',
    heroImageCredit: 'NASA Earth Observatory',
    heroImageSourceUrl: 'https://earthobservatory.nasa.gov/',
    heroImageLicense: 'Public Domain (NASA)',
    heroImageType: 'scientific-photo',
    introduction:
      'After 13.8 billion years of cosmic, geological, and biological evolution, Earth now hosts a curious, tool-building civilization capable of mapping cosmic microwave echoes, reprogramming DNA with CRISPR, folding proteins via machine learning, and altering the climate chemistry of its own home world.',
    estimatedReadMinutes: 6,
    blocks: [
      {
        id: 'b-100-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Three Defining Frontiers: AI, Biotech & Planetary Energy',
        headingLevel: 2,
      },
      {
        id: 'b-100-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'AlphaFold’s 2024 Nobel-recognized protein structure prediction solved a 50-year biochemistry grand challenge, accelerating enzyme design and vaccine discovery. CRISPR-Cas9 gene therapies now treat severe sickle-cell disorders clinically. Meanwhile, global satellite monitoring (NASA/NOAA/ESA) underscores why scaling solar, battery storage, grid transmission, and clean baseload energy defines the biosphere’s health this century.',
      },
      {
        id: 'b-100-sci',
        type: 'science',
        sortOrder: 3,
        scienceTitle: 'Honest Line Between Verified Engineering & Far-Future Speculation',
        evidenceLevel: 'speculation',
        scienceBody:
          'Astrophysicists robustly project our Sun will brighten gradually over ~1 billion years before swelling into a red giant ~5 billion years ahead, and that Andromeda and the Milky Way will merge in ~4.5 billion years. By contrast, far-future forecasts about interstellar starships, post-biological intelligence, or the universe’s ultimate Heat Death vs Big Rip remain speculative physics—dependent on whether dark energy stays constant over trillions of years.',
      },
    ],
    timeline: [
      { timeLabel: '2020s CE (Established)', title: 'CRISPR Clinical Therapies & Scientific AI', detail: 'Gene editing medicines & deep-learning structural biology transform science workflows.' },
      { timeLabel: '~1 – 5 Billion yrs ahead (Projected)', title: 'Solar Luminosity Rise & Red Giant Phase', detail: 'Sun gradually warms before shedding outer shells into a quiet white dwarf.' },
      { timeLabel: 'Trillions of Years (Speculation)', title: 'Stelliferous Era Ends', detail: 'Final red dwarf stars burn out slowly as cosmic expansion thins distant galaxies.' },
    ],
    discoveries: [
      {
        title: 'AI Protein Structure Prediction & CRISPR Medicine',
        dateOrYear: '2012–2024 (Nobel Chemistry 2020 & 2024)',
        detail: 'Jennifer Doudna & Emmanuelle Charpentier (CRISPR) and Demis Hassabis, John Jumper & David Baker (protein design) inaugurated programmable structural biology.',
        locationOrMission: 'Global Structural Biology & Genomics Labs',
      },
    ],
    interestingFacts: [
      'Out of all 13.8 billion years since the Big Bang, your lifetime occurs inside a golden sweet spot: galaxies remain clearly visible in our night sky, stars burn brightly, and Earth carries rich liquid oceans.',
      'Even if humanity spreads robotic probes toward nearby stars, protecting Earth’s unique evolved biosphere remains irreplaceable—no known exoplanet hosts comparable air or oceans.',
    ],
    scientificEvidence:
      'IPCC AR6 climate telemetry, Nobel Chemistry 2020/2024 citations (CRISPR & AlphaFold), and stellar evolution physics models.',
    evidenceCategory: 'mixed',
    references: [
      {
        id: 'ref-100-climate',
        title: 'NASA Climate & Earth Science Vital Signs',
        source: 'NASA Science',
        url: 'https://science.nasa.gov/climate-change/',
        evidenceType: 'observation',
      },
      {
        id: 'ref-100-nobel',
        title: 'Nobel Prize in Chemistry 2024: Computational Protein Design & Structure Prediction',
        source: 'Royal Swedish Academy of Sciences',
        url: 'https://www.nobelprize.org/',
        year: '2024',
        evidenceType: 'peer-reviewed',
      },
    ],
    quiz: [
      {
        id: 'q-100-1',
        question: 'Which scientific grand challenge earned part of the 2024 Nobel Prize in Chemistry via AI?',
        options: ['Faster-than-light warp engines', 'Predicting 3D protein structures from amino acid sequences', 'Mining iron on Pluto', 'Stopping gravity'],
        correctIndex: 1,
        explanation: 'AlphaFold and computational protein design solved long-standing protein folding prediction.',
      },
      {
        id: 'q-100-2',
        question: 'What stellar transformation is firmly predicted for our Sun ~5 billion years in the future?',
        options: ['It will expand into a Red Giant and later cool as a White Dwarf', 'It will instantly turn into gold', 'It will become a black hole tomorrow', 'It stays identical forever'],
        correctIndex: 0,
        explanation: 'Standard solar fusion models show a red-giant shell expansion followed by a white-dwarf remnant.',
      },
      {
        id: 'q-100-3',
        question: 'Why must far-future cosmological endings (Heat Death vs Big Rip) be labeled scientific speculation rather than certainty?',
        options: [
          'They depend on whether dark energy remains strictly constant or evolves over vast timescales not yet measured',
          'Because light turns into sound',
          'Because Earth has no satellites',
          'Because stars only burn for ten years',
        ],
        correctIndex: 0,
        explanation: 'Long-term dark energy equation of state (w(z)) remains under active measurement by DESI, Euclid, and Nancy Grace Roman.',
      },
    ],
    relatedChapterSlugs: ['spaceflight-jwst-exoplanets', 'cosmic-inflation-space-time'],
    nextPreviewHook:
      'You have completed the flagship Evolution of Everything journey—from quantum ripples 13.8 billion years ago to living science today. Jump back to any era or test yourself across another chapter!',
    visualTheme: 'future',
    seoTitle: 'Chapter 100: AI, Biotech, Climate & Cosmic Futures | Evolution of Everything',
    seoDescription: 'Scientific AI, CRISPR biotechnology, climate stewardship, and evidence-grounded cosmic futures.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },
];
