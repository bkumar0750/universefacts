import React from 'react';
import { useTranslation } from 'react-i18next';
import { Filter, Globe, Moon, Orbit, Rocket, Search, Shield, Sun, Telescope, Users } from 'lucide-react';

interface Props {
  selectedAgency: string;
  onAgencyChange: (agency: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedStatus?: string;
  onStatusChange?: (status: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
}

export const MissionCategories: React.FC<Props> = ({
  selectedAgency,
  onAgencyChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus = 'ALL',
  onStatusChange,
  searchQuery,
  onSearchChange,
  totalCount,
}) => {
  const { t } = useTranslation(['missions']);
  const AGENCIES = [
    { id: 'ALL', label: t('missions:agencies.ALL') },
    { id: 'ISRO', label: t('missions:agencies.ISRO') },
    { id: 'NASA', label: t('missions:agencies.NASA') },
    { id: 'ESA', label: t('missions:agencies.ESA') },
    { id: 'JAXA', label: t('missions:agencies.JAXA') },
    { id: 'Commercial', label: 'Commercial' },
    { id: 'CSA', label: 'CSA' },
    { id: 'INTERNATIONAL', label: t('missions:agencies.INTERNATIONAL') },
  ];

  const CATEGORIES = [
    { id: 'ALL', label: t('missions:categories.ALL'), icon: Orbit },
    { id: 'TELESCOPE', label: t('missions:categories.TELESCOPE'), icon: Telescope },
    { id: 'PLANETS', label: t('missions:categories.PLANETS'), icon: Globe },
    { id: 'MOON', label: t('missions:categories.MOON'), icon: Moon },
    { id: 'EARTH_OBS', label: 'Earth & Nav', icon: Globe },
    { id: 'PLANETARY_DEFENSE', label: 'Planetary Defense', icon: Shield },
    { id: 'SUN', label: t('missions:categories.SUN'), icon: Sun },
    { id: 'OUTER_SOLAR', label: t('missions:categories.OUTER_SOLAR'), icon: Rocket },
    { id: 'HUMAN', label: t('missions:categories.HUMAN'), icon: Users },
  ];

  const STATUSES = ['ALL', 'Active', 'Completed'];

  return (
    <div
      id="mission-categories-bar"
      className="rounded-2xl bg-white dark:bg-[#070d1b] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5 text-xs shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex flex-wrap items-center gap-2 text-sky-700 dark:text-sky-400 font-mono font-semibold">
          <Filter className="w-4 h-4" strokeWidth={1.75} />
          <span>{t('missions:resultsCount', { count: totalCount })}</span>
          {onStatusChange && (
            <div className="flex items-center gap-1 ms-1">
              {STATUSES.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => onStatusChange(st)}
                  className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold transition-colors ${
                    selectedStatus === st
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {st === 'ALL' ? 'All Status' : st}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-slate-400" strokeWidth={1.75} />
          <input
            type="text"
            placeholder={t('missions:searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full ps-9 pe-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 text-xs"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase font-semibold block">
            {t('missions:card.agency')}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {AGENCIES.map((agency) => (
              <button
                key={agency.id}
                type="button"
                onClick={() => onAgencyChange(agency.id)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                  selectedAgency === agency.id
                    ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/40'
                }`}
              >
                {agency.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase font-semibold block">
            Destination & Class
          </span>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-sky-600 text-white border-sky-600 font-semibold'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/40'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
