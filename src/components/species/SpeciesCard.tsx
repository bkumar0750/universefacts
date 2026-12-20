import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import type { SpeciesRecord } from '../../types/species';
import { CATEGORY_ICONS, getConservationBadgeStyle } from './SpeciesBadgeHelpers';
import { SafeImage } from '../SafeImage';

interface SpeciesCardProps {
  species: SpeciesRecord;
}

export const SpeciesCard: React.FC<SpeciesCardProps> = ({ species }) => {
  const { t } = useTranslation(['species']);
  const heroMedia = species.media[0];
  const CategoryIcon = CATEGORY_ICONS[species.category];

  return (
    <Link
      to={`/species/${species.slug}`}
      className="group rounded-xl overflow-hidden bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-sky-500/60 hover:shadow-md transition-all flex flex-col min-w-0 h-full"
    >
      {/* Compact Species Photograph Container */}
      <div className="relative h-40 sm:h-42 bg-slate-900 overflow-hidden shrink-0">
        <SafeImage
          src={heroMedia?.thumbnailUrl || heroMedia?.url}
          fallbackSrc={heroMedia?.url}
          alt={`${species.commonName} (${species.scientificName})`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          renderFallback={() => (
            <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-slate-900 text-slate-400 px-2 text-center">
              <CategoryIcon className="w-7 h-7 text-sky-400" strokeWidth={1.5} />
              <span className="text-[10px] font-mono truncate max-w-full">{species.scientificName}</span>
            </div>
          )}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

        {/* Top Left Category Pill */}
        <div className="absolute top-2.5 start-2.5 flex items-center gap-1">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-sm border border-white/15 text-[10px] font-mono font-semibold text-white">
            <CategoryIcon className="w-2.5 h-2.5 text-sky-400" strokeWidth={1.75} />
            <span>{t(`species:categories.${species.category}`, { defaultValue: species.category })}</span>
          </span>
        </div>

        {/* Top Right IUCN Conservation Badge */}
        <div className="absolute top-2.5 end-2.5">
          <span
            className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border backdrop-blur-sm ${getConservationBadgeStyle(
              species.conservation.code,
            )}`}
            title={`IUCN Status: ${species.conservation.status}`}
          >
            {species.conservation.code}
          </span>
        </div>

        {/* Bottom Title Overlay */}
        <div className="absolute bottom-2.5 start-2.5 end-2.5">
          <h3 className="font-display font-bold text-sm sm:text-base text-white leading-snug line-clamp-1 group-hover:text-sky-300 transition-colors">
            {species.commonName}
          </h3>
          <p className="text-[11px] font-mono italic text-slate-300 truncate">{species.scientificName}</p>
        </div>
      </div>

      {/* Compact Card Body */}
      <div className="p-3 flex-1 flex flex-col justify-between gap-2">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400">
            <MapPin className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" strokeWidth={1.75} />
            <span className="line-clamp-1">{species.habitat.primaryHabitat}</span>
          </div>

          <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug line-clamp-2">
            {species.shortFact}
          </p>
        </div>

        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[10px] font-mono">
          <span className="text-slate-500 dark:text-slate-400 truncate">
            {species.taxonomy.family || species.conservation.status}
          </span>
          <span className="inline-flex items-center gap-0.5 text-sky-600 dark:text-sky-400 font-semibold shrink-0 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform">
            <span>{t('species:card.viewDetails')}</span>
            <ArrowRight className="w-3 h-3 rtl:rotate-180" strokeWidth={1.75} />
          </span>
        </div>
      </div>
    </Link>
  );
};
