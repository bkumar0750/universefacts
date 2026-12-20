import React from 'react';
import { useTranslation } from 'react-i18next';
import { PlanetCompareTool } from '../components/PlanetCompareTool';
import { GitCompare } from 'lucide-react';

export const ComparePage: React.FC = () => {
  const { t } = useTranslation('planets');
  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300">
          <GitCompare className="w-3.5 h-3.5" />
          <span>{t('compare.eyebrow')}</span>
        </div>
        <h1 className="text-4xl font-display font-extrabold text-slate-900 dark:text-white">
          {t('compare.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-2xl">
          {t('compare.subtitle')}
        </p>
      </div>

      <PlanetCompareTool />
    </div>
  );
};
