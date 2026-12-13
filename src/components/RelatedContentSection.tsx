import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { ATLAS_DIRECTORY_ITEMS } from '../lib/navigationConfig';

export interface NeighborLink {
  label: string;
  sub?: string;
  path: string;
}

interface RelatedContentSectionProps {
  prev?: NeighborLink | null;
  next?: NeighborLink | null;
  relatedPaths: string[];
  heading?: string;
}

export const RelatedContentSection: React.FC<RelatedContentSectionProps> = ({
  prev,
  next,
  relatedPaths,
  heading = 'Related Atlas Sections',
}) => {
  const related = ATLAS_DIRECTORY_ITEMS.filter((item) => relatedPaths.includes(item.path));

  return (
    <section aria-label="Further navigation" className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
      {(prev || next) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prev ? (
            <Link
              to={prev.path}
              className="group p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 transition-colors flex items-center gap-3"
            >
              <ArrowLeft className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 group-hover:-translate-x-0.5 transition-transform" />
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">Previous</span>
                <span className="text-sm font-display font-bold text-slate-900 dark:text-white truncate block">{prev.label}</span>
                {prev.sub && <span className="text-[11px] text-slate-500 truncate block">{prev.sub}</span>}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              to={next.path}
              className="group p-4 rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 transition-colors flex items-center justify-end text-right gap-3"
            >
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">Next</span>
                <span className="text-sm font-display font-bold text-slate-900 dark:text-white truncate block">{next.label}</span>
                {next.sub && <span className="text-[11px] text-slate-500 truncate block">{next.sub}</span>}
              </div>
              <ArrowRight className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          )}
        </div>
      )}

      {related.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>{heading}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {related.map((item) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-sky-500/40 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-slate-900 dark:text-white">
                      <IconComp className="w-4 h-4 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
                      <span>{item.title}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{item.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
