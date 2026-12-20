import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BookOpen, Compass, Dna, Globe, Home, Orbit, PawPrint, Rocket, Search } from 'lucide-react';

interface NotFoundPageProps {
  onOpenSearch?: () => void;
}

const MAJOR_SECTIONS = [
  { key: 'items.home.label', defaultLabel: 'Home / Explore All', path: '/', icon: Home },
  { key: 'footerLinks.earth3d', defaultLabel: 'Planet Earth 3D', path: '/earth', icon: Globe },
  { key: 'footerLinks.solarSystem', defaultLabel: 'Solar System Atlas', path: '/solar-system', icon: Orbit },
  { key: 'footerLinks.species', defaultLabel: 'Species Explorer', path: '/species', icon: PawPrint },
  { key: 'footerLinks.evolution', defaultLabel: 'Evolution & Biodiversity', path: '/evolution', icon: Dna },
  { key: 'footerLinks.universe', defaultLabel: 'Observable Universe', path: '/universe', icon: Compass },
  { key: 'footerLinks.missions', defaultLabel: 'Space Missions Archive', path: '/missions', icon: Rocket },
  { key: 'footerLinks.facts', defaultLabel: 'Verified Facts Library', path: '/facts', icon: BookOpen },
];

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onOpenSearch }) => {
  const { t } = useTranslation(['common', 'navigation']);

  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center text-center py-8 px-4 sm:p-10 relative overflow-hidden">
      <div className="relative z-10 space-y-6 max-w-3xl w-full">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300">
          <Orbit className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>{t('common:states.notFoundBadge')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          {t('common:states.notFoundTitle')}
        </h1>

        <p className="text-sm sm:text-base font-sans text-slate-700 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
          {t('common:states.notFoundDesc')}
        </p>

        {onOpenSearch && (
          <div>
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-sm"
            >
              <Search className="w-4 h-4" />
              <span>{t('common:states.notFoundSearchCta')}</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 text-start">
          {MAJOR_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <Link
                key={sec.path}
                to={sec.path}
                className="p-3.5 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/50 transition-colors flex items-center gap-2.5"
              >
                <Icon className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" strokeWidth={1.75} />
                <span className="text-xs font-display font-bold text-slate-900 dark:text-white">
                  {t(`navigation:${sec.key}`, { defaultValue: sec.defaultLabel })}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
