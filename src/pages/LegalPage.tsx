import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, FileText, Lock, Mail, Scale, ShieldAlert, ShieldCheck } from 'lucide-react';

export type LegalSectionType = 'privacy' | 'terms' | 'disclaimer' | 'credits';

interface LegalPageProps {
  section: LegalSectionType;
}

const TABS: { id: LegalSectionType; label: string; path: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'privacy', label: 'Privacy Policy', path: '/privacy', icon: Lock },
  { id: 'terms', label: 'Terms of Use', path: '/terms', icon: Scale },
  { id: 'disclaimer', label: 'Scientific Disclaimer', path: '/disclaimer', icon: ShieldAlert },
  { id: 'credits', label: 'Image Credits', path: '/credits', icon: Camera },
];

export const LegalPage: React.FC<LegalPageProps> = ({ section }) => {
  return (
    <div className="w-full space-y-6 pb-8">
      <div className="space-y-3">
        <div className="eyebrow">
          <FileText className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Governance, Provenance & Transparency</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
          {section === 'privacy' && 'Privacy Policy'}
          {section === 'terms' && 'Terms of Use'}
          {section === 'disclaimer' && 'Scientific Disclaimer'}
          {section === 'credits' && 'Image & Telemetry Credits'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Last updated: December 2026 · Applies to{' '}
          <a href="https://www.universefacts.space" className="text-sky-600 dark:text-sky-400 hover:underline font-mono">
            www.universefacts.space
          </a>
        </p>
      </div>

      {/* Section Switcher Tabs */}
      <nav aria-label="Legal and governance documents" className="flex flex-wrap gap-2">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = t.id === section;
          return (
            <Link
              key={t.id}
              to={t.path}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                active
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white dark:bg-slate-900/75 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Content */}
      <article className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {section === 'privacy' && (
          <>
            <section className="space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                1. Zero Account Tracking for Public Visitors
              </h2>
              <p>
                UniverseFacts is an open educational scientific atlas. Visitors can browse planets, species, evolution timelines, and space mission dossiers without creating a user account or providing personal credentials.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                2. Universal Search Privacy
              </h2>
              <p>
                Search queries entered in the global search bar are processed solely to retrieve matching catalog entries and are not transmitted to third-party behavioral advertising or profiling services. Optional recent-search history is stored strictly in your browser’s local storage and can be disabled or cleared at any time inside the search modal.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                3. Contact Submissions & Analytics
              </h2>
              <p>
                Information submitted voluntarily through the <Link to="/contact" className="text-sky-600 dark:text-sky-400 hover:underline">Contact form</Link> is used strictly to review scientific corrections or reader inquiries. Privacy-safe aggregate pageview telemetry uses ephemeral daily hashing without cross-site tracking cookies.
              </p>
            </section>
          </>
        )}

        {section === 'terms' && (
          <>
            <section className="space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                1. Educational & Non-Commercial Reference Use
              </h2>
              <p>
                UniverseFacts content, interactive calculators, and orbital visualizations are provided for educational, classroom, research, and personal scientific exploration.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                2. Third-Party Institutional Materials
              </h2>
              <p>
                Public-domain and Creative Commons media from NASA, ESA, ISRO, JAXA, Wikimedia Commons, GBIF, and iNaturalist remain subject to each organization’s respective attribution requirements. External API feeds (NASA APOD, JPL NeoWs, Caltech Exoplanet Archive, GBIF, iNaturalist) are governed by their providers’ service terms.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                3. Acceptable Automated Access
              </h2>
              <p>
                Public API routes incorporate automated rate limiting to safeguard data availability. Automated scraping or denial-of-service probes against site APIs or administrative routes is prohibited.
              </p>
            </section>
          </>
        )}

        {section === 'disclaimer' && (
          <>
            <div className="scientific-disclaimer text-xs sm:text-sm text-amber-950 dark:text-amber-200">
              <strong>Editorial Accuracy Policy:</strong> Every planetary figure, cosmological scale, IUCN conservation rating, and species sensory range cites its authoritative institutional source. When peer-reviewed measurements are unavailable, entries are explicitly labeled <em>Unknown</em> or <em>Not well studied</em>.
            </div>
            <section className="space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                1. Observational & Catalog Updates
              </h2>
              <p>
                Astronomical constants (such as Hubble constant tension estimates, confirmed exoplanet tallies, or spacecraft statuses) and biodiversity population assessments evolve continuously as new peer-reviewed datasets are published.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                2. Not for Navigation or Medical Advice
              </h2>
              <p>
                Orbital plots, 3D simulations, and toxin/wildlife notes are illustrative educational models only and must not be used for astrometric navigation, hazard forecasting, or wildlife handling.
              </p>
            </section>
          </>
        )}

        {section === 'credits' && (
          <>
            <section className="space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                Space & Astronomy Imagery
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>NASA / JPL-Caltech / STScI / GSFC:</strong> Planetary imagery, Hubble &amp; James Webb deep-field plates, Astronomy Picture of the Day (APOD), and Mars rover archives (Public Domain — NASA Media Guidelines).
                </li>
                <li>
                  <strong>ISRO (Indian Space Research Organisation):</strong> Chandrayaan-3, Aditya-L1, and Mars Orbiter Mission reference data and mission milestones.
                </li>
                <li>
                  <strong>ESA / ESO / Event Horizon Telescope Collaboration:</strong> Gaia, Euclid, and black hole shadow M87* / Sgr A* datasets (CC BY 4.0).
                </li>
              </ul>
            </section>
            <section className="space-y-2">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                Biodiversity & Life on Earth Imagery
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Wikimedia Commons &amp; iNaturalist:</strong> Individual species photographs carry per-image creator attributions and Creative Commons or Public Domain licenses directly below each gallery plate.
                </li>
                <li>
                  <strong>GBIF &amp; IUCN Red List:</strong> Taxonomic backbone records, occurrence distributions, and conservation category assessments.
                </li>
              </ul>
            </section>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono">
              <Link to="/sources" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-500">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>View Full Source Directory</span>
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-sky-500/40">
                <Mail className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                <span>Report Attribution Update</span>
              </Link>
            </div>
          </>
        )}
      </article>
    </div>
  );
};
