import React, { useMemo, useState } from 'react';
import { Camera, ExternalLink, ImageOff } from 'lucide-react';
import type { SpeciesMediaItem } from '../../types/species';

interface SpeciesGalleryProps {
  commonName: string;
  scientificName: string;
  curatedMedia: SpeciesMediaItem[];
  livePhotos?: SpeciesMediaItem[];
  loadingLive?: boolean;
}

export const SpeciesGallery: React.FC<SpeciesGalleryProps> = ({
  commonName,
  scientificName,
  curatedMedia,
  livePhotos = [],
  loadingLive = false,
}) => {
  const combinedMedia = useMemo(() => {
    const seen = new Set<string>();
    const out: SpeciesMediaItem[] = [];
    for (const item of [...curatedMedia, ...livePhotos]) {
      if (!seen.has(item.url)) {
        seen.add(item.url);
        out.push(item);
      }
    }
    return out;
  }, [curatedMedia, livePhotos]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [loadedUrls, setLoadedUrls] = useState<Record<string, boolean>>({});

  const activeItem = combinedMedia[selectedIndex] || combinedMedia[0];

  if (!activeItem) {
    return (
      <div className="rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 h-80 flex flex-col items-center justify-center gap-2 text-slate-500">
        <ImageOff className="w-7 h-7" />
        <p className="text-xs font-mono">No verified photography available for {scientificName}</p>
      </div>
    );
  }

  const activeFailed = Boolean(failedUrls[activeItem.url]);
  const activeLoaded = Boolean(loadedUrls[activeItem.url]);

  return (
    <div className="space-y-3">
      {/* Main Display Frame */}
      <figure className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-lg">
        <div className="relative h-72 sm:h-96 flex items-center justify-center bg-slate-950">
          {!activeFailed && !activeLoaded && (
            <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-slate-400 animate-pulse">
              Loading verified {activeItem.type.toLowerCase()}…
            </div>
          )}
          {!activeFailed ? (
            <img
              src={activeItem.url}
              alt={`${commonName} — ${activeItem.caption}`}
              onLoad={() => setLoadedUrls((prev) => ({ ...prev, [activeItem.url]: true }))}
              onError={() => setFailedUrls((prev) => ({ ...prev, [activeItem.url]: true }))}
              className={`w-full h-full object-contain bg-slate-950 transition-opacity duration-300 ${
                activeLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 text-slate-400 p-6 text-center">
              <ImageOff className="w-7 h-7 text-slate-500" />
              <p className="text-xs font-mono">Image unavailable from upstream host ({activeItem.sourceName})</p>
            </div>
          )}

          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/85 border border-white/15 text-[11px] font-mono text-white">
              <Camera className="w-3 h-3 text-sky-400" strokeWidth={1.75} />
              <span>{activeItem.type}</span>
            </span>
          </div>
        </div>

        <figcaption className="p-3.5 sm:px-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="min-w-0 space-y-0.5">
            <p className="text-slate-800 dark:text-slate-100 font-medium">{activeItem.caption}</p>
            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
              Attribution: {activeItem.attribution} · License: {activeItem.license}
            </p>
          </div>

          <a
            href={activeItem.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline shrink-0"
          >
            <span>Source: {activeItem.sourceName}</span>
            <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
          </a>
        </figcaption>
      </figure>

      {/* Thumbnails Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {combinedMedia.map((item, idx) => {
          const isCurrent = idx === selectedIndex;
          return (
            <button
              key={item.url}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative w-20 h-14 rounded-xl overflow-hidden border shrink-0 transition-all ${
                isCurrent
                  ? 'border-sky-500 ring-2 ring-sky-500/35'
                  : 'border-slate-200 dark:border-slate-800 opacity-75 hover:opacity-100'
              }`}
              aria-label={`View gallery media ${idx + 1}: ${item.type}`}
            >
              <img
                src={item.thumbnailUrl || item.url}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}

        {loadingLive && (
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 px-2 shrink-0">
            Syncing iNaturalist photos…
          </span>
        )}
      </div>
    </div>
  );
};
