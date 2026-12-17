// ─── NASA EXOPLANET ARCHIVE API SERVICE ────────────────────────────────────────
// Calls backend /api/exoplanets proxy (with SQLite cache & graceful fallback).

import { apiUrl } from '../runtime';

export interface NormalizedExoplanet {
  id: string;
  name: string;
  hostStar: string;
  distanceLightYears: number;
  radiusEarthRadii: number;
  massEarthMasses?: number;
  orbitalPeriodDays: number;
  discoveryYear: number;
  discoveryMethod: string;
  status: 'Confirmed' | 'Candidate';
  habitableZoneStatus: boolean;
  sourceUrl: string;
}

export async function fetchLiveExoplanets(limit = 40): Promise<{
  planets: NormalizedExoplanet[];
  totalCount: number;
  lastUpdated: string;
  isLive?: boolean;
  fallback?: boolean;
}> {
  try {
    const res = await fetch(apiUrl(`/api/exoplanets?limit=${limit}`));
    if (!res.ok) throw new Error(`Exoplanet proxy HTTP ${res.status}`);
    return await res.json();
  } catch {
    return {
      planets: [
        {
          id: 'kepler-452b',
          name: 'Kepler-452b',
          hostStar: 'Kepler-452',
          distanceLightYears: 1402,
          radiusEarthRadii: 1.63,
          massEarthMasses: 5.0,
          orbitalPeriodDays: 384.8,
          discoveryYear: 2015,
          discoveryMethod: 'Transit',
          status: 'Confirmed',
          habitableZoneStatus: true,
          sourceUrl: 'https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-452b',
        },
        {
          id: 'proxima-centauri-b',
          name: 'Proxima Centauri b',
          hostStar: 'Proxima Centauri',
          distanceLightYears: 4.24,
          radiusEarthRadii: 1.07,
          massEarthMasses: 1.17,
          orbitalPeriodDays: 11.2,
          discoveryYear: 2016,
          discoveryMethod: 'Radial Velocity',
          status: 'Confirmed',
          habitableZoneStatus: true,
          sourceUrl: 'https://exoplanetarchive.ipac.caltech.edu/overview/Proxima%20b',
        },
        {
          id: 'trappist-1e',
          name: 'TRAPPIST-1e',
          hostStar: 'TRAPPIST-1',
          distanceLightYears: 39.6,
          radiusEarthRadii: 0.92,
          massEarthMasses: 0.69,
          orbitalPeriodDays: 6.1,
          discoveryYear: 2017,
          discoveryMethod: 'Transit',
          status: 'Confirmed',
          habitableZoneStatus: true,
          sourceUrl: 'https://exoplanetarchive.ipac.caltech.edu/overview/TRAPPIST-1e',
        },
      ],
      totalCount: 5600,
      lastUpdated: 'Verified Baseline (Offline Fallback)',
      isLive: false,
      fallback: true,
    };
  }
}
