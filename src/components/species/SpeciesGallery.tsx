import React, { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, ExternalLink, ImageOff } from 'lucide-react';
import type { SpeciesMediaItem } from '../../types/species';
import { SafeImage } from '../SafeImage';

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
  const combinedMedia = useMemoMedia(curatedMedia, livePhotos);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [loadedUrls, setLoadedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedIndex((prev) => (prev >= combinedMedia.length ? 0 : prev));
  }, [combinedMedia.length]);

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

  const goPrev = () => {
    setSelectedIndex((idx) => (idx - 1 + combinedMedia.length) % combinedMedia.length);
  };

  const goNext = () => {
    setSelectedIndex((idx) => (idx + 1) % combinedMedia.length);
  };

  return (
    <div className="space-y-3">
      {/* Main Display Frame */}
      <figure className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-lg">
        <div className="relative h-72 sm:h-96 flex items-center justify-center bg-slate-950">
          {!activeFailed && !activeLoaded && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-mono text-slate-400 animate-pulse">
              Loading verified {activeItem.type.toLowerCase()}…
            </div>
          )}

          {!activeFailed ? (
            <SafeImage
              key={activeItem.url}
              src={activeItem.url}
              fallbackSrc={activeItem.thumbnailUrl}
              alt={`${commonName} — ${activeItem.caption}`}
              onImageLoad={() =>
                setLoadedUrls((prev) => (prev[activeItem.url] ? prev : { ...prev, [activeItem.url]: true }))
              }
              onImageError={() =>
                setFailedUrls((prev) => (prev[activeItem.url] ? prev : { ...prev, [activeItem.url]: true }))
              }
              className="relative z-10 w-full h-full object-contain bg-slate-950 transition-opacity duration-200"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 text-slate-400 p-6 text-center">
              <ImageOff className="w-7 h-7 text-slate-500" />
              <p className="text-xs font-mono">Image unavailable from upstream host ({activeItem.sourceName})</p>
            </div>
          )}

          <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/85 border border-white/15 text-[11px] font-mono text-white">
              <Camera className="w-3 h-3 text-sky-400" strokeWidth={1.75} />
              <span>{activeItem.type}</span>
            </span>
          </div>

          {combinedMedia.length > 1 && (
            <>
              <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-lg bg-slate-950/85 border border-white/15 text-[11px] font-mono text-slate-200">
                {selectedIndex + 1} / {combinedMedia.length}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous gallery image"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-slate-950/80 hover:bg-slate-900 border border-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next gallery image"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-slate-950/80 hover:bg-slate-900 border border-white/20 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <figcaption className="p-3.5 sm:px-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="min-w-0 space-y-0.5">
            <p className="text-slate-800 dark:text-slate-100 font-medium">{activeItem.caption}</p>
            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 break-words">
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

      {/* Responsive Wrapping Thumbnail Grid — displays every image cleanly on mobile & desktop */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {combinedMedia.map((item, idx) => {
          const isCurrent = idx === selectedIndex;
          return (
            <button
              key={item.url}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative aspect-[4/3] w-full rounded-xl overflow-hidden border bg-slate-900 transition-all ${
                isCurrent
                  ? 'border-sky-500 ring-2 ring-sky-500/35 opacity-100'
                  : 'border-slate-200 dark:border-slate-800 opacity-85 hover:opacity-100'
              }`}
              aria-label={`View gallery media ${idx + 1}: ${item.type}`}
            >
              <SafeImage
                src={item.thumbnailUrl || item.url}
                fallbackSrc={item.url}
                alt={`${commonName} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
                renderFallback={() => (
                  <span className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-400">
                    <ImageOff className="w-4 h-4" />
                  </span>
                )}
              />
            </button>
          );
        })}
      </div>

      {loadingLive && (
        <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
          Syncing iNaturalist photos…
        </p>
      )}
    </div>
  );
};

function useMemoMedia(curatedMedia: SpeciesMediaItem[], livePhotos: SpeciesMediaItem[]): SpeciesMediaItem[] {
  return React.useMemo(() => {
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
}
