import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Home } from 'lucide-react';
import { ROUTE_BREADCRUMB_MAP, type BreadcrumbCrumb } from '../lib/navigationConfig';

function toReadableSlug(slug: string): string {
  return decodeURIComponent(slug)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

const ROUTE_LABEL_KEYS: Record<string, { sectionKey?: string; labelKey: string }> = {
  '/facts': { sectionKey: 'navigation:groups.explore', labelKey: 'navigation:footerLinks.facts' },
  '/timeline': { sectionKey: 'navigation:groups.explore', labelKey: 'navigation:items.timeline.label' },
  '/planet-compare': { sectionKey: 'common:breadcrumbs.solarSystem', labelKey: 'navigation:items.planetCompare.label' },
  '/earth': { sectionKey: 'common:breadcrumbs.earth', labelKey: 'navigation:items.earth3d.label' },
  '/solar-system': { sectionKey: 'common:breadcrumbs.solarSystem', labelKey: 'navigation:footerLinks.solarSystem' },
  '/planets': { sectionKey: 'common:breadcrumbs.solarSystem', labelKey: 'navigation:footerLinks.planets' },
  '/moons': { sectionKey: 'common:breadcrumbs.solarSystem', labelKey: 'navigation:footerLinks.moons' },
  '/species': { sectionKey: 'common:breadcrumbs.earth', labelKey: 'common:breadcrumbs.species' },
  '/evolution': { sectionKey: 'common:breadcrumbs.species', labelKey: 'common:breadcrumbs.evolution' },
  '/evolution-of-everything': { sectionKey: 'common:breadcrumbs.evolution', labelKey: 'common:breadcrumbs.evolutionOfEverything' },
  '/stars': { sectionKey: 'common:breadcrumbs.deepSpace', labelKey: 'navigation:footerLinks.stars' },
  '/galaxies': { sectionKey: 'common:breadcrumbs.deepSpace', labelKey: 'common:breadcrumbs.galaxies' },
  '/nebulae': { sectionKey: 'common:breadcrumbs.deepSpace', labelKey: 'navigation:footerLinks.nebulae' },
  '/black-holes': { sectionKey: 'common:breadcrumbs.deepSpace', labelKey: 'navigation:footerLinks.blackHoles' },
  '/exoplanets': { sectionKey: 'common:breadcrumbs.deepSpace', labelKey: 'navigation:footerLinks.exoplanets' },
  '/universe': { sectionKey: 'common:breadcrumbs.deepSpace', labelKey: 'navigation:footerLinks.universe' },
  '/multiverse': { sectionKey: 'common:breadcrumbs.deepSpace', labelKey: 'navigation:footerLinks.multiverse' },
  '/missions': { sectionKey: 'common:breadcrumbs.missions', labelKey: 'navigation:footerLinks.missions' },
  '/about': { sectionKey: 'homepage:directory.categories.Knowledge Base', labelKey: 'navigation:footerLinks.about' },
  '/sources': { sectionKey: 'homepage:directory.categories.Knowledge Base', labelKey: 'navigation:footerLinks.sources' },
  '/contact': { sectionKey: 'homepage:directory.categories.Knowledge Base', labelKey: 'navigation:footerLinks.contact' },
  '/privacy': { labelKey: 'common:legal.tabs.privacy' },
  '/privacy-policy': { labelKey: 'common:legal.tabs.privacy' },
  '/terms': { labelKey: 'common:legal.tabs.terms' },
  '/disclaimer': { labelKey: 'common:legal.tabs.disclaimer' },
  '/credits': { labelKey: 'common:legal.tabs.credits' },
};

export const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const { t } = useTranslation(['common', 'navigation', 'planets', 'homepage']);
  const path = location.pathname;

  if (path === '/') return null;

  const crumbs: BreadcrumbCrumb[] = [{ label: t('common:breadcrumbs.home'), path: '/' }];

  if (path.startsWith('/planets/')) {
    const slug = path.replace('/planets/', '');
    const translatedPlanet = t(`planets:worlds.${slug.toLowerCase()}.name`, {
      defaultValue: toReadableSlug(slug),
    });
    crumbs.push({ label: t('common:breadcrumbs.solarSystem'), path: '/solar-system' });
    crumbs.push({ label: t('common:breadcrumbs.planets'), path: '/planets' });
    crumbs.push({ label: translatedPlanet });
  } else if (path.startsWith('/galaxies/')) {
    const slug = path.replace('/galaxies/', '');
    crumbs.push({ label: t('common:breadcrumbs.deepSpace'), path: '/universe' });
    crumbs.push({ label: t('common:breadcrumbs.galaxies'), path: '/galaxies' });
    crumbs.push({ label: toReadableSlug(slug) });
  } else if (path.startsWith('/missions/')) {
    const slug = path.replace('/missions/', '');
    crumbs.push({ label: t('common:breadcrumbs.missions'), path: '/missions' });
    crumbs.push({ label: toReadableSlug(slug) });
  } else if (path.startsWith('/species/')) {
    const slug = path.replace('/species/', '');
    crumbs.push({ label: t('common:breadcrumbs.earth'), path: '/earth' });
    crumbs.push({ label: t('common:breadcrumbs.species'), path: '/species' });
    crumbs.push({ label: toReadableSlug(slug) });
  } else if (path.startsWith('/evolution-of-everything/')) {
    const slug = path.replace('/evolution-of-everything/', '');
    crumbs.push({ label: t('common:breadcrumbs.evolution'), path: '/evolution' });
    crumbs.push({ label: t('common:breadcrumbs.evolutionOfEverything'), path: '/evolution-of-everything' });
    crumbs.push({ label: slug === 'all' ? t('common:breadcrumbs.allChapters') : toReadableSlug(slug) });
  } else if (ROUTE_BREADCRUMB_MAP[path]) {
    const meta = ROUTE_BREADCRUMB_MAP[path];
    const keys = ROUTE_LABEL_KEYS[path];
    if (meta.section.path && meta.section.path !== '/' && meta.section.path !== path) {
      crumbs.push({
        label: keys?.sectionKey ? t(keys.sectionKey, { defaultValue: meta.section.label }) : meta.section.label,
        path: meta.section.path,
      });
    }
    crumbs.push({ label: keys ? t(keys.labelKey, { defaultValue: meta.label }) : meta.label });
  } else {
    crumbs.push({ label: t('common:breadcrumbs.notFound') });
  }

  return (
    <nav aria-label={t('common:breadcrumbs.ariaLabel')} className="mb-4 sm:mb-5 flex items-center flex-wrap gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
      {crumbs.map((c, idx) => {
        const isLast = idx === crumbs.length - 1;
        return (
          <React.Fragment key={`${c.label}-${idx}`}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 rtl:rotate-180" aria-hidden="true" />}
            {isLast || !c.path ? (
              <span className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[220px]" aria-current="page">
                {c.label}
              </span>
            ) : (
              <Link
                to={c.path}
                className="inline-flex items-center gap-1 hover:text-sky-600 dark:hover:text-sky-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded px-1"
              >
                {idx === 0 && <Home className="w-3 h-3 shrink-0" />}
                <span>{c.label}</span>
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
