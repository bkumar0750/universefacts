import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { ROUTE_BREADCRUMB_MAP, type BreadcrumbCrumb } from '../lib/navigationConfig';

function toReadableSlug(slug: string): string {
  return decodeURIComponent(slug)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  if (path === '/') return null;

  const crumbs: BreadcrumbCrumb[] = [{ label: 'Home', path: '/' }];

  if (path.startsWith('/planets/')) {
    const slug = path.replace('/planets/', '');
    crumbs.push({ label: 'Solar System', path: '/solar-system' });
    crumbs.push({ label: 'Planets', path: '/planets' });
    crumbs.push({ label: toReadableSlug(slug) });
  } else if (path.startsWith('/galaxies/')) {
    const slug = path.replace('/galaxies/', '');
    crumbs.push({ label: 'Deep Space', path: '/universe' });
    crumbs.push({ label: 'Galaxies', path: '/galaxies' });
    crumbs.push({ label: toReadableSlug(slug) });
  } else if (path.startsWith('/missions/')) {
    const slug = path.replace('/missions/', '');
    crumbs.push({ label: 'Space Missions', path: '/missions' });
    crumbs.push({ label: toReadableSlug(slug) });
  } else if (path.startsWith('/species/')) {
    const slug = path.replace('/species/', '');
    crumbs.push({ label: 'Earth', path: '/earth' });
    crumbs.push({ label: 'Species Explorer', path: '/species' });
    crumbs.push({ label: toReadableSlug(slug) });
  } else if (path.startsWith('/evolution-of-everything/')) {
    const slug = path.replace('/evolution-of-everything/', '');
    crumbs.push({ label: 'Evolution & Biodiversity', path: '/evolution' });
    crumbs.push({ label: 'Evolution of Everything', path: '/evolution-of-everything' });
    crumbs.push({ label: slug === 'all' ? 'All 100 Chapters' : toReadableSlug(slug) });
  } else if (ROUTE_BREADCRUMB_MAP[path]) {
    const meta = ROUTE_BREADCRUMB_MAP[path];
    if (meta.section.path && meta.section.path !== '/' && meta.section.path !== path) {
      crumbs.push(meta.section);
    }
    crumbs.push({ label: meta.label });
  } else {
    crumbs.push({ label: '404 Not Found' });
  }

  return (
    <nav aria-label="Breadcrumb" className="mb-4 sm:mb-5 flex items-center flex-wrap gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
      {crumbs.map((c, idx) => {
        const isLast = idx === crumbs.length - 1;
        return (
          <React.Fragment key={`${c.label}-${idx}`}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />}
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
