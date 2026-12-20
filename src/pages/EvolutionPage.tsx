import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Clock,
  Compass,
  Dna,
  ExternalLink,
  Globe,
  Layers,
  Maximize2,
  Microscope,
  Orbit,
  ShieldCheck,
  TreeDeciduous,
  X,
} from 'lucide-react';
import { EVOLUTION_EPOCHS_DATA, type EvolutionaryEpoch } from '../data/evolutionData';
import { SafeImage } from '../components/SafeImage';
import { EvolutionHighlightsStudio } from '../components/evolution/EvolutionHighlightsStudio';
import { getPublicEvolution } from '../lib/api/publicApi';

const EPOCH_IMAGES: Record<string, string> = {
  nucleosynthesis: '/images/evolution/ch13-lives-and-deaths-of-first-stars.jpg',
  abiogenesis: '/images/evolution/ch31-hydrothermal-origin.jpg',
  luca: '/images/evolution/ch35-stromatolites.jpg',
  goe: '/images/evolution/ch38-banded-iron.jpg',
  eukaryotes: '/images/evolution/ch40-rise-of-complex-cells-early-eukaryotes.jpg',
  cambrian: '/images/evolution/ch42-burgess-shale.jpg',
  terrestrial: '/images/evolution/ch47-devonian-tetrapods.jpg',
  anthropocene: '/images/evolution/ch67-homo-sapiens-emergence.jpg',
};

interface ScaleBandItem {
  name: string;
  size: string;
  note: string;
}

interface ScaleBand {
  id: string;
  label: string;
  range: string;
  accent: string;
  summary: string;
  items: ScaleBandItem[];
}

interface EvolutionMechanism {
  id: string;
  name: string;
  driver: string;
  description: string;
  timescale: string;
  example: string;
}

const SCALE_BANDS: ScaleBand[] = [
  {
    id: 'cosmic',
    label: 'Cosmic & Planetary Scale',
    range: '10¹ m → 10²¹ m',
    accent: 'text-sky-600 dark:text-sky-400',
    summary: 'Stellar architecture sets the radiation, chemistry, and gravitational stability required for habitable planets.',
    items: [
      { name: 'Galactic Filaments & Superclusters', size: '10⁸–10⁹ ly', note: 'Large-scale cosmic web where galaxies & gas assemble' },
      { name: 'Galaxies & Stars', size: '10⁵ ly / ~10⁹ m', note: 'Nucleosynthesis factories for C, N, O, P, S' },
      { name: 'Solar System & Earth', size: '12,742 km diameter', note: 'Orbital habitable zone with liquid surface water' },
      { name: 'Blue Whale (Balaenoptera musculus)', size: '~30 m (~150 tonnes)', note: 'Largest animal ever known to evolve on Earth' },
    ],
  },
  {
    id: 'macro',
    label: 'Macro Scale',
    range: 'Meters → Kilometers',
    accent: 'text-emerald-600 dark:text-emerald-400',
    summary: 'Vascular plants and large vertebrates engineer terrestrial habitats, canopies, and apex trophic cascades.',
    items: [
      { name: 'Giant Redwood (Sequoia sempervirens)', size: '~100–115 m', note: 'Canopy vascular plants capturing solar flux' },
      { name: 'Tyrannosaurus rex (extinct)', size: '~12–13 m', note: 'Late Cretaceous apex theropod dinosaur' },
      { name: 'African Elephant & Giraffe', size: '5–7 m', note: 'Specialized mammalian herbivores & seed dispersers' },
      { name: 'Human (Homo sapiens)', size: '~1.7–1.8 m avg', note: 'Endurance bipedal primate with symbolic language' },
    ],
  },
  {
    id: 'large',
    label: 'Large Vertebrates & Insects',
    range: 'Centimeters → Meters',
    accent: 'text-amber-700 dark:text-amber-400',
    summary: 'Adaptive locomotion—wings, fins, claws, and scales—diversified across savannas, forests, and oceans.',
    items: [
      { name: 'Lion, Wolf, Deer', size: '1–3 m', note: 'Coevolved terrestrial predator–prey mammals' },
      { name: 'Eagle & Penguin', size: '~1 m', note: 'Thermoregulating avians adapted for soaring or diving' },
      { name: 'Snake, Lizard, Frog', size: '5 cm – 3 m', note: 'Ectothermic reptiles and amphibious indicators' },
      { name: 'Butterfly & Honeybee', size: '1 – 10 cm', note: 'Coevolved pollinators driving angiosperm diversity' },
    ],
  },
  {
    id: 'small',
    label: 'Small Invertebrates & Rodents',
    range: 'Millimeters → Centimeters',
    accent: 'text-cyan-600 dark:text-cyan-400',
    summary: 'Invertebrates represent the vast majority of described animal species, recycling nutrients in soil and reefs.',
    items: [
      { name: 'Mouse & Rat', size: '5 – 20 cm', note: 'Rapidly reproducing placental mammals' },
      { name: 'Dragonfly, Grasshopper, Ant, Spider', size: '1 mm – 10 cm', note: 'Exoskeleton arthropods dominating terrestrial niches' },
      { name: 'Krill & Pelagic Crustaceans', size: '1 – 6 cm', note: 'Keystone swarms linking marine plankton to whales' },
      { name: 'Earthworm, Snail, Starfish, Coral', size: '1 cm – 1 m', note: 'Soil aerators and calcifying marine ecosystem builders' },
    ],
  },
  {
    id: 'micro',
    label: 'Microscopic Cellular Scale',
    range: '0.1 – 500 Micrometers (μm)',
    accent: 'text-teal-600 dark:text-teal-400',
    summary: 'Unicellular life sustains global biogeochemical cycles, atmospheric oxygen, and soil fertility.',
    items: [
      { name: 'Bacteria & Cyanobacteria', size: '0.1 – 5 μm', note: 'Earliest metabolic innovators; nitrogen & carbon fixers' },
      { name: 'Extremophile Archaea', size: '0.5 – 4 μm', note: 'Thermophilic and halophilic domains thriving at extreme limits' },
      { name: 'Red & White Blood Cells', size: '7 – 20 μm', note: 'Oxygen transport and adaptive vertebrate immunity' },
      { name: 'Diatoms, Algae, Protozoa, Plankton', size: '5 – 500 μm', note: 'Marine primary producers generating ~50% of Earth’s O₂' },
    ],
  },
  {
    id: 'nano',
    label: 'Ultra-Microscopic Molecular Scale',
    range: 'Nanometers (10⁻⁹ m) → Femtometers',
    accent: 'text-indigo-600 dark:text-indigo-400',
    summary: 'Information storage and enzymatic catalysis operate at the boundary of chemistry and quantum physics.',
    items: [
      { name: 'Viruses', size: '20 – 300 nm', note: 'Acellular genetic vectors accelerating horizontal gene transfer' },
      { name: 'DNA Double Helix & RNA', size: '~2 nm width (DNA)', note: 'Universal digital hereditary code shared by all Earth life' },
      { name: 'Proteins & H₂O Molecules', size: '0.3 – 10 nm', note: 'Folded biochemical catalysts in liquid polar solvent' },
      { name: 'Atoms & Quantum Particles', size: '0.1 nm → ≤ 10⁻¹⁸ m', note: 'Proton gradients and electron tunneling inside cells' },
    ],
  },
];

const MECHANISMS: EvolutionMechanism[] = [
  {
    id: 'mutation',
    name: 'Mutation & Recombination',
    driver: 'Copying variance & ionizing chemistry',
    description:
      'Random DNA base substitutions, insertions, deletions, and meiotic chromosome crossing-over continuously generate novel alleles in every generation.',
    timescale: 'Every cellular replication cycle',
    example: 'Opsin gene duplication giving primates trichromatic color vision.',
  },
  {
    id: 'selection',
    name: 'Natural Selection',
    driver: 'Differential survival & reproduction',
    description:
      'Heritable traits that improve resource capture, predator avoidance, pathogen resistance, or mating success become more frequent across populations.',
    timescale: 'Generations to millennia',
    example: 'Antifreeze glycoproteins evolving independently in polar notothenioid fish.',
  },
  {
    id: 'drift',
    name: 'Genetic Drift & Bottlenecks',
    driver: 'Random sampling in finite populations',
    description:
      'Chance fluctuations alter allele frequencies regardless of adaptive benefit, accelerating divergence after founder migrations or catastrophic bottlenecks.',
    timescale: 'Rapid in small isolated groups',
    example: 'Island colonization founding new endemic finch or tortoise lineages.',
  },
  {
    id: 'symbiosis',
    name: 'Gene Flow & Endosymbiosis',
    driver: 'Migration, horizontal transfer & merger',
    description:
      'Microbes exchange genes directly across species boundaries via plasmids and viruses, while ancient endosymbiotic mergers created mitochondria and chloroplasts.',
    timescale: 'Instantaneous transfers to eons',
    example: 'Origin of all complex eukaryotes via alphaproteobacterial symbiosis.',
  },
  {
    id: 'speciation',
    name: 'Speciation & Mass Extinctions',
    driver: 'Reproductive isolation & global resets',
    description:
      'Geographic barriers and behavioral divergence split parent populations into distinct species, punctuated by five Phanerozoic extinction events that open adaptive radiations.',
    timescale: 'Thousands to millions of years',
    example: 'Post-Cretaceous radiation of whales, bats, primates, and songbirds.',
  },
];

const EVIDENCE_PILLARS = [
  {
    title: 'Molecular Phylogenetics',
    metric: '4 Nucleotides (A, C, G, T)',
    summary:
      'Comparative genome sequencing reveals nested hierarchies: humans and chimpanzees share ~98.8% of aligned DNA sequence, while conserved ribosomal genes connect all life back to LUCA.',
  },
  {
    title: 'Stratigraphic Fossil Record',
    metric: '3.48 Billion Years of Strata',
    summary:
      'Radiometrically dated rock layers document chronological transitions: fish-to-tetrapod (`Tiktaalik`), theropod-to-bird (`Archaeopteryx`), and land-mammal-to-cetacean whales (`Pakicetus`).',
  },
  {
    title: 'Homologous & Embryonic Anatomy',
    metric: 'Shared Pentadactyl Blueprint',
    summary:
      'Human hands, whale flippers, bat wings, and horse hooves share the same ancestral humerus–radius–ulna–carpal bone plan modified for different habitats.',
  },
  {
    title: 'Observable Rapid Evolution',
    metric: 'Real-Time Lab & Wild Data',
    summary:
      'Richard Lenski’s 75,000+ generation *E. coli* experiment, antibiotic resistance in bacteria, and pesticide adaptation in insects confirm evolutionary change directly within human lifetimes.',
  },
];

export const EvolutionPage: React.FC = () => {
  const [epochs, setEpochs] = useState<EvolutionaryEpoch[]>(EVOLUTION_EPOCHS_DATA);
  const [infographicUrl, setInfographicUrl] = useState<string>('/images/diversity-of-life-evolution.jpg');
  const [selectedEpochId, setSelectedEpochId] = useState<string>(EVOLUTION_EPOCHS_DATA[0]?.id || 'nucleosynthesis');
  const [selectedBandId, setSelectedBandId] = useState<string>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    let active = true;
    getPublicEvolution()
      .then((res) => {
        if (!active) return;
        if (res.epochs.length > 0) {
          setEpochs(res.epochs);
          setSelectedEpochId((prev) => (res.epochs.some((e) => e.id === prev) ? prev : res.epochs[0].id));
        }
        if (res.infographicUrl) {
          setInfographicUrl(res.infographicUrl);
        }
      })
      .catch(() => { });
    return () => {
      active = false;
    };
  }, []);

  const selectedEpoch = useMemo(
    () => epochs.find((e) => e.id === selectedEpochId) || epochs[0] || EVOLUTION_EPOCHS_DATA[0],
    [epochs, selectedEpochId],
  );

  const { t } = useTranslation(['evolution', 'navigation']);
  const visibleBands = useMemo(
    () => (selectedBandId === 'all' ? SCALE_BANDS : SCALE_BANDS.filter((b) => b.id === selectedBandId)),
    [selectedBandId],
  );

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="space-y-6 sm:space-y-10 pb-10">
      {/* ── HERO & FEATURED INFOGRAPHIC ─────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start pt-1 sm:pt-2">
        <div className="lg:col-span-5 min-w-0 space-y-4">
          <div className="eyebrow">
            <Dna className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>{t('evolution:eyebrow')}</span>
          </div>

          <h1 className="text-2xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-[1.08]">
            {t('evolution:title')}
          </h1>

          <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t('evolution:subtitle')}
          </p>

          <div className="grid grid-cols-3 gap-2 pt-0.5 text-center sm:text-left">
            <div className="p-2.5 sm:p-3 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
              <span className="font-mono font-bold text-xs sm:text-sm text-sky-700 dark:text-sky-300 block">~3.8–4.0 BYA</span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400">Earliest Life</span>
            </div>
            <div className="p-2.5 sm:p-3 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
              <span className="font-mono font-bold text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 block">~8.7M</span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400">Est. Species</span>
            </div>
            <div className="p-2.5 sm:p-3 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
              <span className="font-mono font-bold text-xs sm:text-sm text-amber-700 dark:text-amber-300 block">5 Major</span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400">Extinctions</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 pt-0.5">
            <Link
              to="/evolution-of-everything"
              className="col-span-2 sm:col-span-1 justify-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 shadow-md transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>{t('evolution:exploreStoryCta')}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" strokeWidth={1.75} />
            </Link>
            <a
              href="#epochs"
              className="justify-center inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-100 glass-button"
            >
              <span>Timeline</span>
            </a>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="justify-center inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold glass-button text-slate-800 dark:text-slate-100"
            >
              <Maximize2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
              <span>Full Chart</span>
            </button>
            <Link
              to="/species"
              className="justify-center inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
            >
              <Dna className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Species</span>
            </Link>
            <Link
              to="/earth"
              className="justify-center inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold glass-button text-slate-800 dark:text-slate-100"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} />
              <span>Earth 3D</span>
            </Link>
          </div>
        </div>

        {/* Uploaded Visual Plate */}
        <figure className="lg:col-span-7 min-w-0 rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-lg">
          <div className="relative group">
            <SafeImage
              src={infographicUrl}
              fallbackSrc="/images/diversity-of-life-evolution.jpg"
              alt="The Incredible Diversity of Life on Earth — scale chart from quantum particles, DNA, and microbes up to blue whales, giant redwoods, Earth, and galaxies"
              className="w-full h-auto object-cover block"
            />
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/85 hover:bg-slate-900 text-white text-xs font-mono border border-white/15 backdrop-blur-sm transition-colors"
              aria-label="Expand Diversity of Life chart"
            >
              <Maximize2 className="w-3.5 h-3.5 text-sky-400" strokeWidth={1.75} />
              <span>Expand Plate</span>
            </button>
          </div>
          <figcaption className="px-4 py-3 bg-white dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span>
              <strong className="text-slate-900 dark:text-white">Visual Atlas Plate:</strong> Scale of Biological & Cosmic Structure (quantum scale ≤ 10⁻¹⁸ m to galaxies).
            </span>
            <span className="font-mono text-[11px] text-sky-700 dark:text-sky-400">
              Census estimate: ~8.7M eukaryotic species
            </span>
          </figcaption>
        </figure>
      </section>

      {/* ── EVOLUTION OF EVERYTHING DOCUMENTARY GATEWAY ───────────────────── */}
      <section className="rounded-2xl bg-slate-950 border border-sky-500/30 p-4 sm:p-6 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider font-bold text-sky-400">
            <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Interactive Chapter Series · 10 Eras</span>
          </div>
          <h2 className="font-display text-lg sm:text-2xl font-bold text-white">
            {t('evolution:story.title')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {t('evolution:story.subtitle')}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            to="/evolution-of-everything"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md transition-colors"
          >
            <span>{t('evolution:story.allChaptersBtn')}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
          <Link
            to="/evolution-of-everything/emergence-of-homo-sapiens"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sky-200 text-xs font-mono font-semibold transition-colors"
          >
            <span>Ch. 67: Homo sapiens</span>
          </Link>
        </div>
      </section>

      {/* ── 2026 EVOLUTION HIGHLIGHTS & ANIMATED BREAKTHROUGHS STUDIO ────── */}
      <EvolutionHighlightsStudio />

      <hr className="section-divider" />

      {/* ── SECTION 1: DEEP-TIME EVOLUTIONARY EPOCHS ─────────────────────── */}
      <section id="epochs" className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider font-semibold">
              Deep Time Chronology
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-1">
              {epochs.length} Major Transitions in Cosmic & Biological Evolution
            </h2>
          </div>
          <Link
            to="/timeline"
            className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
          >
            <span>Open Cosmic Timeline</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Epoch Selector List (horizontal snap pills on mobile, stacked list on desktop) */}
          <div className="lg:col-span-5 min-w-0 flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1.5 -mx-1 px-1 lg:mx-0 lg:px-0 lg:overflow-visible lg:block lg:space-y-2">
            {epochs.map((epoch, idx) => {
              const active = epoch.id === selectedEpoch.id;
              return (
                <button
                  key={epoch.id}
                  type="button"
                  onClick={() => setSelectedEpochId(epoch.id)}
                  className={`w-[72vw] max-w-[260px] lg:w-full lg:max-w-none shrink-0 snap-start text-left p-3 sm:p-3.5 rounded-xl border transition-colors ${active
                    ? 'bg-sky-500/10 border-sky-500/50 text-slate-900 dark:text-white'
                    : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-sky-500/35 text-slate-700 dark:text-slate-300'
                    }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <span className={active ? 'text-sky-700 dark:text-sky-300 font-semibold' : 'text-slate-500 dark:text-slate-400'}>
                      0{idx + 1} · {epoch.timeAgo}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {epoch.domain}
                    </span>
                  </div>
                  <p className="font-display font-bold text-sm mt-1 truncate lg:whitespace-normal">{epoch.title}</p>
                </button>
              );
            })}
          </div>

          {/* Selected Epoch Brief */}
          <div className="lg:col-span-7 min-w-0 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-4 lg:sticky lg:top-24">
            <div className="relative h-36 sm:h-48 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
              <SafeImage
                src={EPOCH_IMAGES[selectedEpoch.id] || '/images/diversity-of-life-evolution.jpg'}
                fallbackSrc="/images/diversity-of-life-evolution.jpg"
                alt={`${selectedEpoch.title} — ${selectedEpoch.era}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-sky-200 bg-slate-950/85 px-2.5 py-0.5 rounded-full border border-sky-500/30">
                <Clock className="w-3 h-3" strokeWidth={1.75} />
                <span>{selectedEpoch.era}</span>
              </span>
              <span className="absolute top-2.5 right-2.5 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950">
                {selectedEpoch.timeAgo}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
              {selectedEpoch.title}
            </h3>

            <p className="text-xs sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              {selectedEpoch.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[11px] font-mono font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                  Key Evolutionary Milestone
                </span>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{selectedEpoch.milestone}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[11px] font-mono font-semibold uppercase text-sky-700 dark:text-sky-400">
                  Primary Empirical Evidence
                </span>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{selectedEpoch.keyEvidence}</p>
              </div>
            </div>

            <div className="px-4 py-3 rounded-xl bg-sky-500/5 border border-sky-500/20 flex items-start gap-2.5 text-xs">
              <Orbit className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" strokeWidth={1.75} />
              <span className="text-slate-700 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-white">Planetary Environment:</strong> {selectedEpoch.atmosphereState}
              </span>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── SECTION 2: SCALE OF BIOLOGICAL & PHYSICAL COMPLEXITY ─────────── */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-semibold">
              Multi-Order Biodiversity Atlas
            </p>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-1">
              Scale of Life: From Quantum Particles to Galaxies
            </h2>
          </div>

          <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-1.5 pb-1 max-w-full">
            <button
              type="button"
              onClick={() => setSelectedBandId('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${selectedBandId === 'all'
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-500/40'
                }`}
            >
              All 6 Scales
            </button>
            {SCALE_BANDS.map((band) => (
              <button
                key={band.id}
                type="button"
                onClick={() => setSelectedBandId(band.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${selectedBandId === band.id
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-500/40'
                  }`}
              >
                {band.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {visibleBands.map((band) => (
            <div
              key={band.id}
              className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Layers className={`w-4 h-4 ${band.accent}`} strokeWidth={1.75} />
                    <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">{band.label}</h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{band.summary}</p>
                </div>
                <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {band.range}
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
                {band.items.map((item) => (
                  <div
                    key={item.name}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1"
                  >
                    <p className="font-display font-semibold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                      {item.name}
                    </p>
                    <p className={`font-mono text-[11px] sm:text-xs font-semibold ${band.accent}`}>{item.size}</p>
                    <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── SECTION 3: FIVE MECHANISMS OF EVOLUTIONARY CHANGE ────────────── */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-wider font-semibold">
            Modern Evolutionary Synthesis
          </p>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-1">
            Five Core Mechanisms Driving Evolution
          </h2>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 overflow-hidden divide-y divide-slate-200 dark:divide-slate-800">
          {MECHANISMS.map((mech, index) => (
            <div key={mech.id} className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-4 space-y-1">
                <span className="font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400 uppercase">
                  Mechanism 0{index + 1} · {mech.timescale}
                </span>
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">{mech.name}</h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">{mech.driver}</p>
              </div>
              <p className="lg:col-span-5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {mech.description}
              </p>
              <div className="lg:col-span-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] font-mono font-semibold uppercase text-emerald-700 dark:text-emerald-400 block mb-1">
                  Observed Case
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{mech.example}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      {/* ── SECTION 4: EMPIRICAL EVIDENCE & ASTROBIOLOGY CONNECTION ───────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div>
            <p className="text-xs font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider font-semibold">
              Scientific Verification
            </p>
            <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white mt-1">
              Converging Lines of Evidence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EVIDENCE_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <Microscope className="w-4 h-4 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
                  <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{pillar.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{pillar.summary}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Astrobiology Bridge */}
        <aside className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 uppercase">
            <Compass className="w-4 h-4" strokeWidth={1.75} />
            <span>Astrobiology & Cosmic Context</span>
          </div>

          <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
            Is Biological Evolution Universal?
          </h3>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Earth remains the only confirmed inhabited world, yet missions across the Solar System and exoplanet surveys have revealed abundant organic building blocks and subsurface oceans beyond our planet:
          </p>

          <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2.5">
              <Atom className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" strokeWidth={1.75} />
              <span>
                <strong className="text-slate-900 dark:text-white">Ocean Moons:</strong> Europa, Enceladus, and Titan host liquid oceans or complex hydrocarbon chemistry beneath icy crusts.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <TreeDeciduous className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" strokeWidth={1.75} />
              <span>
                <strong className="text-slate-900 dark:text-white">Exoplanet Biosignatures:</strong> Telescopes inspect rocky exoplanet atmospheres for simultaneous O₂/O₃ and CH₄ disequilibrium.
              </span>
            </li>
          </ul>

          <div className="pt-2 flex flex-wrap gap-2">
            <Link
              to="/exoplanets"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors"
            >
              <span>Browse Exoplanets</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>
            <Link
              to="/moons"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold glass-button text-slate-800 dark:text-slate-100"
            >
              <span>Inspect Ocean Moons</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 uppercase">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
              <span>Primary Scientific References</span>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-mono">
              <a
                href="https://astrobiology.nasa.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                <span>NASA Astrobiology</span>
                <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
              </a>
              <a
                href="https://humanorigins.si.edu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                <span>Smithsonian Human Origins</span>
                <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
              </a>
              <a
                href="https://evolution.berkeley.edu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                <span>UC Berkeley Evolution</span>
                <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
              </a>
              <Link to="/facts" className="text-amber-700 dark:text-amber-400 hover:underline inline-flex items-center gap-1">
                <BookOpen className="w-3 h-3" strokeWidth={1.75} />
                <span>Verified Facts</span>
              </Link>
            </div>
          </div>
        </aside>
      </section>

      {/* ── CLOSING COMMON ANCESTRY ANCHOR ───────────────────────────────── */}
      <section className="rounded-2xl bg-slate-950 border border-emerald-500/30 p-5 sm:p-8 text-white text-center space-y-3 shadow-xl">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">
          <Dna className="w-3.5 h-3.5" />
          <span>ONE ANCESTOR · EVERY LIVING THING</span>
        </span>
        <h2 className="text-xl sm:text-3xl font-display font-extrabold text-white">
          From Ancient Silurian Seas to the Human Mind
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
          From microscopic ancestral cells to 436-million-year-old bony fishes, symbiotic microbiomes, and complex genomes—every species on Earth is a branch of one shared evolutionary story.
        </p>
        <div className="pt-1 flex flex-wrap justify-center gap-2.5">
          <Link
            to="/evolution-of-everything"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md transition-colors"
          >
            <span>Explore Evolution of Everything</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </Link>
          <Link
            to="/timeline"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sky-200 text-xs font-semibold transition-colors"
          >
            <span>Open Cosmic Timeline</span>
          </Link>
        </div>
      </section>

      {/* ── FULLSCREEN PLATE LIGHTBOX ────────────────────────────────────── */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Diversity of Life Evolution Infographic"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="max-w-6xl w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-4">
              <span className="text-xs font-mono font-semibold text-slate-200">
                The Incredible Diversity of Life on Earth — Full Scale Chart
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                aria-label="Close chart modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-black flex items-center justify-center">
              <SafeImage
                src={infographicUrl}
                fallbackSrc="/images/diversity-of-life-evolution.jpg"
                alt="The Incredible Diversity of Life on Earth full-resolution chart"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
