import React from 'react';
import { Camera, Compass, Cpu, Eye, PenTool, BarChart3 } from 'lucide-react';

export type ScienceMediaKind =
  | 'Real Photograph'
  | 'Scientific Observation'
  | "Artist's Concept"
  | 'Simulation'
  | 'Scientific Illustration'
  | 'Data Visualization';

interface ScienceMediaBadgeProps {
  kind: ScienceMediaKind;
  source?: string;
  compact?: boolean;
  className?: string;
}

const KIND_STYLES: Record<ScienceMediaKind, { style: string; icon: React.ComponentType<{ className?: string }> }> = {
  'Real Photograph': {
    style: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35',
    icon: Camera,
  },
  'Scientific Observation': {
    style: 'bg-sky-500/15 text-sky-200 border-sky-400/35',
    icon: Eye,
  },
  "Artist's Concept": {
    style: 'bg-amber-500/15 text-amber-200 border-amber-400/35',
    icon: PenTool,
  },
  Simulation: {
    style: 'bg-indigo-500/15 text-indigo-200 border-indigo-400/35',
    icon: Cpu,
  },
  'Scientific Illustration': {
    style: 'bg-teal-500/15 text-teal-200 border-teal-400/35',
    icon: Compass,
  },
  'Data Visualization': {
    style: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35',
    icon: BarChart3,
  },
};

export const ScienceMediaBadge: React.FC<ScienceMediaBadgeProps> = ({
  kind,
  source,
  compact = false,
  className = '',
}) => {
  const cfg = KIND_STYLES[kind];
  const Icon = cfg.icon;
  return (
    <span
      title={source ? `${kind} — Source: ${source}` : kind}
      className={`inline-flex items-center gap-1 rounded-md border font-mono font-semibold tracking-tight backdrop-blur-sm ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
      } ${cfg.style} ${className}`}
    >
      <Icon className="w-3 h-3 shrink-0" />
      <span>{kind}</span>
      {source && <span className="opacity-80 hidden sm:inline">· {source}</span>}
    </span>
  );
};
