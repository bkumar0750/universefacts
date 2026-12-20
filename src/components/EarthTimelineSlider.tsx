import React, { useState } from 'react';
import { Clock, Sparkles } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface TimelineStage {
  id: string;
  time: string;
  title: string;
  badge: string;
  image: string;
  description: string;
  atmosphere: string;
  temperature: string;
  lifeStatus: string;
  sourceUrl: string;
}

const TIMELINE_STAGES: TimelineStage[] = [
  {
    id: 't-1',
    time: '~4.54–4.50 BYA',
    title: 'Earth Formation & Theia Giant Impact',
    badge: 'HADEAN EON',
    image: '/images/evolution/ch24-theia-giant-impact-nasa.jpg',
    description: 'Accretion of dust and rocky planetesimals in the solar nebula (~4.54 BYA). A Mars-sized protoplanet (Theia) collides with proto-Earth (~40–90 Myr later), ejecting debris that coalesces into the Moon.',
    atmosphere: 'Methane, Carbon Dioxide, Water Vapor, Nitrogen (No Free Oxygen)',
    temperature: '>1,200°C (Molten Magma Surface)',
    lifeStatus: 'Prebiotic Chemistry Stage',
    sourceUrl: 'https://pubs.usgs.gov/gip/geotime/age.html'
  },
  {
    id: 't-2',
    time: '4.40 BYA',
    title: 'Magma Crust Cooling & Zircon Formation',
    badge: 'HADEAN EON',
    image: '/images/evolution/ch27-earths-first-crust-geological-capsule.jpg',
    description: 'The molten magma surface cools into solid crust. Ancient zircon crystals (Jack Hills, Australia) form in the presence of sustained liquid water.',
    atmosphere: 'Dense CO₂ Steam Envelope',
    temperature: '~200°C to 400°C',
    lifeStatus: 'Abiogenesis Window Opens',
    sourceUrl: 'https://pubs.usgs.gov/gip/geotime/age.html'
  },
  {
    id: 't-3',
    time: '3.80 BYA',
    title: 'Early Oceans & Organic Signature',
    badge: 'ARCHEAN EON',
    image: '/images/evolution/ch28-hadean-oceans.jpg',
    description: 'Dense atmospheric water vapor condenses into global liquid oceans; isotopic signatures in Eoarchean rocks preserve early biological chemistry.',
    atmosphere: 'Carbon Dioxide, Nitrogen, Methane',
    temperature: '~55°C to 85°C',
    lifeStatus: 'Hydrothermal Prebiotic Systems',
    sourceUrl: 'https://science.nasa.gov/earth/earth-observatory/the-water-planet-46209/'
  },
  {
    id: 't-4',
    time: '3.50 BYA',
    title: 'Oldest Uncontested Microbial Fossils',
    badge: 'ARCHEAN EON',
    image: '/images/evolution/ch35-stromatolites.jpg',
    description: 'Stromatolite microbial mats and anaerobic bacteria flourish along shallow coastal margins, leaving the oldest uncontested fossil record on Earth.',
    atmosphere: 'Anoxic Nitrogen-Rich Atmosphere',
    temperature: '~40°C to 70°C',
    lifeStatus: 'Single-Celled Anaerobic Microbes',
    sourceUrl: 'https://pubs.usgs.gov/gip/geotime/age.html'
  },
  {
    id: 't-5',
    time: '2.40 BYA',
    title: 'The Great Oxygenation Event (GOE)',
    badge: 'PROTEROZOIC EON',
    image: '/images/evolution/ch38-banded-iron.jpg',
    description: 'Photosynthetic cyanobacteria release free oxygen (O₂). Dissolved ocean iron precipitates into Banded Iron Formations before O₂ accumulates in air and builds Earth ozone shield.',
    atmosphere: 'Rising Free Oxygen (1% to 5%)',
    temperature: 'Glacial Snowball Earth Intervals',
    lifeStatus: 'Photosynthetic Cyanobacteria',
    sourceUrl: 'https://science.nasa.gov/earth/earth-atmosphere/'
  },
  {
    id: 't-6',
    time: '~540–530 MYA',
    title: 'Cambrian Explosion of Animal Phyla',
    badge: 'PALEOZOIC ERA',
    image: '/images/evolution/ch44-cambrian-explosion-animal-diversity.jpg',
    description: 'Rapid diversification of complex marine animal body plans: arthropods, mollusks, echinoderms, and early chordates populate shallow Cambrian seas.',
    atmosphere: 'Oxygen Reaches ~15%',
    temperature: '~20°C Warm Tropical Seas',
    lifeStatus: 'Multicellular Marine Animals',
    sourceUrl: 'https://pubs.usgs.gov/gip/geotime/age.html'
  },
  {
    id: 't-7',
    time: '~250–230 MYA',
    title: 'Pangaea Supercontinent & Mesozoic Dawn',
    badge: 'MESOZOIC ERA',
    image: '/images/evolution/ch50-permian-world-great-dying.jpg',
    description: 'Continents assemble into supercontinent Pangaea surrounded by global ocean Panthalassa, transitioning into the age of dinosaurs and early mammals.',
    atmosphere: 'Elevated CO₂ (~1,000 ppm), ~21% O₂',
    temperature: 'Warm Greenhouse (+5°C vs today)',
    lifeStatus: 'Dinosaurs & Early Mammals',
    sourceUrl: 'https://pubs.usgs.gov/gip/geotime/age.html'
  },
  {
    id: 't-8',
    time: '66 MYA',
    title: 'Chicxulub Asteroid Mass Extinction',
    badge: 'K-Pg BOUNDARY',
    image: '/images/evolution/ch58-chicxulub-crater.jpg',
    description: 'A ~10 km asteroid strikes Chicxulub, Mexico, triggering global wildfires and an impact winter that extinguishes ~75% of species including non-avian dinosaurs.',
    atmosphere: 'Sulfate Aerosol Dark Haze',
    temperature: 'Rapid Cooling then Thermal Pulse',
    lifeStatus: 'Mammalian Radiation Begins',
    sourceUrl: 'https://science.nasa.gov/earth/facts/'
  },
  {
    id: 't-9',
    time: '50 MYA',
    title: 'Cenozoic Mammalian Diversification',
    badge: 'CENOZOIC ERA',
    image: '/images/evolution/ch39-oxygen-revolution-impact-ancient-life.jpg',
    description: 'Mammals rapidly diversify into vacant terrestrial, aerial, and marine ecological niches while flowering angiosperm ecosystems expand globally.',
    atmosphere: 'Modern Atmospheric Composition',
    temperature: 'Eocene Optimum to Gradual Cooling',
    lifeStatus: 'Diverse Mammals & Flowering Plants',
    sourceUrl: 'https://pubs.usgs.gov/gip/geotime/age.html'
  },
  {
    id: 't-10',
    time: '300 KYA',
    title: 'Emergence of Homo sapiens',
    badge: 'PLEISTOCENE EPOCH',
    image: '/images/evolution/ch70-ice-age-ends-changing-human-world.jpg',
    description: 'Anatomically modern Homo sapiens emerges in Africa at least ~300,000 years ago during Pleistocene glacial-interglacial cycles.',
    atmosphere: '78% N₂, 21% O₂, 0.03% CO₂',
    temperature: 'Glacial–Interglacial Cycles',
    lifeStatus: 'Homo sapiens & Megafauna',
    sourceUrl: 'https://pubs.usgs.gov/gip/geotime/age.html'
  },
  {
    id: 't-11',
    time: 'TODAY',
    title: 'Modern Satellite-Monitored Earth',
    badge: 'HOLOCENE / ANTHROPOCENE',
    image: '/images/planets/earth.webp',
    description: 'Over 8 billion humans inhabit a connected biosphere continuously observed by international Earth-observing satellite constellations.',
    atmosphere: '78% N₂, 21% O₂, 0.042% CO₂',
    temperature: 'Mean Surface Temp ~15°C',
    lifeStatus: 'Global Biosphere & Space Age',
    sourceUrl: 'https://science.nasa.gov/earth/facts/'
  }
];

export const EarthTimelineSlider: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(10);

  const currentStage = TIMELINE_STAGES[activeStageIndex];

  return (
    <div className="space-y-6 sm:space-y-8">
      
      {/* 🕰️ SECTION 1: MOVE EARTH THROUGH TIME SLIDER */}
      <section className="glass-panel p-4 sm:p-7 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 space-y-4 sm:space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-purple-500/10 border border-purple-500/30 text-purple-700 dark:text-purple-300">
              <Clock className="w-3.5 h-3.5 text-purple-500" />
              <span>4.54 BILLION YEARS IN 60 SECONDS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white mt-1">
              Move Earth Through Time Timeline
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans mt-0.5">
              Drag the timeline slider to travel from molten Hadean protoplanet formation to modern satellite Earth.
            </p>
          </div>
          <span className="text-xs font-mono text-purple-700 dark:text-purple-300 font-bold bg-purple-500/10 px-3 py-1.5 rounded-xl border border-purple-500/30">
            Selected Era: {currentStage.time}
          </span>
        </div>

        {/* Range Slider */}
        <div className="space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between text-purple-700 dark:text-purple-300 font-bold">
            <span>4.54 Billion Years Ago</span>
            <span>{currentStage.time}</span>
            <span>Today</span>
          </div>

          <input
            type="range"
            min={0}
            max={TIMELINE_STAGES.length - 1}
            value={activeStageIndex}
            onChange={(e) => setActiveStageIndex(parseInt(e.target.value))}
            className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />

          <div className="flex flex-wrap gap-1.5 pt-2">
            {TIMELINE_STAGES.map((st, i) => (
              <button
                key={st.id}
                onClick={() => setActiveStageIndex(i)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all ${
                  activeStageIndex === i
                    ? 'bg-purple-600 text-white font-bold shadow-md'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {st.time}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Stage Detail Display */}
        <div className="p-4 sm:p-6 rounded-2xl border border-slate-800 dark:border-white/15 bg-slate-950 text-white space-y-4 sm:space-y-5 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="bg-purple-500 text-white font-mono font-extrabold text-xs px-3 py-1 rounded-full">
                  {currentStage.badge}
                </span>
                <span className="text-purple-400 font-mono text-xs font-bold">{currentStage.time}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white leading-tight">
                {currentStage.title}
              </h3>

              <p className="text-xs sm:text-sm font-sans text-slate-300 leading-relaxed">
                {currentStage.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs pt-2">
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-1">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold">Atmosphere</span>
                  <div className="font-bold text-purple-300">{currentStage.atmosphere}</div>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-1">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold">Temperature</span>
                  <div className="font-bold text-amber-400">{currentStage.temperature}</div>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-1">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold">Biosphere State</span>
                  <div className="font-bold text-emerald-400">{currentStage.lifeStatus}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl group">
                <SafeImage
                  src={currentStage.image}
                  fallbackSrc="/images/planets/earth.webp"
                  alt={currentStage.title}
                  className="w-full h-44 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-3 left-3 right-3 text-[11px] font-mono text-slate-300 bg-slate-950/80 p-2 rounded-lg border border-white/10 truncate">
                  Scientific Paleoclimate &amp; Geological Visualization
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🦖 SECTION 2: EARTH HAS CHANGED COMPLETELY SPLIT-SCREEN */}
      <section className="glass-panel p-4 sm:p-7 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 space-y-4 sm:space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>THE 4.5-BILLION-YEAR STORY</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 dark:text-white mt-1">
              Earth Has Changed Completely
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans mt-0.5">
              The Earth you see today is only one single frame in a 4.5-billion-year cosmic evolution.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 font-mono text-xs">
          
          <div className="p-3.5 sm:p-5 rounded-2xl border border-slate-800 dark:border-white/10 bg-slate-950 text-white space-y-2 shadow-lg">
            <span className="text-amber-400 font-bold block text-xs sm:text-sm">4.5 BILLION YRS AGO</span>
            <div className="text-xs font-bold text-amber-300 font-display">Molten Magma Surface</div>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              No liquid oceans, constant asteroid bombardments, and incandescent magma lava oceans.
            </p>
          </div>

          <div className="p-3.5 sm:p-5 rounded-2xl border border-slate-800 dark:border-white/10 bg-slate-950 text-white space-y-2 shadow-lg">
            <span className="text-cyan-400 font-bold block text-xs sm:text-sm">3.8 BILLION YRS AGO</span>
            <div className="text-xs font-bold text-cyan-300 font-display">Early Oceans & Life</div>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              Steam condenses into early hot oceans; hydrothermal vents host first anaerobic microbes.
            </p>
          </div>

          <div className="p-3.5 sm:p-5 rounded-2xl border border-slate-800 dark:border-white/10 bg-slate-950 text-white space-y-2 shadow-lg">
            <span className="text-purple-400 font-bold block text-xs sm:text-sm">250 MILLION YRS AGO</span>
            <div className="text-xs font-bold text-purple-300 font-display">Pangaea Supercontinent</div>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              All landmasses assembled into Pangaea surrounded by single ocean Panthalassa.
            </p>
          </div>

          <div className="p-3.5 sm:p-5 rounded-2xl border border-slate-800 dark:border-white/10 bg-slate-950 text-white space-y-2 shadow-lg">
            <span className="text-emerald-400 font-bold block text-xs sm:text-sm">TODAY</span>
            <div className="text-xs font-bold text-emerald-300 font-display">Modern Satellite Earth</div>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              Seven continents, blue global oceans, 21% oxygen atmosphere, and human spaceflight.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};
