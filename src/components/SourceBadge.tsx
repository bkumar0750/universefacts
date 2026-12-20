import React from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import type { ScientificSource } from '../types';

interface SourceBadgeProps {
  sources: ScientificSource[];
  tone?: 'adaptive' | 'darkSurface';
}

export const SourceBadge: React.FC<SourceBadgeProps> = ({ sources, tone = 'adaptive' }) => {
  const { t } = useTranslation('common');
  if (!sources || sources.length === 0) return null;

  const isDarkSurface = tone === 'darkSurface';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`inline-flex items-center gap-1 text-[11px] font-mono ${
          isDarkSurface ? 'text-slate-300' : 'text-slate-700 dark:text-slate-300'
        }`}
      >
        <ShieldCheck className={`w-3.5 h-3.5 ${isDarkSurface ? 'text-cyan-300' : 'text-cyan-600 dark:text-cyan-400'}`} />
        {t('media.sourcesLabel')}:
      </span>
      {sources.map((src, index) => (
        <a
          key={index}
          href={src.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium transition-all ${
            isDarkSurface
              ? 'bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/25 hover:border-cyan-300'
              : 'bg-cyan-500/10 border border-cyan-600/30 dark:border-cyan-500/30 text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-500 dark:hover:border-cyan-400'
          }`}
        >
          <span>{t('media.sourceLabel')} {src.name}</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
      ))}
    </div>
  );
};
