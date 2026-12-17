// ─── NASA API SERVICE ─────────────────────────────────────────────────────────
// Calls server-side NASA proxy (/api/nasa/*) to keep API keys private and
// benefit from SQLite caching, timeout protection, and graceful fallbacks.

import { apiUrl } from './runtime';

const DEFAULT_TIMEOUT_MS = 10000;

async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(apiUrl(url), { ...options, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

export const NASA_3D_MODEL_IDS: Record<string, number> = {
  sun: 2392,
  earth: 2393,
  moon: 2366,
  mars: 2142,
  mercury: 2369,
  venus: 2513,
  jupiter: 2375,
  saturn: 2495,
  uranus: 2379,
  neptune: 2636,
  pluto: 2134,
  ceres: 2368,
  iss: 2545,
  hubble: 2528,
  jwst: 2364,
  cassini: 2364,
  voyager: 2137,
};

export function getNASA3DModelUrl(planetId: string): string | null {
  const modelId = NASA_3D_MODEL_IDS[planetId.toLowerCase()];
  if (!modelId) return null;
  return `https://solarsystem.nasa.gov/gltf_embed/${modelId}/`;
}

export interface APODResponse {
  date: string;
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  copyright?: string;
  service_version: string;
  _meta?: { isLive: boolean; cached: boolean; fallback: boolean };
}

export interface NASAImageItem {
  href: string;
  data: {
    title: string;
    description: string;
    date_created: string;
    keywords?: string[];
    photographer?: string;
    center?: string;
    nasa_id: string;
    media_type: string;
  }[];
  links?: { href: string; rel: string }[];
}

export interface NASASearchResult {
  items: NASAImageItem[];
  total_hits: number;
}

const OFFLINE_FALLBACK_APOD: APODResponse = {
  date: '2026-08-27',
  title: 'The Pillars of Creation in Infrared (JWST NIRCam)',
  explanation:
    'NASA James Webb Space Telescope captured crisp infrared light piercing through interstellar dust clouds inside the Eagle Nebula (M16), revealing newly forming stars 6,500 light-years away.',
  url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1200&auto=format&fit=crop',
  hdurl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1400&auto=format&fit=crop',
  media_type: 'image',
  copyright: 'NASA, ESA, CSA, STScI (Cached Baseline)',
  service_version: 'v1',
  _meta: { isLive: false, cached: true, fallback: true },
};

export async function fetchAPOD(date?: string): Promise<APODResponse> {
  try {
    const params = new URLSearchParams();
    if (date) params.set('date', date);
    const query = params.toString() ? `?${params.toString()}` : '';

    const res = await fetchWithTimeout(`/api/nasa/apod${query}`);
    if (!res.ok) throw new Error(`APOD proxy error: ${res.status}`);
    const payload = (await res.json()) as {
      data: APODResponse;
      isLive: boolean;
      cached: boolean;
      fallback: boolean;
    };
    return {
      ...payload.data,
      _meta: { isLive: payload.isLive, cached: payload.cached, fallback: payload.fallback },
    };
  } catch {
    return OFFLINE_FALLBACK_APOD;
  }
}

export async function searchNASAImages(
  query: string,
  mediaType: 'image' | 'video' = 'image',
  limit = 12,
): Promise<NASASearchResult> {
  try {
    const params = new URLSearchParams({
      q: query,
      mediaType,
      limit: String(limit),
    });
    const res = await fetchWithTimeout(`/api/nasa/images?${params}`);
    if (!res.ok) throw new Error(`NASA Image proxy error: ${res.status}`);
    const payload = (await res.json()) as { data: NASASearchResult };
    return payload.data;
  } catch {
    return { items: [], total_hits: 0 };
  }
}

export function getNASAImagePreviewUrl(item: NASAImageItem): string | null {
  return item.links?.find((l) => l.rel === 'preview')?.href ?? null;
}

export interface NEOFeed {
  element_count: number;
  near_earth_objects: Record<string, NEO[]>;
  _meta?: { isLive: boolean; cached: boolean; fallback: boolean };
}

export interface NEO {
  id: string;
  name: string;
  estimated_diameter: {
    kilometers: { estimated_diameter_min: number; estimated_diameter_max: number };
  };
  is_potentially_hazardous_asteroid: boolean;
  close_approach_data: {
    close_approach_date: string;
    relative_velocity: { kilometers_per_second: string };
    miss_distance: { kilometers: string };
  }[];
}

export async function fetchNEOs(startDate: string, endDate: string): Promise<NEOFeed> {
  try {
    const params = new URLSearchParams({ startDate, endDate });
    const res = await fetchWithTimeout(`/api/nasa/neo?${params}`);
    if (!res.ok) throw new Error(`NEO proxy error: ${res.status}`);
    const payload = (await res.json()) as {
      data: NEOFeed;
      isLive: boolean;
      cached: boolean;
      fallback: boolean;
    };
    return {
      ...payload.data,
      _meta: { isLive: payload.isLive, cached: payload.cached, fallback: payload.fallback },
    };
  } catch {
    return {
      element_count: 2,
      near_earth_objects: {
        [startDate]: [
          {
            id: '2099942',
            name: '99942 Apophis (Baseline)',
            estimated_diameter: { kilometers: { estimated_diameter_min: 0.31, estimated_diameter_max: 0.69 } },
            is_potentially_hazardous_asteroid: false,
            close_approach_data: [
              {
                close_approach_date: startDate,
                relative_velocity: { kilometers_per_second: '30.7' },
                miss_distance: { kilometers: '38400000' },
              },
            ],
          },
          {
            id: '2101955',
            name: '101955 Bennu (Baseline)',
            estimated_diameter: { kilometers: { estimated_diameter_min: 0.48, estimated_diameter_max: 0.52 } },
            is_potentially_hazardous_asteroid: false,
            close_approach_data: [
              {
                close_approach_date: startDate,
                relative_velocity: { kilometers_per_second: '28.0' },
                miss_distance: { kilometers: '45200000' },
              },
            ],
          },
        ],
      },
      _meta: { isLive: false, cached: true, fallback: true },
    };
  }
}

export interface EPICImage {
  identifier: string;
  caption: string;
  date: string;
  image: string;
}

export async function fetchEPICLatest(): Promise<EPICImage[]> {
  try {
    const res = await fetchWithTimeout('/api/nasa/epic');
    if (!res.ok) throw new Error(`EPIC proxy error: ${res.status}`);
    const payload = (await res.json()) as { data: EPICImage[] };
    return payload.data || [];
  } catch {
    return [];
  }
}

export function getEPICImageUrl(img: EPICImage): string {
  const [year, month, day] = img.date.split(' ')[0].split('-');
  return `https://epic.gsfc.nasa.gov/archive/natural/${year}/${month}/${day}/png/${img.image}.png`;
}

export function truncateExplanation(text: string, maxLen = 280): string {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
}
