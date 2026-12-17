import React from 'react';
import { ArrowRight, BookOpen, Compass, Globe, HelpCircle, Mail, Rocket, Satellite, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  const sourceHierarchy = [
    { rank: 1, agency: 'NASA (National Aeronautics and Space Administration)', role: 'Primary ephemeris, exoplanet catalog, mission data, and astronomical imagery.', icon: Rocket },
    { rank: 2, agency: 'ISRO (Indian Space Research Organisation)', role: 'Chandrayaan-3 south pole lunar data, Aditya-L1 solar observations, MOM Mars telemetry.', icon: Satellite },
    { rank: 3, agency: 'ESA (European Space Agency)', role: 'Planck CMB radiation constraints, Gaia astrometry census, JUICE & Euclid missions.', icon: Globe },
    { rank: 4, agency: 'JAXA (Japan Aerospace Exploration Agency)', role: 'Hayabusa2 sample-return astrophysics and deep-space solar sail experiments.', icon: Sparkles },
    { rank: 5, agency: 'NOAA, USGS, GBIF, iNaturalist & IUCN', role: 'Earth geomagnetism, bathymetry, biodiversity observations, and conservation assessments.', icon: Compass },
    { rank: 6, agency: 'Peer-Reviewed Scientific Literature', role: 'Nature Astronomy, Astrophysical Journal, Physical Review Letters, and taxonomic journals.', icon: BookOpen },
  ];

  const accuracyBadges = [
    { label: 'Observed', desc: 'Direct telescope imagery or in-situ spacecraft detection.', style: 'bg-sky-500/10 border-sky-500/30 text-sky-800 dark:text-sky-300' },
    { label: 'Measured', desc: 'Quantitative radiometric, spectroscopic, or gravitational telemetry.', style: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-300' },
    { label: 'Estimated', desc: 'Calculated within published statistical confidence bounds.', style: 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-300' },
    { label: 'Hypothesis', desc: 'Theoretical mathematical model awaiting empirical confirmation.', style: 'bg-slate-500/10 border-slate-500/30 text-slate-700 dark:text-slate-300' },
  ];

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="eyebrow">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>MISSION &amp; SCIENTIFIC METHODOLOGY</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
          About Universe Facts
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
          <strong>Universe Facts</strong> (also styled as <em>UniverseFacts</em> at{' '}
          <span className="font-mono text-sky-700 dark:text-sky-300">www.universefacts.space</span>) is an independent astronomy and natural science education platform combining verifiable physical measurements, interactive 3D visualizations, and biodiversity records sourced directly from space agencies and peer-reviewed repositories.
        </p>
      </div>

      {/* Mission Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: BookOpen, title: 'Zero Fabrication', desc: 'Every datum links to institutional publications or explicitly marks unstudied parameters as Unknown.' },
          { icon: Globe, title: 'Visual Science Explainers', desc: 'Cross-sections, H–R stellar maps, WebGL globes, and distribution maps turn numbers into clear physical intuition.' },
          { icon: Rocket, title: 'Live Agency Feeds', desc: 'Integrates NASA APOD, JPL NeoWs asteroids, Caltech Exoplanets, GBIF taxonomy, and CMS-curated updates.' },
        ].map((card) => (
          <div key={card.title} className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-600 dark:text-sky-400">
              <card.icon className="w-4 h-4" />
            </div>
            <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">{card.title}</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Scientific Rigor Section */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
        <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <span>Data Provenance &amp; Evidence Labeling</span>
        </h2>

        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
          Physical constants, orbital parameters, and species sensory ranges distinguish between observational proof, derived statistical estimates, and speculative theoretical models.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          {accuracyBadges.map((b) => (
            <div key={b.label} className={`p-3 rounded-xl border space-y-1 ${b.style}`}>
              <strong className="block">{b.label}</strong>
              <span className="text-[11px] leading-relaxed block opacity-90">{b.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Source Hierarchy */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
        <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
          Institutional Source Priority Hierarchy
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {sourceHierarchy.map((src) => {
            const IconComp = src.icon;
            return (
              <div key={src.rank} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 flex items-start gap-3 text-xs">
                <span className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <IconComp className="w-4 h-4" />
                </span>
                <div>
                  <strong className="text-slate-900 dark:text-white text-sm block font-display font-semibold">{src.agency}</strong>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">{src.role}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Authorship & Revision Policy */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-3">
        <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <span>Editorial Authorship, Review &amp; Correction Policy</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 space-y-1">
            <strong className="text-slate-900 dark:text-white block font-display text-sm">Authorship &amp; Curation</strong>
            <p>Compiled by the Universe Facts Science Editorial Team by cross-checking NASA Planetary Fact Sheets, JPL Horizons ephemerides, ESA mission briefings, and IUCN Red List assessments.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 space-y-1">
            <strong className="text-slate-900 dark:text-white block font-display text-sm">Live Telemetry &amp; Updates</strong>
            <p>Dynamic feeds (NASA APOD, JPL NeoWs asteroids, Caltech Exoplanet Archive, GBIF, and iNaturalist) display fresh institutional records alongside baseline fallback dates when offline.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 space-y-1">
            <strong className="text-slate-900 dark:text-white block font-display text-sm">Transparent Corrections</strong>
            <p>Submitted errata are verified against primary agency catalogs and peer-reviewed publications within 24–48 hours via our{' '}
              <Link to="/sources" className="text-sky-600 dark:text-sky-400 underline font-medium">Sources Directory</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Callout */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-sky-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 dark:text-sky-300">
            <Mail className="w-4 h-4" />
            <span>SCIENTIFIC FEEDBACK</span>
          </div>
          <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
            Questions or Data Corrections?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl">
            Submit peer-reviewed updates or feedback via{' '}
            <strong className="font-mono text-sky-700 dark:text-sky-300">imbhuvi91@gmail.com</strong> or our Contact page.
          </p>
        </div>

        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors shrink-0 self-start sm:self-auto"
        >
          <span>Contact Us</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};
