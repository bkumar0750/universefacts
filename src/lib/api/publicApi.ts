import { apiUrl } from '../runtime';
import { planetsData } from '../../data/planetsData';
import { galaxiesData } from '../../data/galaxiesData';
import { starsData } from '../../data/starsData';
import { EXTENDED_MISSIONS_DATA } from '../../data/missionsData';
import { moonsData } from '../../data/moonsData';
import { nebulaeData } from '../../data/nebulaeData';
import { blackHolesData } from '../../data/blackHolesData';
import { timelineData } from '../../data/timelineData';
import { EVOLUTION_EPOCHS_DATA, type EvolutionaryEpoch } from '../../data/evolutionData';
import { randomFacts, type CosmicRandomFact } from '../../data/randomFacts';
import type { BlackHole, ExtendedMission, Galaxy, Moon, Nebula, Planet, ScientificSource, Star, TimelineEvent } from '../../types';

export interface PublicFact extends CosmicRandomFact {
  featured?: boolean;
  updatedAt?: string;
}

export interface SearchGroupItem {
  id: string;
  name: string;
  sub: string;
  path: string;
  source: string;
  category: string;
}

export interface SearchGroup {
  group: string;
  items: SearchGroupItem[];
}

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(apiUrl(url), init);
  if (!res.ok) {
    throw new Error(`API error ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function getPublicHome() {
  try {
    return await fetchJson<{
      counts: { facts: number; planets: number; galaxies: number; stars: number; missions: number };
      featuredFacts: PublicFact[];
      latestMissions: ExtendedMission[];
      settings: Record<string, unknown>;
    }>('/api/public/home');
  } catch {
    return {
      counts: {
        facts: randomFacts.length,
        planets: planetsData.length,
        galaxies: galaxiesData.length,
        stars: starsData.length,
        missions: EXTENDED_MISSIONS_DATA.length,
      },
      featuredFacts: randomFacts.slice(0, 6),
      latestMissions: EXTENDED_MISSIONS_DATA.slice(0, 4),
      settings: {},
    };
  }
}

export async function getPublicFacts(category = 'All', query = ''): Promise<PublicFact[]> {
  try {
    const sp = new URLSearchParams();
    if (category && category !== 'All') sp.set('category', category);
    if (query.trim()) sp.set('q', query.trim());
    const data = await fetchJson<{ facts: PublicFact[] }>(`/api/public/facts?${sp.toString()}`);
    return data.facts;
  } catch {
    return randomFacts.filter((f) => {
      const catOk = category === 'All' || f.category === category;
      const q = query.trim().toLowerCase();
      const qOk = !q || f.fact.toLowerCase().includes(q) || f.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }
}

export async function getRandomPublicFact(category = 'All', excludeIds: string[] = []): Promise<PublicFact> {
  try {
    const sp = new URLSearchParams();
    if (category && category !== 'All') sp.set('category', category);
    if (excludeIds.length > 0) sp.set('exclude', excludeIds.join(','));
    const data = await fetchJson<{ fact: PublicFact }>(`/api/public/facts/random?${sp.toString()}`);
    return data.fact;
  } catch {
    const pool = category === 'All' ? randomFacts : randomFacts.filter((f) => f.category === category);
    const unseen = pool.filter((f) => !excludeIds.includes(f.id));
    const list = unseen.length > 0 ? unseen : pool;
    return list[Math.floor(Math.random() * list.length)] || randomFacts[0];
  }
}

export async function getPublicPlanets(type = 'All'): Promise<Planet[]> {
  try {
    const sp = type && type !== 'All' ? `?type=${encodeURIComponent(type)}` : '';
    const data = await fetchJson<{ planets: Planet[] }>(`/api/public/planets${sp}`);
    return data.planets;
  } catch {
    return type === 'All' ? planetsData : planetsData.filter((p) => p.type === type);
  }
}

export async function getPublicPlanet(slug: string): Promise<Planet | null> {
  try {
    const data = await fetchJson<{ planet: Planet }>(`/api/public/planets/${encodeURIComponent(slug)}`);
    return data.planet;
  } catch {
    return planetsData.find((p) => p.id.toLowerCase() === slug.toLowerCase()) || null;
  }
}

export async function getPublicGalaxies(): Promise<(Galaxy & { constellation?: string; centralBlackHole?: string | null })[]> {
  try {
    const data = await fetchJson<{ galaxies: (Galaxy & { constellation?: string; centralBlackHole?: string | null })[] }>(
      '/api/public/galaxies',
    );
    return data.galaxies;
  } catch {
    return galaxiesData;
  }
}

export async function getPublicGalaxy(slug: string) {
  try {
    const data = await fetchJson<{ galaxy: Galaxy & { constellation?: string; centralBlackHole?: string | null } }>(
      `/api/public/galaxies/${encodeURIComponent(slug)}`,
    );
    return data.galaxy;
  } catch {
    return galaxiesData.find((g) => g.id.toLowerCase() === slug.toLowerCase()) || null;
  }
}

export async function getPublicStars(): Promise<Star[]> {
  try {
    const data = await fetchJson<{ stars: Star[] }>('/api/public/stars');
    return data.stars;
  } catch {
    return starsData;
  }
}

export async function getPublicMissions(): Promise<ExtendedMission[]> {
  try {
    const data = await fetchJson<{ missions: ExtendedMission[] }>('/api/public/missions');
    return data.missions;
  } catch {
    return EXTENDED_MISSIONS_DATA;
  }
}

export async function getPublicMission(slug: string): Promise<ExtendedMission | null> {
  try {
    const data = await fetchJson<{ mission: ExtendedMission }>(`/api/public/missions/${encodeURIComponent(slug)}`);
    return data.mission;
  } catch {
    return EXTENDED_MISSIONS_DATA.find((m) => m.id.toLowerCase() === slug.toLowerCase()) || null;
  }
}

export async function searchPublicCatalog(query: string, type = 'all'): Promise<{ groups: SearchGroup[]; totalResults: number }> {
  const sp = new URLSearchParams();
  if (query.trim()) sp.set('q', query.trim());
  if (type && type !== 'all') sp.set('type', type);
  return fetchJson<{ groups: SearchGroup[]; totalResults: number }>(`/api/public/search?${sp.toString()}`);
}

export async function getPublicEvolution(): Promise<{ epochs: EvolutionaryEpoch[]; infographicUrl: string }> {
  try {
    const data = await fetchJson<{ epochs: EvolutionaryEpoch[]; infographicUrl: string }>('/api/public/evolution');
    return {
      epochs: data.epochs.length > 0 ? data.epochs : EVOLUTION_EPOCHS_DATA,
      infographicUrl: data.infographicUrl || '/images/diversity-of-life-evolution.jpg',
    };
  } catch {
    return {
      epochs: EVOLUTION_EPOCHS_DATA,
      infographicUrl: '/images/diversity-of-life-evolution.jpg',
    };
  }
}

export interface PublicAtlasItem {
  id: string;
  slug: string;
  itemType: 'moon' | 'nebula' | 'black-hole' | 'timeline';
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  metadata: Record<string, unknown>;
  sources: ScientificSource[];
  sortOrder: number;
}

export async function getPublicMoons(): Promise<Moon[]> {
  try {
    const data = await fetchJson<{ items: PublicAtlasItem[] }>('/api/public/atlas?type=moon');
    if (data.items.length === 0) return moonsData;
    return data.items.map((item) => ({
      id: item.slug,
      name: item.title,
      parentPlanet: String(item.metadata.parentPlanet || item.category || 'Solar System'),
      diameter: String(item.metadata.diameter || 'Measured'),
      orbitalPeriod: String(item.metadata.orbitalPeriod || ''),
      distanceFromParent: String(item.metadata.distanceFromParent || ''),
      description: item.description,
      image: item.image,
      keyDiscovery: String(item.metadata.keyDiscovery || ''),
      sources: item.sources,
    }));
  } catch {
    return moonsData;
  }
}

export async function getPublicNebulae(): Promise<Nebula[]> {
  try {
    const data = await fetchJson<{ items: PublicAtlasItem[] }>('/api/public/atlas?type=nebula');
    if (data.items.length === 0) return nebulaeData;
    return data.items.map((item) => ({
      id: item.slug,
      name: item.title,
      type: (item.metadata.type || item.category || 'Emission') as Nebula['type'],
      constellation: String(item.metadata.constellation || ''),
      distance: String(item.metadata.distance || ''),
      size: String(item.metadata.size || ''),
      description: item.description,
      image: item.image,
      sources: item.sources,
    }));
  } catch {
    return nebulaeData;
  }
}

export async function getPublicBlackHoles(): Promise<BlackHole[]> {
  try {
    const data = await fetchJson<{ items: PublicAtlasItem[] }>('/api/public/atlas?type=black-hole');
    if (data.items.length === 0) return blackHolesData;
    return data.items.map((item) => ({
      id: item.slug,
      name: item.title,
      type: (item.metadata.type || item.category || 'Supermassive') as BlackHole['type'],
      mass: String(item.metadata.mass || ''),
      location: String(item.metadata.location || ''),
      distanceFromEarth: String(item.metadata.distanceFromEarth || ''),
      eventHorizonRadius: String(item.metadata.eventHorizonRadius || ''),
      description: item.description,
      isObserved: Boolean(item.metadata.isObserved ?? true),
      image: item.image,
      sources: item.sources,
    }));
  } catch {
    return blackHolesData;
  }
}

export async function getPublicTimeline(): Promise<TimelineEvent[]> {
  try {
    const data = await fetchJson<{ items: PublicAtlasItem[] }>('/api/public/atlas?type=timeline');
    if (data.items.length === 0) return timelineData;
    return data.items.map((item) => {
      const normalizedId = item.slug.replace(/^tl-/, '');
      const baseline = timelineData.find((t) => t.id === normalizedId || `tl-${t.id}` === item.slug);
      return {
        id: item.slug,
        timeAgo: String(item.metadata.timeAgo || item.subtitle || baseline?.timeAgo || ''),
        yearsAgoValue: Number(item.metadata.yearsAgoValue ?? baseline?.yearsAgoValue ?? 0),
        title: item.title,
        category: (item.category || baseline?.category || 'Cosmic') as TimelineEvent['category'],
        era: String(item.metadata.era || baseline?.era || '') || undefined,
        redshiftOrConstraint:
          String(item.metadata.redshiftOrConstraint || baseline?.redshiftOrConstraint || '') || undefined,
        description: item.description,
        milestones:
          Array.isArray(item.metadata.milestones) && item.metadata.milestones.length > 0
            ? (item.metadata.milestones as string[])
            : baseline?.milestones,
        keyEvidence: String(item.metadata.keyEvidence || baseline?.keyEvidence || '') || undefined,
        significance: String(item.metadata.significance || baseline?.significance || ''),
        image: item.image || baseline?.image,
        status: (item.metadata.statusLabel || baseline?.status || 'Observed') as TimelineEvent['status'],
        sources: item.sources?.length ? item.sources : baseline?.sources || [],
      };
    });
  } catch {
    return timelineData;
  }
}

export async function submitContactInquiry(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const res = await fetch(apiUrl('/api/public/contact'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = (await res.json().catch(() => ({}))) as { error?: string; message?: string; id?: string };
  if (!res.ok) {
    throw new Error(json.error || 'Failed to submit inquiry.');
  }
  return json;
}

let analyticsAvailability: 'unknown' | 'available' | 'unavailable' = 'unknown';
let analyticsCheckPromise: Promise<boolean> | null = null;

async function ensureAnalyticsEndpointAvailable(): Promise<boolean> {
  if (analyticsAvailability === 'available') return true;
  if (analyticsAvailability === 'unavailable') return false;
  if (analyticsCheckPromise) return analyticsCheckPromise;

  analyticsCheckPromise = fetch(apiUrl('/api/health'), { method: 'GET' })
    .then((res) => {
      const ct = res.headers.get('content-type') || '';
      const ok = res.ok && ct.includes('application/json');
      analyticsAvailability = ok ? 'available' : 'unavailable';
      return ok;
    })
    .catch(() => {
      analyticsAvailability = 'unavailable';
      return false;
    });

  return analyticsCheckPromise;
}

export function trackPublicEvent(payload: {
  eventType: 'pageview' | 'search' | 'fact_view' | 'interaction';
  path: string;
  searchQuery?: string;
  topic?: string;
}) {
  if (typeof window === 'undefined' || payload.path.startsWith('/admin')) return;
  const width = window.innerWidth;
  const deviceType = width < 768 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';

  void ensureAnalyticsEndpointAvailable().then((available) => {
    if (!available) return;
    fetch(apiUrl('/api/public/analytics/track'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        referrer: document.referrer || undefined,
        deviceType,
      }),
      keepalive: true,
    })
      .then((res) => {
        if (res.status === 404 || res.status === 405) {
          analyticsAvailability = 'unavailable';
        }
      })
      .catch(() => {});
  });
}
