import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUp, ChevronDown, ExternalLink, Mail, Radio, ShieldCheck } from 'lucide-react';
import { UniverseBrandMark } from './AstronomyIcons';

const FOOTER_NAV = [
  {
    key: 'exploreCosmos',
    heading: 'Explore Cosmos',
    links: [
      { key: 'earth3d', name: 'Planet Earth 3D', path: '/earth' },
      { key: 'solarSystem', name: 'Solar System Atlas', path: '/solar-system' },
      { key: 'planets', name: 'Planets Catalog', path: '/planets' },
      { key: 'moons', name: 'Moons Explorer', path: '/moons' },
      { key: 'compare', name: 'Planet Comparison Lab', path: '/planet-compare' },
    ],
  },
  {
    key: 'deepSpace',
    heading: 'Deep Space',
    links: [
      { key: 'stars', name: 'Stars & Stellar Evolution', path: '/stars' },
      { key: 'galaxies', name: 'Galaxies & Clusters', path: '/galaxies' },
      { key: 'nebulae', name: 'Nebulae & Nurseries', path: '/nebulae' },
      { key: 'blackHoles', name: 'Black Holes Archive', path: '/black-holes' },
      { key: 'exoplanets', name: 'Confirmed Exoplanets', path: '/exoplanets' },
      { key: 'universe', name: 'Observable Universe', path: '/universe' },
      { key: 'multiverse', name: 'Multiverse Hypotheses', path: '/multiverse' },
    ],
  },
  {
    key: 'knowledgeBase',
    heading: 'Knowledge Base',
    links: [
      { key: 'missions', name: 'Space Missions Archive', path: '/missions' },
      { key: 'species', name: 'Species Explorer', path: '/species' },
      { key: 'evolution', name: 'Evolution & Biodiversity', path: '/evolution' },
      { key: 'facts', name: 'Verified Astronomy Facts', path: '/facts' },
      { key: 'timeline', name: '13.8B Cosmic Timeline', path: '/timeline' },
      { key: 'sources', name: 'Scientific Data Sources', path: '/sources' },
      { key: 'about', name: 'About UniverseFacts', path: '/about' },
      { key: 'contact', name: 'Contact & Inquiries', path: '/contact' },
    ],
  },
];

const LEGAL_LINKS = [
  { tKey: 'common:legal.tabs.privacy', name: 'Privacy Policy', path: '/privacy' },
  { tKey: 'common:legal.tabs.terms', name: 'Terms of Use', path: '/terms' },
  { tKey: 'common:legal.tabs.disclaimer', name: 'Scientific Disclaimer', path: '/disclaimer' },
  { tKey: 'common:legal.tabs.credits', name: 'Image Credits', path: '/credits' },
  { tKey: 'navigation:footerLinks.contact', name: 'Contact', path: '/contact' },
];

const AGENCY_LINKS = [
  { name: 'NASA', fullName: 'National Aeronautics and Space Administration', url: 'https://www.nasa.gov' },
  { name: 'ISRO', fullName: 'Indian Space Research Organisation', url: 'https://www.isro.gov.in' },
  { name: 'ESA', fullName: 'European Space Agency', url: 'https://www.esa.int' },
  { name: 'JAXA', fullName: 'Japan Aerospace Exploration Agency', url: 'https://global.jaxa.jp' },
  { name: 'ESO', fullName: 'European Southern Observatory', url: 'https://www.eso.org' },
  { name: 'NOAA', fullName: 'National Oceanic and Atmospheric Administration', url: 'https://www.noaa.gov' },
];

export const Footer: React.FC = () => {
  const { t } = useTranslation(['common', 'navigation']);
  const [openColumn, setOpenColumn] = useState<string | null>('exploreCosmos');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-200 dark:border-slate-800 bg-slate-100/90 dark:bg-[#040814] mt-10 pt-10 pb-[max(2rem,env(safe-area-inset-bottom))] px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Telemetry Attribution Strip */}
        <div className="rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-600 dark:text-sky-400 shrink-0">
              <Radio className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                {t('common:footer.telemetryTitle')}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t('common:footer.telemetrySubtitle')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              <strong className="text-sky-700 dark:text-sky-400">5,600+</strong> {t('common:footer.exoplanetsStat')}
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              <strong className="text-sky-700 dark:text-sky-400">2T</strong> {t('common:footer.galaxiesStat')}
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              <strong className="text-amber-700 dark:text-amber-400">13.8 Gyr</strong> {t('common:footer.cosmicAgeStat')}
            </span>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 border-b border-slate-200 dark:border-slate-800">
          <div className="lg:col-span-5 min-w-0 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-300/70 dark:border-sky-500/30 shadow-sm shrink-0">
                <UniverseBrandMark className="w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                  {t('common:brand.prefix')}<span className="text-sky-600 dark:text-sky-400">{t('common:brand.suffix')}</span>
                </span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {t('common:brand.subtitle')}
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              {t('common:footer.description')}
            </p>

            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <strong className="text-slate-800 dark:text-slate-200">{t('common:footer.scientificNoteTitle')}</strong>{' '}
              {t('common:footer.scientificNote')}
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
                <span>{t('common:footer.primarySources')}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {AGENCY_LINKS.map((agency) => (
                  <a
                    key={agency.name}
                    href={agency.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={agency.fullName}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-300 hover:border-sky-500/40 transition-colors"
                  >
                    <span>{agency.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-60" strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/contact"
                dir="ltr"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-sky-500/10 hover:bg-sky-500/15 border border-sky-500/30 text-sky-700 dark:text-sky-300 font-medium transition-colors"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>imbhuvi91@gmail.com</span>
              </Link>
            </div>
          </div>

          {FOOTER_NAV.map((column, colIdx) => {
            const isMobileOpen = openColumn === column.key;
            const spanClass = colIdx === 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const columnHeading = t(`common:footer.sections.${column.key}`, { defaultValue: column.heading });
            return (
              <div key={column.key} className={`${spanClass} min-w-0 space-y-3 border-b border-slate-200 dark:border-slate-800 pb-3 md:border-b-0 md:pb-0`}>
                <button
                  type="button"
                  onClick={() => setOpenColumn((prev) => (prev === column.key ? null : column.key))}
                  aria-expanded={isMobileOpen}
                  className="w-full flex items-center justify-between md:hidden py-2.5 min-h-[44px] text-start"
                >
                  <span className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider">
                    {columnHeading}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isMobileOpen ? 'rotate-180' : ''}`} />
                </button>

                <h4 className="hidden md:block text-xs font-mono font-semibold text-slate-900 dark:text-slate-200 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">
                  {columnHeading}
                </h4>

                <ul className={`${isMobileOpen ? 'block' : 'hidden'} md:block space-y-2 text-xs sm:text-sm pt-1 md:pt-0`}>
                  {column.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-slate-600 dark:text-slate-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors inline-block py-0.5"
                      >
                        {t(`navigation:footerLinks.${link.key}`, { defaultValue: link.name })}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom Legal & Governance Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="space-y-1">
            <div>{t('common:footer.copyright')}</div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                {t(item.tKey, { defaultValue: item.name })}
              </Link>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label={t('common:actions.backToTop')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40 transition-colors font-medium"
            >
              <span>{t('common:actions.backToTop')}</span>
              <ArrowUp className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
