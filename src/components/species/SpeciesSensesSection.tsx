import React from 'react';
import { Ear, Eye, Hand, Radar, Utensils, Wind } from 'lucide-react';
import type { SensoryEntry, SpeciesRecord } from '../../types/species';
import { getConfidenceBadgeStyle } from './SpeciesBadgeHelpers';

interface SpeciesSensesSectionProps {
  senses: SpeciesRecord['senses'];
}

export const SpeciesSensesSection: React.FC<SpeciesSensesSectionProps> = ({ senses }) => {
  const primarySenses: {
    key: string;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    entry: SensoryEntry;
  }[] = [
    { key: 'vision', label: 'Vision & Optics', icon: Eye, entry: senses.vision },
    { key: 'hearing', label: 'Hearing & Acoustics', icon: Ear, entry: senses.hearing },
    { key: 'smell', label: 'Smell & Chemoreception', icon: Wind, entry: senses.smell },
    { key: 'taste', label: 'Taste (Gustation)', icon: Utensils, entry: senses.taste },
    { key: 'touch', label: 'Touch & Mechanoreception', icon: Hand, entry: senses.touch },
  ];

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-mono text-sky-600 dark:text-sky-400 uppercase tracking-wider font-semibold">
            Neurobiology & Sensory Envelope
          </p>
          <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
            Senses & Specialized Perception
          </h2>
        </div>
        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
          Verified measurements separated strictly from unstudied senses
        </span>
      </div>

      {/* 5 Classical Senses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {primarySenses.map(({ key, label, icon: IconComp, entry }) => (
          <article
            key={key}
            className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 space-y-3"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <IconComp className="w-4 h-4 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">{label}</h3>
              </div>
              <span
                className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${getConfidenceBadgeStyle(
                  entry.status,
                )}`}
              >
                {entry.status}
              </span>
            </div>

            {entry.measuredRange && (
              <div className="px-2.5 py-1.5 rounded-lg bg-emerald-500/8 border border-emerald-500/20 text-xs font-mono font-semibold text-emerald-800 dark:text-emerald-300">
                Range: {entry.measuredRange}
              </div>
            )}

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{entry.summary}</p>

            {entry.adaptations && entry.adaptations.length > 0 && (
              <ul className="space-y-1 pt-1 border-t border-slate-100 dark:border-slate-800/80">
                {entry.adaptations.map((ad) => (
                  <li key={ad} className="text-[11px] text-slate-600 dark:text-slate-400 flex items-start gap-1.5">
                    <span className="text-sky-500 mt-0.5">•</span>
                    <span>{ad}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}

        {/* Sixth / Extraordinary Senses Card */}
        <article className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <Radar className="w-4 h-4 text-amber-600 dark:text-amber-400" strokeWidth={1.75} />
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Specialized Non-Human Senses
              </h3>
            </div>
          </div>

          {senses.otherSenses.length > 0 ? (
            <div className="space-y-3">
              {senses.otherSenses.map((extra) => (
                <div key={extra.capability} className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white">{extra.capability}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded border shrink-0 ${getConfidenceBadgeStyle(
                        extra.status,
                      )}`}
                    >
                      {extra.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{extra.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No additional sensory modalities (e.g. electroreception, infrared pits, or echolocation) are confirmed in current literature.
            </p>
          )}
        </article>
      </div>
    </section>
  );
};
