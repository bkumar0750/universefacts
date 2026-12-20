import React from 'react';
import { useTranslation } from 'react-i18next';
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

const KIND_STYLES: Record<
  ScienceMediaKind,
  { style: string; icon: React.ComponentType<{ className?: string }>; i18nKey: string }
> = {
  'Real Photograph': {
    style: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35',
    icon: Camera,
    i18nKey: 'media.realPhoto',
  },
  'Scientific Observation': {
    style: 'bg-sky-500/15 text-sky-200 border-sky-400/35',
    icon: Eye,
    i18nKey: 'media.scientificObs',
  },
  "Artist's Concept": {
    style: 'bg-amber-500/15 text-amber-200 border-amber-400/35',
    icon: PenTool,
    i18nKey: 'media.artistsConcept',
  },
  Simulation: {
    style: 'bg-indigo-500/15 text-indigo-200 border-indigo-400/35',
    icon: Cpu,
    i18nKey: 'media.processedImage',
  },
  'Scientific Illustration': {
    style: 'bg-teal-500/15 text-teal-200 border-teal-400/35',
    icon: Compass,
    i18nKey: 'media.scientificIllus',
  },
  'Data Visualization': {
    style: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35',
    icon: BarChart3,
    i18nKey: 'media.scientificIllus',
  },
};

export const ScienceMediaBadge: React.FC<ScienceMediaBadgeProps> = ({
  kind,
  source,
  compact = false,
  className = '',
}) => {
  const { t } = useTranslation('common');
  const cfg = KIND_STYLES[kind];
  const Icon = cfg.icon;
  const label = t(cfg.i18nKey, { defaultValue: kind });
  return (
    <span
      title={source ? `${label} — ${t('media.sourceLabel')}: ${source}` : label}
      className={`inline-flex items-center gap-1 rounded-md border font-mono font-semibold tracking-tight backdrop-blur-sm ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
      } ${cfg.style} ${className}`}
    >
      <Icon className="w-3 h-3 shrink-0" />
      <span>{label}</span>
      {source && <span className="opacity-80 hidden sm:inline">· {source}</span>}
    </span>
  );
};
