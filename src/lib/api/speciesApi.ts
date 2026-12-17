import { apiUrl } from '../runtime';
import { getSpeciesBySlug, speciesData } from '../../data/speciesData';
import type {
  LiveSpeciesEnrichment,
  LiveTaxonSearchResult,
  SpeciesCategory,
  SpeciesRecord,
} from '../../types/species';

export interface SpeciesQueryParams {
  category?: string;
  habitat?: string;
  continent?: string;
  conservationStatus?: string;
  tag?: string;
  q?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface SpeciesListResponse {
  items: SpeciesRecord[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  categoryCounts: Record<string, number>;
}

const CONSERVATION_RANK: Record<string, number> = {
  'Critically Endangered': 1,
  Endangered: 2,
  Vulnerable: 3,
  'Near Threatened': 4,
  'Least Concern': 5,
  'Data Deficient': 6,
  'Not Evaluated': 7,
};

function filterLocally(params: SpeciesQueryParams): SpeciesListResponse {
  const {
    category = 'All',
    habitat = 'All',
    continent = 'All',
    conservationStatus = 'All',
    tag = 'All',
    q = '',
    sort = 'featured',
    page = 1,
    limit = 12,
  } = params;

  const needle = q.trim().toLowerCase();
  const filtered = speciesData.filter((s) => {
    const catOk =
      !category ||
      category === 'All' ||
      s.category === category ||
      Boolean(s.secondaryCategories?.includes(category as SpeciesCategory));
    const habOk = !habitat || habitat === 'All' || s.habitat.habitats.includes(habitat);
    const contOk = !continent || continent === 'All' || s.habitat.continents.includes(continent);
    const statusOk = !conservationStatus || conservationStatus === 'All' || s.conservation.status === conservationStatus;
    const tagOk = !tag || tag === 'All' || s.tags.includes(tag as SpeciesRecord['tags'][number]);
    const qOk =
      !needle ||
      s.commonName.toLowerCase().includes(needle) ||
      s.scientificName.toLowerCase().includes(needle) ||
      s.category.toLowerCase().includes(needle) ||
      s.shortFact.toLowerCase().includes(needle) ||
      s.alternativeNames.some((n) => n.toLowerCase().includes(needle)) ||
      s.taxonomy.family.toLowerCase().includes(needle);
    return catOk && habOk && contOk && statusOk && tagOk && qOk;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'name-asc') return a.commonName.localeCompare(b.commonName);
    if (sort === 'name-desc') return b.commonName.localeCompare(a.commonName);
    if (sort === 'scientific-asc') return a.scientificName.localeCompare(b.scientificName);
    if (sort === 'conservation') {
      return (CONSERVATION_RANK[a.conservation.status] ?? 99) - (CONSERVATION_RANK[b.conservation.status] ?? 99);
    }
    const aFeat = a.tags.includes('featured') ? 0 : 1;
    const bFeat = b.tags.includes('featured') ? 0 : 1;
    if (aFeat !== bFeat) return aFeat - bFeat;
    return a.commonName.localeCompare(b.commonName);
  });

  const safeLimit = Math.min(250, Math.max(1, limit));
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const items = sorted.slice((safePage - 1) * safeLimit, safePage * safeLimit);

  const categoryCounts: Record<string, number> = {};
  for (const s of speciesData) {
    categoryCounts[s.category] = (categoryCounts[s.category] || 0) + 1;
    for (const sec of s.secondaryCategories || []) {
      categoryCounts[sec] = (categoryCounts[sec] || 0) + 1;
    }
  }

  return { items, total, page: safePage, limit: safeLimit, totalPages, categoryCounts };
}

export async function getPublicSpeciesList(params: SpeciesQueryParams = {}): Promise<SpeciesListResponse> {
  try {
    const sp = new URLSearchParams();
    if (params.category && params.category !== 'All') sp.set('category', params.category);
    if (params.habitat && params.habitat !== 'All') sp.set('habitat', params.habitat);
    if (params.continent && params.continent !== 'All') sp.set('continent', params.continent);
    if (params.conservationStatus && params.conservationStatus !== 'All') {
      sp.set('conservationStatus', params.conservationStatus);
    }
    if (params.tag && params.tag !== 'All') sp.set('tag', params.tag);
    if (params.q?.trim()) sp.set('q', params.q.trim());
    if (params.sort) sp.set('sort', params.sort);
    if (params.page) sp.set('page', String(params.page));
    if (params.limit) sp.set('limit', String(params.limit));

    const res = await fetch(apiUrl(`/api/public/species?${sp.toString()}`));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as SpeciesListResponse;
  } catch {
    return filterLocally(params);
  }
}

export async function getPublicSpeciesBySlug(slug: string): Promise<SpeciesRecord | null> {
  try {
    const res = await fetch(apiUrl(`/api/public/species/${encodeURIComponent(slug)}`));
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { species: SpeciesRecord };
    return data.species;
  } catch {
    return getSpeciesBySlug(slug) ?? null;
  }
}

export async function getRandomSpecies(category = 'All', excludeSlugs: string[] = []): Promise<SpeciesRecord> {
  try {
    const sp = new URLSearchParams();
    if (category && category !== 'All') sp.set('category', category);
    if (excludeSlugs.length > 0) sp.set('exclude', excludeSlugs.join(','));
    const res = await fetch(apiUrl(`/api/public/species/random?${sp.toString()}`));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { species: SpeciesRecord };
    return data.species;
  } catch {
    const excluded = new Set(excludeSlugs.map((s) => s.toLowerCase()));
    const pool =
      category && category !== 'All'
        ? speciesData.filter(
            (s) => s.category === category || s.secondaryCategories?.includes(category as SpeciesCategory),
          )
        : speciesData;
    const unseen = pool.filter((s) => !excluded.has(s.slug.toLowerCase()));
    const list = unseen.length > 0 ? unseen : pool.length > 0 ? pool : speciesData;
    return list[Math.floor(Math.random() * list.length)] || speciesData[0];
  }
}

export async function searchLiveGlobalSpecies(
  query: string,
  limit = 10,
): Promise<{ results: LiveTaxonSearchResult[]; cached: boolean; degraded: boolean }> {
  const clean = query.trim();
  if (clean.length < 2) {
    return { results: [], cached: false, degraded: false };
  }
  const sp = new URLSearchParams({ q: clean, limit: String(limit) });
  const res = await fetch(apiUrl(`/api/public/species/live/search?${sp.toString()}`));
  if (!res.ok) {
    throw new Error(`Live biodiversity lookup failed (${res.status})`);
  }
  return (await res.json()) as { results: LiveTaxonSearchResult[]; cached: boolean; degraded: boolean };
}

export async function getSpeciesLiveEnrichment(slug: string): Promise<LiveSpeciesEnrichment | null> {
  try {
    const res = await fetch(apiUrl(`/api/public/species/${encodeURIComponent(slug)}/live`));
    if (!res.ok) return null;
    return (await res.json()) as LiveSpeciesEnrichment;
  } catch {
    return null;
  }
}
