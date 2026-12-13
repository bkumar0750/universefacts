import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import type { SpeciesRecord } from '../../types/species';
import { CATEGORY_ICONS, getConservationBadgeStyle } from './SpeciesBadgeHelpers';

interface SpeciesCardProps {
  species: SpeciesRecord;
}

export const SpeciesCard: React.FC<SpeciesCardProps> = ({ species }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const heroMedia = species.media[0];
  const CategoryIcon = CATEGORY_ICONS[species.category];

  return (
    <Link
      to={`/species/${species.slug}`}
      className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 hover:border-sky-500/50 transition-all flex flex-col shadow-xs min-w-0"
    >
      {/* Species Photograph Container */}
      <div className="relative h-52 bg-slate-900 overflow-hidden">
        {!imgFailed && heroMedia ? (
          <img
            src={heroMedia.thumbnailUrl || heroMedia.url}
            alt={`${species.commonName} (${species.scientificName})`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-slate-900 text-slate-400">
            <CategoryIcon className="w-8 h-8 text-sky-400" strokeWidth={1.5} />
            <span className="text-[11px] font-mono">{species.scientificName}</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

        {/* Top Left Classification & Media Type */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-sm border border-white/15 text-[11px] font-mono font-semibold text-white">
            <CategoryIcon className="w-3 h-3 text-sky-400" strokeWidth={1.75} />
            <span>{species.category}</span>
          </span>
          {heroMedia?.type === 'Micrograph / SEM' && (
            <span className="px-2 py-1 rounded-lg bg-sky-950/85 border border-sky-400/30 text-[10px] font-mono text-sky-300">
              Micrograph
            </span>
          )}
        </div>

        {/* Top Right IUCN Conservation Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border backdrop-blur-sm ${getConservationBadgeStyle(
              species.conservation.code,
            )}`}
            title={`IUCN Status: ${species.conservation.status}`}
          >
            {species.conservation.code} · {species.conservation.status}
          </span>
        </div>

        {/* Bottom Title Overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-display font-bold text-lg text-white leading-tight group-hover:text-sky-300 transition-colors">
            {species.commonName}
          </h3>
          <p className="text-xs font-mono italic text-slate-300 truncate">{species.scientificName}</p>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2.5">
          <div className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" strokeWidth={1.75} />
            <span className="line-clamp-1">{species.habitat.primaryHabitat}</span>
          </div>

          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed line-clamp-3">
            {species.shortFact}
          </p>
        </div>

        <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] font-mono">
          <span className="text-slate-500 dark:text-slate-400 truncate">
            {species.taxonomy.family}
          </span>
          <span className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400 font-semibold shrink-0 group-hover:translate-x-0.5 transition-transform">
            <span>Inspect</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </span>
        </div>
      </div>
    </Link>
  );
};
