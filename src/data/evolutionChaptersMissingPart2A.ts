import { buildEvolutionChapter, type CompactChapterSpec } from './evolutionChapterFactory';
import type { EvolutionChapter } from '../types/evolution';

const MISSING_PART2A_SPECS: CompactChapterSpec[] = [
  {
    chapterNumber: 52,
    slug: 'triassic-recovery-dinosaur-origins',
    eraId: 'era-06-age-of-dinosaurs',
    title: 'The Triassic Recovery & Dinosaur Origins',
    subtitle: 'After the End-Permian catastrophe, nimble bipedal archosaurs rose amid Central Atlantic volcanic rifts',
    shortDescription:
      'Discover how small ~233-MYA Argentinian and Brazilian dinosaurs like Eoraptor and Herrerasaurus coexisted beneath giant crocodiles until End-Triassic volcanism cleared their rivals.',
    timePeriod: '~252 – 201 Million Years Ago (Triassic Period)',
    mediaKey: 'trex',
    coreConclusion:
      'Core Conclusion: Dinosaurs did not inherit Earth overnight after the End-Permian Great Dying. For over 30 million years during the Triassic, diverse crocodile-line pseudosuchians and dicynodonts dominated continents while early dinosaurs (~233 MYA) stayed agile, secondary players—until Central Atlantic Magmatic Province rifting (~201.6 MYA) cleared competitors away.',
    sections: [
      {
        heading: 'Early Small Bipeds Beneath Crocodile-Line Rulers',
        body: 'In South America’s ~233–230-million-year-old Ischigualasto and Santa Maria formations, agile fox-to-wolf-sized pioneers like Eoraptor, Buriolestes, and Herrerasaurus walked upright on pillar-like legs tucked straight underneath their hips—breathing efficiently via unidirectional bird-like air sacs while giant pseudosuchian predators (Saurosuchus, Postosuchus) dominated food webs.',
        factTitle: 'Hollow Air-Sac Bones Originated Early',
        factDetail:
          'Pterosaurs and early dinosaurs shared lightweight hollow skeletal chambers and avian-style one-way lungs—offering major stamina advantages in lower-oxygen Triassic air.',
      },
      {
        heading: 'Pangaea Rifts Open & CAMP Eruptions (~201.6 MYA)',
        body: 'As supercontinent Pangaea began tearing apart along the proto-Atlantic Ocean, massive flood basalts erupted across modern North America, Europe, South America, and Africa (~201.6 MYA)—driving CO₂ climate spikes that wiped out giant Triassic amphibians and most non-crocodylomorph pseudosuchians.',
        factTitle: 'Early True Mammals Appeared Right Alongside Early Dinosaurs',
        factDetail:
          'Tiny shrew-like mammaliaforms such as Morganucodon emerged in the Late Triassic (~210–205 MYA), setting up a ~140-million-year shared history with dinosaurs.',
      },
    ],
    scienceSummary:
      'U-Pb dated Ischigualasto ash beds (~231.4 MYA) and CAMP flood basalt dates (~201.6 MYA) establish both early dinosaur humility during the Triassic and their ecological release entering the Jurassic.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~233 – 230 MYA', title: 'Early South American Dinosaurs', detail: 'Eoraptor, Staurikosaurus, and Herrerasaurus diversify slowly beside crocodile-line rivals.' },
      { timeLabel: '~201.6 MYA', title: 'End-Triassic CAMP Extinction', detail: 'Rifting flood basalts eliminate giant pseudosuchians, freeing terrestrial dinosaur niches.' },
    ],
    discoveries: [
      {
        title: 'Ischigualasto & Santa Maria Triassic Assemblages',
        dateOrYear: '1960s–Present',
        detail: 'Pinpointed the oldest indisputable articulated saurischian and ornithischian dinosaur relatives in precision-dated ash horizons.',
        locationOrMission: 'San Juan, Argentina / Rio Grande do Sul, Brazil',
      },
    ],
    interestingFacts: [
      'Early Triassic marine recovery also sparked giant ichthyosaurs—ocean-going reptiles evolving dolphin shapes millions of years before whales.',
      'True crocodilians’ Triassic cousins included fast bipedal runners and armored herbivorous aetosaurs resembling spiky tank armadillos.',
    ],
    scientificEvidence: 'Ischigualasto U-Pb tuff dating, Triassic footprint trackways, and Central Atlantic Magmatic Province basalts.',
    references: [
      { title: 'Smithsonian / NHM: Triassic Dinosaurs & Archosaur Rivals', source: 'Natural History Museum', url: 'https://www.nhm.ac.uk/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'Did large dinosaurs immediately rule Earth as soon as the Permian ended 252 million years ago?',
        options: ['No — crocodile-line pseudosuchians and dicynodonts dominated for ~30+ Myr until End-Triassic volcanism cleared rivals (~201.6 MYA)', 'Yes — T. rex appeared 250 million years ago', 'Only mammals existed in the Triassic', 'Ocean whales walked continents then'],
        correctIndex: 0,
        explanation: 'Dinosaurs stayed relatively minor until End-Triassic Central Atlantic volcanism decimated competing land archosaurs.',
      },
      {
        question: 'When did early mammaliaforms like tiny Morganucodon first appear in the fossil record?',
        options: ['Late Triassic (~210–205 MYA), around the same era dinosaurs diversified', 'Only after 66 MYA', 'During the Cambrian Explosion', '10,000 years ago'],
        correctIndex: 0,
        explanation: 'Mammaliaforms and early dinosaurs coexisted throughout the entire Mesozoic Era.',
      },
    ],
    nextPreviewHook: 'Cleared of land rivals across moist Jurassic floodplains, dinosaur giants stretched necks higher than five-story buildings.',
    visualTheme: 'mesozoic',
  },
  {
    chapterNumber: 53,
    slug: 'jurassic-giants-golden-age-dinosaurs',
    eraId: 'era-06-age-of-dinosaurs',
    title: 'Jurassic Giants: The Golden Age of Dinosaurs',
    subtitle: 'Colossal sauropod herds, plated stegosaurs, apex Allosaurus, and splitting Atlantic seaways',
    shortDescription:
      'From the Morrison and Tendaguru beds to Jurassic coastal lagoons, see how sauropods reached 30+ meters via hollow bones, egg-laying biology, and high conifer canopies.',
    timePeriod: '~201 – 145 Million Years Ago (Jurassic Period)',
    mediaKey: 'trex',
    coreConclusion:
      'Core Conclusion: Freed from Triassic competitors, Jurassic dinosaurs radiated across warm greenhouse continents carpeted in towering araucaria conifers, cycads, and tree ferns. Long-necked sauropods like Diplodocus, Brachiosaurus, and Apatosaurus became the largest land animals ever to walk Earth—made mechanically possible by light air-filled vertebrae, columnar limbs, and rapid high-metabolism growth without chewing food.',
    sections: [
      {
        heading: 'Engineering Giants: How Sauropods Grew Past 50 Tons',
        body: 'Large modern mammals chew tough plants thoroughly—forcing heavy skulls and limiting maximum land weight under ~15–20 tons. Sauropods instead swallowed conifer needles whole for microbial gut fermentation, keeping skulls tiny on lightweight necks hollowed by avian air sacs.',
        factTitle: 'High Growth Speeds Without Overheating',
        factDetail:
          'Bone growth rings show huge sauropods raced from tiny hatchlings inside ~20-cm eggs to 20–40-ton adults within ~20–30 years.',
      },
      {
        heading: 'Morrison & Tendaguru Ecological Webs',
        body: 'North America’s Late Jurassic Morrison Formation and Tanzania’s Tendaguru beds preserve lush floodplains where herbivore giants browsed different heights cleanly—low-browsing Stegosaurus, mid-level Camarasaurus, high-reaching Giraffatitan—monitored by pack-sized theropod hunters like Allosaurus and Ceratosaurus.',
        factTitle: 'Pterosaurs & Marine Reptiles Ruled Skies and Seas',
        factDetail:
          'While feathered coelurosaurs began testing trees, long-tailed Rhamphorhynchus and crested pterosaurs ruled Jurassic skies above giant pliosaurs and plesiosaurs.',
      },
    ],
    scienceSummary:
      'Morrison Formation and Solnhofen/Tendaguru quarries plus CT-scanned pneumatic vertebrae conclusively demonstrate sauropod giant biomechanics, egg-laying rapid ontogeny, and Jurassic niche partitioning.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~190 – 165 MYA', title: 'Early–Middle Jurassic Diversification', detail: 'Pangaea splits between Laurasia and Gondwana; early feathered maniraptorans diverge.' },
      { timeLabel: '~155 – 145 MYA', title: 'Late Jurassic Zenith', detail: 'Diplodocus, Stegosaurus, Brachiosaurus, Allosaurus, and Archaeopteryx coexist.' },
    ],
    discoveries: [
      {
        title: 'Bone Histology Proving Fast Dinosaur Growth',
        dateOrYear: '1990s–Present',
        detail: 'Microscopic thin sections of sauropod and theropod femora revealed rich vascular channels matching warm active metabolisms.',
        locationOrMission: 'Univ. Bonn / Montana State / UC Berkeley',
      },
    ],
    interestingFacts: [
      'A single huge Brachiosaurus neck vertebra weighed surprisingly little because pneumatic air cavities hollowed over 60% of its bone volume.',
      'Zero grass existed anywhere across Jurassic plains—dinosaurs walked across conifer needle carpets, ferns, and cycad groves.',
    ],
    scientificEvidence: 'Morrison & Tendaguru skeletal quarries, pneumatic CT bone scans, and Jurassic paleobotany.',
    references: [
      { title: 'NHM / UCMP: Jurassic Morrison Ecosystems & Sauropod Biomechanics', source: 'UCMP Berkeley / NHM', url: 'https://ucmp.berkeley.edu/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'What anatomical features enabled giant Jurassic sauropods like Diplodocus and Brachiosaurus to support ultra-long necks?',
        options: ['Pneumatic hollow air-filled neck vertebrae paired with small un-chewing skulls', 'Helium balloons tied to their heads', 'Wooden ribs', 'Underwater zero-gravity oceans only'],
        correctIndex: 0,
        explanation: 'Bird-like air sacs carved lightweight cavities inside sauropod vertebrae while swallowing plants whole kept skulls tiny.',
      },
      {
        question: 'Which plant family covered Jurassic landscapes globally instead of modern grasses?',
        options: ['Conifers (like monkey-puzzle araucarias), cycads, ginkgos, and ferns', 'Wheat farms and lawns', 'Dandelions and oak trees', 'Marine kelp forests only'],
        correctIndex: 0,
        explanation: 'Flowering plants and grasses spread broadly later during the Cretaceous and Cenozoic.',
      },
    ],
    nextPreviewHook: 'While earthshaking sauropods cropped high pine needles, tiny nimble theropods covered in insulating plumes leaped toward the sky.',
    visualTheme: 'mesozoic',
  },
  {
    chapterNumber: 54,
    slug: 'evolution-of-birds-power-of-flight',
    eraId: 'era-06-age-of-dinosaurs',
    title: 'The Evolution of Birds & the Power of Flight',
    subtitle: 'How insulating feathers, wishbones, and shrinking theropod bodies launched living dinosaurs skyward',
    shortDescription:
      'From 150-MYA Archaeopteryx in Bavaria to feathered Liaoning fossils like Anchiornis, Microraptor, and Confuciusornis, trace flight’s step-by-step dinosaur origin.',
    timePeriod: '~165 – 66 Million Years Ago',
    mediaKey: 'trex',
    coreConclusion:
      'Core Conclusion: Birds did not merely descend from dinosaurs—phylogenetically, birds ARE living maniraptoran theropod dinosaurs. Over tens of millions of years starting in the Middle-to-Late Jurassic, small carnivorous theropods shrank in body weight while co-opting preexisting insulating and display feathers, hollow bones, three-fingered hands, and fused wishbones for gliding and powered flapping flight.',
    sections: [
      {
        heading: 'Feathers Evolved Long Before Flying Wings',
        body: 'Stunning Chinese Liaoning shale beds and Jurassic fossils prove simple hair-like protofeathers and complex vaned plumes evolved for warmth, camouflage, and courtship display on flightless dinosaurs like Sinosauropteryx, Anchiornis, and Caudipteryx millions of years before true aerial flight.',
        factTitle: 'Melanosomes Reveal True Fossil Feather Colors',
        factDetail:
          'Scanning electron microscopy of microscopic pigment sacs (melanosomes) showed ~155-MYA Anchiornis carried speckled black-and-white wings crowned with a vibrant rufous-red head crest.',
      },
      {
        heading: 'Archaeopteryx, Microraptor & Modern Beaks',
        body: 'Famous ~150-MYA Solnhofen mosaic Archaeopteryx paired asymmetrical flight feathers with clawed dinosaur wings, teeth, and a long bony tail; later Early Cretaceous four-winged Microraptor tested gliding before toothless modern-style birds (Neornithes) emerged near ~70 MYA—carrying avian dinosaurs safely past Chicxulub.',
        factTitle: 'Every Sparrow Outside Your Window Is a Living Dinosaur',
        factDetail:
          'Shared wishbones (furculae), brooding behavior on clutches, asymmetrical plumage, and air-sac breathing bind modern birds strictly inside Dinosauria.',
      },
    ],
    scienceSummary:
      'Solnhofen Archaeopteryx, Jehol Biota Liaoning feathered theropods, and melanosome color spectroscopy establish avian theropod ancestry beyond scientific doubt; trees-down vs. ground-up wing-assisted incline takeoff routes work complementarily.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~160 – 150 MYA', title: 'Anchiornis & Solnhofen Archaeopteryx', detail: 'Coelurosaur theropods shrink rapidly and deploy asymmetrical flight-ready feathers.' },
      { timeLabel: '~125 – 70 MYA', title: 'Jehol Birds & Toothless Crown Avians', detail: 'Confuciusornis evolves toothless beaks while keeled sternums power sustained flapping.' },
    ],
    discoveries: [
      {
        title: 'Yixian / Jehol Feathered Theropods & Melanosome Pigments',
        dateOrYear: '1996–2010',
        detail: 'Liaoning lake sediments preserved downy and pennaceous feathers on non-avian dinosaurs, enabling full-color reconstructions.',
        locationOrMission: 'IVPP Beijing / Yale / Bristol',
      },
    ],
    interestingFacts: [
      'Even Velociraptor carried quill knobs along its forearm bones anchoring genuine stiff feathers—despite being ~turkey-to-wolf sized rather than human-tall.',
      'Four-winged Cretaceous Microraptor had iridescent glossy black crow-like feathers on both its arms and legs.',
    ],
    scientificEvidence: 'Archaeopteryx lithographica specimens, Jehol Liaoning feathered theropods, and fossil melanosome nanostructures.',
    references: [
      { title: 'UCMP Berkeley / Yale: Origin of Birds & Feathered Dinosaurs', source: 'UCMP Berkeley', url: 'https://ucmp.berkeley.edu/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'Why did feathers originally evolve on theropod dinosaurs long before active flying?',
        options: ['For thermal insulation, egg brooding, and visual courtship displays', 'For deep ocean submarine diving', 'Only after mammals taught birds to fly', 'To shield against Mars radiation'],
        correctIndex: 0,
        explanation: 'Filamentous and symmetrical plumes appeared on flightless dinosaurs well before asymmetrical flight wings.',
      },
      {
        question: 'In modern evolutionary biology, how are living birds classified?',
        options: ['As the sole surviving lineage of maniraptoran theropod dinosaurs', 'As winged lizards unrelated to dinosaurs', 'As evolved bats', 'As direct descendants of trilobites'],
        correctIndex: 0,
        explanation: 'All over 11,000 living bird species nest cladistically directly within Theropoda and Dinosauria.',
      },
    ],
    nextPreviewHook: 'Meanwhile across Cretaceous valleys below flying birds and pterosaurs, plants unveiled nature’s most colorful sensory invention: flowers.',
    visualTheme: 'mesozoic',
  },
  {
    chapterNumber: 55,
    slug: 'flowering-plants-changing-cretaceous-world',
    eraId: 'era-06-age-of-dinosaurs',
    title: 'Flowering Plants & the Changing Cretaceous World',
    subtitle: 'Angiosperms, insect pollinators, fast growth cycles, and the Cretaceous Terrestrial Revolution',
    shortDescription:
      'Exploding across continents ~135–90 million years ago, enclosed-seed angiosperms partnered with bees, beetles, and butterflies to remake Earth’s soils, canopies, and food webs.',
    timePeriod: '~135 – 66 Million Years Ago (Cretaceous Period)',
    mediaKey: 'diversity',
    coreConclusion:
      'Core Conclusion: Darwin called the rapid Cretaceous rise of flowering plants (angiosperms) an "abominable mystery." Between ~135 and ~90 million years ago, plants enclosing seeds inside fruits paired with insect pollinators to overtake slow-reproducing ferns and conifers—re-engineering global leaf transpiration, soils, bees, butterflies, and herbivore diets in the Cretaceous Terrestrial Revolution.',
    sections: [
      {
        heading: 'Fast Vascular Plumbing & Insect Pollination Partnerships',
        body: 'Ancient conifers scattered pollen blindly on the wind. Angiosperms packed dense leaf veins capable of pumping 3–4× more water and CO₂ for turbo-charged growth, while colorful petals and sweet nectar recruited co-evolving bees, beetles, flies, and moths to carry pollen precisely from flower to flower.',
        factTitle: 'Fruits Recruited Animals as Seed Couriers',
        factDetail:
          'Wrapping seeds inside tasty nutritious ovaries induced reptiles, early birds, and small mammals to carry seedlings miles away from shaded parent canopies.',
      },
      {
        heading: 'Rewiring Earth’s Rain Cycles & Modern Forests',
        body: 'Higher leaf transpiration from widespread angiosperm canopies later helped create moisture-rich tropical rainforests across South America, Africa, and Southeast Asia—providing complex three-dimensional habitats where primates and songbirds later flourished.',
        factTitle: 'Grasses Appeared Quietly Near Late Cretaceous Forests',
        factDetail:
          'Microscopic silica phytoliths preserved inside Late Cretaceous dinosaur dung from India (~66–70 MYA) prove primitive grasses already existed locally alongside titanosaurs before wide grasslands expanded later.',
      },
    ],
    scienceSummary:
      'Early Cretaceous Montsechia & Archaefructus aquatic angiosperms, amber-trapped pollinating insects, and global Cretaceous leaf-vein density increases document the angiosperm radiation cleanly, while earliest pre-Cretaceous molecular roots remain under refinement.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~130 – 125 MYA', title: 'Archaefructus & Early Blooms', detail: 'Herbaceous freshwater and coastal angiosperms appear alongside early pollinators.' },
      { timeLabel: '~110 – 90 MYA', title: 'Cretaceous Terrestrial Revolution', detail: 'Flowering trees, bees, ants, and nectar butterflies surge in ecological dominance.' },
    ],
    discoveries: [
      {
        title: 'Burmese & Spanish Amber Insect-Pollen Coevolution',
        dateOrYear: '2016–2023',
        detail: '100-million-year-old amber nodules preserved fuzzy early bees and beetles carrying microscopic angiosperm pollen grains.',
        locationOrMission: 'Indiana Univ. / Smithsonian / Museo Geominero',
      },
    ],
    interestingFacts: [
      'Over 85–90% of all living plant species today—from oaks, apples, and rice to cacti and orchids—are flowering angiosperms.',
      'Without angiosperms inventing dense leaf transpiration, tropical Amazonian rainforest rainfall loops would shrink substantially.',
    ],
    scientificEvidence: 'Yixian Archaefructus & Crato Formation blossoms, Cretaceous leaf-vein density measurements, and amber-preserved pollen-coated insects.',
    references: [
      { title: 'Kew Gardens / Smithsonian: Rise of Flowering Plants', source: 'Kew Science / Smithsonian', url: 'https://www.kew.org/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'How did flowering angiosperms outperform wind-pollinated ancient conifers across Cretaceous ecosystems?',
        options: ['Dense leaf veins sped up growth while colorful flowers and nectar enlisted insects for targeted pollination', 'Flowers exploded like volcanic bombs', 'Angiosperms needed zero sunlight or water', 'Dinosaurs planted them in neat tractor rows'],
        correctIndex: 0,
        explanation: 'High hydraulic vein density boosted photosynthesis while targeted insect pollination saved pollen energy and fostered rapid speciation.',
      },
      {
        question: 'What did microscopic phytoliths preserved inside Late Cretaceous Indian dinosaur dung reveal?',
        options: ['Early grasses had already appeared alongside giant dinosaurs prior to Chicxulub', 'Dinosaurs ate granite boulders solely', 'Angiosperms originated in Antarctica yesterday', 'Bees lived strictly underwater'],
        correctIndex: 0,
        explanation: 'Prasad et al. (2005) extracted diverse grass phytoliths from Late Cretaceous titanosaur coprolites.',
      },
    ],
    nextPreviewHook: 'Amid blooming Cretaceous forests and warm epicontinental seas rose Earth’s final pinnacle of colossal Mesozoic monsters.',
    visualTheme: 'cretaceous',
  },
  {
    chapterNumber: 56,
    slug: 'cretaceous-ecosystems-world-of-giants',
    eraId: 'era-06-age-of-dinosaurs',
    title: 'Cretaceous Ecosystems: A World of Giants',
    subtitle: 'Tyrannosaurus, Triceratops, Titanosaurs, towering Quetzalcoatlus, and Mosasaur inland seas',
    shortDescription:
      'High sea levels flooded continental interiors with warm chalky waterways, hosting gigantic mosasaurs underwater, girder-winged pterosaurs aloft, and armored horned dinosaurs ashore.',
    timePeriod: '~145 – 66 Million Years Ago (Cretaceous Period)',
    mediaKey: 'trex',
    coreConclusion:
      'Core Conclusion: During the Cretaceous—longer than the entire span since dinosaurs vanished—high atmospheric CO₂, warm oceans, and fragmented continents pushed ecosystem specialization to breathtaking extremes. Titanosaurs exceeded 60 tons on South American floodplains, duck-billed hadrosaurs and horned Triceratops migrated across Laurasia, Quetzalcoatlus soared with 10-meter wingspans, and colossal mosasaurs stalked inland seas.',
    sections: [
      {
        heading: 'Warm Inland Seas & Giant Marine Reptiles',
        body: 'Because virtually no polar ice caps locked up ocean water, global sea levels stood ~150–200 meters higher—splitting North America with the Western Interior Seaway. Chalk plankton shells built Europe’s White Cliffs of Dover while top marine predators shifted from Jurassic pliosaurs toward serpentine, ~15-meter Mosasaurus.',
        factTitle: 'Azhdarchid Pterosaurs Reached Small-Airplane Wingspans',
        factDetail:
          'Late Cretaceous Quetzalcoatlus and Hatzegopteryx boasted 10-to-11-meter wingspans while stalking terrestrial floodplains on four muscular limbs like giraffe-tall storks.',
      },
      {
        heading: 'Niche Specialization & Polar Dinosaurs',
        body: 'Herbivore chewing machinery peaked inside crest-headed duckbills (Edmontosaurus) packed with hundreds of self-sharpening teeth, mirrored by club-tailed ankylosaurs and frilled ceratopsians—hunted by huge bone-crushing Tyrannosaurus rex north and Spinosaurus/Carcharodontosaurus south, with Arctic dinosaurs enduring months of polar winter.',
        factTitle: 'Tiny Hatchlings Nested Inside Communal Colonies',
        factDetail:
          'Argentinian Auca Mahuevo mudflats preserve thousands of basketball-sized titanosaur eggs—showing giant dinosaurs nested repetitively in seasonal floodplain colonies.',
      },
    ],
    scienceSummary:
      'Hell Creek, Dinosaur Provincial Park, Patagonia, and Kem Kem fossil strata along with oxygen-isotope marine thermometry document late Mesozoic high-sea warmth and giant ecological specialization cleanly.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~110 – 95 MYA', title: 'Patagonian Titanosaurs & Spinosaurus', detail: 'Argentinosaurus/Patagotitan reach peak land mass; warm inland seas expand globally.' },
      { timeLabel: '~75 – 66 MYA', title: 'Hell Creek & Late Maastrichtian Climax', detail: 'Tyrannosaurus, Triceratops, Ankylosaurus, and Quetzalcoatlus share flourishing floodplains.' },
    ],
    discoveries: [
      {
        title: 'Prince Creek Alaskan Polar Dinosaur Nesting Beds',
        dateOrYear: '2021 (Current Biology)',
        detail: 'Perinatal embryonic teeth and tiny bones proved dinosaurs bred year-round at high Arctic paleolatitudes.',
        locationOrMission: 'University of Alaska / FSU',
      },
    ],
    interestingFacts: [
      'Even Antarctica hosted lush temperate forests and thriving polar dinosaurs during the warm Late Cretaceous.',
      'Cretaceous chalk deposits gave the entire period its name—from Latin "creta" (chalk), laid down by countless microscopic coccolithophore algae.',
    ],
    scientificEvidence: 'Maastrichtian Hell Creek ecosystems, Patagonian titanosaur bonebeds, Arctic nesting beds, and marine chalk cores.',
    references: [
      { title: 'Smithsonian NMNH: Cretaceous Worlds & Dinosauria', source: 'Smithsonian Institution', url: 'https://naturalhistory.si.edu/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'Where did Cretaceous marine chalk formations like the White Cliffs of Dover originate?',
        options: ['Skeletal shields of billions of microscopic marine plankton (coccolithophores) settling across warm inland seas', 'crushed dinosaur teeth swept from rivers', 'Volcanic snowstorms', 'Ground quartz brought by meteors'],
        correctIndex: 0,
        explanation: 'Warm high-sea Cretaceous waters fueled massive coccolithophore blooms whose calcium-carbonate plates accumulated into chalk.',
      },
      {
        question: 'What did Prince Creek fossil discoveries in northern Alaska prove about Cretaceous dinosaurs?',
        options: ['Dinosaurs nested and raised young year-round inside cold high-latitude Arctic forests', 'Dinosaurs migrated monthly to Mars', 'Zero dinosaurs lived north of Mexico', 'Arctic oceans were hotter than lava'],
        correctIndex: 0,
        explanation: 'Tiny perinatal dinosaur bones inside Alaskan beds confirmed resident high-latitude reproduction and warm physiologies.',
      },
    ],
    nextPreviewHook: 'Yet scurrying softly beneath the shadows of Tyrannosaurus lived keen-eared nocturnal survivors already inventing mammalian hair, milk, and agile teeth.',
    visualTheme: 'cretaceous',
  },
  {
    chapterNumber: 57,
    slug: 'rise-of-mammals-before-great-extinction',
    eraId: 'era-06-age-of-dinosaurs',
    title: 'The Rise of Mammals Before the Great Extinction',
    subtitle: 'Not just timid mice—Jurassic and Cretaceous mammals swam, glided, dug burrows, and even ate baby dinosaurs',
    shortDescription:
      'For ~145 million years alongside dinosaurs, Mesozoic mammals evolved three-bone middle ears, fur, mammary glands, swimming tails, gliding membranes, and live birth.',
    timePeriod: '~210 – 66 Million Years Ago',
    mediaKey: 'lucy',
    coreConclusion:
      'Core Conclusion: Far from being uniform helpless shrews hiding silently until asteroids rescued them, Mesozoic mammals spent over 140 million years evolving almost every hallmark mammalian trait—warm fur, milk lactation, precision molar chewing, acute high-frequency hearing, live placental/marsupial birth, and ecological experiments spanning beaver-like swimmers (Castorocauda), gliding Volaticotherium, and badger-sized Repenomamus.',
    sections: [
      {
        heading: 'Jaw Bones Rewired Into Ear Drums',
        body: 'Early synapsids carried multiple bones in their lower jaws. Across Triassic and Jurassic transitions (such as Yanoconodon and Liaoconodon), rear jaw hinge bones detached gently and shrank into the tiny malleus and incus ear ossicles—giving mammals sensitive high-frequency night hearing to dodge nocturnal predators.',
        factTitle: 'Your Inner Ear Preserves Ancient Reptilian Jaw Hinges',
        factDetail:
          'Every time you hear high-pitched birdsong or music, sound vibrates through tiny middle-ear bones homologous to ancient jaw bones of Permian synapsids.',
      },
      {
        heading: 'Badger-Sized Repenomamus & Live-Birth Splits',
        body: 'In ~125-million-year-old Chinese Jehol shales, fossils show swimming fur-covered Castorocauda, squirrel-like tree-gliding Volaticotherium, and stout Repenomamus robustus fossilized with tiny juvenile Psittacosaurus dinosaur bones inside its stomach! Meanwhile Jurassic Juramaia (~160 MYA) and Eomaia mark early eutherian (placental-line) divergence from marsupials and egg-laying monotremes.',
        factTitle: 'Nocturnal Bottleneck Tuned Mammalian Night Eyes',
        factDetail:
          'Dodging sharp daytime dinosaur eyes caused early placental ancestors to lose several color-cone opsin genes while gaining super-sensitive rod night vision and keen smell.',
      },
    ],
    scienceSummary:
      'Liaoning Jehol eutherian/metatherian skeletons, Yanoconodon transitional middle ears, and Repenomamus gut contents conclusively dismantle the myth of stagnant Mesozoic mammals.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~164 – 160 MYA', title: 'Castorocauda & Juramaia', detail: 'Jurassic mammals swim rivers, glide trees, and diverge along placental/marsupial branches.' },
      { timeLabel: '~125 MYA', title: 'Jehol Mammalian Diversity', detail: 'Liaoconodon middle ears and Repenomamus carnivore fossils reveal thriving ecological experimentation.' },
    ],
    discoveries: [
      {
        title: 'Repenomamus Gut Contents & Transitional Ear Fossils',
        dateOrYear: '2005 / 2011 (Nature)',
        detail: 'Showed Early Cretaceous mammals reached dog/badger size and occasionally preyed on small juvenile dinosaurs.',
        locationOrMission: 'IVPP Beijing / AMNH / Carnegie Museum',
      },
    ],
    interestingFacts: [
      'Egg-laying platypuses and echidnas (monotremes) preserve our oldest living branching reminder of how early mammals fed milk before nipples evolved.',
      'Color vision in humans was actually re-upgraded later in primates to spot ripe colorful fruits among green leaves.',
    ],
    scientificEvidence: 'Jehol Biota mammal skeletons, middle-ear ossicle developmental fossils, and Jurassic eutherian teeth.',
    references: [
      { title: 'Carnegie Museum / Nature: Mesozoic Mammals Out of Dinosaur Shadow', source: 'Carnegie Museum / Nature', url: 'https://carnegiemnh.org/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'Which famous Chinese Cretaceous fossil proved at least some Mesozoic mammals hunted small dinosaurs rather than eating strictly insects?',
        options: ['Repenomamus (preserved with juvenile Psittacosaurus remains in its stomach)', 'Tyrannosaurus rex', 'Archaeopteryx', 'Woolly mammoth'],
        correctIndex: 0,
        explanation: 'Badger-sized Repenomamus fossils preserve juvenile dinosaur bones cleanly inside their ribcages.',
      },
      {
        question: 'Where did two of our three tiny mammalian middle-ear bones (malleus and incus) originate evolutionarily?',
        options: ['Rear lower-jaw hinge bones inherited from ancient synapsid ancestors that detached and miniaturized for acute hearing', 'Fish tail scales', 'Dinosaur horns', 'Wing feathers'],
        correctIndex: 0,
        explanation: 'Fossils like Yanoconodon document the exact transition of articular and quadrate jaw bones into ear ossicles.',
      },
    ],
    nextPreviewHook: 'Then came the ~66-million-year-old Chicxulub skyfall—wiping out every non-bird dinosaur and leaving Earth wide open.',
    visualTheme: 'mammals',
  },
  {
    chapterNumber: 59,
    slug: 'mammalian-explosion-after-dinosaur-extinction',
    eraId: 'era-06-age-of-dinosaurs',
    title: 'The Mammalian Explosion After the Dinosaur Extinction',
    subtitle: 'Corral Bluffs ~1-million-year recovery, rapid placental body-size leaps, whales, bats, and Cenozoic warmth',
    shortDescription:
      'Within just ~300,000 to 1 million years after Chicxulub, surviving rat-sized mammals multiplied tenfold in weight—exploding into bats, horses, carnivorans, and ocean whales.',
    timePeriod: '~66 – 34 Million Years Ago (Paleogene Period)',
    mediaKey: 'chicxulub',
    coreConclusion:
      'Core Conclusion: Once non-avian dinosaurs vanished 66 million years ago, ecological doors flew open overnight. Colorado’s Corral Bluffs fossil concretions prove placental mammals rebounded from raccoon-sized survivors to 50-kilogram herbivores within ~700,000 years—racing forward through the warm Eocene greenhouse (~56–34 MYA) to produce bats in the sky, giant ungulates ashore, and hoofed Pakicetus ancestors walking back into the sea as whales.',
    sections: [
      {
        heading: 'Corral Bluffs: How Fast Did Mammals Bounce Back?',
        body: 'In 2019, Tyler Lyson’s team cracked thousands of Paleocene concretions outside Colorado Springs spanning the first million years after Chicxulub—revealing a tight ecological relay from fern spores to palm forests, then legume protein pods driving mammal maximum body mass up ~100× inside 700,000 years.',
        factTitle: 'Mammals Expanded Across Air, Sea, and Savanna',
        factDetail:
          'Within ~15 million years of K–Pg extinction, echolocating bats (Onychonycteris, ~52.5 MYA) hunted insects on leather wings while early cetaceans (Pakicetus → Ambulocetus → Basilosaurus) traded hooves for flippers.',
      },
      {
        heading: 'Paleocene–Eocene Thermal Maximum (PETM ~56 MYA)',
        body: 'A sudden natural pulse of carbon ~56 million years ago spiked global temperatures ~5–8 °C, letting palm trees and crocodiles thrive inside the Arctic Circle—while fueling rapid dispersal of modern hoofed orders (odd- and even-toed ungulates) and true early primates across northern land bridges.',
        factTitle: 'Walking Ancestors of Whales Left Hoof-Like Ankles',
        factDetail:
          'Fossil Pakicetus (~50 MYA) reveals characteristic double-pulley ankle bones linking all modern whales and dolphins directly inside artiodactyl even-toed hoofed mammals alongside hippos.',
      },
    ],
    scienceSummary:
      'Denver Basin Corral Bluffs precision ash/magnetostratigraphy, Eocene Messel Pit / Green River fossils, and Pakistani transitional whale ankles establish the explosive Paleogene placental radiation cleanly.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~66.0 – 65.3 MYA', title: 'Corral Bluffs 700-kyr Recovery', detail: 'Fern → palm → legume recovery drives rapid placental mammal size jumps.' },
      { timeLabel: '~56 – 45 MYA', title: 'PETM Greenhouse, Bats & Walking Whales', detail: 'Hoofed ungulates, true primates, fluttering bats, and Pakicetus–Ambulocetus whales radiate.' },
    ],
    discoveries: [
      {
        title: 'Corral Bluffs Earliest Paleocene Mammal Recovery Record',
        dateOrYear: '2019 (Science)',
        detail: 'Continuously dated post-impact concretions resolved the exact 1-million-year floral and mammalian rebound timeline.',
        locationOrMission: 'Denver Museum of Nature & Science',
      },
    ],
    interestingFacts: [
      'Early Eocene fossil beds in Germany’s Messel Pit preserve ancient horses (Propalaeotherium) the size of small foxes nibbling fallen fruit.',
      'Even today, whales keep tiny vestigial pelvic bones tucked inside muscle walls—echoes of their four-legged Paleogene walkers.',
    ],
    scientificEvidence: 'Corral Bluffs concretions, Messel oil shales, PETM ¹³C excursion cores, and Eocene cetacean transitional ankles.',
    references: [
      { title: 'DMNS / Science: How Mammals Conquered the Post-Dinosaur World', source: 'Science / DMNS', url: 'https://www.science.org/', year: '2019', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'What did the ~2019 Corral Bluffs fossil discovery in Colorado prove about mammal recovery after Chicxulub?',
        options: ['Surviving mammals expanded roughly 100× in maximum body mass within just ~700,000 years alongside recovering legume plants', 'Mammals took 50 million years to double in size', 'Zero mammals lived in North America until 1800 CE', 'Dinosaurs immediately resurrected'],
        correctIndex: 0,
        explanation: 'High-resolution Paleocene strata showed ecological recovery and mammalian diversification unfolded astonishingly quickly.',
      },
      {
        question: 'Which living land mammal group shares the closest evolutionary ankle structure and DNA ancestry with whales and dolphins?',
        options: ['Even-toed hoofed artiodactyls (specifically hippopotamuses)', 'Kangaroos', 'Bats', 'Lizards'],
        correctIndex: 0,
        explanation: 'Transitional fossils like Pakicetus carry artiodactyl astragalus ankle bones, confirming whales nested alongside hippos.',
      },
    ],
    nextPreviewHook: 'High in sunlit Paleogene tropical canopies, nimble tree-dwellers traded sharp claws for gripping hands and forward-facing eyes.',
    visualTheme: 'mammals',
  },
  {
    chapterNumber: 60,
    slug: 'evolution-of-primates-ancient-relatives',
    eraId: 'era-06-age-of-dinosaurs',
    title: 'The Evolution of Primates: Our Ancient Relatives',
    subtitle: 'Forward stereo vision, grasping nails, large visual brains, and branching monkey-to-ape lineages',
    shortDescription:
      'From tiny tree-leaping Paleogene plesiadapiforms and ~56-MYA Teilhardina to Fayum monkeys and Miocene apes, trace the arboreal toolkit humans still carry.',
    timePeriod: '~66 – 7 Million Years Ago',
    mediaKey: 'lucy',
    coreConclusion:
      'Core Conclusion: Every time you thread a needle or judge the distance catching a ball, you rely on an ancient tree-dwelling adaptation. Primates evolved forward-facing stereoscopic eyes, flat fingernails replacing sharp claws, opposable grasping thumbs, and enlarged visual-motor brains to leap cleanly through dense Paleogene rainforests—branching later into strepsirrhines (lemurs), New/Old World monkeys, and tailless hominoid apes.',
    sections: [
      {
        heading: 'Built for Branches: Grasping Hands, Nails & Depth Vision',
        body: 'Tiny 66-MYA stem primates like Purgatorius possessed flexible ankles suited for climbing branches, followed around 56 million years ago by true euprimates (Teilhardina, Notharctus) sporting postorbital eye bars, nails over sensitive fingertip pads, and forward-facing sockets for crisp 3D depth estimation among shadowy twigs.',
        factTitle: 'Reclaiming Three-Color Vision in Diurnal Primates',
        factDetail:
          'Unlike color-limited nocturnal mammals, catarrhine Old World primates duplicated an opsin gene to restore sharp red-green-blue vision—spotting nutrient-rich reddish young leaves and ripe fruit.',
      },
      {
        heading: 'From Fayum Anthropoids to Tailless Miocene Apes',
        body: 'In Egypt’s lush ~34–30-MYA Fayum Depression (Aegyptopithecus), anthropoid monkeys thrived before global Oligocene-Miocene cooling thinned dense forests—giving rise around ~23–15 MYA to diverse tailless Miocene apes (Proconsul, Dryopithecus) whose mobile rotating shoulders allowed swinging cleanly beneath tree limbs.',
        factTitle: 'Human Shoulders Descended From Branch-Swingers',
        factDetail:
          'Rotating 360-degree shoulder sockets—letting humans throw baseballs or swim freestyle—evolved originally to hang and swing efficiently from Miocene tree branches.',
      },
    ],
    scienceSummary:
      'Montana Purgatorius teeth, Paleocene–Eocene Teilhardina skeletons, Egyptian Fayum anthropoids, and Rusinga Island Proconsul apes cleanly chart primate trait assembly and branching phylogenies.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~66 – 56 MYA', title: 'Purgatorius & Teilhardina', detail: 'Early arboreal stem primates & euprimates spread across warm northern continents.' },
      { timeLabel: '~34 – 15 MYA', title: 'Fayum Anthropoids & Miocene Apes', detail: 'Monkeys diverge cleanly while tailless Proconsul apes evolve mobile hanging shoulders.' },
    ],
    discoveries: [
      {
        title: '56-MYA Global Teilhardina Dispersal Across Thermal Maximum',
        dateOrYear: '2006–2018',
        detail: 'Matched tiny insectivorous primate teeth across Asia, Europe, and Wyoming right during the PETM warm pulse.',
        locationOrMission: 'Johns Hopkins / Carnegie / IVPP',
      },
    ],
    interestingFacts: [
      'A tiny fossil monkey ancestor somehow crossed the narrower ~35-MYA Atlantic Ocean on drifting floating vegetation mats to seed all New World monkeys in South America.',
      'Humans share ~98.8% aligned DNA sequence identity with chimpanzees and bonobos, having diverged from our last common ancestor around ~6–8 million years ago.',
    ],
    scientificEvidence: 'Purgatorius ankle tarsals, Wyoming/Chinese Teilhardina jaws, Fayum anthropoid skulls, and Miocene ape genomics.',
    references: [
      { title: 'Smithsonian Human Origins: Primate Evolutionary Foundations', source: 'Smithsonian NMNH', url: 'https://humanorigins.si.edu/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'Why did early primates evolve forward-facing overlapping eyes and flat fingernails in place of sharp claws?',
        options: ['For stereoscopic 3D depth judgment and sensitive tactile grip when leaping and foraging across slender tree branches', 'For swimming deeply under Antarctic ice', 'For underground lava mining', 'To see X-rays'],
        correctIndex: 0,
        explanation: '3D stereoscopic vision and flattened friction-pad nails give unmatched precision on small terminal branches.',
      },
      {
        question: 'What surviving anatomical advantage did humans inherit directly from Miocene hanging apes like Proconsul?',
        options: ['Wide, mobile 360°-rotating ball-and-socket shoulders and broad chests without tails', 'Gills on neck arches', 'Venom fangs', 'Scales on toes'],
        correctIndex: 0,
        explanation: 'Suspensory tree-swinging selected for flexible shoulder rotation later co-opted for throwing and tool use.',
      },
    ],
    nextPreviewHook: 'Then shifting tectonic mountains and drying African climates opened wooded grasslands—setting one ape lineage upright onto two feet.',
    visualTheme: 'primates',
  },
  {
    chapterNumber: 61,
    slug: 'changing-african-climates-origins-of-hominins',
    eraId: 'era-07-human-evolution',
    title: 'Changing African Climates & the Origins of Hominins',
    subtitle: 'East African Rift uplift, pulsing monsoons, mosaic woodlands, and Sahelanthropus to Ardipithecus',
    shortDescription:
      'Explore how tectonic rifting, drying Miocene–Pliocene climates, and grassy-woodland mosaics set the ecological stage where ~7–4.4 MYA early hominins diverged from chimpanzee relatives.',
    timePeriod: '~7.0 – 4.4 Million Years Ago (Late Miocene – Early Pliocene)',
    mediaKey: 'lucy',
    coreConclusion:
      'Core Conclusion: Humans did not evolve from modern chimpanzees—both share an extinct common ancestor living in Africa roughly ~6–8 million years ago. Rather than one sudden march out into treeless plains, East African tectonic uplift and fluctuating Pleistocene-Miocene monsoons broke continuous jungles into diverse mosaics of gallery forests, lakes, and open savannas—where early hominins (Sahelanthropus, Orrorin, Ardipithecus) experimented with upright posture alongside tree climbing.',
    sections: [
      {
        heading: 'Tectonic Rift Lakes & Variable Climate Selection',
        body: 'As the East African Rift Valley uplifted plateaus and carved fluctuating rift lakes, regional aridity increased while orbital precession pulsed wetlands back and forth between lush woods and dry grasses—rewarding adaptable generalists able to walk efficiently between scattered food trees.',
        factTitle: 'Variability Selection Favored Flexible Generalists',
        factDetail:
          'Paleoanthropologist Rick Potts’ "variability selection" emphasizes that unpredictable swings between wet lakes and dry grasslands—not one single stable savanna—shaped adaptable hominins.',
      },
      {
        heading: 'Sahelanthropus, Orrorin & 4.4-MYA Ardipithecus ramidus',
        body: 'Three sparse late-Miocene/early-Pliocene lineages reveal a fascinating mosaic: Chad’s ~7-MYA Sahelanthropus ("Toumaï", showing an anteriorly shifted spinal opening yet debated femur), Kenya’s ~6-MYA Orrorin femur, and Ethiopia’s ~4.4-MYA Ardipithecus ramidus ("Ardi"), combining a grasping big toe for tree climbing with an upper pelvis adapted to upright walking ashore.',
        factTitle: 'Small Canines Signaled Social Cooperation Early',
        factDetail:
          'Unlike fierce fighting canines seen in male chimpanzees and gorillas, even 4.4–7 MYA early hominins shrunk canine size dramatically—hinting at reduced male-on-male canine biting aggression.',
      },
    ],
    scienceSummary:
      'Orrorin, Ardipithecus ramidus ("Ardi"), and East African paleosol carbon-isotope shifts solidly place hominin divergence & mosaic woodland bipedalism between ~7 and 4.4 MYA, while Toumaï femur posture stays actively debated.',
    evidenceCategory: 'mixed',
    timeline: [
      { timeLabel: '~7.0 – 6.0 MYA', title: 'Sahelanthropus & Orrorin', detail: 'Earliest candidate hominins preserve reduced canines alongside debated early upright clues.' },
      { timeLabel: '~4.4 MYA', title: 'Ardipithecus ramidus ("Ardi")', detail: 'Woodland-dwelling skeleton combines opposable climbing feet with upright pelvic blades.' },
    ],
    discoveries: [
      {
        title: 'Ardipithecus ramidus ("Ardi") Mosaic Skeleton (White, Asfaw et al.)',
        dateOrYear: '1994 / 2009 Science',
        detail: '15 years of delicate preparation unveiled a 4.4-MYA hominin neither chimp-like knuckle-walker nor specialized savanna strider.',
        locationOrMission: 'Middle Awash, Afar, Ethiopia',
      },
    ],
    interestingFacts: [
      'Early hominins did NOT evolve directly from knuckle-walking chimpanzees—chimps and gorillas evolved knuckle-walking specializations separately on their own branches.',
      'Paleosol grass-vs-tree carbon isotopes show Ardi walked largely inside humid woodland habitats rather than barren open desert.',
    ],
    scientificEvidence: 'Afar Ardipithecus fossils, Kenyan Tugen Hills Orrorin femora, Chadian Toros-Menalla crania, and East African soil carbonates.',
    references: [
      { title: 'Smithsonian Human Origins: Early Hominins & Climate Variability', source: 'Smithsonian NMNH', url: 'https://humanorigins.si.edu/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'Did humans evolve directly out of modern knuckle-walking chimpanzees?',
        options: ['No — humans and chimpanzees diverged separately from an extinct Miocene common ancestor ~6–8 million years ago', 'Yes — chimpanzees transformed into humans 10,000 years ago', 'Chimpanzees evolved from birds', 'Humans migrated from Mars'],
        correctIndex: 0,
        explanation: 'Chimps evolved along their own forest lineage for millions of years alongside the separate hominin branch.',
      },
      {
        question: 'What surprising combination did the 4.4-million-year-old "Ardi" (Ardipithecus ramidus) skeleton reveal?',
        options: ['A grasping divergent big toe for tree climbing paired with upper pelvic support for upright walking ashore', 'Feathered flying wings', 'Giant mammoth tusks', 'Modern smartphone thumbs'],
        correctIndex: 0,
        explanation: 'Ardi thrived as a mosaic woodland climber capable of bipedal walking rather than pure chimp knuckle-walking.',
      },
    ],
    nextPreviewHook: 'Walking firmly out across drying Pliocene savannas, curved feet straightened—locking upright bipedalism across dusty volcanic ash.',
    visualTheme: 'hominin',
  },
  {
    chapterNumber: 63,
    slug: 'australopithecus-walking-on-two-legs',
    eraId: 'era-07-human-evolution',
    title: 'Australopithecus: Walking on Two Legs',
    subtitle: 'Lucy, Dikika child, 3.66-MYA Laetoli volcanic footprints, and bipedalism before big brains',
    shortDescription:
      'Long before brains tripled or stone industries boomed, diverse Australopithecus species (~4.2–2.0 MYA) strode fully upright across African landscapes with arched feet.',
    timePeriod: '~4.2 – 2.0 Million Years Ago (Pliocene – Early Pleistocene)',
    mediaKey: 'lucy',
    coreConclusion:
      'Core Conclusion: Upright bipedal walking preceded huge human brains by more than two million years. Across diverse species—including Australopithecus anamensis, A. afarensis ("Lucy"), A. africanus, and A. sediba—australopiths possessed chimpanzee-sized ~400–500 cm³ brains yet strode cleanly upright on angled femurs and arched feet, preserved forever inside 3.66-million-year-old Laetoli volcanic ash footprints.',
    sections: [
      {
        heading: 'Laetoli Ash Prints & Lucy’s Bipedal Pelvis',
        body: 'Discovered by Mary Leakey’s team in Tanzania in 1978, 3.66-MYA Laetoli volcanic tuff preserves trails of bipedal hominins walking side-by-side with clear heel strikes, inline non-grasping big toes, and curved arches—paired anatomically with ~3.2-MYA "Lucy" (AL 288-1), whose short broad pelvis and inward-angled femora balanced body weight effortlessly above one knee per stride.',
        factTitle: 'Walking Freed Hands Long Before Big Brains Grew',
        factDetail:
          'Bipedalism freed hands to carry infants, food, and early wooden/stone objects while reducing solar heat exposure at high midday sun—while brains stayed small for over 2 million years.',
      },
      {
        heading: 'Not One Single Ancestor: A Bushy Diversity of Bipeds',
        body: 'Alongside slender "gracile" Australopithecus afarensis and A. sediba (~1.98 MYA) stood heavy-jawed nut-and-sedge-grinding Paranthropus cousins (Paranthropus boisei, "Nutcracker Man") and ~3.3-MYA Lomekwi crude stone batterers—proving human evolution branched widely rather than marching single-file.',
        factTitle: '3.3-Million-Year-Old Lomekwi Tools Predate Homo',
        factDetail:
          'Huge anvil-struck stone cores from Lomekwi 3 (West Turkana, ~3.3 MYA) indicate stone-knocking behavior likely began among Australopithecus or Kenyanthropus before genus Homo evolved.',
      },
    ],
    scienceSummary:
      'Hadar AL 288-1 ("Lucy"), Laetoli ash trackways (~3.66 MYA), Sterkfontein/Malapa skeletons, and Dikika child fossils solidly document upright bipedalism preceding encephalization.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~3.66 MYA', title: 'Laetoli Volcanic Footprints', detail: 'In-line heel-to-toe arched human-like strides frozen in wet Tanzanian ash.' },
      { timeLabel: '~3.2 – 2.0 MYA', title: 'Lucy (A. afarensis), A. africanus & A. sediba', detail: 'Multiple bipedal hominin lineages overlap across eastern and southern Africa.' },
    ],
    discoveries: [
      {
        title: 'Laetoli Bipedal Ash Trackways (Mary Leakey)',
        dateOrYear: '1978',
        detail: 'Irrefutable footprint proof of upright striding bipedalism long prior to expanded braincases.',
        locationOrMission: 'Laetoli, northern Tanzania',
      },
    ],
    interestingFacts: [
      'Juvenile fossil "Selam" (Dikika, ~3.3 MYA) reveals A. afarensis toddlers walked upright yet still kept ape-like curved fingers and shoulders suited to climbing trees safely from predators.',
      'Walking bipedally costs roughly ~75% less energy per kilometer than chimpanzee four-legged knuckle-walking.',
    ],
    scientificEvidence: 'AL 288-1 Lucy skeleton, Dikika juvenile, Laetoli Trackway A/G prints, and Malapa Australopithecus sediba.',
    references: [
      { title: 'Smithsonian Human Origins: Australopithecus afarensis & Laetoli', source: 'Smithsonian NMNH', url: 'https://humanorigins.si.edu/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'What did 3.2-MYA "Lucy" and 3.66-MYA Laetoli footprints prove about the sequence of human traits?',
        options: ['Upright bipedal walking evolved millions of years before huge ~1,400 cm³ brains appeared', 'Big brains came first while Australopithecus rolled like spheres', 'Australopithecus had wings', 'Stone cities were built 4 million years ago'],
        correctIndex: 0,
        explanation: 'Australopiths had ~400–500 cm³ ape-sized brains yet strode cleanly on two arched feet.',
      },
      {
        question: 'Why did upright walking likely evolve well before elaborate stone craftsmanship?',
        options: ['Lower energy cost walking between patchy food trees, carrying offspring/forage, and reduced midday heat stress', 'To wear tall silk top hats', 'To escape polar oceans', 'Only to type on keyboards'],
        correctIndex: 0,
        explanation: 'Bipedal energy economy and hand-free carrying offered strong adaptive edges across mosaic African habitats.',
      },
    ],
    nextPreviewHook: 'Soon sharp fractured volcanic stone flakes multiplied early hominins’ access to bone marrow and meat—fueling our metabolically expensive brains.',
    visualTheme: 'hominin',
  },
  {
    chapterNumber: 64,
    slug: 'homo-habilis-dawn-of-stone-tools',
    eraId: 'era-07-human-evolution',
    title: 'Homo habilis & the Dawn of Stone Tools',
    subtitle: 'Oldowan sharp-flake butchery (~2.6–2.9 MYA), marrow calories, and the earliest members of genus Homo',
    shortDescription:
      'Deliberate sharp stone flakes unlocked energy-dense bone marrow and meat across Olduvai Gorge and Nyayanga—coinciding with early brain expansion around ~2.8–2.0 MYA.',
    timePeriod: '~2.8 – 1.5 Million Years Ago',
    mediaKey: 'lucy',
    coreConclusion:
      'Core Conclusion: Nicknamed "handy man" upon its 1964 discovery at Olduvai Gorge, Homo habilis (~2.4–1.4 MYA) alongside earliest ~2.8-MYA Ledi-Geraru Homo jaw fossils marks our genus stepping past ~600 cm³ brains while systematizing Oldowan stone-flake knapping (~2.6–2.9 MYA). Sharp stone edges turned scavenged carcasses and tough tubers into concentrated calories that helped pay the biological bill of growing hungrier brains.',
    sections: [
      {
        heading: 'The Oldowan Toolkit: Physics Over Muscle',
        body: 'Striking river cobbles at precise sharp angles ("conchoidal fracture") knocks off razor-thin flakes capable of slicing thick antelope hide and scraping meat faster than lion teeth—while heavy core stones smashed tough femur bones cleanly to extract fat-rich marrow no hyena could reach alone.',
        factTitle: 'Oldowan Tools Stretched From ~2.9 MYA Across Eurasia',
        factDetail:
          '2023 excavations at Nyayanga (Kenya) found ~2.9–2.6 MYA Oldowan hippopotamus-butchery flakes alongside Paranthropus teeth—showing multiple African hominins may have wielded sharp flakes.',
      },
      {
        heading: 'Expensive Brains Needed Higher-Quality Fuel',
        body: 'Modern human brains consume ~20% of resting body energy despite weighing only ~2%. Shifting toward marrow, hunted meat, and processed roots allowed gut lengths to shrink slightly while feeding rising ~600–700 cm³ Homo habilis and Homo rudolfensis brain volumes.',
        factTitle: 'Oldest Currently Recognized Homo Jaw (~2.8 MYA)',
        factDetail:
          'A lower jaw uncovered at Ledi-Geraru (Ethiopia, ~2.8 MYA) blends Australopithecus-like chin slope with slim modern-shaped molar teeth bridging into Homo habilis.',
      },
    ],
    scienceSummary:
      'Olduvai Gorge OH 7, Koobi Fora, Ledi-Geraru (~2.8 MYA), and Nyayanga cut-marked bones solidly establish early genus Homo coexistence with Paranthropus and systematic Oldowan lithics.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~2.9 – 2.6 MYA', title: 'Oldowan Flake Revolution', detail: 'Nyayanga and Gona sites preserve razor-sharp stone flakes beside cut-marked mammal bones.' },
      { timeLabel: '~2.4 – 1.5 MYA', title: 'Homo habilis & H. rudolfensis', detail: 'Early Homo braincases expand past ~600–750 cm³ alongside stone-tool traditions.' },
    ],
    discoveries: [
      {
        title: 'Homo habilis Type Specimen OH 7 (Louis & Mary Leakey)',
        dateOrYear: '1960 / 1964 Nature',
        detail: 'Expanded braincase and precision-grip hand bones recovered from Olduvai Gorge directly beside Oldowan tools.',
        locationOrMission: 'Olduvai Gorge, Tanzania',
      },
    ],
    interestingFacts: [
      'A skilled Oldowan knapper had to pick specifically fine-grained basalt, chert, or obsidian cobbles—transporting prime stones up to 10+ kilometers before knapping.',
      'Chimpanzees crack nuts clumsily with stones, yet wild chimps do not intentionally fracture sharp cutting flakes at controlled acute angles.',
    ],
    scientificEvidence: 'Olduvai OH 7/OH 24, Gona/Nyayanga Oldowan stone assemblages, and cut-marked fossil marrow bones.',
    references: [
      { title: 'Smithsonian Human Origins: Homo habilis & Oldowan Stone Tools', source: 'Smithsonian NMNH', url: 'https://humanorigins.si.edu/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'How did razor-sharp Oldowan stone flakes transform early Homo survival around ~2.6 million years ago?',
        options: ['They sliced tough hides and cracked bones for calorie-dense marrow, fueling rising brain size', 'They mined deep aluminum ore for airplanes', 'They cut wheat for ancient bakeries', 'They acted as magnetic compasses'],
        correctIndex: 0,
        explanation: 'High-calorie marrow and sliced meat loosened the metabolic constraint on enlarging primate brains.',
      },
      {
        question: 'Could other hominins besides Homo habilis (like Paranthropus) also have used early stone tools?',
        options: ['Yes — 2.9–2.6 MYA Oldowan tools at Nyayanga appear alongside Paranthropus teeth, hinting toolmaking overlapped lineages', 'No — stone tools didn’t exist before bronze', 'Only dinosaurs used chert', 'Yes — Neanderthals lived 4 million years ago'],
        correctIndex: 0,
        explanation: '2023 Nyayanga discoveries show early sharp-flake technology likely overlapped multiple African hominin taxa.',
      },
    ],
    nextPreviewHook: 'Soon taller, long-legged endurance walkers carrying teardrop stone handaxes and taming campfires stepped beyond Africa altogether.',
    visualTheme: 'hominin',
  },
  {
    chapterNumber: 65,
    slug: 'homo-erectus-first-great-migration',
    eraId: 'era-07-human-evolution',
    title: 'Homo erectus: The First Great Human Migration',
    subtitle: 'Long striding legs, Acheulean handaxes, ~1.8-MYA Dmanisi explorers, fire control, and ~1.5-million-year endurance',
    shortDescription:
      'Born ~2.0 MYA with modern body proportions and ~900–1,100 cm³ brains, Homo erectus became Earth’s first globe-spanning hominin—reaching Georgia, Java, and East Asia.',
    timePeriod: '~2.0 Million – ~110,000 Years Ago',
    mediaKey: 'lucy',
    coreConclusion:
      'Core Conclusion: Around 2 million years ago, Homo erectus (including early African fossils often termed H. ergaster) became the first hominin built with fully modern long striding legs, sweat-cooled bare skin, ~900–1,100 cm³ brains, and habitual care for elderly injured group members. Launching the first great hominin expansion across Eurasia (~1.8 MYA at Dmanisi, Georgia, through Indonesia and China), H. erectus persisted nearly two million years—surviving past 117,000 years ago in Java.',
    sections: [
      {
        heading: 'Built to Sweat, Run & Journey Across Continents',
        body: 'Found at Lake Turkana, the ~1.53-MYA "Turkana Boy" skeleton possessed narrow hips and long springy legs built for striding miles across sunny grasslands—shedding body fur for millions of sweat glands while inventing tear-shaped Acheulean handaxes (~1.76 MYA) kept sharp cleanly through generations.',
        factTitle: '1.8-Million-Year-Old Dmanisi Fossils Preserved Toothless Care',
        factDetail:
          'At Dmanisi (Republic of Georgia, ~1.77–1.85 MYA), an elderly Homo erectus skull had lost nearly all its teeth years before death—meaning companions chewed or softened food to keep him alive.',
      },
      {
        heading: 'Mastery of Fire & Cooked Caloric Abundance',
        body: 'Microscopic ash traces at Wonderwerk Cave (~1.0 MYA) and burned hearth flints at Gesher Benot Ya’aqov (~790,000 years ago) signal controlled fire management—warming cold Eurasian winters, scaring off nocturnal lions, extending daylight hours for storytelling, and predigesting tough meat and roots.',
        factTitle: 'Longest-Surviving Human Species Ever Known',
        factDetail:
          'Surviving from ~2.0 MYA down to ~110,000 years ago at Ngandong (Java), Homo erectus endured roughly six times longer than Homo sapiens has yet existed.',
      },
    ],
    scienceSummary:
      'Turkana Boy KNM-WT 15000, ~1.8-MYA Dmanisi skulls, ~1.76-MYA Konso/Kokiselei Acheulean handaxes, and Ngandong Java dates (~117–108 ka) establish H. erectus as a long-lived transcontinental pioneer; exact timing of habitual fire cooking before ~1 MYA remains debated.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~2.0 – 1.77 MYA', title: 'Origin & Dmanisi Caucasus Dispersal', detail: 'Long-legged Homo erectus exits Africa into Eurasia carrying Oldowan cores.' },
      { timeLabel: '~1.76 – 0.8 MYA', title: 'Acheulean Handaxes & Early Hearth Control', detail: 'Symmetrical bifacial tools spread globally alongside Wonderwerk/Israeli fire evidence.' },
    ],
    discoveries: [
      {
        title: 'Dmanisi Complete Early Eurasian Skulls (Lordkipanidze et al.)',
        dateOrYear: '1999–2013 (Science)',
        detail: 'Revealed astonishing morphological variation within one ~1.8-MYA Georgian Homo erectus population.',
        locationOrMission: 'Georgian National Museum / Univ. Zurich',
      },
    ],
    interestingFacts: [
      'A few isolated Homo erectus groups crossing sea currents to Indonesian Flores likely shrank through "island dwarfism" into tiny ~1-meter Homo floresiensis ("Hobbits").',
      'Cooking tubers and meat multiplies digestible caloric yield dramatically—giving modern humans far smaller teeth and guts than wild apes.',
    ],
    scientificEvidence: 'KNM-WT 15000 Turkana Boy, Dmanisi crania, Acheulean bifaces, and Wonderwerk/Gesher Benot Ya’aqov fire beds.',
    references: [
      { title: 'Smithsonian Human Origins: Homo erectus Across Eurasia', source: 'Smithsonian NMNH', url: 'https://humanorigins.si.edu/', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'What remarkable clue to early human compassion was found inside a ~1.8-million-year-old Homo erectus skull at Dmanisi?',
        options: ['The elderly individual survived years after losing almost every tooth—implying social companions shared soft food', 'It wore metal dentures', 'It froze inside Siberia for 10 million years', 'It was found beside bronze swords'],
        correctIndex: 0,
        explanation: 'Rehealed toothless jaw sockets prove survival long after chewing failure, pointing to cooperative care.',
      },
      {
        question: 'Approximately how long did Homo erectus persist globally from its origin (~2.0 MYA) to late Javan survivors (~110 ka)?',
        options: ['Nearly 1.9 million years—far longer than Homo sapiens has existed so far', 'Only 5,000 years', '50 million years', '500 years'],
        correctIndex: 0,
        explanation: 'Dated Ngandong skulls extend Homo erectus survival cleanly past ~117,000 years ago.',
      },
    ],
    nextPreviewHook: 'Across Eurasia and Africa, later large-brained human cousins diversified into rugged Ice-Age Neanderthals and mysterious Denisovans.',
    visualTheme: 'hominin',
  },
  {
    chapterNumber: 66,
    slug: 'neanderthals-denisovans-human-relatives',
    eraId: 'era-07-human-evolution',
    title: 'Neanderthals, Denisovans & Other Human Relatives',
    subtitle: 'Coexisting Ice-Age cousins, Levallois spears, symbolic caves, Tibet altitude genes, and interbreeding',
    shortDescription:
      'From cold-adapted European Neanderthals and Asian Denisovans discovered via pinky-bone DNA to small island Hobbits, explore the crowded braided stream of Middle-Late Pleistocene humans.',
    timePeriod: '~600,000 – ~40,000 Years Ago',
    mediaKey: 'sapiens',
    coreConclusion:
      'Core Conclusion: As recently as 60,000 years ago, Earth did not belong to Homo sapiens alone—at least five distinct human cousins walked continents simultaneously, including stocky large-brained Neanderthals across Europe and western Asia, Denisovans across eastern Asia, small Homo floresiensis in Indonesia, and Homo naledi or H. luzonensis. Ancient DNA proves sapiens interbred repeatedly with both Neanderthals and Denisovans.',
    sections: [
      {
        heading: 'Neanderthals: Big Brains, Spear Craft & Care',
        body: 'Far from mindless brutes, Homo neanderthalensis (~430–40 ka) boasted brains equal to or slightly larger than our own (~1,400–1,600 cm³), sculpted prepared-core Levallois stone spears, hunted wooly mammoths cooperatively, wove cordage, wore eagle talons, painted ochre shells, cared for injured elders like Shanidar 1, and buried dead kin.',
        factTitle: '65,000-Year Spanish Cave Ochre Stencils',
        factDetail:
          'Uranium-thorium crust dates over geometric lines and hand stencils in Spanish caves (Maltravieso, La Pasiega) suggest Neanderthals engaged in symbolic cave expression before sapiens arrived in western Europe.',
      },
      {
        heading: 'Denisovans: Uncovered Inside One Pinky Bone Genome',
        body: 'In 2010, Svante Pääbo’s team sequenced intact DNA from a tiny ~40–50-kyr-old finger bone inside Siberia’s Denisova Cave—identifying a previously unknown sister human cousin ("Denisovans") whose fossil jaw also turned up atop Tibet’s 3,280-meter Baishiya Karst Cave (~160 ka)! Interbreeding later passed high-altitude EPAS1 gene variants directly to modern Tibetans.',
        factTitle: '1–4% Neanderthal & Up to 5% Denisovan DNA Lives in Us',
        factDetail:
          'Most living non-African people carry ~1–2% Neanderthal DNA, while Melanesian, Aboriginal Australian, and Indigenous Filipino groups retain up to ~3–5% Denisovan ancestry—shaping human immunity today.',
      },
    ],
    scienceSummary:
      'Svante Pääbo’s 2022 Nobel-winning paleogenomics alongside Shanidar, La Chapelle, and Xiahe Tibetan jaw bones solidify Neanderthal and Denisovan cognition and repeated admixture cleanly.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~430,000 yrs ago', title: 'Sima de los Huesos Proto-Neanderthals', detail: 'Early Spanish cave remains document ancestral Neanderthal divergence.' },
      { timeLabel: '~160,000 – 40,000 yrs ago', title: 'Tibetan Denisovans & Cultural Neanderthals', detail: 'Neanderthals and Denisovans thrive across Eurasia and exchange DNA with migrating Homo sapiens.' },
    ],
    discoveries: [
      {
        title: 'Denisovan Genome Discovery & Nobel Paleogenomics (Svante Pääbo)',
        dateOrYear: '2010 (2022 Nobel Medicine)',
        detail: 'Decoded an entire extinct human cousin lineage solely from ancient DNA trapped inside a finger phalanx.',
        locationOrMission: 'Max Planck EVA Leipzig / Altai Mountains',
      },
    ],
    interestingFacts: [
      'Denisova Cave yielded a ~90,000-year-old fossil bone fragment ("Denny") belonging to a girl whose mother was a Neanderthal and whose father was a Denisovan.',
      'Even African populations retain tiny re-imported Neanderthal fragments from ancient back-migrations across Eurasia.',
    ],
    scientificEvidence: 'Neanderthal & Denisovan whole-genome sequences, Shanidar burials, Xiahe Tibetan mandible, and Flores Hobbit skeletons.',
    references: [
      { title: 'Nobel Prize / MPI-EVA: Neanderthal & Denisovan Paleogenomics', source: 'Nobel Foundation / Max Planck', url: 'https://www.nobelprize.org/', year: '2022', evidenceType: 'peer-reviewed' },
    ],
    quiz: [
      {
        question: 'How were Denisovans famously discovered in 2010 before a complete skull was even recognized?',
        options: ['By sequencing preserved ancient DNA extracted from a tiny finger bone inside Denisova Cave in Siberia', 'From Martian rover cameras', 'Inside Roman clay jars', 'From footprints on the Moon'],
        correctIndex: 0,
        explanation: 'Paleogenomicists discovered an entire distinct hominin genome inside one tiny pinky-bone fragment.',
      },
      {
        question: 'What beneficial physiological adaptation did ancient Denisovan interbreeding pass to modern Tibetan plateau populations?',
        options: ['An EPAS1 gene variant improving low-oxygen high-altitude hemoglobin regulation', 'Thermal fur coats', 'Sharp eagle claws', 'Underwater gills'],
        correctIndex: 0,
        explanation: 'Denisovan-inherited EPAS1 alleles guard against hypoxia above 4,000 meters without thickening blood dangerously.',
      },
    ],
    nextPreviewHook: 'Out of Africa’s pan-African crucible, our own Homo sapiens species was soon poised to voyage across every Ice-Age strait and continent.',
    visualTheme: 'hominin',
  },
  {
    chapterNumber: 68,
    slug: 'out-of-africa-global-journey-modern-humans',
    eraId: 'era-07-human-evolution',
    title: 'Out of Africa: The Global Journey of Modern Humans',
    subtitle: 'Early Levant exits, the ~60-ka main dispersal, ~65-ka Madjedbebe Australia, and Ice-Age Beringia into the Americas',
    shortDescription:
      'Trace how waves of Homo sapiens left Africa across the Arabian and Levantine corridors—reaching Australia across open sea by ~50–65 ka, Europe by ~45 ka, and the Americas before ~16–23 ka.',
    timePeriod: '~190,000 – 12,000 Years Ago',
    mediaKey: 'sapiens',
    coreConclusion:
      'Core Conclusion: Genomic trees prove all living non-African human populations descend predominantly from an expansion leaving Africa roughly ~55,000–70,000 years ago—superimposed upon earlier unsuccessful or localized probes (such as ~177-ka Misliya Israel and ~210-ka Apidima Greece). Within tens of millennia, Homo sapiens voyaged open ocean waters to Sahul (Australia/New Guinea), crossed northern steppes beside woolly mammoths, and navigated Beringian kelp coasts into the Americas.',
    sections: [
      {
        heading: 'Early Probes vs. the Major ~60,000-Year Global Wave',
        body: 'Homo sapiens teeth and jaws appear in Israel (~177 ka Misliya; ~100 ka Skhul/Qafzeh) and possibly Greece (~210 ka Apidima), yet whole-genome clocks show nearly every modern non-African lineage radiates from a main southern/Levantine pulse ~55–70 ka—interbreeding mildly with Eurasia’s Neanderthals and Denisovans along the road.',
        factTitle: 'Open-Sea Crossings Reached Australia by ~50–65 ka',
        factDetail:
          'Even at lowest Ice-Age sea levels, deep ocean trenches separated Southeast Asia from Sahul (Australia + New Guinea)—requiring intentional bamboo rafts or canoes at least 50,000–65,000 years ago (Madjedbebe rockshelter).',
      },
      {
        heading: 'Crossing Beringia Into the Americas',
        body: 'Blocked temporarily by colossal North American ice sheets, humans settled Arctic Beringia and began moving southward along Pacific kelp coastal corridors or ice-free interiors—confirmed by ~14.5-ka Monte Verde (Chile), ~16-ka Cooper’s Ferry, and contested ~21–23-ka White Sands (New Mexico) human footprints alongside Pleistocene sloths.',
        factTitle: 'Every Human on Earth Is >99.9% Genetically Identical',
        factDetail:
          'Highest human genetic diversity resides cleanly inside Africa—reflecting our deepest 300,000-year evolutionary homeland—while global migrants carried just subsets of that rich African heritage worldwide.',
      },
    ],
    scienceSummary:
      'Mitochondrial/Y-DNA & whole-genome founder clocks, Misliya/Bacho Kiro/Madjedbebe excavations, and Monte Verde/White Sands sites chart global sapiens dispersals, while >20-ka Americas timing stays actively cross-tested.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~177 – 100 ka', title: 'Early Levantine Dispersals', detail: 'Early Homo sapiens populations briefly reach Israel during humid green-Arabia windows.' },
      { timeLabel: '~65 – 45 ka', title: 'Main Global Wave to Asia, Sahul & Europe', detail: 'Voyagers cross deep Wallacean waters into Australia and reach Ice-Age Europe.' },
      { timeLabel: '~23 – 14.5 ka', title: 'Settlement of the Americas', detail: 'Peoples cross Beringia down Pacific coastlines and interior corridors to Tierra del Fuego.' },
    ],
    discoveries: [
      {
        title: 'White Sands Ancient Footprints & Madjedbebe Sahul Dates',
        dateOrYear: '2017 / 2021–2023',
        detail: 'OSL sand dating pushed Australian arrivals toward ~65 ka while New Mexico tracks stirred intense ~21–23-ka Americas re-evaluation.',
        locationOrMission: 'Univ. Queensland / USGS / Bournemouth',
      },
    ],
    interestingFacts: [
      'Final remote island frontiers waited much later—Polynesian double-hulled canoe navigators reached New Zealand only around ~1250–1300 CE.',
      'Across Ice-Age Eurasia, Homo sapiens sewed tailored fur parkas using bone needles—allowing survival even above the Arctic Circle at Yana RHS (~32 ka).',
    ],
    scientificEvidence: 'Ancient & modern global human genomes, OSL Madjedbebe dates, Bacho Kiro Bulgarian teeth (~45 ka), and Monte Verde peat strata.',
    references: [
      { title: 'Smithsonian / Max Planck: Dispersal of Modern Homo sapiens', source: 'Smithsonian NMNH', url: 'https://humanorigins.si.edu/', evidenceType: 'synthesis' },
    ],
    quiz: [
      {
        question: 'Where do genetic studies reveal the highest overall human genetic diversity exists today?',
        options: ['Across African populations, reflecting our 300,000+ year deepest African homeland before smaller migrant subsets spread globally', 'Strictly inside Europe', 'Antarctica', 'Iceland alone'],
        correctIndex: 0,
        explanation: 'Every non-African human group represents a sequential founder subset carrying part of Africa’s much older genetic diversity.',
      },
      {
        question: 'What does reaching ancient Sahul (Australia + New Guinea) ~50,000–65,000 years ago prove technologically?',
        options: ['Early Homo sapiens mastered deliberate watercraft capable of crossing deep open ocean straits out of sight of land', 'Australia touched North America directly by land bridge', 'Early humans flew with feathers', 'Oceans dried completely to salt'],
        correctIndex: 0,
        explanation: 'Wallacea’s deep marine trenches never formed a dry land bridge, requiring planned multi-day seafaring.',
      },
    ],
    nextPreviewHook: 'More transformative than tailored needles or canoes was a mental spark uniting symbols, music, and shared stories across generations.',
    visualTheme: 'sapiens',
  },
  {
    chapterNumber: 69,
    slug: 'language-art-symbols-birth-human-culture',
    eraId: 'era-07-human-evolution',
    title: 'Language, Art, Symbols & the Birth of Human Culture',
    subtitle: 'Blombos ochre engravings, 45,500-year Sulawesi pig murals, bone flutes, and cumulative cultural memory',
    shortDescription:
      'From ~100-ka pierced shell beads and Blombos cross-hatched ochre to Indonesian Sulawesi cave scenes and carved Hohle Fels flutes, trace how symbols created shared human imagination.',
    timePeriod: '~130,000 – 12,000 Years Ago',
    mediaKey: 'sapiens',
    coreConclusion:
      'Core Conclusion: Rather than one sudden European "creative explosion" 40,000 years ago, symbolic culture assembled piece by piece across Africa and Southeast Asia over >100,000 years. Cross-hatched ~73-ka Blombos ochre, perforated ~100-ka marine shells, ~51-ka Sulawesi hunting-scene cave paintings, and ~40-ka vulture-bone flutes transformed isolated brains into a shared, cumulative cultural memory.',
    sections: [
      {
        heading: 'African Symbolic Roots & the Oldest Known Cave Art',
        body: 'In South Africa’s Blombos Cave, ~100-ka abalone shell paint kits and a ~73-ka geometric red-ochre cross-hatch drawing demonstrate abstract planning long before Europe’s Lascaux or Chauvet. Meanwhile in Indonesia’s Sulawesi limestone caves, uranium-series dating revealed lifelike wild pig and narrative hunting scenes painted ~45,500–51,200 years ago.',
        factTitle: '40,000-Year-Old Vulture-Bone & Mammoth-Ivory Flutes',
        factDetail:
          'Carefully spaced finger holes inside ~40–43-ka swan- and griffon-vulture wing bones at Geißenklösterle and Hohle Fels (Germany) play genuine musical pentatonic scales.',
      },
      {
        heading: 'Recursive Language & Cumulative Culture ("The Ratchet")',
        body: 'No single "language gene" flipped everything alone (even FOXP2 variants appeared in Neanderthals). Instead, fine vocal control, expanded working memory, and complex recursive syntax let humans gossip, teach multi-step bow-and-arrow engineering, coordinate hunts among strangers, and lock breakthroughs onto a cultural ratchet that never slides backward.',
        factTitle: 'Atlatl Spear Throwers & Bows Multiplied Safety',
        factDetail:
          'Microscopic tiny bone points from ~64-ka Sibudu (South Africa) alongside ~45-ka Sri Lankan bone tips point to early bow-and-arrow or spear-thrower hunting keeping hunters safely distant from prey.',
      },
    ],
    scienceSummary:
      'Uranium-thorium Sulawesi cave art dates (~51.2 ka), Blombos ~73-ka ochre cross-hatching, and Swabian Jura bone flutes establish ancient multi-regional symbolic capacity; precise date when fully syntactic spoken language stabilized cannot fossilize directly.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~100 – 73 ka', title: 'Blombos Ochre & Shell Beads', detail: 'Early Homo sapiens wear pierced Nassarius shell ornaments and draw abstract grid patterns.' },
      { timeLabel: '~51.2 – 32 ka', title: 'Sulawesi, Chauvet & Hohle Fels Music', detail: 'Narrative animal cave murals and carved ivory figurines/bone flutes flourish.' },
    ],
    discoveries: [
      {
        title: '51,200-Year-Old Sulawesi Narrative Cave Painting (Aubert et al.)',
        dateOrYear: '2024 (Nature)',
        detail: 'Laser-ablation uranium dating identified the world’s oldest known narrative figurative art inside Leang Karampuang, Indonesia.',
        locationOrMission: 'Griffith Univ. / BRIN Indonesia',
      },
    ],
    interestingFacts: [
      'Carved ~40,000-year-old "Lion Man" (Löwenmensch) of Hohlenstein-Stadel required ~350+ hours of flint carving in mammoth ivory—showing pure shared mythic imagination.',
      'Unlike animal alarm calls limited to the immediate present, human language discusses yesterday’s mistakes, tomorrow’s winters, and unseen worlds.',
    ],
    scientificEvidence: 'Blombos Cave ~73–100 ka assemblages, Sulawesi uranium-series cave calcite, and Swabian Paleolithic ivory/flutes.',
    references: [
      { title: 'Nature / Griffith Univ.: Oldest Cave Art in Sulawesi (~51.2 ka)', source: 'Nature / Griffith Univ.', url: 'https://www.nature.com/', year: '2024', evidenceType: 'fossil-record' },
    ],
    quiz: [
      {
        question: 'Where has the oldest confirmed figurative/narrative cave painting (~45,500–51,200 years old) been uranium-dated so far?',
        options: ['Inside limestone caves on Sulawesi island in Indonesia—even older than famous French caves like Lascaux', 'Inside Egyptian pyramids built yesterday', 'Underneath Antarctica ice', 'In 18th-century Paris'],
        correctIndex: 0,
        explanation: 'Calcium-carbonate stalagmite crusts over Sulawesi pig and hunting murals dated cleanly past ~45,500–51,200 years ago.',
      },
      {
        question: 'Why did anthropologists abandon the older "one sudden European explosion 40,000 years ago" view of human symbolic culture?',
        options: ['100–73 ka shell beads, paint workshops, and geometric ochre engravings in South Africa prove symbolic thought matured much earlier in Africa', 'Europe never had caves', 'Humans lost all speech after 40 ka', 'Only lions painted caves'],
        correctIndex: 0,
        explanation: 'African Middle Stone Age finds at Blombos, Pinnacle Point, and Diepkloof showed gradual assembly of symbolic traditions >100 ka.',
      },
    ],
    nextPreviewHook: 'Suddenly after 100,000 years of Ice-Age glaciers, Earth’s massive frozen sheets melted—unleashing rising seas and fertile spring valleys.',
    visualTheme: 'sapiens',
  },
  {
    chapterNumber: 70,
    slug: 'ice-age-ends-changing-human-world',
    eraId: 'era-07-human-evolution',
    title: 'The Ice Age Ends: A Changing Human World',
    subtitle: 'Younger Dryas cold shock, vanishing mammoths, drowning coastlines, and ~11,700-year Holocene onset',
    shortDescription:
      'As colossal 3-kilometer northern ice sheets collapsed between 20,000 and 11,700 years ago, oceans surged ~120 meters while megafauna vanished and Holocene warming began.',
    timePeriod: '~20,000 – 11,700 Years Ago (Late Pleistocene Transition)',
    mediaKey: 'agriculture',
    coreConclusion:
      'Core Conclusion: Between 20,000 and 11,700 years ago, Earth exited the Last Glacial Maximum into our unusually stable Holocene interglacial. Melting glaciers flooded coastal land bridges (Doggerland, Beringia, Sundaland) beneath ~120 meters of rising ocean, interrupted sharply by the ~1,200-year Younger Dryas freeze—while woolly mammoths, giant ground sloths, and saber-toothed cats vanished under combined rapid warming and human hunting pressure.',
    sections: [
      {
        heading: 'Melting Ice Caps & Lost Sunken Landscapes',
        body: 'At glacial maximum, locked ice dropped global sea level ~120 meters—connecting Britain to Europe (Doggerland), Asia to Alaska (Beringia), and Java/Sumatra to Borneo (Sundaland). Rapid Meltwater Pulses pushed shorelines inland miles per human lifetime, forcing coastal bands to adapt continuously.',
        factTitle: 'The Sudden ~1,200-Year Younger Dryas Snapback',
        factDetail:
          'Right as forests warmed ~12,900 years ago, huge fresh meltwater pulses disrupted North Atlantic ocean currents—snapping northern temperatures cleanly back toward Ice-Age frost until ~11,700 years ago.',
      },
      {
        heading: 'Megafauna Extinction & Broad-Spectrum Foraging',
        body: 'Across continents, animals weighing >44 kg suffered catastrophic losses wherever Homo sapiens arrived during volatile glacial-to-warm climate shifts—eradicating wooly mammoths (except tiny Wrangel Island survivors until ~4,000 years ago), American horses, mastodons, and Australian Diprotodon. Left with wild grains, gazelles, fish, and nuts, Natufian bands settled near seasonal Levant meadows.',
        factTitle: 'Monumental Gobekli Tepe Predates Farming Villages?',
        factDetail:
          'Carved ~11,500–10,000-year-old T-shaped limestone pillars at Göbekli Tepe (Turkey) reveal late Ice-Age / earliest Holocene hunter-gatherers cooperating in large communal ritual hubs just as wild wheat gathering intensified.',
      },
    ],
    scienceSummary:
      'Greenland NGRIP ice cores pin Younger Dryas boundaries (12.9–11.7 ka), seafloor Bathymetry maps drowned Doggerland/Beringia, and radiocarbon megafaunal curves confirm combined climate+human extinction pressures.',
    evidenceCategory: 'established',
    timeline: [
      { timeLabel: '~20,000 – 14,500 yrs ago', title: 'Glacial Retreat & Meltwater Pulses', detail: 'Northern hemisphere ice sheets melt back, lifting oceans ~120 meters over millennia.' },
      { timeLabel: '~12,900 – 11,700 yrs ago', title: 'Younger Dryas Cold Snap → Holocene', detail: 'Abrupt cooling precedes stable ~11,700-yr-old Holocene spring warmth.' },
    ],
    discoveries: [
      {
        title: 'Greenland Ice Core NGRIP Abrupt Younger Dryas Signatures',
        dateOrYear: '1993–2008',
        detail: 'Oxygen isotope ratios and dust spikes inside 3-kilometer Greenland ice revealed climate flipped within human decades.',
        locationOrMission: 'Greenland Ice Core Projects (GRIP / NGRIP)',
      },
    ],
    interestingFacts: [
      'Isolated dwarf woolly mammoths clung quietly to icy Wrangel Island in the Arctic Ocean right while Egyptians were building the Great Pyramids (~4,000 years ago)!',
      'We live inside the Holocene Epoch—an unusually mild ~11,700-year climate plateau ideal for seasonal harvests.',
    ],
    scientificEvidence: 'Greenland NGRIP ice cores, submerged North Sea Doggerland sonar, Late Quaternary megafauna radiocarbon logs, and Göbekli Tepe excavations.',
    references: [
      { title: 'NOAA / Paleoclimatology: The Younger Dryas & End of the Last Ice Age', source: 'NOAA NCEI', url: 'https://www.ncei.noaa.gov/', evidenceType: 'observation' },
    ],
    quiz: [
      {
        question: 'Approximately how much did melting Ice-Age glaciers raise global sea levels since the Last Glacial Maximum ~20,000 years ago?',
        options: ['Roughly ~120 meters—flooding ancient lowlands like Doggerland and Beringia', '~1 millimeter total', '~5,000 meters above Mount Everest', 'Sea levels dropped completely to zero'],
        correctIndex: 0,
        explanation: 'Returning trapped continental ice sheet water lifted oceans ~120 meters, transforming world coastlines.',
      },
      {
        question: 'What were the twin primary drivers widely linked to Late Pleistocene mammoth, mastodon, and giant sloth extinctions?',
        options: ['Rapid climate-vegetation upheaval compounded by human hunting expansion across continents', 'Meteorite bombardment from Saturn', 'Volcanic super-eruption on the Moon', 'Rise of carnivorous grass'],
        correctIndex: 0,
        explanation: 'Paleoecological modeling and extinction chronologies point strongly to combined climatic shifts and human predation.',
      },
    ],
    nextPreviewHook: 'On warmer Holocene river valleys where wild barley, rice, and maize stood thick, humans crossed history’s most decisive lifestyle threshold.',
    visualTheme: 'sapiens',
  },
];

export const EVOLUTION_CHAPTERS_MISSING_PART2A: EvolutionChapter[] =
  MISSING_PART2A_SPECS.map(buildEvolutionChapter);
