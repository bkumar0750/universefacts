import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';
import type { LiveSpeciesEnrichment, SpeciesRecord } from '../../types/species';

interface SpeciesDistributionMapProps {
  species: SpeciesRecord;
  liveData: LiveSpeciesEnrichment | null;
}

const REGION_DISPLAY_NAMES = new Intl.DisplayNames(['en'], { type: 'region' });

function countryLabel(code: string): string {
  try {
    return REGION_DISPLAY_NAMES.of(code.toUpperCase()) || code;
  } catch {
    return code;
  }
}

export const SpeciesDistributionMap: React.FC<SpeciesDistributionMapProps> = ({ species, liveData }) => {
  const coords = species.habitat.approximateCoordinates;
  const gbifCountries = liveData?.gbif.countryDistributions || [];
  const maxCount = gbifCountries.length > 0 ? Math.max(...gbifCountries.map((c) => c.count), 1) : 1;

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" strokeWidth={1.75} />
          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
            Biogeographic Range & GBIF Records
          </h3>
        </div>
        {liveData?.gbif.sourceUrl && (
          <a
            href={liveData.gbif.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
          >
            <span>GBIF Backbone #{liveData.gbif.usageKey}</span>
            <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
          </a>
        )}
      </div>

      {/* Equirectangular Schematic Coordinates Overlay */}
      <div className="relative rounded-xl overflow-hidden bg-slate-950 border border-slate-800 p-3">
        <svg viewBox="0 0 360 180" className="w-full h-44 sm:h-52 block" role="img" aria-label={`Approximate distribution coordinates for ${species.commonName}`}>
          {/* Latitude & Longitude Graticule */}
          <rect width="360" height="180" fill="#050b16" />
          {[-60, -30, 0, 30, 60].map((lat) => {
            const y = 90 - lat;
            return <line key={lat} x1="0" y1={y} x2="360" y2={y} stroke="#1e293b" strokeWidth="0.6" strokeDasharray={lat === 0 ? undefined : '2 2'} />;
          })}
          {[-120, -60, 0, 60, 120].map((lon) => {
            const x = lon + 180;
            return <line key={lon} x1={x} y1="0" x2={x} y2="180" stroke="#1e293b" strokeWidth="0.6" strokeDasharray="2 2" />;
          })}

          {/* Simplified schematic continent silhouettes for geographic context */}
          <path d="M25,28 L105,28 L112,68 L80,82 L55,75 L30,52 Z" fill="#0f1e36" stroke="#1e3a5f" strokeWidth="0.7" />
          <path d="M88,85 L125,88 L132,125 L108,158 L92,135 Z" fill="#0f1e36" stroke="#1e3a5f" strokeWidth="0.7" />
          <path d="M168,28 L225,28 L228,55 L170,55 Z" fill="#0f1e36" stroke="#1e3a5f" strokeWidth="0.7" />
          <path d="M166,58 L215,58 L222,102 L195,128 L172,95 Z" fill="#0f1e36" stroke="#1e3a5f" strokeWidth="0.7" />
          <path d="M225,30 L322,30 L330,85 L278,92 L228,72 Z" fill="#0f1e36" stroke="#1e3a5f" strokeWidth="0.7" />
          <path d="M288,108 L334,108 L338,138 L292,136 Z" fill="#0f1e36" stroke="#1e3a5f" strokeWidth="0.7" />

          {/* Documented Study / Core Range Markers */}
          {coords.map((pt) => {
            const cx = Math.max(8, Math.min(352, pt.lon + 180));
            const cy = Math.max(8, Math.min(172, 90 - pt.lat));
            return (
              <g key={pt.label}>
                <circle cx={cx} cy={cy} r="7" fill="#10b981" fillOpacity="0.25" />
                <circle cx={cx} cy={cy} r="3" fill="#34d399" stroke="#ffffff" strokeWidth="0.8" />
                <text
                  x={cx > 260 ? cx - 6 : cx + 6}
                  y={cy + 3}
                  textAnchor={cx > 260 ? 'end' : 'start'}
                  fill="#e2e8f0"
                  fontSize="7"
                  fontFamily="monospace"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="text-[10px] font-mono text-slate-400 mt-1.5">
          Schematic reference markers highlight key habitats/monitoring sites—full country occurrence counts queried live from GBIF below.
        </p>
      </div>

      {/* Live GBIF Country Occurrences */}
      {gbifCountries.length > 0 ? (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
              Top Countries by Live GBIF Occurrence Records
            </span>
            {typeof liveData?.gbif.totalOccurrences === 'number' && (
              <span className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                {liveData.gbif.totalOccurrences.toLocaleString()} total records
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {gbifCountries.slice(0, 8).map((c) => {
              const pct = Math.max(6, Math.round((c.count / maxCount) * 100));
              return (
                <div key={c.countryCode} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-700 dark:text-slate-300 truncate">{countryLabel(c.countryCode)}</span>
                    <span className="text-slate-500 dark:text-slate-400 shrink-0">{c.count.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-1.5">
          {species.habitat.countriesOrRegions.map((region) => (
            <span
              key={region}
              className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
            >
              {region}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
