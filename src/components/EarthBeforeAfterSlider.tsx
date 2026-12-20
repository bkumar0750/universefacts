import React from 'react';
import { ExternalLink, ShieldCheck, HelpCircle } from 'lucide-react';

interface HowDoWeKnowItem {
  fact: string;
  method: string;
  evidence: string;
  result: string;
  source: string;
  sourceUrl: string;
}

const HOW_DO_WE_KNOW_ITEMS: HowDoWeKnowItem[] = [
  {
    fact: 'Earth is ~4.54 billion years old',
    method: 'Radiometric Isotope Dating (Uranium–Lead U–Pb decay)',
    evidence: 'Lead isotope ratios (²⁰⁷Pb/²⁰⁶Pb) measured in Canyon Diablo meteorites and Jack Hills zircon crystals.',
    result: 'Constrains Earth and Solar System accretion age to 4.54 ± 0.05 billion years.',
    source: 'USGS Geochronology',
    sourceUrl: 'https://pubs.usgs.gov/gip/geotime/age.html'
  },
  {
    fact: "Earth's outer core is liquid metal",
    method: 'Seismic Wave Tomography (P-waves and S-waves)',
    evidence: 'Shear waves (S-waves) cannot propagate through liquids and create a seismic shadow zone on the opposite side of Earth during earthquakes.',
    result: 'Proves the outer core between 2,890 km and 5,150 km depth is molten fluid iron-nickel alloy.',
    source: 'USGS Geophysics',
    sourceUrl: 'https://pubs.usgs.gov/gip/geotime/age.html'
  },
  {
    fact: 'Challenger Deep reaches ~10,935 meters',
    method: 'Multibeam Sonar Bathymetry & Pressure Transducers',
    evidence: 'Acoustic ping transit times sent from survey vessels and calibrated by deep-submersible pressure gauges.',
    result: 'Confirms Mariana Trench maximum depth near 10,935 m under ~1,086 atmospheres.',
    source: 'NOAA Ocean Exploration',
    sourceUrl: 'https://oceanexplorer.noaa.gov/ocean-fact/ocean-depth/'
  },
  {
    fact: 'The Moon is receding by ~3.8 cm/year',
    method: 'Lunar Laser Ranging (LLR)',
    evidence: 'Short laser pulses fired from Earth observatories bounce off retroreflector arrays placed on the Moon by Apollo 11, 14, and 15.',
    result: 'Measures Earth–Moon distance to millimeter precision, confirming tidal angular-momentum transfer.',
    source: 'NASA Lunar Science',
    sourceUrl: 'https://science.nasa.gov/earth/facts/'
  }
];

export const EarthBeforeAfterSlider: React.FC = () => {
  return (
    <section className="glass-panel p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-white/10 space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300">
            <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
            <span>EMPIRICAL SCIENTIFIC METHODOLOGY</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 dark:text-white mt-1.5">
            How Do We Know? — Evidence &amp; Verification Methods
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans mt-0.5">
            Every key planetary measurement is backed by repeatable physical instruments and peer-reviewed geoscience:
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {HOW_DO_WE_KNOW_ITEMS.map((item, idx) => (
          <div
            key={idx}
            className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/60 space-y-3 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300">
                <ShieldCheck className="w-3 h-3 text-amber-400" />
                <span>CLAIM: &quot;{item.fact}&quot;</span>
              </div>

              <div className="space-y-0.5 font-mono text-xs pt-1">
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-semibold">METHOD USED</span>
                <strong className="text-cyan-700 dark:text-cyan-300 text-xs block">{item.method}</strong>
              </div>

              <div className="space-y-0.5 font-mono text-xs pt-0.5">
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-semibold">EMPIRICAL EVIDENCE</span>
                <p className="text-slate-700 dark:text-slate-300 font-sans text-xs leading-relaxed">{item.evidence}</p>
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="font-bold text-emerald-600 dark:text-emerald-400 font-sans text-xs">
                Result: {item.result}
              </span>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-cyan-600 dark:text-cyan-400 font-bold hover:underline"
              >
                <span>{item.source}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
