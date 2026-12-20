import type { TimelineEvent } from '../types';

export const timelineData: TimelineEvent[] = [
  {
    id: 'big-bang',
    timeAgo: '13.8 Billion Years Ago',
    yearsAgoValue: 13800000000,
    title: 'The Big Bang & Rapid Inflation',
    category: 'Cosmic',
    era: 'Primordial Expansion & Planck Epoch',
    redshiftOrConstraint: 't ≈ 0 → 10⁻³² s | ΛCDM Standard Model',
    description:
      'The universe expanded exponentially from an extremely hot, dense state. Cosmic inflation theory was proposed to resolve the flatness and horizon problems of the standard Big Bang model while stretching microscopic quantum fluctuations into a nearly scale-invariant spectrum of primordial density perturbations that later seeded every galaxy cluster.',
    milestones: [
      't ~ 10⁻³⁶ to 10⁻³² s: Exponential cosmic inflation multiplies spatial scale by at least ~e⁶⁰.',
      'Reheating converts inflaton field energy into a thermal quark–gluon plasma and fundamental bosons.',
      'Minutes ~3–20 (Big Bang Nucleosynthesis): Protons and neutrons fuse into ~75% hydrogen-1, ~25% helium-4, and trace deuterium and lithium-7 by mass.',
    ],
    keyEvidence:
      'Hubble–Lemaître cosmic expansion kinematics, primordial light-element abundances (D/H, ⁴He), and near-Gaussian adiabatic fluctuations measured by Planck.',
    significance:
      'Established spacetime expansion, all fundamental physical interactions, primordial hydrogen–helium chemistry, and the density seeds of cosmic structure.',
    image: '/images/evolution/ch01-cosmic-inflation.jpg',
    status: 'Theory',
    sources: [
      { name: 'NASA', url: 'https://map.gsfc.nasa.gov/universe/bb_theory.html' },
      { name: 'ESA', url: 'https://www.esa.int/Planck' },
    ],
  },
  {
    id: 'cmb-recombination',
    timeAgo: '13.799 Billion Years Ago (~380,000 yrs post-Bang)',
    yearsAgoValue: 13799000000,
    title: 'Recombination & Cosmic Microwave Background',
    category: 'Cosmic',
    era: 'Surface of Last Scattering',
    redshiftOrConstraint: 'z ≈ 1,090 | T ≈ 3,000 K → 2.7255 K Today',
    description:
      'As cosmic expansion cooled the primordial plasma to roughly 3,000 K, hydrogen and helium nuclei stably captured free electrons to form neutral atoms. Rather than being an instantaneous "flash," recombination unfolded over tens of thousands of years until photon scattering ceased and light began streaming freely across the cosmos as the Cosmic Microwave Background (CMB).',
    milestones: [
      'Doubly and singly ionized helium recombines first at earlier, hotter epochs (z ~ 6,000 and ~2,000).',
      'Hydrogen recombination peaks around ~380,000 years post-Big Bang (z ≈ 1,090), dropping free electron opacity dramatically.',
      'Over 13.8 billion years of expansion stretches this relic 3,000 K radiation by >1,000× into a uniform 2.7255 K microwave bath.',
    ],
    keyEvidence:
      'Full-sky temperature & polarization anisotropy power spectra mapped to microkelvin precision by COBE, WMAP, and ESA Planck (acoustic peaks fixing cosmic age at 13.797 ± 0.023 Gyr).',
    significance:
      'Provides the oldest direct electromagnetic image of the early universe and anchors modern precision cosmology.',
    image: '/images/evolution/ch06-wmap-cmb.png',
    status: 'Measured',
    sources: [
      { name: 'ESA', url: 'https://www.esa.int/Planck' },
      { name: 'NASA', url: 'https://science.nasa.gov/universe/cosmic-microwave-background/' },
    ],
  },
  {
    id: 'first-stars',
    timeAgo: '~13.6 Billion Years Ago (~200–300 Myr post-Bang)',
    yearsAgoValue: 13600000000,
    title: 'Cosmic Dawn & Population III Stars',
    category: 'Stellar',
    era: 'End of the Cosmic Dark Ages',
    redshiftOrConstraint: 'z ≈ 20–30 | Zero-Metallicity Stellar Halos',
    description:
      'Inside minihalos of dark matter (~10⁵–10⁶ solar masses), pristine hydrogen and molecular hydrogen gas cooled slowly and collapsed into the first generation of metal-free Population III stars. Likely reaching tens to hundreds of solar masses, these short-lived giants burned furiously at ultraviolet wavelengths, carving early ionized bubbles into the neutral intergalactic medium.',
    milestones: [
      'Dark Ages end as primordial molecular H₂ cooling enables gravitational collapse inside dense dark matter minihalos.',
      'Massive metal-free (Pop III) stars ignite core fusion at redshift z ≈ 20–30.',
      'Core-collapse and pair-instability supernovae seed surrounding gas with the universe’s earliest carbon, oxygen, silicon, and iron.',
    ],
    keyEvidence:
      'Hydrodynamic cosmological simulations paired with indirect chemical fingerprints in ultra-metal-poor halo stars (e.g., HE 1327-2326) and early JWST UV spectroscopy.',
    significance:
      'Transformed cosmic chemistry from pure hydrogen/helium into the heavy elements required for rocky planets and life, while triggering cosmic reionization.',
    image: '/images/evolution/ch11-pop3-cosmic-dawn.jpg',
    status: 'Modelled',
    sources: [
      { name: 'NASA', url: 'https://webbtelescope.org/' },
      { name: 'NASA', url: 'https://science.nasa.gov/universe/stars/' },
    ],
  },
  {
    id: 'first-galaxies',
    timeAgo: '~13.3 Billion Years Ago (~500–600 Myr post-Bang)',
    yearsAgoValue: 13300000000,
    title: 'First Proto-Galaxies Form',
    category: 'Stellar',
    era: 'Hierarchical Galaxy Assembly & Reionization',
    redshiftOrConstraint: 'z ≈ 2–20 | Halos ~10⁶–10⁹ Solar Masses',
    description:
      'Gravity condensed cooling gas inside dark matter halos (~10⁶+ solar masses) to build the first gravitationally bound star-forming precursors—proto-galaxies. Rather than a single instantaneous event, early galaxy formation unfolded continuously via hierarchical merging across cosmic ages spanning hundreds of millions to several billion years (peak cosmic star formation spanning redshift z ≈ 2–20).',
    milestones: [
      '~200–600 Myr post-Big Bang (z ~ 8–15+): Compact clumpy proto-galactic dwarfs assemble inside filamentary dark matter intersections.',
      'Recent JWST surveys (JADES, CEERS) spectroscopically confirm luminous early galaxies already shining just ~290–400 Myr after the Big Bang.',
      'Ongoing hierarchical mergers gradually transition chaotic turbulent clumps into rotating disks and massive elliptical hosts toward z ≈ 2.',
    ],
    keyEvidence:
      'Hubble Ultra Deep Field and JWST NIRCam/NIRSpec deep-field spectroscopy tracking Lyman-break galaxies out past z ≈ 14.',
    significance:
      'Converted isolated star clusters into self-regulating galactic ecosystems capable of retaining heavy elements across generations.',
    image: '/images/evolution/ch12-first-galaxies-cosmic-structure.jpg',
    status: 'Observed',
    sources: [
      { name: 'NASA', url: 'https://webbtelescope.org/' },
      { name: 'ESA', url: 'https://esawebb.org/' },
    ],
  },
  {
    id: 'milky-way-formation',
    timeAgo: '~13.4B → ~10B → ~6 Billion Years Ago',
    yearsAgoValue: 13400000000,
    title: 'Milky Way Galaxy Assembly (Multi-Stage Process)',
    category: 'Stellar',
    era: 'Three-Stage Galactic Disk & Halo Assembly',
    redshiftOrConstraint: 'Gaia DR3 | z ≈ 2 GSE Merger (~9.5–10.2 Gyr Ago)',
    description:
      'Precision astrometry and spectroscopy from ESA’s Gaia mission demonstrate that the Milky Way was not born in a single collapse, but assembled over billions of years through a three-stage hierarchy: a disordered early proto-galactic halo starting ~13.4 billion years ago, intense thick-disk star formation culminating around the Gaia-Sausage-Enceladus (GSE) dwarf-galaxy merger (~9.5–10.2 billion years ago), and the calm settling of the modern thin disk between ~10 and 6 billion years ago.',
    milestones: [
      '~13.4 billion years ago: Earliest metal-poor halo stellar populations begin forming within disordered proto-Milky Way fragments (half assembled by ~12.3 Gyr ago).',
      '~12–9 billion years ago: Rapid metallicity enrichment builds the kinematically hot, high-[α/Fe] thick stellar disk, peaking near ~9 Gyr ago.',
      '~9.5–10.2 billion years ago (redshift z ≈ 2): Major Gaia-Sausage-Enceladus (GSE) accretion heats existing inner stars into halo kinematics and injects fresh gas and angular momentum.',
      '~8–6 billion years ago: The kinematically cold, low-[α/Fe] thin disk settles smoothly, sustaining steady star formation that later birthed our Sun.',
    ],
    keyEvidence:
      'ESA Gaia DR3 6D phase-space positions/velocities combined with APOGEE and LAMOST chemical abundance ([α/Fe] vs [Fe/H]) stellar age maps.',
    significance:
      'Explains how our spiral galaxy grew through cosmic mergers into the barred spiral structure that now hosts Earth.',
    image: '/images/evolution/ch18-milky-way-barred-spiral.jpg',
    status: 'Observed',
    sources: [
      { name: 'ESA', url: 'https://www.esa.int/Gaia' },
      { name: 'NASA', url: 'https://science.nasa.gov/universe/galaxies/' },
    ],
  },
  {
    id: 'solar-system-birth',
    timeAgo: '4.5685 Billion Years Ago',
    yearsAgoValue: 4568500000,
    title: 'Birth of the Solar System & Sun',
    category: 'Planetary',
    era: 'Solar Nebula & Protoplanetary Disk',
    redshiftOrConstraint: '4.5685 ± 0.0005 Gyr (CAI Radioisotope Clock)',
    description:
      'A cold interstellar molecular cloud collapsed gravitationally—possibly compressed by shockwaves from a nearby supernova explosion roughly 20–30 parsecs away (~0.94 million years prior to first solids). Matter funneled inward to ignite our G-type Sun 4.5685 ± 0.0005 billion years ago, while conservation of angular momentum flattened leftover gas and dust into a rotating protoplanetary accretion disk.',
    milestones: [
      't₀ = 4.5685 ± 0.0005 Gyr: Refractory Calcium–Aluminum-rich Inclusions (CAIs) condense in the scorching inner solar nebula.',
      '~1–3 Myr: Dust grains coagulate into kilometer-scale planetesimals; gas giants Jupiter and Saturn accrete massive H₂/He envelopes before disk gas dissipates.',
      'Extinct short-lived radionuclides (²⁶Al, ⁶⁰Fe) inside meteorites trace nearby massive-star supernova injection.',
    ],
    keyEvidence:
      'High-precision Uranium–Lead (²⁰⁷Pb–²⁰⁶Pb) radiometric dating of primitive carbonaceous chondrite meteorite CAIs.',
    significance:
      'Anchor point t₀ of Solar System chronology, establishing the orbits and chemical budgets of all eight planets.',
    image: '/images/evolution/era03-sun-sdo.jpg',
    status: 'Measured',
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/solar-system/' },
      { name: 'USGS', url: 'https://pubs.usgs.gov/gip/geotime/age.html' },
    ],
  },
  {
    id: 'earth-moon-formation',
    timeAgo: '4.50 Billion Years Ago',
    yearsAgoValue: 4500000000,
    title: 'Earth and Moon Basically Form',
    category: 'Planetary',
    era: 'Planetary Accretion & Giant Impact',
    redshiftOrConstraint: '40–90 Myr Post-Solar System (Hf–W & I–Xe Clocks)',
    description:
      'During the final chaotic stage of terrestrial planet accretion, a Mars-sized protoplanet (Theia) struck proto-Earth in an oblique giant impact. Hafnium–tungsten (Hf–W) isotope systematics constrain Moon formation to no earlier than ~40 million years after solar system birth, while iodine–xenon (I–Xe) clocks set the upper bound near ~90 million years—establishing the Earth–Moon system firmly around 4.50 billion years ago.',
    milestones: [
      'First ~40 Myr post-CAIs: Proto-Earth grows through hierarchical embryo collisions and differentiates a dense iron–nickel core.',
      '~40–60 Myr (~4.50 Gyr ago): Giant impact vaporizes outer silicate mantles into an orbiting circumterrestrial synestia/debris disk that rapidly accretes the Moon.',
      'Rapid lunar orbital migration stabilizes Earth’s 23.4° axial obliquity and drives strong ocean tidal cycles.',
    ],
    keyEvidence:
      'Oxygen-isotope parity between Apollo lunar samples and Earth’s mantle, plus Hf–W core differentiation and I–Xe volatile retention radiometric bounds.',
    significance:
      'Created Earth’s final planetary mass, moon-driven tidal mixing, and long-term axial climate stability essential for surface habitability.',
    image: '/images/evolution/ch24-moon-giant-impact.jpg',
    status: 'Measured',
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/moon/' },
      { name: 'Peer-Reviewed Literature', url: 'https://www.nature.com/' },
    ],
  },
  {
    id: 'life-origin',
    timeAgo: '~4.4–3.5 Billion Years Ago',
    yearsAgoValue: 3800000000,
    title: 'Origin of Life on Earth',
    category: 'Biological',
    era: 'Hadean Oceans to Archean Biosphere',
    redshiftOrConstraint: 'Water ~4.4 Gyr → LUCA ~4.2 Gyr → Fossils ~3.5 Gyr',
    description:
      'As Earth’s crust cooled and condensed liquid water oceans by ~4.4 billion years ago, prebiotic chemistry near hydrothermal vents and sunlit tidal pools assembled RNA-like polymers, lipid membranes, and metabolic cycles. Molecular-clock reconstructions place LUCA (the Last Universal Common Ancestor of all living cells) near ~4.2 billion years ago, culminating in unmistakable fossilized microbial stromatolites by ~3.5 billion years ago.',
    milestones: [
      '~4.4 billion years ago: Jack Hills detrital zircon oxygen isotopes confirm stable liquid water oceans on Earth—opening the window for abiogenesis.',
      '~4.2 billion years ago: Cross-genomic molecular clock estimates place the Last Universal Common Ancestor (LUCA), an anaerobic chemotrophic cell with ATP synthase and genetic translation.',
      '~4.1 billion years ago: Light ¹²C-enriched graphite inclusions inside Hadean zircons suggest possible (actively debated) cryptic carbon-cycle biosignatures.',
      '~3.83–3.7 billion years ago: Robust isotopic carbon fractionation preserved in Eoarchean metamorphosed sedimentary rocks (Isua, Greenland).',
      '~3.5 billion years ago: Oldest widely uncontested cellular body fossils and layered microbial stromatolite reefs (Strelley Pool / Dresser Formation, Australia).',
    ],
    keyEvidence:
      'δ¹³C organic carbon ratios in Eoarchean rocks, Jack Hills Hadean zircon δ¹⁸O water signatures, Strelley Pool stromatolites, and relaxed-clock phylogenomics.',
    significance:
      'Marked the transition from sterile planetary geochemistry to Darwinian genetic inheritance—leading later to oxygenic photosynthesis and complex eukaryotes.',
    image: '/images/evolution/ch35-stromatolites.jpg',
    status: 'Measured',
    sources: [
      { name: 'Peer-Reviewed Literature', url: 'https://www.nature.com/' },
      { name: 'NASA', url: 'https://astrobiology.nasa.gov/' },
    ],
  },
  {
    id: 'cambrian-explosion',
    timeAgo: '~540–530 Million Years Ago',
    yearsAgoValue: 535000000,
    title: 'Cambrian Explosion',
    category: 'Biological',
    era: 'Paleozoic Phanerozoic Radiation',
    redshiftOrConstraint: '542–488 MYA Span (Peak ~530 MYA)',
    description:
      'Following rising marine oxygen levels and evolution of genetic body-plan toolkits (Hox genes), the Cambrian period (~542–488 million years ago, peaking rapidly around ~530 million years ago) witnessed the fastest burst of complex animal body plans in Earth history. Nearly every major modern animal phylum—from arthropods and mollusks to echinoderms, segmented worms, and early chordates—appeared in the fossil record.',
    milestones: [
      '~541–535 MYA: Mineralized shells, burrows, and predatory mouthparts proliferate rapidly across shallow sunlit continental shelves.',
      '~530–508 MYA (Chengjiang & Burgess Shale Lagerstätten): Compound eyes, jointed limbs, articulated spines (early chordates like Pikaia), and apex predators (Anomalocaris) diversify ecologically.',
      'Arms-race feedback between vision, armor, and burrowing permanently restructures marine food webs.',
    ],
    keyEvidence:
      'Exceptional soft-body fossil assemblages in the Chengjiang (~518 MYA) and Burgess Shale (~508 MYA) deposits paired with U–Pb volcanic ash bed dating.',
    significance:
      'Constructed the anatomical foundations of almost every modern animal phylum—including the earliest chordate ancestors of vertebrates.',
    image: '/images/evolution/ch44-cambrian-explosion-animal-diversity.jpg',
    status: 'Observed',
    sources: [
      { name: 'Scientific Institution', url: 'https://naturalhistory.si.edu/' },
      { name: 'USGS', url: 'https://pubs.usgs.gov/gip/geotime/age.html' },
    ],
  },
  {
    id: 'homo-sapiens-appears',
    timeAgo: '~300,000 Years Ago',
    yearsAgoValue: 315000,
    title: 'Homo sapiens Appears',
    category: 'Biological',
    era: 'Human Evolution & Global Dispersal',
    redshiftOrConstraint: '≥300–315 KYA Africa · Global Spread ~70–50 KYA',
    description:
      'Anatomically modern humans (Homo sapiens) emerged across the African continent at least 300,000 years ago, with thermoluminescence-dated hominin skulls from Jebel Irhoud in Morocco extending early pan-African H. sapiens ancestry back to roughly 315,000 years ago. Major permanent expansions out of Africa ~70,000–50,000 years ago ultimately peopled Eurasia, Sahul, and the Americas.',
    milestones: [
      '~315,000 years ago (Jebel Irhoud, Morocco): Early Homo sapiens combine modern facial anatomy with transitional elongated braincases and Middle Stone Age tools.',
      '~200,000–160,000 years ago (Omo Kibish & Herto, Ethiopia): Fully globular modern cranial vaults consolidate in East Africa.',
      '~70,000–50,000 years ago: Primary Out-of-Africa dispersals carry symbolic language, art, maritime crossings, and cumulative culture worldwide.',
    ],
    keyEvidence:
      'Uranium-series & thermoluminescence dating of Jebel Irhoud and Omo I fossils combined with comparative modern & ancient human genomics.',
    significance:
      'Birthed self-reflective scientific curiosity—turning starlight, fossilized rock, and telescope spectra into our shared understanding of the cosmos.',
    image: '/images/evolution/ch67-homo-sapiens-emergence.jpg',
    status: 'Measured',
    sources: [
      { name: 'Scientific Institution', url: 'https://humanorigins.si.edu/' },
      { name: 'Peer-Reviewed Literature', url: 'https://www.nature.com/' },
    ],
  },
  {
    id: 'sputnik-1',
    timeAgo: '1957',
    yearsAgoValue: 69,
    title: 'Sputnik 1',
    category: 'Human Spaceflight',
    era: 'Dawn of the Space Age',
    redshiftOrConstraint: '4 October 1957 | First Artificial Earth Satellite',
    description:
      'Launched into elliptical low Earth orbit on 4 October 1957 aboard an R-7 Semyorka rocket, the 83.6-kg polished metal sphere Sputnik 1 became humanity’s first artificial satellite. Its twin VHF radio transmitters broadcast steady 20.005 and 40.002 MHz pulses detectable worldwide, revealing upper-atmospheric drag densities and ionospheric radio propagation.',
    milestones: [
      'Completes one ~96-minute orbit per revolution at ~29,000 km/h across a 215 × 939 km elliptical path.',
      'Operates radio beacons for 21 days before battery exhaustion and re-enters Earth’s atmosphere on 4 January 1958 after 1,440 orbits.',
    ],
    keyEvidence:
      'Worldwide optical telescope tracking and Doppler telemetry logs from radio observatories across every continent.',
    significance:
      'Inaugurated orbital spaceflight, satellite telecommunications, planetary Earth observation, and humanity’s direct exploration of the Solar System.',
    image: '/images/evolution/ch91-apollo-earthrise.jpg',
    status: 'Observed',
    sources: [
      { name: 'NASA', url: 'https://history.nasa.gov/sputnik/' },
    ],
  },
  {
    id: 'hubble-telescope',
    timeAgo: '1990',
    yearsAgoValue: 36,
    title: 'Hubble Space Telescope',
    category: 'Human Spaceflight',
    era: 'Space Observatory Cosmology Revolution',
    redshiftOrConstraint: 'Launched 24 April 1990 | LEO 2.4-m Optical/UV Telescope',
    description:
      'Deployed into low Earth orbit by Space Shuttle Discovery in April 1990, the Hubble Space Telescope lifted human vision completely above Earth’s blurring turbulent atmosphere. Across five Space Shuttle servicing missions and more than three decades of continuous science, Hubble pinned down the cosmic expansion rate, imaged exoplanet atmospheres, confirmed supermassive black holes, and photographed galaxies over 13 billion light-years away.',
    milestones: [
      '1995 Hubble Deep Field: Ten-day exposure of a tiny dark patch of sky reveals ~3,000 distant galaxies.',
      'Hubble Key Project & Type Ia supernovae observations refine H₀ and confirm accelerating cosmic expansion driven by dark energy.',
      '1.6+ million scientific observations compiled in >20,000 peer-reviewed publications.',
    ],
    keyEvidence:
      'Calibrated optical/UV/near-IR imaging and spectroscopy archived openly at STScI’s Mikulski Archive for Space Telescopes.',
    significance:
      'Reshaped observational astrophysics and established precision measurements across galactic, stellar, and cosmological scales.',
    image: '/images/evolution/ch10-hubble-deep-field.jpg',
    status: 'Observed',
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/mission/hubble/' },
      { name: 'ESA', url: 'https://esahubble.org/' },
    ],
  },
  {
    id: 'jwst-observatory',
    timeAgo: '2021 – Present',
    yearsAgoValue: 5,
    title: 'James Webb Space Telescope',
    category: 'Human Spaceflight',
    era: 'Infrared Frontier (z ≈ 14+ Cosmic Dawn)',
    redshiftOrConstraint: 'Launched 25 Dec 2021 | L2 Orbit | Redshift z ≈ 14+',
    description:
      'Orbiting the Sun–Earth L2 Lagrange point ~1.5 million kilometers from Earth with a segmented 6.5-meter gold-coated beryllium mirror, the James Webb Space Telescope (JWST) observes deep infrared light stretched by cosmic expansion. Webb has already pushed direct spectroscopic galaxy confirmation past redshift z ≈ 14 (<300 million years after the Big Bang) while resolving exoplanet water/CO₂ spectra and peering straight inside dusty stellar nurseries.',
    milestones: [
      '25 December 2021: Ariane 5 precision injection from Kourou delivers decades of onboard stationkeeping fuel lifetime at Sun–Earth L2.',
      'July 2022 First Deep Field & Carina Cliffs reveal previously obscured infant star clusters and lensed early galaxies.',
      '2024 JADES-GS-z14-0 NIRSpec spectrum confirms a bright galaxy just ~290 million years after the Big Bang (z = 14.32).',
    ],
    keyEvidence:
      'Cryogenic NIRCam, NIRSpec, and MIRI infrared spectra archived jointly by NASA, ESA, and CSA.',
    significance:
      'Directly connects humanity’s engineering frontier with Cosmic Dawn, completing our 13.8-billion-year observational loop.',
    image: '/images/evolution/ch94-hubble-james-webb-deepest-views-universe.jpg',
    status: 'Observed',
    sources: [
      { name: 'NASA', url: 'https://science.nasa.gov/mission/webb/' },
      { name: 'ESA', url: 'https://esawebb.org/' },
    ],
  },
];
