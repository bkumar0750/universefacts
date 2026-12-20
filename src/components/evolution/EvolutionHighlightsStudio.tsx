import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Cpu,
  Dna,
  Egg,
  ExternalLink,
  Fish,
  Pause,
  Play,
  Ruler,
  ShieldCheck,
  Sparkles,
  Sun,
  CloudRain,
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

type FossilFocus = 'eosteus' | 'megamastax';
type SeasonMode = 'wet' | 'dry';
type InnovationId = 'through-gut' | 'amniotic-egg' | 'limb-from-fin';

const TREE_NODES = [
  { id: 'luca', label: 'LUCA (~4.2 Ga)', detail: 'Single ancestral genetic code & ATP metabolism', color: '#38bdf8' },
  { id: 'chordates', label: 'Early Chordates (~530 Ma)', detail: 'Notochord, dorsal nerve cord & one-way through-gut', color: '#0ea5e9' },
  { id: 'bony-fish', label: 'Stem Bony Fish (~436–423 Ma)', detail: 'Eosteus (3 cm) & Megamastax (>1 m) close Silurian fossil gap', color: '#f59e0b' },
  { id: 'tetrapods', label: 'Lobe-Finned & Tetrapods (~375 Ma)', detail: 'Weight-bearing limb bones evolve from muscular pectoral fins', color: '#10b981' },
  { id: 'amniotes', label: 'Amniotes & Mammals (~315–66 Ma)', detail: 'Amniotic egg conquers dry land; RetroMyelin accelerates neural signaling', color: '#a855f7' },
  { id: 'humans', label: 'Homo sapiens (~315 ka)', detail: 'Symbolic cognition, astronomy & decoding our shared evolutionary tree', color: '#ec4899' },
];

const MICROBIOME_TAXA = {
  wet: {
    label: 'Wet Season Diet (Fresh Grasses & Young Leaves)',
    summary: 'Fresh leafy forage supports abundant soluble-fiber and hemicellulose fermenters alongside core cellulose degraders.',
    bars: [
      { taxon: 'Prevotella', level: 'Dominant', width: '88%', role: 'Hemicellulose & pectin breakdown', color: 'bg-emerald-500' },
      { taxon: 'Fibrobacter', level: 'High', width: '76%', role: 'Fast fibrolytic cellulose attachment', color: 'bg-cyan-500' },
      { taxon: 'Ruminococcus', level: 'Active', width: '62%', role: 'Plant cell-wall digestion', color: 'bg-sky-500' },
      { taxon: 'Bacteroides', level: 'Baseline', width: '48%', role: 'Polysaccharide fermentation', color: 'bg-indigo-500' },
    ],
  },
  dry: {
    label: 'Dry Season Diet (Bark, Twigs & Fibrous Browsing)',
    summary: 'Lignin-rich bark and mature stems shift gut fermentation toward hardy specialized cellulose and woody-fiber degraders.',
    bars: [
      { taxon: 'Ruminococcus', level: 'Dominant', width: '92%', role: 'Dense crystalline cellulose digestion', color: 'bg-amber-500' },
      { taxon: 'Fibrobacter', level: 'High', width: '82%', role: 'Lignocellulose adhesion & hydrolysis', color: 'bg-orange-500' },
      { taxon: 'Bacteroides', level: 'Active', width: '60%', role: 'Secondary woody metabolite turnover', color: 'bg-rose-500' },
      { taxon: 'Prevotella', level: 'Reduced', width: '38%', role: 'Residual leaf & shoot fermentation', color: 'bg-emerald-500' },
    ],
  },
};

const INNOVATIONS: {
  id: InnovationId;
  title: string;
  tag: string;
  caption: string;
  summary: string;
  image: string;
}[] = [
  {
    id: 'through-gut',
    title: '1. The One-Way Through-Gut',
    tag: 'Early Animal Digestive Canal',
    caption: 'Sequential digestion from mouth to anus',
    summary:
      'Separating food intake from waste exit allowed early bilaterian animals to process sediment and prey continuously, fueling larger active bodies and burrowing Cambrian ecosystems.',
    image: '/images/evolution/ch44-cambrian-explosion-animal-diversity.jpg',
  },
  {
    id: 'amniotic-egg',
    title: '2. The Amniotic Egg',
    tag: 'Private Pond on Dry Land (~315 Ma)',
    caption: 'Protective amnion membrane, yolk & porous shell',
    summary:
      'Enclosing the embryo inside an amniotic fluid sac with yolk nutrition and gas-exchanging membranes freed vertebrates from returning to ponds to reproduce.',
    image: '/images/evolution/ch49-carboniferous-coal-forests-first-amniotes.jpg',
  },
  {
    id: 'limb-from-fin',
    title: '3. Fins-to-Limbs Blueprint',
    tag: 'Devonian Lobe-Finned Transition (~375 Ma)',
    caption: 'Humerus–radius–ulna architecture in tetrapods',
    summary:
      'Pre-existing muscular fin bones inside sarcopterygian fishes rearranged into weight-bearing wrists, elbows, and digits—still conserved across human hands, whale flippers, and bird wings.',
    image: '/images/evolution/ch47-devonian-tetrapods.jpg',
  },
];

export const EvolutionHighlightsStudio: React.FC = () => {
  const [animating, setAnimating] = useState(true);
  const [activeTreeStep, setActiveTreeStep] = useState<number>(2);
  const [fossilFocus, setFossilFocus] = useState<FossilFocus>('eosteus');
  const [season, setSeason] = useState<SeasonMode>('wet');
  const [activeInnovation, setActiveInnovation] = useState<InnovationId>('amniotic-egg');

  const microbiome = MICROBIOME_TAXA[season];
  const selectedInno = INNOVATIONS.find((i) => i.id === activeInnovation) || INNOVATIONS[1];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* ── 1. COMMON ANCESTRY OPENING & ANIMATED PHYLOGENETIC TREE ─────── */}
      <section className="rounded-2xl bg-slate-950 border border-cyan-500/30 p-4 sm:p-6 text-white space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-bold text-cyan-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>2026 Evolutionary Synthesis · Common Ancestry</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-0.5">
              From Fish to Human: Four Billion Years of Connection
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setAnimating((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-mono text-cyan-200 transition-colors"
          >
            {animating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{animating ? 'Pause Signals' : 'Animate Tree'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              Every living thing on Earth shares a single common ancestor. From primordial microscopic cells to savanna elephants, ostriches, and the human brain, evolution is a continuous web of survival, chance, and biological partnership.
            </p>
            <p>
              In <strong className="text-white">March 2026</strong>, landmark <em className="text-cyan-300">Nature</em> studies by China’s Institute of Vertebrate Paleontology and Paleoanthropology (IVPP) unveiled fossils closing a 10-million-year Silurian gap near the dawn of bony fishes—right before ray-finned fishes and the lobe-finned lineage leading to tetrapods and humans diverged.
            </p>
          </div>

          {/* Animated Branching Tree SVG */}
          <div className="lg:col-span-7 rounded-xl bg-slate-900/90 border border-white/10 p-3 sm:p-4 space-y-3">
            <svg
              viewBox="0 0 640 165"
              className="w-full h-auto"
              role="img"
              aria-label="Animated evolutionary tree linking LUCA to bony fish (Eosteus and Megamastax), tetrapods, mammals, and humans"
            >
              <line x1="35" y1="84" x2="600" y2="84" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
              <line
                x1="35"
                y1="84"
                x2="600"
                y2="84"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeDasharray="10 10"
                strokeLinecap="round"
              >
                {animating && (
                  <animate attributeName="stroke-dashoffset" from="40" to="0" dur="1.8s" repeatCount="indefinite" />
                )}
              </line>

              {/* Branch split rays: Ray-finned fish side */}
              <path d="M 275 84 C 315 84, 340 28, 410 28" fill="none" stroke="#38bdf8" strokeWidth="1.75" strokeOpacity="0.65" />
              <text x="418" y="32" fill="#7dd3fc" fontSize="10" fontFamily="monospace">Ray-Finned Fish (~30,000+ spp.)</text>

              {/* Node Markers */}
              {TREE_NODES.map((node, idx) => {
                const cx = 52 + idx * 107;
                const active = activeTreeStep === idx;
                return (
                  <g
                    key={node.id}
                    onClick={() => setActiveTreeStep(idx)}
                    className="cursor-pointer"
                  >
                    {active && (
                      <circle cx={cx} cy="84" r="15" fill={node.color} fillOpacity="0.22" />
                    )}
                    <circle
                      cx={cx}
                      cy="84"
                      r={active ? 9 : 6.5}
                      fill={node.color}
                      stroke="#0f172a"
                      strokeWidth="2"
                    />
                    <text
                      x={cx}
                      y={idx % 2 === 0 ? 116 : 58}
                      textAnchor="middle"
                      fill={active ? '#ffffff' : '#cbd5e1'}
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight={active ? 'bold' : 'normal'}
                    >
                      {node.label.split(' (')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="p-3 rounded-xl bg-slate-950/90 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-mono font-bold text-cyan-300 block">{TREE_NODES[activeTreeStep].label}</span>
                <span className="text-slate-300">{TREE_NODES[activeTreeStep].detail}</span>
              </div>
              <div className="flex gap-1 shrink-0">
                {TREE_NODES.map((n, i) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setActiveTreeStep(i)}
                    className={`w-6 h-6 rounded-lg font-mono text-[10px] font-bold transition-colors ${
                      activeTreeStep === i ? 'bg-cyan-500 text-slate-950' : 'bg-white/10 text-slate-300 hover:bg-white/20'
                    }`}
                    aria-label={`Select node ${n.label}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. THE 10-MILLION-YEAR SILURIAN FOSSIL GAP ──────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <span className="text-[11px] font-mono font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              Paleontology Discovery · Nature (March 2026)
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
              <Fish className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>Closing the Silurian Bony Fish Gap</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <ScienceMediaBadge kind="Artist's Concept" source="Paleobiology Reconstruction · Nature 2026" className="!bg-slate-900 text-amber-200" />
          </div>
        </div>

        {/* Interactive Split Cards: Eosteus vs Megamastax */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card 1: Eosteus chongqingensis */}
          <div
            onClick={() => setFossilFocus('eosteus')}
            className={`rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col justify-between ${
              fossilFocus === 'eosteus'
                ? 'border-amber-500 ring-1 ring-amber-500/40 bg-white dark:bg-slate-900/90 shadow-lg'
                : 'border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-amber-500/40'
            }`}
          >
            <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-950">
              <SafeImage
                src="/images/evolution/eosteus-chongqingensis.jpg"
                fallbackSrc="/images/diversity-of-life-evolution.jpg"
                alt="Scientific life reconstruction of Eosteus chongqingensis, a 3-centimeter Early Silurian stem bony fish"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-85" />
              <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-500 text-slate-950">
                436 Ma · Early Silurian
              </span>
              <span className="absolute bottom-2 left-2.5 right-2.5 text-[11px] font-mono text-slate-100 bg-slate-950/80 px-2 py-0.5 rounded truncate">
                Length: ~3 cm · Chongqing Lagerstätte, China
              </span>
            </div>

            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white italic">
                  Eosteus chongqingensis
                </h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300">
                  Earliest Articulated
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Preserved head-to-tail at just 3 cm long, <em>Eosteus</em> is the oldest complete bony fish body fossil—pushing core osteichthyan anatomy back ~10 million years earlier than previously documented and combining ray-finned fulcra with primitive fin spines.
              </p>
            </div>
          </div>

          {/* Card 2: Megamastax amblyodus */}
          <div
            onClick={() => setFossilFocus('megamastax')}
            className={`rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col justify-between ${
              fossilFocus === 'megamastax'
                ? 'border-sky-500 ring-1 ring-sky-500/40 bg-white dark:bg-slate-900/90 shadow-lg'
                : 'border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-sky-500/40'
            }`}
          >
            <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-950">
              <SafeImage
                src="/images/evolution/megamastax-amblyodus.jpg"
                fallbackSrc="/images/diversity-of-life-evolution.jpg"
                alt="Scientific life reconstruction of Megamastax amblyodus, a 1-meter Late Silurian predatory stem bony fish"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-85" />
              <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-sky-500 text-slate-950">
                423 Ma · Late Silurian
              </span>
              <span className="absolute bottom-2 left-2.5 right-2.5 text-[11px] font-mono text-slate-100 bg-slate-950/80 px-2 py-0.5 rounded truncate">
                Length: ~100+ cm · Kuanti Formation, Yunnan
              </span>
            </div>

            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white italic">
                  Megamastax amblyodus
                </h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300">
                  HRCT Skull 2026
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Exceeding 1 meter in length, <em>Megamastax</em> was the apex predator of Silurian seas. Newly analyzed articulated skull fossils with high-resolution CT imaging revealed inner tooth cushions placing it squarely on the stem before modern bony fishes split.
              </p>
            </div>
          </div>
        </div>

        {/* Scale Bar + 10-Million-Year Gap Timeline */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-white space-y-3 font-mono text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-300">
              <Ruler className="w-3.5 h-3.5" />
              <span>Early Bony Fish Body Scale Range (3 cm → 100+ cm)</span>
            </span>
            <span className="text-slate-400 text-[11px]">436 Ma (Eosteus) ➔ 423 Ma (Megamastax)</span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end pt-1 text-center">
            <div className="bg-white/5 p-2.5 rounded-lg border border-amber-500/30 space-y-1.5">
              <div className="h-2 w-4 mx-auto rounded-full bg-amber-400" />
              <span className="block font-bold text-amber-300 text-[11px]">3 cm</span>
              <span className="block text-[10px] text-slate-400 font-sans truncate">Eosteus</span>
            </div>
            <div className="bg-white/5 p-2.5 rounded-lg border border-emerald-500/30 space-y-1.5">
              <div className="h-2 w-12 sm:w-16 mx-auto rounded-full bg-emerald-400" />
              <span className="block font-bold text-emerald-300 text-[11px]">~18 cm</span>
              <span className="block text-[10px] text-slate-400 font-sans truncate">Human Hand</span>
            </div>
            <div className="bg-white/5 p-2.5 rounded-lg border border-sky-500/30 space-y-1.5">
              <div className="h-2 w-full rounded-full bg-sky-400" />
              <span className="block font-bold text-sky-300 text-[11px]">100+ cm</span>
              <span className="block text-[10px] text-slate-400 font-sans truncate">Megamastax</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. INVISIBLE EVOLUTION: RETROMYELIN & ELEPHANT MICROBIOME ─────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Card A: RetroMyelin Viral Gift */}
        <section className="glass-panel rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-purple-500/10 border border-purple-500/30 text-purple-700 dark:text-purple-300">
              <Cpu className="w-3.5 h-3.5 text-purple-500" />
              <span>INVISIBLE EVOLUTION · CELL (2024)</span>
            </div>
            <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              RetroMyelin: A Viral Switch Behind Fast Thought
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Ancient retroviral sequences (<em>RNLTR12-int</em> / <strong>RetroMyelin</strong>) integrated into early jawed vertebrate genomes. Transcribed RNA binds transcription factor <strong>SOX10</strong> to switch on <strong>myelin basic protein (MBP)</strong>—wrapping nerves in insulating myelin sheaths that accelerate brain and reflex conduction across fish, amphibians, birds, and mammals.
            </p>
          </div>

          {/* Animated Neuron & Viral Integration Box */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white space-y-2">
            <svg
              viewBox="0 0 460 95"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram of RetroMyelin viral RNA binding SOX10 to wrap neuronal axon with insulating myelin sheaths"
            >
              {/* Retrovirus badge */}
              <rect x="8" y="22" width="112" height="50" rx="10" fill="#3b0764" stroke="#a855f7" strokeWidth="1.5" />
              <text x="64" y="42" textAnchor="middle" fill="#e9d5ff" fontSize="9.5" fontFamily="monospace" fontWeight="bold">RetroMyelin</text>
              <text x="64" y="57" textAnchor="middle" fill="#c084fc" fontSize="8.5" fontFamily="monospace">RNA + SOX10</text>

              {/* Connecting Arrow */}
              <line x1="122" y1="47" x2="154" y2="47" stroke="#22d3ee" strokeWidth="2" strokeDasharray="4 4">
                {animating && <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.2s" repeatCount="indefinite" />}
              </line>

              {/* Neuron Soma + Axon with Myelin Sheaths */}
              <circle cx="174" cy="47" r="16" fill="#0ea5e9" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="2" />
              <text x="174" y="50" textAnchor="middle" fill="#e0f2fe" fontSize="8" fontFamily="monospace">Soma</text>
              <line x1="190" y1="47" x2="438" y2="47" stroke="#38bdf8" strokeWidth="2.5" />
              {[208, 266, 324, 382].map((x) => (
                <rect key={x} x={x} y="37" width="44" height="20" rx="6" fill="#22d3ee" fillOpacity="0.25" stroke="#22d3ee" strokeWidth="1.5" />
              ))}
              {animating && (
                <circle r="4.5" cy="47" fill="#fde047">
                  <animate attributeName="cx" from="190" to="440" dur="1.3s" repeatCount="indefinite" />
                </circle>
              )}
              <text x="315" y="76" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="monospace">
                Saltatory Conduction via MBP Myelin Sheaths →
              </text>
            </svg>
          </div>
        </section>

        {/* Card B: Elephant Gut Microbiome Partnership */}
        <section className="glass-panel rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
                <Activity className="w-3.5 h-3.5 text-emerald-500" />
                <span>MICROBIAL PARTNERSHIP</span>
              </div>

              <div className="flex gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-white/10 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => setSeason('wet')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-colors ${
                    season === 'wet' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <CloudRain className="w-3 h-3" />
                  <span>Wet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSeason('dry')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-colors ${
                    season === 'dry' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Sun className="w-3 h-3" />
                  <span>Dry</span>
                </button>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
              Symbiotic Herbivory: Elephant Gut Microbiome
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {microbiome.summary}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white space-y-2.5 font-mono text-xs">
            <div className="text-[10px] text-emerald-300 uppercase font-bold truncate">
              {microbiome.label}
            </div>
            {microbiome.bars.map((bar) => (
              <div key={bar.taxon} className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span>
                    <em className="text-white font-bold">{bar.taxon}</em>{' '}
                    <span className="text-slate-400 hidden sm:inline">· {bar.role}</span>
                  </span>
                  <span className="text-emerald-300 font-bold">{bar.level}</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-500 ${bar.color}`} style={{ width: bar.width }} />
                </div>
              </div>
            ))}
            <div className="pt-1 flex justify-end">
              <Link
                to="/species/african-elephant"
                className="inline-flex items-center gap-1 text-[11px] text-cyan-300 hover:underline font-bold"
              >
                <span>Inspect Elephant Profile</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* ── 4. THREE KEY EVOLUTIONARY INNOVATIONS ────────────────────────── */}
      <section className="glass-panel rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
              Morphological Milestones
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
              Three Innovations That Reshaped Vertebrate Life
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {INNOVATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveInnovation(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors border ${
                  activeInnovation === item.id
                    ? 'bg-sky-600 text-white border-sky-600 font-bold'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {item.title.split('. ')[1]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {INNOVATIONS.map((item) => {
            const active = item.id === selectedInno.id;
            return (
              <article
                key={item.id}
                onClick={() => setActiveInnovation(item.id)}
                className={`rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col justify-between ${
                  active
                    ? 'border-sky-500 ring-1 ring-sky-500/35 bg-white dark:bg-slate-900/90 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 hover:border-sky-500/40'
                }`}
              >
                <div className="relative h-36 sm:h-40 overflow-hidden bg-slate-950">
                  {item.id === 'through-gut' ? (
                    <svg
                      viewBox="0 0 360 150"
                      className="w-full h-full block bg-slate-950"
                      role="img"
                      aria-label="Schematic cutaway of a bilaterian one-way through-gut from mouth to anus"
                    >
                      <defs>
                        <linearGradient id="gutBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#0f172a" />
                          <stop offset="50%" stopColor="#1e293b" />
                          <stop offset="100%" stopColor="#0f172a" />
                        </linearGradient>
                        <linearGradient id="gutCanalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#22d3ee" />
                          <stop offset="55%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                      </defs>
                      {/* Outer bilaterian body envelope */}
                      <path
                        d="M 44 76 C 44 38, 125 32, 185 36 C 255 40, 312 52, 318 76 C 312 100, 255 112, 185 116 C 125 120, 44 114, 44 76 Z"
                        fill="url(#gutBodyGrad)"
                        stroke="#38bdf8"
                        strokeOpacity="0.45"
                        strokeWidth="1.8"
                      />
                      {/* One-way through-gut canal */}
                      <path
                        d="M 46 76 L 98 76 C 125 76, 132 58, 158 58 C 185 58, 195 94, 224 94 C 248 94, 260 76, 314 76"
                        fill="none"
                        stroke="url(#gutCanalGrad)"
                        strokeWidth="11"
                        strokeLinecap="round"
                        strokeOpacity="0.25"
                      />
                      <path
                        d="M 46 76 L 98 76 C 125 76, 132 58, 158 58 C 185 58, 195 94, 224 94 C 248 94, 260 76, 314 76"
                        fill="none"
                        stroke="url(#gutCanalGrad)"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeDasharray="6 6"
                      />
                      {/* Animated nutrient pulse nodes */}
                      <circle cx="88" cy="76" r="4.5" fill="#22d3ee" className="animate-pulse" />
                      <circle cx="172" cy="65" r="5" fill="#38bdf8" />
                      <circle cx="242" cy="87" r="4.5" fill="#10b981" className="animate-pulse" />
                      {/* Anatomical labels */}
                      <text x="52" y="132" fill="#67e8f9" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                        MOUTH (INTAKE)
                      </text>
                      <text x="148" y="49" fill="#93c5fd" fontSize="9" fontFamily="monospace">
                        MIDGUT ENZYMES
                      </text>
                      <text x="258" y="132" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                        ANUS (EXIT)
                      </text>
                    </svg>
                  ) : item.id === 'amniotic-egg' ? (
                    <svg
                      viewBox="0 0 360 150"
                      className="w-full h-full block bg-slate-950"
                      role="img"
                      aria-label="Cutaway schematic of an amniotic egg showing calcareous shell, amniotic sac, embryo, yolk sac, and allantois"
                    >
                      {/* Calcareous shell */}
                      <ellipse cx="180" cy="84" rx="108" ry="50" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" strokeOpacity="0.7" />
                      {/* Chorion / albumen zone */}
                      <ellipse cx="180" cy="84" rx="98" ry="42" fill="#1e293b" fillOpacity="0.65" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
                      {/* Allantois waste/gas sac */}
                      <ellipse cx="232" cy="96" rx="32" ry="18" fill="#fb7185" fillOpacity="0.22" stroke="#fda4af" strokeWidth="1.2" />
                      {/* Yolk sac */}
                      <circle cx="192" cy="98" r="22" fill="#f59e0b" fillOpacity="0.32" stroke="#fbbf24" strokeWidth="1.6" />
                      {/* Amnion protective fluid sac */}
                      <ellipse cx="146" cy="80" rx="42" ry="27" fill="#0284c7" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.8" />
                      {/* Embryo */}
                      <path
                        d="M 134 69 C 122 75, 126 91, 146 93 C 160 94, 168 83, 162 73 C 156 66, 144 65, 134 69 Z"
                        fill="#e0f2fe"
                        fillOpacity="0.88"
                      />
                      <circle cx="137" cy="74" r="2.2" fill="#0f172a" />
                      {/* Labels */}
                      <text x="14" y="54" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                        POROUS SHELL
                      </text>
                      <text x="14" y="138" fill="#7dd3fc" fontSize="9" fontFamily="monospace" fontWeight="700">
                        AMNION (FLUID SAC)
                      </text>
                      <text x="278" y="48" fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="700">
                        YOLK SAC
                      </text>
                      <text x="278" y="136" fill="#fda4af" fontSize="9" fontFamily="monospace">
                        ALLANTOIS
                      </text>
                    </svg>
                  ) : (
                    <>
                      <SafeImage
                        src={item.image}
                        fallbackSrc="/images/diversity-of-life-evolution.jpg"
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                    </>
                  )}
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/90 text-sky-300 border border-sky-500/30">
                    {item.tag}
                  </span>
                </div>
                <div className="p-3.5 sm:p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                      {item.id === 'amniotic-egg' && <Egg className="w-4 h-4 text-amber-500 shrink-0" />}
                      {item.id === 'through-gut' && <Dna className="w-4 h-4 text-cyan-500 shrink-0" />}
                      {item.id === 'limb-from-fin' && <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />}
                      <span>{item.title}</span>
                    </h3>
                    <p className="text-[11px] font-mono text-sky-700 dark:text-sky-300 mt-0.5">{item.caption}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-1.5">{item.summary}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Source Footer */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span>Primary Citations: IVPP / CAS &amp; Nature (March 2026) · Ghosh et al., Cell (2024)</span>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.nature.com/" target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1">
              <span>Nature Osteichthyes 2026</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <a href="https://www.cell.com/cell/fulltext/S0092-8674(24)00055-2" target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1">
              <span>Cell RetroMyelin</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
