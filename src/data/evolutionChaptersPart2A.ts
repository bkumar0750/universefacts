import type { EvolutionChapter } from '../types/evolution';

export const EVOLUTION_CHAPTERS_PART2A: EvolutionChapter[] = [
  {
    id: 'ch-11-population-iii-stars',
    slug: 'population-iii-stars-cosmic-dawn',
    eraId: 'era-02-stars-galaxies',
    chapterNumber: 11,
    sortOrder: 11,
    title: 'Population III Stars & Cosmic Dawn',
    subtitle: 'Massive, short-lived metal-free giants that forged the first heavy elements and lit the epoch of reionization',
    shortDescription:
      'Discover why ~150 K H₂ cooling birthed 50–300+ M☉ Population III giants, how reionization finished ~1.1 Gyr post-Big Bang, and why CR7, Capotauro, and 2026 JWST findings narrow their window.',
    timePeriod: '~150 – 500 Million Years After Big Bang',
    heroImage: '/images/evolution/ch11-pop3-cosmic-dawn.jpg',
    heroImageAlt: 'Educational illustration of massive blue-white first Population III stars ionizing dark hydrogen pillars',
    heroImageCredit: 'UniverseFacts Scientific Illustration (Generated Educational Reconstruction)',
    heroImageSourceUrl: 'https://webbtelescope.org/contents/articles/cosmic-dawn',
    heroImageLicense: 'UniverseFacts Educational Plate',
    heroImageType: 'educational-illustration',
    introduction:
      'Core Conclusion: The first stars were unlike the stars shining today. Formed from pristine hydrogen and helium with zero heavy elements to cool clouds efficiently, gravity assembled colossal masses—forging giant stars 50 to hundreds of solar masses wide that burned fiercely and died in a few million years. Their ultraviolet light initiated Cosmic Dawn and cosmic reionization. Yet no individual Population III star has ever been directly confirmed, and JWST findings show galaxies already dispersing heavy metals just 500 million years after the Big Bang—suggesting truly pristine gas vanished quickly.',
    estimatedReadMinutes: 9,
    blocks: [
      {
        id: 'b-11-h1',
        type: 'heading',
        sortOrder: 1,
        heading: '11.1 Why the First Stars Were Giants',
        headingLevel: 2,
      },
      {
        id: 'b-11-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'To collapse into a star, gas must radiate heat faster than compression builds pressure. Today, carbon, oxygen, and silicate dust cool clouds down to ~10 K so small stars like our Sun condense easily. With zero heavy elements, primordial clouds relied solely on molecular hydrogen (H₂), stalling cooling near ~150 K—forcing gravity to gather huge Jeans masses and birthing simulated giants of 50 to 300 solar masses (or even hundreds to ~1,000 M☉).',
      },
      {
        id: 'b-11-f1',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'Lacked the Chemistry to Make Small Stars',
        factDetail:
          'Population III stars became cosmic giants not because nature preferred giant stars, but because pristine hydrogen and helium lacked the heavy-element chemistry needed to fragment down into tiny Sun-like stars.',
      },
      {
        id: 'b-11-h2',
        type: 'heading',
        sortOrder: 4,
        heading: '11.2 Life and Death of the First Stars',
        headingLevel: 2,
      },
      {
        id: 'b-11-p2',
        type: 'paragraph',
        sortOrder: 5,
        text: 'Consuming nuclear fuel at extraordinary luminosity, Population III giants lived only a few million years (versus our Sun’s 4.6 billion years burned and ~5 billion ahead). Massive stars ended either as core-collapse supernovae leaving early black holes or—for ultra-massive giants—as pair-instability supernovae so violent they leave zero remnant behind, scattering freshly fused carbon, oxygen, and iron across space.',
      },
      {
        id: 'b-11-f2',
        type: 'fact',
        sortOrder: 6,
        factTitle: 'Forged the First Batch of Heavy Elements',
        factDetail:
          'Every atom heavier than helium in your body was fused inside stars—and Population III giants forged and scattered the universe’s very first batch.',
      },
      {
        id: 'b-11-h3',
        type: 'heading',
        sortOrder: 7,
        heading: '11.3 Cosmic Dawn: The Universe Lights Up',
        headingLevel: 2,
      },
      {
        id: 'b-11-p3',
        type: 'paragraph',
        sortOrder: 8,
        text: 'Roughly 100–200 million years after the Big Bang, Population III ignition ended the Dark Ages and inaugurated Cosmic Dawn. Harsh ultraviolet light carved expanding ionized bubbles out of surrounding neutral hydrogen; those patchy bubbles gradually overlapped as galaxies grew—with recent measurements using 67 high-redshift quasars indicating cosmic reionization finished ~1.1 billion years post-Big Bang (~200 Myr later than older estimates).',
      },
      {
        id: 'b-11-f3',
        type: 'fact',
        sortOrder: 9,
        factTitle: 'A Patchy Transformation Lasting Hundreds of Millions of Years',
        factDetail:
          'Cosmic Dawn was no single instant: ionizing ultraviolet bubbles around clustered sources expanded and merged across hundreds of millions of years until reionization finished around ~1.1 billion years after the Big Bang.',
      },
      {
        id: 'b-11-h4',
        type: 'heading',
        sortOrder: 10,
        heading: '11.4 The Search for Population III Stars: No Direct Detection',
        headingLevel: 2,
      },
      {
        id: 'b-11-img',
        type: 'image',
        sortOrder: 11,
        imageUrl: '/images/evolution/ch11-pop3-cosmic-dawn.jpg',
        imageAlt: 'Educational illustration of massive blue-white first Population III stars ionizing dark hydrogen pillars',
        imageCaption:
          'Educational reconstruction of pristine blue-white Population III giants blasting ionized ultraviolet cavities into surrounding Dark Ages hydrogen.',
        imageCredit: 'UniverseFacts Scientific Illustration',
        imageSourceUrl: 'https://webbtelescope.org/contents/articles/cosmic-dawn',
        imageLicense: 'UniverseFacts Educational Plate',
        mediaType: 'educational-illustration',
      },
      {
        id: 'b-11-p4',
        type: 'paragraph',
        sortOrder: 12,
        text: 'Individual Population III stars sit too faint and distant to observe directly, with UV light stretched deep into the infrared (JWST already detects luminous galaxies like JADES-GS-z14-0 at z ≈ 14.32). The famous candidate galaxy CR7 (Cosmos Redshift 7, ~800 Myr post-Big Bang, reported in 2021) displayed strong helium lines without metals, yet follow-ups revealed mixed normal/candidate sub-regions. Meanwhile, 2026 JWST findings show early galaxies dispersing carbon and oxygen into intergalactic space just 500 Myr after the Big Bang—showing how fast pristine gas vanished.',
      },
      {
        id: 'b-11-f4',
        type: 'fact',
        sortOrder: 13,
        factTitle: 'So Fast at Self-Enrichment Their Cradle Vanished',
        factDetail:
          'The first stars may prove extraordinarily difficult to catch cleanly because they polluted surrounding gas with carbon and oxygen within ~500 million years—eliminating the pristine conditions needed to make more.',
      },
      {
        id: 'b-11-h5',
        type: 'heading',
        sortOrder: 14,
        heading: '11.5 The Pair-Instability Supernova Candidate: Capotauro',
        headingLevel: 2,
      },
      {
        id: 'b-11-p5',
        type: 'paragraph',
        sortOrder: 15,
        text: 'In 2025, JWST spotted an extreme faint red outlier dubbed Capotauro, initially flagged as potentially a galaxy <100 Myr after the Big Bang. A team led by Andrea Ferrara proposed an intriguing alternative: a pair-instability supernova from a primordial ≥250 M☉ Population III star exploding <300 Myr post-Big Bang—matching theoretical light-curve brightness profiles across two available epochs while awaiting a decisive third observation predicted to plunge steeply.',
      },
      {
        id: 'b-11-f5',
        type: 'fact',
        sortOrder: 16,
        factTitle: 'Record-Early Galaxy or First Glimpse of a Dying Pop III Titan?',
        factDetail:
          'Capotauro stands at the frontier of infrared astronomy: either a surprisingly early galaxy or direct supernova light from a ≥250-solar-mass primordial star—with a third JWST epoch set to test the steep pair-instability decline.',
      },
      {
        id: 'b-11-h6',
        type: 'heading',
        sortOrder: 17,
        heading: '11.6 What Population III Stars Mean for Cosmic Evolution',
        headingLevel: 2,
      },
      {
        id: 'b-11-diag-legacy',
        type: 'diagram',
        sortOrder: 18,
        diagram: {
          diagramKind: 'custom-nodes',
          title: 'Four Cosmic Legacies of Population III Stars',
          caption: 'Select each legacy to trace how metal-free giants transformed a dark hydrogen cosmos into a planet-building universe.',
          nodes: [
            { label: 'Chemical Enrichment', metric: 'First C, O & Fe Batch', note: 'Supernovae dispersed the first heavy elements—enabling rocky dust grains and future planets.' },
            { label: 'Reionization', metric: 'Completed ~1.1 Gyr (67 Quasars)', note: 'Hard UV photons stripped neutral hydrogen atoms across space, making intergalactic gas transparent to UV.' },
            { label: 'Radiative & Supernova Feedback', metric: 'Sculpted Next Star Generations', note: 'Shockwaves heated and compressed halos, suppressing minihalos while triggering enriched Pop II starbirth.' },
            { label: 'Black Hole Seeds', metric: 'Early Accretion Cores', note: 'Massive core-collapse remnants seeded rapid black hole growth toward supermassive galactic centers.' },
          ],
        },
      },
      {
        id: 'b-11-f6',
        type: 'fact',
        sortOrder: 19,
        factTitle: 'A One-Time Cosmic Phenomenon',
        factDetail:
          'Population III stars were a one-time generation: once heavy elements polluted pristine gas clouds, later stars cooled efficiently toward ~10 K and formed smaller, long-lived stars like our Sun.',
      },
      {
        id: 'b-11-cmp',
        type: 'comparison',
        sortOrder: 20,
        comparisonTitle: 'Population III Pristine Giants vs. Later Enriched Stars',
        comparisonLeft: {
          label: 'Population III (~150–500 Myr)',
          subtitle: 'Pristine H/He (~150 K H₂ Cooling)',
          metrics: [
            { key: 'Typical Mass & Lifespan', value: '~50–300+ M☉ giants burning fiercely for just a few million years' },
            { key: 'Deaths & Legacy', value: 'Pair-instability (no remnant) or core-collapse BH seeds; seeded first metals' },
          ],
        },
        comparisonRight: {
          label: 'Population II & I (Like Our Sun)',
          subtitle: 'Enriched C/O/Dust (~10 K Cooling)',
          metrics: [
            { key: 'Typical Mass & Lifespan', value: 'Sub-solar to low-mass fragments (~0.1–2 M☉) shining up to ~10 billion+ years' },
            { key: 'Planetary Potential', value: 'Heavy elements build rocky worlds, oceans, and biological chemistry' },
          ],
        },
      },
      {
        id: 'b-11-sci',
        type: 'science',
        sortOrder: 21,
        scienceTitle: 'JWST Cosmic Dawn, 67-Quasar Reionization & Pop III Candidates',
        evidenceLevel: 'mixed',
        scienceBody:
          'JWST confirms mature galaxies within ~290 Myr (JADES-GS-z14-0 at z ≈ 14.32) and early intergalactic carbon/oxygen enrichment by ~500 Myr, while 67-quasar spectra pinpoint reionization finishing around ~1.1 Gyr. Individual Population III stars remain unconfirmed, with CR7 and Andrea Ferrara’s pair-instability Capotauro hypothesis marking active tests.',
      },
      {
        id: 'b-11-f-metal',
        type: 'fact',
        sortOrder: 22,
        factTitle: 'Why Astronomers Call Oxygen & Carbon "Metals"',
        factDetail:
          'Unlike chemistry, astrophysicists call every element heavier than helium a "metal"—and JWST’s huge gold-coated segmented infrared mirror detects redshifted UV starlight stretched >14× by cosmic expansion.',
      },
      {
        id: 'b-11-summary',
        type: 'fact',
        sortOrder: 23,
        factTitle: 'One-Sentence Summary',
        factDetail:
          'The first stars were giant, short-lived, metal-free furnaces that ignited in the dark, ionized the universe, and forged the first heavy elements—but they enriched their surroundings so quickly that the pristine conditions of their birth vanished, leaving only indirect traces and a few tantalizing candidates.',
      },
      {
        id: 'b-11-quote',
        type: 'quote',
        sortOrder: 24,
        quoteText:
          'They burned out in a cosmic blink of a few million years—yet those vanished giants broke open the Periodic Table and flooded the dark universe with its first dawn.',
        quoteAttribution: 'Population III & JWST Cosmic Dawn Synthesis',
      },
    ],
    timeline: [
      {
        timeLabel: '~100–200 Myr',
        title: 'First Stars Ignite (Pop III)',
        detail: 'Massive metal-free stars (50–300+ M☉) ignite inside H₂-cooled halos, ending the Dark Ages.',
      },
      {
        timeLabel: '~150–500 Myr',
        title: 'Cosmic Dawn & Early Enrichment',
        detail: 'UV radiation carves ionized hydrogen bubbles; JADES-GS-z14-0 shines by ~290 Myr and 2026 JWST sees metals dispersed by ~500 Myr.',
      },
      {
        timeLabel: '~1.1 Gyr',
        title: 'Reionization Completes (67-Quasar Measure)',
        detail: 'Ionized bubbles merge across space—~200 million years later than older estimates.',
      },
      {
        timeLabel: '2021 CE',
        title: 'CR7 Candidate (~800 Myr)',
        detail: 'Strong helium emission with no heavy-element lines spotted in sub-regions, suggestive yet inconclusive.',
      },
      {
        timeLabel: '2025–2026 CE',
        title: 'Capotauro & Rapid Metal Dispersal',
        detail: 'Ferrara et al. propose Capotauro as a ≥250 M☉ pair-instability supernova candidate; JWST tracks ~500 Myr metal pollution.',
      },
      {
        timeLabel: 'Present',
        title: 'No Direct Pop III Detection Yet',
        detail: 'Individual metal-free stars remain unobserved directly as JWST searches deeper gravitational lensing fields.',
      },
    ],
    discoveries: [
      {
        title: 'Spectroscopic Distance Record: JADES-GS-z14-0 & 2026 Early Metals',
        dateOrYear: '2024–2026',
        detail: 'JWST confirmed luminous galaxies ~290 Myr post-Big Bang and carbon/oxygen dispersal into intergalactic space by ~500 Myr.',
        locationOrMission: 'James Webb Space Telescope (NIRSpec)',
      },
      {
        title: 'Capotauro Pair-Instability Supernova Proposal & 67-Quasar Reionization',
        dateOrYear: '2025',
        detail: 'Andrea Ferrara proposed Capotauro as a ≥250 M☉ Population III pair-instability explosion while 67-quasar spectra timed reionization completion at ~1.1 Gyr.',
        locationOrMission: 'JWST / SNS Pisa / Ground Quasar Surveys',
      },
    ],
    interestingFacts: [
      'Astronomy uses terminology backwards from chemistry: astrophysicists refer to every element heavier than helium—including carbon, nitrogen, and oxygen—as a "metal."',
      'JWST needs giant segmented gold-coated beryllium mirrors sensitive to infrared wavelengths because cosmic expansion has stretched ancient blue UV starlight by over 14-fold.',
      'A pair-instability supernova obliterates a ≥250 M☉ star so completely that not even a neutron star or black hole core survives—scattering every newly fused atom into surrounding gas.',
    ],
    scientificEvidence:
      'JWST NIRSpec deep-field spectra (JADES-GS-z14-0, 2026 early-metal enrichment, Capotauro), CR7 observations, and 67-quasar Gunn–Peterson reionization timing (~1.1 Gyr).',
    evidenceCategory: 'mixed',
    references: [
      {
        id: 'ref-11-jwst',
        title: 'NASA / ESA: Webb Confirms Earliest Known Galaxies in Cosmic Dawn',
        source: 'NASA / STScI',
        url: 'https://science.nasa.gov/missions/webb/',
        year: '2024',
        evidenceType: 'observation',
      },
      {
        id: 'ref-11-webb-dawn',
        title: 'STScI / Webb: Reionization & the First Stars of Cosmic Dawn',
        source: 'Space Telescope Science Institute',
        url: 'https://webbtelescope.org/contents/articles/cosmic-dawn',
        evidenceType: 'synthesis',
      },
    ],
    quiz: [
      {
        id: 'q-11-1',
        question: 'Why were first-generation Population III stars likely far more massive than our Sun on average?',
        options: [
          'Lack of carbon/oxygen coolants kept primordial clouds warmer (~150 K H₂ limit), needing higher mass to trigger gravitational collapse',
          'Gravity was ten times stronger back then',
          'Planets collided with them constantly',
          'Dark energy pushed them together',
        ],
        correctIndex: 0,
        explanation: 'Pure H/He gas relies on inefficient H₂ cooling (~150 K floor vs. ~10 K with metals), causing larger cloud clumps (50–300+ M☉) to collapse together.',
      },
      {
        id: 'q-11-2',
        question: 'In astronomy, what does "metal-poor" mean for early stars?',
        options: ['Low iron armor', 'Containing virtually no elements heavier than helium', 'Formed without hydrogen', 'Completely liquid'],
        correctIndex: 1,
        explanation: 'Astrophysicists call all elements heavier than hydrogen and helium "metals."',
      },
      {
        id: 'q-11-3',
        question: 'Why does JWST inspect Cosmic Dawn galaxies in infrared rather than visible blue light?',
        options: ['Cosmic space expansion stretched their ultraviolet/visible light into long infrared wavelengths', 'Blue photons destroy gold mirrors', 'Galaxies only emit heat before stars ignite', 'Earth’s atmosphere adds infrared to space telescopes'],
        correctIndex: 0,
        explanation: 'High cosmological redshift stretches short-wavelength UV light across the spectrum into near- and mid-infrared.',
      },
    ],
    relatedChapterSlugs: ['cosmic-expansion-acceleration', 'supernovae-and-stardust-elements'],
    nextPreviewHook:
      'When those brief giant stars ran out of nuclear fuel, their violent deaths scattered the very elements needed for rocks, water, and living cells.',
    visualTheme: 'cosmic-dawn',
    seoTitle: 'Chapter 11: Population III Stars & Cosmic Dawn | Evolution of Everything',
    seoDescription: 'How 50–300+ solar-mass metal-free Population III stars launched Cosmic Dawn and reionization—featuring CR7, Capotauro, and JWST metal-dispersal findings.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-14-supernovae-heavy-elements',
    slug: 'supernovae-and-stardust-elements',
    eraId: 'era-02-stars-galaxies',
    chapterNumber: 14,
    sortOrder: 14,
    title: 'Supernovae, Neutron Stars & Cosmic Alchemy',
    subtitle: 'Stellar furnaces and colliding neutron stars forged every element on the periodic table beyond helium',
    shortDescription:
      'Trace how dying stars and neutron-star kilonovae enriched cosmic clouds with carbon, oxygen, iron, gold, and iodine.',
    timePeriod: '~200 Million Years Post-Big Bang – Ongoing',
    heroImage: '/images/evolution/ch14-crab-nebula.jpg',
    heroImageAlt: 'The Crab Nebula supernova remnant expanding into interstellar space',
    heroImageCredit: 'NASA / ESA / J. Hester & A. Loll (Arizona State University)',
    heroImageSourceUrl: 'https://hubblesite.org/',
    heroImageLicense: 'Public Domain (NASA/ESA)',
    heroImageType: 'scientific-photo',
    introduction:
      'Almost every atom heavier than helium inside your skeleton, red blood cells, and smartphone was synthesized long after the Big Bang—cooked inside stellar cores over millions of years or forged in seconds during supernova explosions and neutron-star collisions.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-14-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'From Stellar Fusion Cores to Kilonova Forges',
        headingLevel: 2,
      },
      {
        id: 'b-14-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Massive stars ignite concentric fusion shells—burning hydrogen into helium, then fusing carbon via Fred Hoyle’s resonant triple-alpha process, followed by neon, oxygen, silicon, and ultimately iron. Because fusing iron absorbs energy rather than releasing it, the core collapses catastrophically in milliseconds and rebounds as a core-collapse supernova.',
      },
      {
        id: 'b-14-sci',
        type: 'science',
        sortOrder: 3,
        scienceTitle: 'Gravitational Waves Reveal Gold’s Cosmic Origin (GW170817)',
        evidenceLevel: 'established',
        scienceBody:
          'Fusion inside ordinary stars stops effectively near iron and zinc. Elements far heavier than iron—such as gold, platinum, europium, and uranium—require rapid neutron capture (the r-process). In August 2017, LIGO, Virgo, Fermi, and optical telescopes observed binary neutron-star merger GW170817 directly synthesising heavy r-process lanthanides in its glowing kilonova aftermath.',
      },
    ],
    timeline: [
      { timeLabel: '1957', title: 'B²FH Nucleosynthesis Landmark', detail: 'Burbidge, Burbidge, Fowler, and Hoyle map how stars synthesize periodic-table elements.' },
      { timeLabel: '2017', title: 'Multi-Messenger Kilonova GW170817', detail: 'LIGO/Virgo + global telescopes catch heavy-element synthesis live in colliding neutron stars.' },
    ],
    discoveries: [
      {
        title: 'Detection of GW170817 Binary Neutron-Star Merger',
        dateOrYear: 'August 17, 2017',
        detail: 'First event seen in both gravitational waves and light across electromagnetic telescopes, confirming neutron-star r-process element creation.',
        locationOrMission: 'LIGO / Virgo / NASA Fermi / ESO VLT',
      },
    ],
    interestingFacts: [
      'A core-collapse supernova outshines an entire galaxy of hundreds of billions of stars for weeks while blasting enriched gas across neighboring nebulae.',
      'Roughly half the iron in Earth’s crust came from exploding massive stars, while the other half rained down from white-dwarf Type Ia explosions.',
    ],
    scientificEvidence:
      'X-ray spectroscopy of supernova remnants (Cassiopeia A, Crab Nebula) and optical/IR spectra of kilonova GW170817.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-14-ligo',
        title: 'LIGO / NASA: Neutron Star Merger GW170817 & Origin of Heavy Elements',
        source: 'NASA / Caltech / LIGO',
        url: 'https://www.ligo.caltech.edu/page/gw170817',
        year: '2017',
        evidenceType: 'observation',
      },
    ],
    quiz: [
      {
        id: 'q-14-1',
        question: 'Why does nuclear fusion stop producing net energy once a massive star builds an iron core?',
        options: ['Iron fusion consumes energy instead of releasing it', 'Iron evaporates below 100 K', 'Photons bounce off iron nuclei', 'Hydrogen turns back into neutrons'],
        correctIndex: 0,
        explanation: 'Iron-group nuclei have maximum nuclear binding energy per nucleon; fusing beyond iron is endothermic.',
      },
      {
        id: 'q-14-2',
        question: 'What cosmic catastrophe did GW170817 confirm as a primary forge for gold and platinum?',
        options: ['Binary neutron-star mergers (kilonovae)', 'Comet impacts on asteroids', 'Planetary auroras', 'Red dwarf flares'],
        correctIndex: 0,
        explanation: 'Multi-messenger observations of GW170817 revealed r-process lanthanide synthesis from colliding neutron stars.',
      },
      {
        id: 'q-14-3',
        question: 'Which famous supernova remnant sits inside Taurus and was recorded by astronomers in 1054 CE?',
        options: ['Andromeda', 'The Crab Nebula (M1)', 'Proxima Centauri', 'The Great Red Spot'],
        correctIndex: 1,
        explanation: 'Historical records from 1054 CE document the bright supernova that produced the Crab Nebula and its central pulsar.',
      },
    ],
    relatedChapterSlugs: ['population-iii-stars-cosmic-dawn', 'assembling-the-milky-way'],
    nextPreviewHook:
      'Enriched gas clouds cycled through generations of stars while gravity merged proto-galaxies into spinning spiral pinwheels—including our home Milky Way.',
    visualTheme: 'supernova',
    seoTitle: 'Chapter 14: Supernovae, Neutron Stars & Heavy Elements | Evolution of Everything',
    seoDescription: 'How exploding stars and neutron-star collisions forged carbon, oxygen, iron, and gold.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-18-assembling-the-milky-way',
    slug: 'assembling-the-milky-way',
    eraId: 'era-02-stars-galaxies',
    chapterNumber: 18,
    sortOrder: 18,
    title: 'Assembling the Milky Way',
    subtitle: 'Hierarchical galactic mergers revealed by ancient stellar streams mapped by ESA’s Gaia observatory',
    shortDescription:
      'Follow how small dwarf galaxies merged repeatedly inside a massive dark halo to construct our barred spiral Milky Way.',
    timePeriod: '~13.2 Billion Years Ago – Present',
    heroImage: '/images/evolution/ch18-milky-way-spitzer.jpg',
    heroImageAlt: 'Infrared panorama along the dusty star-forming plane of the Milky Way captured by Spitzer',
    heroImageCredit: 'NASA / JPL-Caltech / GLIMPSE Team',
    heroImageSourceUrl: 'https://science.nasa.gov/galaxies/milky-way/',
    heroImageLicense: 'Public Domain (NASA)',
    heroImageType: 'scientific-photo',
    introduction:
      'Large galaxies did not condense peacefully all at once. Instead, ESA’s Gaia mission—tracking motions and chemistry of nearly two billion stars—has uncovered a rich archaeological record showing the Milky Way grew through dozens of galactic collisions and gravitational mergers.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-18-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Galactic Archaeology & the Gaia-Enceladus Merger',
        headingLevel: 2,
      },
      {
        id: 'b-18-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'When a smaller dwarf galaxy plunges into the Milky Way, tidal forces stretch its stars into long ribbons and mix them through our halo. Yet those adopted stars retain fossil fingerprints—peculiar orbital inclinations and chemical element ratios—allowing astronomers to reconstruct collisions like the Gaia-Enceladus merger roughly 8–11 billion years ago.',
      },
      {
        id: 'b-18-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'Our Cosmic Carousel Around Sagittarius A*',
        factDetail:
          'Orbiting roughly 26,000 light-years from Sagittarius A* (a ~4-million-solar-mass supermassive black hole imaged by the Event Horizon Telescope), our Solar System speeds at ~220–230 km/s—completing one Galactic Year roughly every ~225–250 million years.',
      },
    ],
    timeline: [
      { timeLabel: '~13.2 – 11 BYA', title: 'Thick Disk & Proto-Galactic Core', detail: 'Early dwarf starbursts coalesce into the ancient thick Milky Way core.' },
      { timeLabel: '~10 BYA', title: 'Gaia-Enceladus Dwarf Merger', detail: 'A major collision puffs up our inner stellar halo and supplies fresh gas.' },
      { timeLabel: '~4.5 Billion yrs ahead', title: 'Andromeda–Milky Way Encounter', detail: 'Milky Way and M31 slowly spiral toward a future elliptical-like merger.' },
    ],
    discoveries: [
      {
        title: 'Gaia Stellar Stream Cartography',
        dateOrYear: '2018–2024',
        detail: 'ESA’s Gaia DR2/DR3 pinpointed the ancient Gaia-Enceladus and Kraken merger remnants orbiting through the Milky Way.',
        locationOrMission: 'ESA Gaia Space Telescope',
      },
    ],
    interestingFacts: [
      'When the Milky Way and Andromeda eventually intersect in ~4–5 billion years, inter-stellar distances are so vast that practically zero individual stars will physically collide head-on.',
      'Even today, the Sagittarius Dwarf Galaxy is actively plunging through the Milky Way disk, triggering waves of new star formation.',
    ],
    scientificEvidence:
      'ESA Gaia DR3 astrometry and radial velocities, Event Horizon Telescope imaging of Sagittarius A*.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-18-gaia',
        title: 'ESA Gaia: Uncovering the Merger History of the Milky Way',
        source: 'European Space Agency (ESA)',
        url: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia',
        year: '2024',
        evidenceType: 'observation',
      },
    ],
    quiz: [
      {
        id: 'q-18-1',
        question: 'Which space mission revealed the Milky Way’s ancient collision with Gaia-Enceladus?',
        options: ['Apollo 17', 'ESA Gaia astrometry mission', 'Vikings 1 & 2', 'ISS Earth Camera'],
        correctIndex: 1,
        explanation: 'ESA’s Gaia measured precise 3D positions and velocities for over a billion stars, unveiling fossil merger streams.',
      },
      {
        id: 'q-18-2',
        question: 'Roughly how long is one Solar System orbit ("Galactic Year") around the Milky Way center?',
        options: ['365 days', '~225–250 million years', '~10,000 years', '~13.8 billion years'],
        correctIndex: 1,
        explanation: 'Travelling ~230 km/s at ~26,000 light-years radius takes roughly 225–250 million years per revolution.',
      },
      {
        id: 'q-18-3',
        question: 'What supermassive object anchors the dynamical center of the Milky Way?',
        options: ['Sagittarius A*, a ~4-million-solar-mass black hole', 'A giant iron asteroid', 'Betelgeuse', 'Jupiter'],
        correctIndex: 0,
        explanation: 'Star orbits around Sgr A* and EHT 2022 imaging confirm a ~4 million solar-mass central black hole.',
      },
    ],
    relatedChapterSlugs: ['supernovae-and-stardust-elements', 'birth-of-the-sun-and-solar-system'],
    nextPreviewHook:
      'Somewhere along an outer Orion spiral spur, 4.57 billion years ago, a cold molecular pocket enriched by vanished supernovae began spinning inward.',
    visualTheme: 'galaxy',
    seoTitle: 'Chapter 18: Assembling the Milky Way | Evolution of Everything',
    seoDescription: 'How hierarchical dwarf galaxy collisions built the Milky Way and our Galactic home.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-21-birth-of-the-sun',
    slug: 'birth-of-the-sun-and-solar-system',
    eraId: 'era-03-solar-system',
    chapterNumber: 21,
    sortOrder: 21,
    title: 'Birth of the Sun & Protoplanetary Disk',
    subtitle: 'How angular momentum flattened a collapsing molecular cloud into eight sorted worlds',
    shortDescription:
      'Witness the solar nebula ignite our Sun ~4.57 billion years ago while sorting refractory rock close in and ices past the frost line.',
    timePeriod: '~4.57 – 4.50 Billion Years Ago',
    heroImage: '/images/evolution/ch21-protoplanetary-disk.jpg',
    heroImageAlt: 'Educational illustration of our young proto-Sun surrounded by a protoplanetary disk divided by the frost line',
    heroImageCredit: 'UniverseFacts Scientific Illustration (Generated Educational Reconstruction)',
    heroImageSourceUrl: 'https://science.nasa.gov/sun/',
    heroImageLicense: 'UniverseFacts Educational Plate',
    heroImageType: 'educational-illustration',
    introduction:
      'Around 4.57 billion years ago—pinpointed precisely by radioactive isotopes inside the oldest meteorite inclusions—a dense molecular cloud core collapsed. Conservation of angular momentum flattened most of the leftover gas and stardust into a spinning protoplanetary disk around our newly ignited Sun.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-21-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'The Frost Line Divide: Rocky Inner Worlds vs. Gas Giants',
        headingLevel: 2,
      },
      {
        id: 'b-21-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Near the hot young Sun, volatile water and methane could not freeze, leaving only high-melting silicates and iron grains to stick together into Mercury, Venus, Earth, and Mars. Beyond the frost line (today’s outer Asteroid Belt), abundant water ice tripled solid mass—allowing Jupiter and Saturn to grow massive cores fast enough to capture thick hydrogen envelopes before solar winds cleared the disk.',
      },
      {
        id: 'b-21-diag',
        type: 'diagram',
        sortOrder: 3,
        diagram: {
          diagramKind: 'solar-accretion',
          title: 'Thermal Sorting in the Proto-Solar Nebula',
          caption: 'Distance from the young Sun dictated chemical condensation temperatures.',
          nodes: [
            { label: 'Proto-Sun Core', metric: '~4.568 BYA CAIs', note: '99.86% of total Solar System mass' },
            { label: 'Inner Terrestrial Zone', metric: '< ~3 AU (Silicates/Iron)', note: 'High temperature allows metals/rock; ices vaporize' },
            { label: 'Cosmic Frost Line', metric: '~2.7–3.5 AU', note: 'Water freezes solid, fueling giant-planet cores' },
            { label: 'Outer Gas & Ice Giants', metric: '5–30 AU (H, He, Ices)', note: 'Jupiter/Saturn/Uranus/Neptune + Kuiper comets' },
          ],
        },
      },
    ],
    timeline: [
      { timeLabel: '~4.568 BYA', title: 'Oldest Solids Condense (CAIs)', detail: 'Calcium-aluminum inclusions preserve precise uranium-lead formation ages.' },
      { timeLabel: '~4.55 BYA', title: 'Jupiter Captures Gas Envelope', detail: 'Early giant core sculpts orbital resonances across the inner solar system.' },
    ],
    discoveries: [
      {
        title: 'ALMA Protoplanetary Disk Ring Observations',
        dateOrYear: '2014–Present',
        detail: 'HL Tau and DSHARP radio images confirmed concentric dust gaps carved by forming young planets around nearby stars.',
        locationOrMission: 'ALMA (Atacama Desert, Chile)',
      },
    ],
    interestingFacts: [
      'Even after forming all eight planets, moons, asteroids, and comets, our Sun still holds ~99.86% of the Solar System’s entire mass.',
      'OSIRIS-REx and Hayabusa2 returned pristine samples from asteroids Bennu and Ryugu—time capsules carrying amino acids and hydrated minerals predating Earth’s crust.',
    ],
    scientificEvidence:
      'Pb-Pb radiometric dating of chondrite meteorite CAIs and ALMA disk continuum imaging.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-21-solar',
        title: 'NASA Science: Our Solar System & Protoplanetary Disk Formation',
        source: 'NASA Planetary Science',
        url: 'https://science.nasa.gov/solar-system/formation/',
        evidenceType: 'synthesis',
      },
    ],
    quiz: [
      {
        id: 'q-21-1',
        question: 'How old are the oldest solid mineral inclusions in Solar System meteorites?',
        options: ['~10,000 years', '~4.568 billion years', '~66 million years', '~13.8 billion years'],
        correctIndex: 1,
        explanation: 'Calcium-aluminum-rich inclusions (CAIs) date to ~4.568 BYA via precision U-Pb radiometric dating.',
      },
      {
        id: 'q-21-2',
        question: 'Why did rocky terrestrial planets form closer to the Sun while giants formed farther out?',
        options: [
          'Only metals and rocky silicates condense in hot inner regions, while water ice stabilizes past the frost line',
          'Rocky atoms fall faster than gas atoms',
          'Comets painted the inner planets',
          'Mars blocked hydrogen from leaving Jupiter',
        ],
        correctIndex: 0,
        explanation: 'Temperature condensation gradients across the disk prevented inner ices while multiplying solid mass beyond the frost line.',
      },
      {
        id: 'q-21-3',
        question: 'Which fraction of our Solar System’s mass sits inside the Sun?',
        options: ['~50%', '~99.86%', '~10%', '~75%'],
        correctIndex: 1,
        explanation: 'Jupiter and all planets combined account for just ~0.14% of Solar System mass.',
      },
    ],
    relatedChapterSlugs: ['assembling-the-milky-way', 'earth-and-giant-impact-moon'],
    nextPreviewHook:
      'Around 1 AU from the young Sun, dozens of Mars-sized protoplanets orbited on crossing paths—until an oblique planetary smash forged the Earth–Moon partnership.',
    visualTheme: 'solar',
    seoTitle: 'Chapter 21: Birth of the Sun & Solar System | Evolution of Everything',
    seoDescription: 'How our protoplanetary disk formed rocky worlds inside the frost line and giant worlds beyond.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-24-earth-giant-impact-moon',
    slug: 'earth-and-giant-impact-moon',
    eraId: 'era-03-solar-system',
    chapterNumber: 24,
    sortOrder: 24,
    title: 'Earth’s Violent Birth & the Giant Impact Moon',
    subtitle: 'How a cataclysmic protoplanet collision melted Earth’s mantle and assembled an unusually huge Moon',
    shortDescription:
      'Examine the Giant Impact (Theia) model, core differentiation, magnetic shielding, and how the Moon stabilizes Earth’s seasonal tilt.',
    timePeriod: '~4.51 – 4.46 Billion Years Ago',
    heroImage: '/images/evolution/ch24-moon-giant-impact.jpg',
    heroImageAlt: 'High-resolution full view of Earth’s Moon showing bright highlands and basaltic maria',
    heroImageCredit: 'Gregory H. Revera / Wikimedia Commons (Earth–Moon Reference)',
    heroImageSourceUrl: 'https://science.nasa.gov/moon/formation/',
    heroImageLicense: 'CC BY-SA 3.0',
    heroImageType: 'scientific-photo',
    introduction:
      'Earth’s Moon is bizarrely large relative to its host world—more than a quarter Earth’s diameter. Apollo lunar rocks returned a stunning clue explaining why: lunar oxygen isotopes match Earth’s mantle closely, pointing to an oblique collision between proto-Earth and a Mars-sized impactor called Theia.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-24-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Silicate Vapor, Magma Ocean & Tidal Stabilization',
        headingLevel: 2,
      },
      {
        id: 'b-24-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Rather than leaving Earth unaltered, the glancing impact stripped silicon-rich mantle debris into orbit—which accreted rapidly into the Moon while heavier iron sank into Earth’s liquid outer core to power our geomagnetic dynamo. Over eons, lunar tides slowed Earth’s hectic early ~5–6-hour spin down toward 24 hours and stabilized Earth’s ~23.4° axial tilt.',
      },
      {
        id: 'b-24-sci',
        type: 'science',
        sortOrder: 3,
        scienceTitle: 'Giant Impact Consensus vs. Synestia & Impactor Debates',
        evidenceLevel: 'mixed',
        scienceBody:
          'Giant-impact origin for the Moon is strongly supported by Apollo rock chemistry, angular momentum, and the Moon’s tiny iron core. Exact impact geometry (low-angle Theia vs high-energy synestia mixing explaining isotopic near-identity) remains an active area of planetary simulation and Artemis lunar sample research.',
      },
    ],
    timeline: [
      { timeLabel: '~4.51 – 4.46 BYA', title: 'Giant Impact (Theia)', detail: 'Silicate ejecta disk coalesces quickly into the early Moon.' },
      { timeLabel: '~4.2 – 3.5 BYA', title: 'Early Geomagnetic Field & Tides', detail: 'Liquid iron core shields atmosphere from solar-wind stripping while strong lunar tides stir coastal pools.' },
    ],
    discoveries: [
      {
        title: 'Apollo Oxygen Isotope Equivalence',
        dateOrYear: '1969–2010s',
        detail: 'Oxygen-16/17/18 ratios in Apollo basalts matched Earth’s mantle far more closely than Mars or asteroids.',
        locationOrMission: 'NASA Apollo Lunar Missions & Lab Mass Spectrometry',
      },
    ],
    interestingFacts: [
      'Right after forming, the Moon orbited over 10 times closer than today—looming huge across Earth’s sky and driving colossal daily rock/water tides.',
      'Laser retroreflectors left by Apollo crews show the Moon still drifts ~3.8 centimeters farther from Earth every year due to tidal friction.',
    ],
    scientificEvidence:
      'Apollo 11–17 lunar geochemistry, lunar laser ranging, and high-resolution smoothed-particle impact hydrodynamics.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-24-moon',
        title: 'NASA Science: Formation of Earth’s Moon',
        source: 'NASA Planetary Science',
        url: 'https://science.nasa.gov/moon/formation/',
        evidenceType: 'synthesis',
      },
    ],
    quiz: [
      {
        id: 'q-24-1',
        question: 'What primary evidence links the Moon’s origin directly to a giant collision involving proto-Earth?',
        options: [
          'Moon rocks share nearly identical oxygen isotope ratios with Earth’s mantle and the Moon lacks a large iron core',
          'The Moon has liquid rivers',
          'Apollo astronauts found fossils',
          'Saturn’s rings look identical',
        ],
        correctIndex: 0,
        explanation: 'Mantle silicate origin explains both isotopic similarity and the Moon’s depleted metallic iron core.',
      },
      {
        id: 'q-24-2',
        question: 'What long-term climatic benefit does our large Moon provide Earth?',
        options: [
          'Helps stabilize Earth’s ~23.4° axial tilt against chaotic planetary swings',
          'Blocks all asteroids completely',
          'Heats Earth’s poles above boiling',
          'Produces atmospheric nitrogen',
        ],
        correctIndex: 0,
        explanation: 'Gravitational torque from our large Moon damps wild chaotic obliquity variations that plague tilt-unstable worlds.',
      },
      {
        id: 'q-24-3',
        question: 'How is the Moon’s orbital distance changing today?',
        options: ['Receding ~3.8 cm per year via tidal angular-momentum transfer', 'Moving closer daily', 'Completely fixed', 'Reversing orbit every century'],
        correctIndex: 0,
        explanation: 'Lunar laser ranging confirms the Moon drifts away by ~3.8 cm annually as Earth’s spin slows subtly.',
      },
    ],
    relatedChapterSlugs: ['birth-of-the-sun-and-solar-system', 'early-oceans-and-zircons'],
    nextPreviewHook:
      'As Earth’s glowing magma ocean crusted over, steam rained down for millennia—leaving microscopic zircon crystals that still whisper of Hadean oceans.',
    visualTheme: 'earth-moon',
    seoTitle: 'Chapter 24: Earth’s Birth & the Giant Impact Moon | Evolution of Everything',
    seoDescription: 'How a protoplanet impact forged the Moon and stabilized Earth’s planetary climate.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-28-oceans-zircons',
    slug: 'early-oceans-and-zircons',
    eraId: 'era-03-solar-system',
    chapterNumber: 28,
    sortOrder: 28,
    title: 'Hadean Oceans, Atmosphere & Ancient Zircons',
    subtitle: '4.4-billion-year-old mineral time capsules reveal cool oceans emerged shockingly early on young Earth',
    shortDescription:
      'Read the geochemical diary locked inside Western Australia’s Jack Hills zircons, proving liquid surface water existed by ~4.4 BYA.',
    timePeriod: '~4.4 – 4.0 Billion Years Ago (Hadean Eon)',
    heroImage: '/images/evolution/ch28-hadean-oceans.jpg',
    heroImageAlt: 'Educational illustration of steaming Hadean basalt shorelines, early oceans, volcanoes, and giant rising Moon',
    heroImageCredit: 'UniverseFacts Scientific Illustration (Generated Educational Reconstruction)',
    heroImageSourceUrl: 'https://earthobservatory.nasa.gov/',
    heroImageLicense: 'UniverseFacts Educational Plate',
    heroImageType: 'educational-illustration',
    introduction:
      'Geologists once assumed Earth stayed a sterile cauldron of molten lava throughout its first 500 million years—the Hadean Eon, named for Hades. Microscopic sand grains of durable zircon preserved in Western Australia shattered that assumption: liquid oceans and continental crust had already condensed by ~4.4 billion years ago.',
    estimatedReadMinutes: 4,
    blocks: [
      {
        id: 'b-28-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Reading Ancient Water Inside Jack Hills Crystals',
        headingLevel: 2,
      },
      {
        id: 'b-28-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Heavy oxygen-18 enrichment inside ~4.4-billion-year-old Jack Hills zircons only forms when parent magmas melted wet crust that had interacted with liquid surface water. Combined with carbon-rich volcanic outgassing, thick carbon dioxide kept early oceans thawed even though the young Sun shone ~25–30% dimmer than today (resolving the Faint Young Sun Paradox).',
      },
      {
        id: 'b-28-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'Where Did Earth’s Oceans Come From?',
        factDetail:
          'Hydrogen isotope (D/H) comparisons show Earth’s ocean water closely matches carbonaceous chondrite asteroids—indicating volatile-rich inner/outer-belt asteroids likely delivered most of our ocean mass alongside mantle degassing, rather than comets alone.',
      },
    ],
    timeline: [
      { timeLabel: '~4.4 BYA', title: 'Cool Early Earth & Oceans', detail: 'Jack Hills zircon oxygen ratios record crustal water interaction.' },
      { timeLabel: '~4.1 – 3.8 BYA', title: 'Impact Period & Ocean Boiling Debates', detail: 'Large residual planetesimals cratered the Moon and shook Earth’s crust.' },
    ],
    discoveries: [
      {
        title: '4.4 BYA Jack Hills Detrital Zircons',
        dateOrYear: '2001 / 2014',
        detail: 'Wilde, Valley, and colleagues dated tiny Western Australian zircons to ~4.374–4.404 BYA with liquid-water oxygen signatures.',
        locationOrMission: 'Jack Hills, Western Australia',
      },
    ],
    interestingFacts: [
      'A single Jack Hills zircon crystal narrower than a human eyelash has survived billions of years of erosion, plate subduction, and mountain building.',
      'No original Hadean rock formations remain intact near Earth’s surface except ~4.0-BYA Acasta Gneiss—only detrital zircon survivors preserve earlier snapshots.',
    ],
    scientificEvidence:
      'SIMS ion-microprobe U-Pb zircon dating and oxygen isotope (δ¹⁸O) measurements; chondrite D/H ratios.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-28-zircon',
        title: 'USGS / Nature Geoscience: Jack Hills Zircons & Cool Early Earth',
        source: 'USGS / University of Wisconsin Geochronology',
        url: 'https://www.usgs.gov/',
        evidenceType: 'observation',
      },
    ],
    quiz: [
      {
        id: 'q-28-1',
        question: 'What did ~4.4-billion-year-old Jack Hills zircon crystals prove about Hadean Earth?',
        options: ['Liquid water interacted with early crust far sooner than once thought', 'Dinosaurs already existed', 'The Sun was hotter than today', 'Oceans were made of mercury'],
        correctIndex: 0,
        explanation: 'Elevated δ¹⁸O in ~4.4 BYA zircons forms through low-temperature wet rock melting.',
      },
      {
        id: 'q-28-2',
        question: 'Meteorite D/H ratios indicate Earth’s water primarily matched which cosmic source?',
        options: ['Carbonaceous chondrite asteroids & hydrated planetary building blocks', 'Pluto methane snow', 'Solar flares', 'Lunar craters'],
        correctIndex: 0,
        explanation: 'Average ocean D/H matches carbonaceous chondrite meteorites far closer than typical Oort-cloud comets.',
      },
      {
        id: 'q-28-3',
        question: 'How did Hadean oceans stay liquid despite a ~25–30% dimmer young Sun?',
        options: ['Dense CO₂ and greenhouse gases trapped planetary infrared heat', 'Nuclear bombs heated sea floors', 'Earth touched Mercury', 'High atmospheric oxygen'],
        correctIndex: 0,
        explanation: 'Volcanic greenhouse atmospheres prevented global runaway freezing under a fainter young Sun.',
      },
    ],
    relatedChapterSlugs: ['earth-and-giant-impact-moon', 'prebiotic-chemistry-and-vents'],
    nextPreviewHook:
      'Earth now possessed rocky mineral shores, volcanic tides, lightning, and carbon-rich seas—setting the laboratory stage for life’s chemistry.',
    visualTheme: 'ocean',
    seoTitle: 'Chapter 28: Hadean Oceans & Ancient Zircons | Evolution of Everything',
    seoDescription: 'How 4.4-billion-year-old mineral zircons proved oceans cooled early on primordial Earth.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-31-prebiotic-chemistry-vents',
    slug: 'prebiotic-chemistry-and-vents',
    eraId: 'era-04-origin-of-life',
    chapterNumber: 31,
    sortOrder: 31,
    title: 'Prebiotic Chemistry & Hydrothermal Cradles',
    subtitle: 'How simple geochemistry assembled amino acids, lipids, and RNA nucleotides before cells existed',
    shortDescription:
      'Explore deep alkaline vents, warm wet–dry mineral ponds, meteoritic organics, and the RNA World hypothesis honestly.',
    timePeriod: '~4.2 – 3.9 Billion Years Ago',
    heroImage: '/images/evolution/ch31-hydrothermal-origin.jpg',
    heroImageAlt: 'Educational illustration of deep alkaline hydrothermal vent plumes hosting early prebiotic lipid vesicles',
    heroImageCredit: 'UniverseFacts Scientific Illustration (Generated Educational Reconstruction)',
    heroImageSourceUrl: 'https://oceanexplorer.noaa.gov/',
    heroImageLicense: 'UniverseFacts Educational Plate',
    heroImageType: 'educational-illustration',
    introduction:
      'How non-living carbon, hydrogen, nitrogen, oxygen, and phosphorus chemistry bridged into self-sustaining living cells—abiogenesis—remains one of science’s deepest open frontiers. Multiple complementary chemical pathways likely converged across primordial oceans, volcanic shorelines, and asteroid deliveries.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-31-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Two Leading Chemical Environments',
        headingLevel: 2,
      },
      {
        id: 'b-31-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Laboratory experiments—from Miller-Urey sparks in 1953 to modern cyanosulfidic photochemistry—demonstrate that amino acids, fatty membrane lipids, and nucleobases form readily under plausible prebiotic conditions. Furthermore, sample-return missions like OSIRIS-REx (Bennu) and Hayabusa2 (Ryugu) confirmed cosmic space rocks rained organic building blocks onto young Earth.',
      },
      {
        id: 'b-31-diag',
        type: 'diagram',
        sortOrder: 3,
        diagram: {
          diagramKind: 'hydrothermal-abiogenesis',
          title: 'Leading Abiogenesis Hypotheses (Active Research)',
          caption: 'Scientists study hydrothermal proton gradients alongside sunlit wet–dry mineral surfaces.',
          nodes: [
            { label: 'Cosmic & Volcanic Feedstock', metric: 'CH₄, HCN, CO₂, P', note: 'Delivered by asteroids (Ryugu/Bennu) & volcanic gas' },
            { label: 'Alkaline Vent Hypothesis', metric: 'pH & H₂ gradients', note: 'Natural mineral pores mimic cellular proton pumps' },
            { label: 'Surface Wet–Dry Ponds', metric: 'UV + Mineral Clay', note: 'Evaporation links monomers into RNA-like polymers' },
            { label: 'RNA World Bridge', metric: 'Catalysis + Code', note: 'RNA stores genetic sequence AND catalyzes reactions' },
          ],
        },
      },
      {
        id: 'b-31-sci',
        type: 'science',
        sortOrder: 4,
        scienceTitle: 'Scientific Honesty: Hypothesis vs. Final Proof',
        evidenceLevel: 'hypothesis',
        scienceBody:
          'Prebiotic synthesis of individual monomers (amino acids, uracil, cytosine, lipids) is well established in laboratory chemistry. However, the exact step-by-step historical route linking mineral chemistry into an integrated, self-replicating protocell remains an active hypothesis under investigation.',
      },
    ],
    timeline: [
      { timeLabel: '~4.1 – 3.9 BYA', title: 'Prebiotic Chemical Selection', detail: 'Lipid vesicles encapsulate replicating RNA/peptide complexes.' },
      { timeLabel: '1953 / 2023', title: 'Miller-Urey to OSIRIS-REx Bennu', detail: 'Labs and asteroid sample capsules reveal universal abiotic organic synthesis.' },
    ],
    discoveries: [
      {
        title: 'Ribozymes: RNA Acting as Both Gene & Enzyme',
        dateOrYear: '1982 / Nobel Prize 1989',
        detail: 'Thomas Cech and Sidney Altman showed RNA molecules can catalyze chemical reactions—resolving the DNA-vs-protein chicken-and-egg puzzle.',
        locationOrMission: 'UC Boulder & Yale University',
      },
    ],
    interestingFacts: [
      'Your body’s ribosomes—which translate DNA/RNA into proteins—are still ribozymes at their active core, an ancient molecular fossil from the RNA World era.',
      'Scientists extracted uracil and vitamin B₃ precursors directly from asteroid Ryugu dust grains collected by JAXA’s Hayabusa2.',
    ],
    scientificEvidence:
      'Laboratory prebiotic photochemistry, catalytic ribozyme experiments, and JAXA Ryugu / NASA Bennu pristine sample analyses.',
    evidenceCategory: 'hypothesis',
    references: [
      {
        id: 'ref-31-astrobio',
        title: 'NASA Astrobiology: Origin of Life & Prebiotic Chemistry',
        source: 'NASA Astrobiology Program',
        url: 'https://astrobiology.nasa.gov/',
        evidenceType: 'synthesis',
      },
    ],
    quiz: [
      {
        id: 'q-31-1',
        question: 'Why does the RNA World hypothesis bridge early prebiotic chemistry?',
        options: [
          'RNA can simultaneously store genetic information AND catalyze chemical reactions',
          'RNA only exists inside comets',
          'RNA requires lungs to replicate',
          'RNA contains heavy iron cores',
        ],
        correctIndex: 0,
        explanation: 'Ribozymes solve the chicken-and-egg paradox by performing both heredity and catalysis before DNA/protein specialization.',
      },
      {
        id: 'q-31-2',
        question: 'Why are deep-sea alkaline hydrothermal vents compelling to origin-of-life researchers?',
        options: [
          'Natural mineral micro-chambers maintain pH/proton gradients resembling modern cell bioenergetics',
          'Sunlight burns brightest at the abyssal trench',
          'They hold oxygen tanks from space',
          'Fish lived inside them 4.5 BYA',
        ],
        correctIndex: 0,
        explanation: 'Alkaline vents provide natural proton/redox gradients across catalytic iron-sulfur mineral walls.',
      },
      {
        id: 'q-31-3',
        question: 'Have scientists solved every single step of how the first living cell formed?',
        options: ['No — key monomers are demonstrated, but the complete historical pathway remains an active hypothesis', 'Yes — it is 100% solved since 1900', 'Only on Mars', 'Yes — via Jupiter lightning'],
        correctIndex: 0,
        explanation: 'Scientific honesty requires separating confirmed monomer synthesis from ongoing protocell assembly hypotheses.',
      },
    ],
    relatedChapterSlugs: ['early-oceans-and-zircons', 'luca-and-universal-genetic-code'],
    nextPreviewHook:
      'Out of countless competing chemical experiments, one cellular lineage achieved digital fidelity—becoming the single root of every living organism on Earth.',
    visualTheme: 'prebiotic',
    seoTitle: 'Chapter 31: Prebiotic Chemistry & Origin of Life | Evolution of Everything',
    seoDescription: 'Hydrothermal vents, RNA catalysis, and prebiotic organic chemistry on early Earth.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-35-luca-universal-code',
    slug: 'luca-and-universal-genetic-code',
    eraId: 'era-04-origin-of-life',
    chapterNumber: 35,
    sortOrder: 35,
    title: 'LUCA & the Universal Genetic Code',
    subtitle: 'Why redwoods, blue whales, mushrooms, and gut bacteria all run on the exact same biochemical software',
    shortDescription:
      'Discover the Last Universal Common Ancestor (~4.0–3.8 BYA) and fossilized stromatolites anchoring early microbial life.',
    timePeriod: '~4.0 – 3.5 Billion Years Ago (Archean Eon)',
    heroImage: '/images/evolution/ch35-stromatolites.jpg',
    heroImageAlt: 'Living microbial stromatolites in Shark Bay resembling 3.48-billion-year-old fossil structures',
    heroImageCredit: 'Paul Harrison / Wikimedia Commons',
    heroImageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Stromatolites_in_Sharkbay.jpg',
    heroImageLicense: 'CC BY-SA 3.0',
    heroImageType: 'scientific-photo',
    introduction:
      'Every known species on Earth—from deep-sea thermophilic microbes to oak trees and human beings—reads DNA/RNA codons through nearly the exact same translation table and fuels its reactions using ATP. That stunning biochemical unity proves all living organisms trace back to a shared ancestral population: LUCA.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-35-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Not the First Life, But Our Shared Root',
        headingLevel: 2,
      },
      {
        id: 'b-35-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'LUCA (Last Universal Common Ancestor) was already a relatively sophisticated anaerobic cell using ribosomes, DNA, lipid membranes, and proton-powered ATP synthase—living roughly ~3.8 to 4.2 billion years ago according to comparative phylogenomics. Early microbial mats soon trapped minerals into dome-shaped stromatolites preserved in 3.48-billion-year-old Australian rocks.',
      },
      {
        id: 'b-35-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'You Share Core Ribosomal Genes with Heat-Loving Vent Microbes',
        factDetail:
          'Comparative genome sequencing confirms roughly 355+ core protein families trace directly to LUCA—many involved in anaerobic hydrogen/CO₂ metabolism and FeS-cluster enzymes characteristic of anoxic early Earth.',
      },
    ],
    timeline: [
      { timeLabel: '~4.0 – 3.8 BYA', title: 'LUCA & Domain Divergence', detail: 'Bacteria and Archaea split while sharing universal ribosomal translation & ATP chemistry.' },
      { timeLabel: '~3.48 BYA', title: 'Dresser Formation Stromatolites', detail: 'Layered microbial reefs preserve macroscopic Archean biosphere architecture.' },
    ],
    discoveries: [
      {
        title: 'Three-Domain Ribosomal Phylogeny (Woese & Fox)',
        dateOrYear: '1977',
        detail: '16S ribosomal RNA sequencing separated Bacteria, Archaea, and Eukaryotes—anchoring universal molecular genealogy.',
        locationOrMission: 'University of Illinois',
      },
    ],
    interestingFacts: [
      'Early Earth’s skies likely looked hazy orange-brown due to methane and nitrogen chemistry—with zero breathable oxygen.',
      'Bacteria and Archaea look superficially similar under a standard microscope, yet their membrane chemistry and replication machinery differ profoundly.',
    ],
    scientificEvidence:
      'Comparative genomic phylogenies across Bacteria/Archaea and Pilbara Craton 3.48 BYA stromatolite horizons.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-35-luca',
        title: 'UC Berkeley Museum of Paleontology: LUCA & Early Microbes',
        source: 'UC Berkeley Evolution',
        url: 'https://evolution.berkeley.edu/',
        evidenceType: 'synthesis',
      },
    ],
    quiz: [
      {
        id: 'q-35-1',
        question: 'What is the strongest evidence that all life on Earth shares a Last Universal Common Ancestor (LUCA)?',
        options: [
          'Virtually all organisms share the same genetic codon dictionary, DNA/RNA bases, L-amino acids, and ATP energy currency',
          'All organisms have lungs',
          'Bacteria and humans share identical skeletons',
          'Stromatolites glow purple',
        ],
        correctIndex: 0,
        explanation: 'Universal genetic code, ribosome architecture, and ATP synthase point unmistakably to common ancestry.',
      },
      {
        id: 'q-35-2',
        question: 'Was LUCA literally the very first living molecule ever formed?',
        options: ['No — LUCA already possessed complex ribosomes, membranes, and genetic machinery built on earlier evolution', 'Yes, created by lightning on Tuesday', 'It was a vertebrate fish', 'It formed during the Cambrian'],
        correctIndex: 0,
        explanation: 'LUCA already had complex translation machinery, meaning simpler pre-LUCA cellular stages preceded it.',
      },
      {
        id: 'q-35-3',
        question: 'What are ~3.48-billion-year-old layered mineral structures formed by ancient microbial mats called?',
        options: ['Ammonites', 'Stromatolites', 'Stalactites', 'Trilobites'],
        correctIndex: 1,
        explanation: 'Stromatolites preserve sediment-trapping microbial mat layers in Archean rocks like the Dresser Formation.',
      },
    ],
    relatedChapterSlugs: ['prebiotic-chemistry-and-vents', 'cyanobacteria-and-great-oxidation'],
    nextPreviewHook:
      'Early microbes survived on hydrogen and iron in anoxic seas—until one bacterial innovation unlocked endless sunlight and water, forever changing Earth’s sky.',
    visualTheme: 'microbial',
    seoTitle: 'Chapter 35: LUCA & the Universal Genetic Code | Evolution of Everything',
    seoDescription: 'How Bacteria, Archaea, and universal DNA translation trace back to LUCA in the Archean Eon.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-38-great-oxidation',
    slug: 'cyanobacteria-and-great-oxidation',
    eraId: 'era-04-origin-of-life',
    chapterNumber: 38,
    sortOrder: 38,
    title: 'Oxygenic Photosynthesis & the Great Oxidation',
    subtitle: 'How microscopic cyanobacteria rusted entire oceans and engineered our breathable blue sky',
    shortDescription:
      'Witness the Great Oxidation Event (~2.4 BYA), when splitting water with sunlight poisoned anaerobic life, rusted oceans, and raised our ozone shield.',
    timePeriod: '~2.7 – 2.1 Billion Years Ago',
    heroImage: '/images/evolution/ch38-banded-iron.jpg',
    heroImageAlt: 'Striped Banded Iron Formation rock layers oxidized during ancient ocean oxygenation',
    heroImageCredit: 'Graeme Churchard / Wikimedia Commons (Western Australia BIF)',
    heroImageSourceUrl: 'https://commons.wikimedia.org/',
    heroImageLicense: 'CC BY 2.0',
    heroImageType: 'scientific-photo',
    introduction:
      'Around 2.4 billion years ago, life reshaped Earth on a planetary scale. Marine cyanobacteria mastered a solar chemical reaction still feeding the modern biosphere: splitting abundant water molecules (H₂O) with sunlight, capturing electrons to build sugar, and venting reactive oxygen gas (O₂) as exhaust.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-38-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'From Rusting Oceans to Stratospheric Ozone Shield',
        headingLevel: 2,
      },
      {
        id: 'b-38-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'At first, dissolved iron in seawater soaked up free oxygen—precipitating vast red Banded Iron Formations still mined for steel today. Once iron sinks filled, O₂ poured into the sky, forming the stratospheric ozone (O₃) layer against harsh UV light while oxidizing atmospheric methane and triggering severe Huronian global glaciations.',
      },
      {
        id: 'b-38-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'Every Breath You Take Pays Tribute to Microbes',
        factDetail:
          'Aerobic respiration generates roughly 15 times more ATP per sugar molecule than anaerobic fermentation—supplying the high energy budget later required for active predation, brains, and multicellular animals.',
      },
    ],
    timeline: [
      { timeLabel: '~2.4 – 2.3 BYA', title: 'Great Oxidation Event (GOE)', detail: 'Mass-independent sulfur isotope signatures vanish as atmospheric O₂ crosses ~10⁻⁵ present levels permanently.' },
      { timeLabel: '~2.4 – 2.1 BYA', title: 'Huronian "Snowball" Glaciations', detail: 'Loss of methane greenhouse cools Earth into global ice ages.' },
    ],
    discoveries: [
      {
        title: 'Sulfur Isotope Oxygen Barometer',
        dateOrYear: '2000 (Farquhar et al.)',
        detail: 'Disappearance of anomalous sulfur-33 fractionation pinned the irreversible rise of atmospheric O₂ and ozone shielding to ~2.4–2.3 BYA.',
        locationOrMission: 'Geochemical Isotope Record (South Africa / Australia)',
      },
    ],
    interestingFacts: [
      'Marine cyanobacteria (like Prochlorococcus) and eukaryotic phytoplankton still generate roughly half of all new molecular oxygen produced on Earth every year.',
      'To anaerobic microbes of 2.5 billion years ago, rising O₂ was a catastrophic environmental toxin—forcing surviving anaerobes into mud, vents, and animal guts.',
    ],
    scientificEvidence:
      'Global Banded Iron Formations (BIFs), mass-independent sulfur isotope (Δ³³S) disappearance, and red-bed continental sediments.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-38-goe',
        title: 'NASA Astrobiology: The Great Oxidation Event',
        source: 'NASA Astrobiology',
        url: 'https://astrobiology.nasa.gov/',
        evidenceType: 'peer-reviewed',
      },
    ],
    quiz: [
      {
        id: 'q-38-1',
        question: 'Which microbes first produced large-scale atmospheric oxygen by splitting water with sunlight?',
        options: ['Cyanobacteria', 'Fungi', 'Tyrannosaurs', 'Corals'],
        correctIndex: 0,
        explanation: 'Oxygenic cyanobacteria evolved Photosystem I & II linked together to split H₂O.',
      },
      {
        id: 'q-38-2',
        question: 'What geological rock layers record free oxygen reacting with dissolved ocean iron prior to atmospheric accumulation?',
        options: ['Granite batholiths', 'Banded Iron Formations (BIFs)', 'Obsidian flows', 'Halite domes'],
        correctIndex: 1,
        explanation: 'Dissolved Fe²⁺ precipitated into iron-oxide stripes across continental shelves as BIFs.',
      },
      {
        id: 'q-38-3',
        question: 'What biological energy breakthrough did free atmospheric O₂ unlock?',
        options: ['High-yield aerobic respiration (~15× more ATP per glucose)', 'Eliminating DNA', 'Stopping photosynthesis', 'Freezing water permanently'],
        correctIndex: 0,
        explanation: 'Using oxygen as a terminal electron acceptor multiplies metabolic ATP yield dramatically.',
      },
    ],
    relatedChapterSlugs: ['luca-and-universal-genetic-code', 'endosymbiosis-and-cambrian-explosion'],
    nextPreviewHook:
      'High-energy oxygen waited in Earth’s skies—until an unprecedented biological merger forged complex cells capable of building animals and forests.',
    visualTheme: 'oxidation',
    seoTitle: 'Chapter 38: Oxygenic Photosynthesis & Great Oxidation | Evolution of Everything',
    seoDescription: 'How cyanobacteria oxygenated Earth’s oceans and atmosphere ~2.4 billion years ago.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-42-endosymbiosis-cambrian',
    slug: 'endosymbiosis-and-cambrian-explosion',
    eraId: 'era-05-evolution-of-life',
    chapterNumber: 42,
    sortOrder: 42,
    title: 'Endosymbiosis & the Cambrian Diversification',
    subtitle: 'Cellular cooperation powered complex genomes, leading to an astonishing explosion of animal body plans',
    shortDescription:
      'Learn how archaeal and bacterial symbiosis forged mitochondria and eukaryotes, culminating in the ~538 MYA Cambrian animal radiation.',
    timePeriod: '~1.8 Billion – 485 Million Years Ago',
    heroImage: '/images/evolution/ch42-burgess-shale.jpg',
    heroImageAlt: 'Marrella splendens Cambrian arthropod fossil preserved in the Burgess Shale',
    heroImageCredit: 'Burgess Shale Fossil Specimen / Smith609 (Wikimedia Commons)',
    heroImageSourceUrl: 'https://naturalhistory.si.edu/',
    heroImageLicense: 'CC BY 2.5',
    heroImageType: 'scientific-photo',
    introduction:
      'For over a billion years, life remained microscopic and unicellular. Then two ancient cells entered a permanent partnership—a bacterium living inside an archaeal host—supplying the internal power plants needed to construct brains, muscles, shells, eyes, and complex Cambrian ecosystems.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-42-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Cellular Merger & Burgess Shale Marvels',
        headingLevel: 2,
      },
      {
        id: 'b-42-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Lynn Margulis championed endosymbiotic theory: mitochondria still carry circular bacterial-like DNA matching Alphaproteobacteria, while plant chloroplasts match Cyanobacteria. Much later, between ~538 and 518 million years ago, higher marine oxygen, calcium-mineralized shells, predator–prey arms races, and Hox developmental toolkits drove the Cambrian Diversification—where nearly all modern animal phyla appeared rapidly in geological time.',
      },
      {
        id: 'b-42-diag',
        type: 'diagram',
        sortOrder: 3,
        diagram: {
          diagramKind: 'endosymbiosis',
          title: 'Symbiogenesis: From Microbes to Animal Phyla',
          caption: 'Cooperation inside ancient cells preceded Cambrian morphological diversification.',
          nodes: [
            { label: 'Asgard Archaean + Bacteria', metric: '~2.0 – 1.6 BYA', note: 'Engulfed aerobically respiring bacterium → Mitochondrion' },
            { label: 'Secondary Plant Merger', metric: '~1.5 BYA', note: 'Photosynthetic cyanobacterium → Chloroplast in algae/plants' },
            { label: 'Ediacaran Fronds', metric: '~600 – 541 MYA', note: 'Early soft-bodied macroscopic animals & Dickinsonia' },
            { label: 'Cambrian Radiation', metric: '~538 – 518 MYA', note: 'Eyes, arthropods, mollusks, chordates (Burgess Shale)' },
          ],
        },
      },
    ],
    timeline: [
      { timeLabel: '~1.8 – 1.6 BYA', title: 'Eukaryotic Cells Stabilize', detail: 'Nucleus and mitochondria unlock vastly larger eukaryotic genomes.' },
      { timeLabel: '~538 – 518 MYA', title: 'Cambrian Diversification', detail: 'Biomineralization, predation, and compound eyes diversify across marine ecosystems.' },
    ],
    discoveries: [
      {
        title: 'Burgess Shale Soft-Bodied Fossils',
        dateOrYear: '1909 (Charles Walcott)',
        detail: 'Fine-grained mudstones preserved delicate gills, eyes, and guts of 508-MYA Cambrian chordates and arthropods.',
        locationOrMission: 'Yoho National Park, British Columbia',
      },
    ],
    interestingFacts: [
      'Early chordates like Pikaia and Haikouichthys swam in Cambrian seas ~518–508 million years ago—early relatives carrying a primitive notochord precursor to our backbone.',
      'Eyes evolved quickly around the Cambrian transition, igniting the first true visual predator–prey arms race.',
    ],
    scientificEvidence:
      'Mitochondrial/chloroplast genome phylogeny, Asgard archaea genomics, and Burgess Shale & Chengjiang fossil assemblages.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-42-burgess',
        title: 'Smithsonian / Royal Ontario Museum: The Burgess Shale',
        source: 'Smithsonian National Museum of Natural History',
        url: 'https://naturalhistory.si.edu/',
        evidenceType: 'fossil-record',
      },
    ],
    quiz: [
      {
        id: 'q-42-1',
        question: 'Which cellular organelles retain their own circular DNA confirming ancient bacterial symbiosis?',
        options: ['Ribosomes and vacuoles', 'Mitochondria and chloroplasts', 'Cell walls and cilia', 'Nucleoli'],
        correctIndex: 1,
        explanation: 'Both mitochondria (alphaproteobacterial ancestry) and chloroplasts (cyanobacterial ancestry) retain bacterial-style circular DNA.',
      },
      {
        id: 'q-42-2',
        question: 'Did every modern mammal or bird species appear during the Cambrian Diversification?',
        options: ['No — major animal phyla/body-plan blueprints emerged, while mammals and birds diversified much later', 'Yes — elephants swam in Cambrian seas', 'No animals appeared until 10 MYA', 'Only land trees appeared in the Cambrian'],
        correctIndex: 0,
        explanation: 'The Cambrian established major phyla (arthropods, chordates, mollusks); terrestrial vertebrates and mammals evolved hundreds of millions of years later.',
      },
      {
        id: 'q-42-3',
        question: 'Where was one of the world’s most famous 508-MYA soft-bodied Cambrian fossil beds discovered?',
        options: ['Mount Everest Peak', 'Burgess Shale, Canadian Rockies', 'Central Antarctica ice cap', 'Sahara basalt'],
        correctIndex: 1,
        explanation: 'The Burgess Shale preserves extraordinary soft tissues from middle Cambrian oceans.',
      },
    ],
    relatedChapterSlugs: ['cyanobacteria-and-great-oxidation', 'colonization-of-land-tetrapods'],
    nextPreviewHook:
      'Earth’s oceans teemed with complex life—yet the rocky continents remained almost silent green-less deserts awaiting pioneering roots and limbs.',
    visualTheme: 'cambrian',
    seoTitle: 'Chapter 42: Endosymbiosis & Cambrian Diversification | Evolution of Everything',
    seoDescription: 'How eukaryotic mergers and Cambrian evolutionary innovation populated Earth’s ancient seas.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },

  {
    id: 'ch-47-terrestrial-colonization',
    slug: 'colonization-of-land-tetrapods',
    eraId: 'era-05-evolution-of-life',
    chapterNumber: 47,
    sortOrder: 47,
    title: 'Green Continents, Insects & Tetrapod Footprints',
    subtitle: 'How plants partnered with fungi and lobe-finned fish adapted weight-bearing limbs onto terrestrial shores',
    shortDescription:
      'Follow mycorrhizal symbiosis, soaring Carboniferous forests, early insects, and transitional tetrapods like Tiktaalik.',
    timePeriod: '~470 – 360 Million Years Ago',
    heroImage: '/images/evolution/ch47-devonian-tetrapods.jpg',
    heroImageAlt: 'Educational paleontological illustration of Tiktaalik hauling onto a Devonian fern delta bank',
    heroImageCredit: 'UniverseFacts Scientific Illustration (Paleontological Reconstruction)',
    heroImageSourceUrl: 'https://tiktaalik.uchicago.edu/',
    heroImageLicense: 'UniverseFacts Educational Plate',
    heroImageType: 'educational-illustration',
    introduction:
      'Stepping out of buoyant water onto dry land demanded radical engineering: plants had to stand against gravity without drying out, arthropods adapted waterproof cuticles and wings, and shallow-water lobe-finned fish gradually repurposed fin bones into weight-bearing wrists.',
    estimatedReadMinutes: 5,
    blocks: [
      {
        id: 'b-47-h1',
        type: 'heading',
        sortOrder: 1,
        heading: 'Fungal Partnerships & Transitional Fin Limbs',
        headingLevel: 2,
      },
      {
        id: 'b-47-p1',
        type: 'paragraph',
        sortOrder: 2,
        text: 'Ordovician non-vascular plants colonized barren continents around ~470 MYA alongside mutualistic fungi extracting mineral phosphorus from bare rock. Vascular wood, deep roots, and seed cones greened watersheds during the Devonian, drawing down CO₂ while lobe-finned fish like Tiktaalik (~375 MYA) bridged swimming and shallow-water walking with flexible necks and wrist joints.',
      },
      {
        id: 'b-47-fact',
        type: 'fact',
        sortOrder: 3,
        factTitle: 'Predicting a Missing Link Before Digging One Up',
        factDetail:
          'Neil Shubin and colleagues specifically targeted 375-million-year-old Ellesmere Island river-delta rocks in the Canadian Arctic because earlier fish lived in 385-MYA rocks and true tetrapods appeared by 365 MYA—finding Tiktaalik right inside the predicted geological window.',
      },
    ],
    timeline: [
      { timeLabel: '~470 MYA', title: 'Early Land Plants & Mycorrhizae', detail: 'Spores and fungal filaments turn bare mineral continents into living soils.' },
      { timeLabel: '~400 MYA', title: 'Terrestrial Arthropods & Early Insects', detail: 'Millipedes, arachnids, and wingless hexapods populate Rhynie Chert wetlands.' },
      { timeLabel: '~375 MYA', title: 'Tiktaalik roseae', detail: 'Mosaic fish–tetrapod anatomy combining gills, scales, lungs, neck mobility, and wrist bones.' },
    ],
    discoveries: [
      {
        title: 'Discovery of Tiktaalik roseae',
        dateOrYear: '2004 (Published 2006)',
        detail: 'Daeschler, Shubin, and Jenkins uncovered exquisitely preserved pectoral fin-limbs bridging Devonian fish and early tetrapods.',
        locationOrMission: 'Ellesmere Island, Nunavut, Canada',
      },
    ],
    interestingFacts: [
      'Deep Carboniferous forests trapped immense carbon volumes in coal swamps—driving atmospheric oxygen briefly near ~30–35% and allowing metre-long dragonflies like Meganeura to fly.',
      'Roughly 80–90% of modern land plants still depend on mycorrhizal fungi wrapping their roots—descended directly from those first terrestrial partnerships.',
    ],
    scientificEvidence:
      'Rhynie Chert fossil flora/arthropods, Ellesmere Island Devonian fossils (Tiktaalik), and Carboniferous paleosols.',
    evidenceCategory: 'established',
    references: [
      {
        id: 'ref-47-tiktaalik',
        title: 'UC Berkeley & University of Chicago: Origin of Tetrapods (Tiktaalik)',
        source: 'UC Berkeley / UChicago Paleontology',
        url: 'https://evolution.berkeley.edu/',
        evidenceType: 'fossil-record',
      },
    ],
    quiz: [
      {
        id: 'q-47-1',
        question: 'Which organismal partnership helped early land plants absorb scarce mineral nutrients from bare rock?',
        options: ['Deep-sea whales', 'Symbiotic mycorrhizal fungi', 'Honeybees', 'Cretaceous ferns'],
        correctIndex: 1,
        explanation: 'Fungal hyphae unlocked phosphorus and minerals from early terrestrial rock for non-vascular plants.',
      },
      {
        id: 'q-47-2',
        question: 'Why is 375-million-year-old Tiktaalik roseae a landmark transitional fossil?',
        options: [
          'It combines fish gills and scales with a flexible neck, flat crocodile-like skull, and weight-bearing wrist bones',
          'It had feathered eagle wings',
          'It lived inside deep volcanic magma',
          'It was a flowering tree',
        ],
        correctIndex: 0,
        explanation: 'Tiktaalik bridges lobe-finned fishes and four-limbed Devonian tetrapods like Acanthostega.',
      },
      {
        id: 'q-47-3',
        question: 'Why are Carboniferous coal seams rich in ancient plant carbon?',
        options: [
          'Vast swamp forests died faster than early decomposers could recycle woody lignin, burying carbon globally',
          'Astero-comets dropped coal blocks',
          'Volcanoes printed ferns into rock',
          'Sharks ate forests',
        ],
        correctIndex: 0,
        explanation: 'Lignin-rich trees accumulated in anoxic peat wetlands, locking huge carbon reserves underground.',
      },
    ],
    relatedChapterSlugs: ['endosymbiosis-and-cambrian-explosion', 'rise-of-dinosaurs-and-mammals'],
    nextPreviewHook:
      'Then 252 million years ago, catastrophic Siberian volcanism triggered Earth’s deadliest extinction—clearing the way for dinosaurs and nocturnal early mammals.',
    visualTheme: 'terrestrial',
    seoTitle: 'Chapter 47: Green Continents & Tetrapods | Evolution of Everything',
    seoDescription: 'How forests, insects, and lobe-finned tetrapods pioneered terrestrial ecosystems.',
    viewCount: 0,
    completionCount: 0,
    status: 'published',
  },
];
