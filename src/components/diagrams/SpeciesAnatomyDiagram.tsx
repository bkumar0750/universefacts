import React from 'react';
import { Activity, Eye } from 'lucide-react';
import type { SpeciesRecord } from '../../types/species';
import { ScienceMediaBadge } from '../ScienceMediaBadge';

const SCORE_BY_STATUS: Record<string, { score: number; color: string }> = {
  Measured: { score: 95, color: '#10b981' },
  Observed: { score: 78, color: '#38bdf8' },
  Estimated: { score: 56, color: '#f59e0b' },
  'Not well studied': { score: 25, color: '#64748b' },
  Unknown: { score: 15, color: '#475569' },
};

export const SpeciesAnatomyDiagram: React.FC<{ species: SpeciesRecord }> = ({ species }) => {
  const senseAxes = [
    { label: 'Vision', entry: species.senses.vision },
    { label: 'Hearing', entry: species.senses.hearing },
    { label: 'Smell', entry: species.senses.smell },
    { label: 'Taste', entry: species.senses.taste },
    { label: 'Touch', entry: species.senses.touch },
  ];

  const specializedCount = species.senses.otherSenses?.length ?? 0;

  return (
    <section className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <span className="text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
            Comparative Sensory &amp; Ecological Profile
          </span>
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
            <Eye className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Sensory Evidence Coverage &amp; Trophic Position</span>
          </h2>
        </div>
        <ScienceMediaBadge kind="Data Visualization" source="GBIF / Peer-Reviewed Biology" className="!bg-slate-900 text-emerald-200" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 space-y-2.5">
          {senseAxes.map((axis) => {
            const cfg = SCORE_BY_STATUS[axis.entry.status] || SCORE_BY_STATUS.Unknown;
            return (
              <div key={axis.label} className="space-y-1 text-xs">
                <div className="flex items-center justify-between font-mono">
                  <span className="font-semibold text-slate-900 dark:text-white">{axis.label}</span>
                  <span className="text-[11px]" style={{ color: cfg.color }}>
                    {axis.entry.status}
                    {axis.entry.measuredRange && axis.entry.measuredRange !== 'Unknown' ? ` · ${axis.entry.measuredRange}` : ''}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${cfg.score}%`, backgroundColor: cfg.color }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 text-xs">
          <div className="flex items-center gap-2 font-mono font-bold text-emerald-700 dark:text-emerald-300">
            <Activity className="w-4 h-4" />
            <span>Ecological Niche &amp; Adaptation Summary</span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
            <div className="p-2.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block text-[10px]">Feeding Type</span>
              <strong className="text-slate-900 dark:text-white">{species.dietAndBehavior.feedingType}</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block text-[10px]">Extra Senses</span>
              <strong className="text-slate-900 dark:text-white">{specializedCount} Documented</strong>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong>Ecological Role:</strong> {species.habitat.ecologicalRole}
          </p>
        </div>
      </div>
    </section>
  );
};
