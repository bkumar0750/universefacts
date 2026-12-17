import { config } from '../config.js';
import { execute, queryOne } from '../db/database.js';

const REQUEST_TIMEOUT_MS = 10_000;

async function fetchJsonWithTimeout<T>(url: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'UniverseFacts-Atlas/1.0' },
    });
    if (!response.ok) {
      throw new Error(`Upstream API responded with status ${response.status}`);
    }
    return (await response.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

function getCached<T>(cacheKey: string): { payload: T; fetchedAt: string; expired: boolean } | null {
  const row = queryOne<{ payload_json: string; expires_at: string; fetched_at: string }>(
    'SELECT payload_json, expires_at, fetched_at FROM external_api_cache WHERE cache_key = ?',
    [cacheKey],
  );
  if (!row) return null;
  try {
    const payload = JSON.parse(row.payload_json) as T;
    const expired = new Date(row.expires_at).getTime() <= Date.now();
    return { payload, fetchedAt: row.fetched_at, expired };
  } catch {
    return null;
  }
}

function setCached(cacheKey: string, source: string, payload: unknown, ttlMs: number): void {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + ttlMs);
  execute(
    `INSERT INTO external_api_cache (cache_key, source, payload_json, expires_at, fetched_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(cache_key) DO UPDATE SET
       source = excluded.source,
       payload_json = excluded.payload_json,
       expires_at = excluded.expires_at,
       fetched_at = excluded.fetched_at`,
    [cacheKey, source, JSON.stringify(payload), expiresAt.toISOString(), now.toISOString()],
  );
}

const FALLBACK_APOD = {
  date: '2026-08-27',
  title: 'The Pillars of Creation in Infrared (JWST NIRCam)',
  explanation:
    'NASA James Webb Space Telescope captured crisp infrared light piercing through interstellar dust clouds inside the Eagle Nebula (M16), revealing newly forming stars 6,500 light-years away.',
  url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1200&auto=format&fit=crop',
  hdurl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1400&auto=format&fit=crop',
  media_type: 'image' as const,
  copyright: 'NASA, ESA, CSA, STScI (Fallback Baseline)',
  service_version: 'v1',
};

export async function getApodData(date?: string) {
  const cacheKey = `nasa:apod:${date || 'today'}`;
  const cached = getCached<Record<string, unknown>>(cacheKey);
  if (cached && !cached.expired) {
    return { data: cached.payload, isLive: true, cached: true, fetchedAt: cached.fetchedAt, fallback: false };
  }

  try {
    const params = new URLSearchParams({ api_key: config.nasaApiKey });
    if (date) params.set('date', date);
    const data = await fetchJsonWithTimeout<Record<string, unknown>>(`https://api.nasa.gov/planetary/apod?${params}`);
    setCached(cacheKey, 'NASA APOD', data, 60 * 60 * 1000);
    return { data, isLive: true, cached: false, fetchedAt: new Date().toISOString(), fallback: false };
  } catch {
    if (cached) {
      return { data: cached.payload, isLive: false, cached: true, fetchedAt: cached.fetchedAt, fallback: true };
    }
    return { data: FALLBACK_APOD, isLive: false, cached: false, fetchedAt: null, fallback: true };
  }
}

export async function getNeoData(startDate: string, endDate: string) {
  const cacheKey = `nasa:neo:${startDate}:${endDate}`;
  const cached = getCached<Record<string, unknown>>(cacheKey);
  if (cached && !cached.expired) {
    return { data: cached.payload, isLive: true, cached: true, fetchedAt: cached.fetchedAt, fallback: false };
  }

  try {
    const params = new URLSearchParams({
      start_date: startDate,
      end_date: endDate,
      api_key: config.nasaApiKey,
    });
    const data = await fetchJsonWithTimeout<Record<string, unknown>>(`https://api.nasa.gov/neo/rest/v1/feed?${params}`);
    setCached(cacheKey, 'NASA NeoWs', data, 30 * 60 * 1000);
    return { data, isLive: true, cached: false, fetchedAt: new Date().toISOString(), fallback: false };
  } catch {
    if (cached) {
      return { data: cached.payload, isLive: false, cached: true, fetchedAt: cached.fetchedAt, fallback: true };
    }
    return {
      data: { element_count: 0, near_earth_objects: {} },
      isLive: false,
      cached: false,
      fetchedAt: null,
      fallback: true,
    };
  }
}

export async function searchNasaImagesProxy(query: string, mediaType: 'image' | 'video' = 'image', limit = 12) {
  const safeQuery = query.trim().slice(0, 120);
  const cacheKey = `nasa:images:${safeQuery.toLowerCase()}:${mediaType}:${limit}`;
  const cached = getCached<Record<string, unknown>>(cacheKey);
  if (cached && !cached.expired) {
    return { data: cached.payload, isLive: true, cached: true, fetchedAt: cached.fetchedAt, fallback: false };
  }

  try {
    const params = new URLSearchParams({
      q: safeQuery,
      media_type: mediaType,
      page_size: String(Math.min(Math.max(limit, 1), 24)),
    });
    const json = await fetchJsonWithTimeout<{
      collection?: { items?: unknown[]; metadata?: { total_hits?: number } };
    }>(`https://images-api.nasa.gov/search?${params}`);
    const payload = {
      items: json.collection?.items ?? [],
      total_hits: json.collection?.metadata?.total_hits ?? 0,
    };
    setCached(cacheKey, 'NASA Images', payload, 30 * 60 * 1000);
    return { data: payload, isLive: true, cached: false, fetchedAt: new Date().toISOString(), fallback: false };
  } catch {
    if (cached) {
      return { data: cached.payload, isLive: false, cached: true, fetchedAt: cached.fetchedAt, fallback: true };
    }
    return { data: { items: [], total_hits: 0 }, isLive: false, cached: false, fetchedAt: null, fallback: true };
  }
}

export async function getEpicData() {
  const cacheKey = 'nasa:epic:natural';
  const cached = getCached<unknown[]>(cacheKey);
  if (cached && !cached.expired) {
    return { data: cached.payload, isLive: true, cached: true, fetchedAt: cached.fetchedAt, fallback: false };
  }

  try {
    const data = await fetchJsonWithTimeout<unknown[]>(
      `https://api.nasa.gov/EPIC/api/natural/images?api_key=${encodeURIComponent(config.nasaApiKey)}`,
    );
    const sliced = Array.isArray(data) ? data.slice(0, 4) : [];
    setCached(cacheKey, 'NASA EPIC', sliced, 2 * 60 * 60 * 1000);
    return { data: sliced, isLive: true, cached: false, fetchedAt: new Date().toISOString(), fallback: false };
  } catch {
    if (cached) {
      return { data: cached.payload, isLive: false, cached: true, fetchedAt: cached.fetchedAt, fallback: true };
    }
    return { data: [], isLive: false, cached: false, fetchedAt: null, fallback: true };
  }
}

interface TAPExoplanetRecord {
  pl_name: string;
  hostname: string;
  discoverymethod: string;
  disc_year: number;
  pl_orbper?: number;
  pl_rade?: number;
  pl_bmasse?: number;
  sy_dist?: number;
}

const FALLBACK_EXOPLANETS = {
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
  lastUpdated: 'Verified Baseline',
};

export async function getExoplanetsData(limit = 40) {
  const safeLimit = Math.min(Math.max(Math.floor(limit) || 40, 1), 100);
  const cacheKey = `nasa:exoplanets:${safeLimit}`;
  const cached = getCached<typeof FALLBACK_EXOPLANETS>(cacheKey);
  if (cached && !cached.expired) {
    return { ...cached.payload, isLive: true, cached: true, fallback: false };
  }

  try {
    const query = `select top ${safeLimit} pl_name,hostname,discoverymethod,disc_year,pl_orbper,pl_rade,pl_bmasse,sy_dist from ps where default_flag=1 and pl_rade is not null order by disc_year desc`;
    const url = `https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=${encodeURIComponent(query)}&format=json`;
    const records = await fetchJsonWithTimeout<TAPExoplanetRecord[]>(url);

    const planets = records.map((r) => {
      const distPc = r.sy_dist ?? 100;
      const distLy = Math.round(distPc * 3.26156);
      const rad = r.pl_rade ? Number(r.pl_rade.toFixed(2)) : 1.2;
      const period = r.pl_orbper ? Number(r.pl_orbper.toFixed(2)) : 365.25;
      const isHabitable = period >= 150 && period <= 500 && rad >= 0.7 && rad <= 2.0;

      return {
        id: `exo-${r.pl_name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
        name: r.pl_name,
        hostStar: r.hostname || r.pl_name.split(' ')[0],
        distanceLightYears: distLy,
        radiusEarthRadii: rad,
        massEarthMasses: r.pl_bmasse ? Number(r.pl_bmasse.toFixed(2)) : undefined,
        orbitalPeriodDays: period,
        discoveryYear: r.disc_year || 2023,
        discoveryMethod: r.discoverymethod || 'Transit',
        status: 'Confirmed' as const,
        habitableZoneStatus: isHabitable,
        sourceUrl: `https://exoplanetarchive.ipac.caltech.edu/overview/${encodeURIComponent(r.pl_name)}`,
      };
    });

    const payload = {
      planets,
      totalCount: 5600,
      lastUpdated: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
    };

    setCached(cacheKey, 'NASA Exoplanet Archive', payload, 60 * 60 * 1000);
    return { ...payload, isLive: true, cached: false, fallback: false };
  } catch {
    if (cached) {
      return { ...cached.payload, isLive: false, cached: true, fallback: true };
    }
    return { ...FALLBACK_EXOPLANETS, isLive: false, cached: false, fallback: true };
  }
}
