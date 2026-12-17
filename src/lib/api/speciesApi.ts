import { apiUrl } from '../runtime';
import { getSpeciesBySlug, speciesData } from '../../data/speciesData';
import type {
  LiveSpeciesEnrichment,
  LiveTaxonSearchResult,
  SpeciesCategory,
  SpeciesMediaItem,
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

interface DirectInatPhotoRaw {
  large_url?: string;
  medium_url?: string;
  square_url?: string;
  url?: string;
  attribution?: string;
  license_code?: string | null;
}

interface DirectInatTaxonRaw {
  id: number;
  name: string;
  preferred_common_name?: string;
  rank?: string;
  observations_count?: number;
  wikipedia_url?: string | null;
  conservation_status?: { status_name?: string; authority?: string } | null;
  default_photo?: DirectInatPhotoRaw | null;
  taxon_photos?: { photo?: DirectInatPhotoRaw }[];
}

const directEnrichmentCache = new Map<string, LiveSpeciesEnrichment>();

async function fetchDirectJson<T>(url: string, timeoutMs = 8000): Promise<T> {
  const controller = new AbortController();
  const id = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(id);
  }
}

function isJsonResponse(res: Response): boolean {
  const ct = res.headers.get('content-type') || '';
  return ct.toLowerCase().includes('application/json');
}

async function searchLiveGlobalDirect(
  clean: string,
  limit: number,
): Promise<{ results: LiveTaxonSearchResult[]; cached: boolean; degraded: boolean }> {
  const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 15);
  const curatedBySci = new Map(speciesData.map((s) => [s.scientificName.toLowerCase(), s.slug]));
  const [inatOutcome, gbifOutcome] = await Promise.allSettled([
    fetchDirectJson<{ results?: DirectInatTaxonRaw[] }>(
      `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(clean)}&per_page=${safeLimit}`,
    ),
    fetchDirectJson<{
      results?: {
        key?: number;
        scientificName?: string;
        canonicalName?: string;
        vernacularNames?: { vernacularName?: string; language?: string }[];
        rank?: string;
        kingdom?: string;
        phylum?: string;
        class?: string;
        order?: string;
        family?: string;
      }[];
    }>(`https://api.gbif.org/v1/species/search?q=${encodeURIComponent(clean)}&limit=${safeLimit}`),
  ]);

  const results: LiveTaxonSearchResult[] = [];
  let hadFailure = false;

  if (inatOutcome.status === 'fulfilled') {
    for (const taxon of inatOutcome.value.results || []) {
      const sci = (taxon.name || '').trim();
      if (!sci) continue;
      results.push({
        source: 'iNaturalist',
        taxonId: `inat:${taxon.id}`,
        scientificName: sci,
        commonName: taxon.preferred_common_name || sci,
        rank: (taxon.rank || 'species').toUpperCase(),
        taxonomySummary: taxon.conservation_status?.status_name
          ? `Conservation: ${taxon.conservation_status.status_name}`
          : 'Verified iNaturalist taxon record',
        observationsCount: typeof taxon.observations_count === 'number' ? taxon.observations_count : undefined,
        imageUrl: taxon.default_photo?.medium_url || taxon.default_photo?.square_url || undefined,
        attribution: taxon.default_photo?.attribution || undefined,
        license: taxon.default_photo?.license_code ? taxon.default_photo.license_code.toUpperCase() : undefined,
        sourceUrl: `https://www.inaturalist.org/taxa/${taxon.id}`,
        matchedCuratedSlug: curatedBySci.get(sci.toLowerCase()),
      });
    }
  } else {
    hadFailure = true;
  }

  if (gbifOutcome.status === 'fulfilled') {
    const existingSci = new Set(results.map((r) => r.scientificName.toLowerCase()));
    for (const taxon of gbifOutcome.value.results || []) {
      const sci = (taxon.canonicalName || taxon.scientificName || '').trim();
      if (!sci || existingSci.has(sci.toLowerCase()) || !taxon.key) continue;
      const enVernacular = taxon.vernacularNames?.find((v) => !v.language || v.language === 'eng')?.vernacularName;
      const taxParts = [taxon.kingdom, taxon.phylum, taxon.class, taxon.order, taxon.family].filter(Boolean);
      results.push({
        source: 'GBIF',
        taxonId: `gbif:${taxon.key}`,
        scientificName: sci,
        commonName: enVernacular || sci,
        rank: (taxon.rank || 'species').toUpperCase(),
        taxonomySummary: taxParts.length > 0 ? taxParts.join(' › ') : 'GBIF Backbone Taxonomy',
        sourceUrl: `https://www.gbif.org/species/${taxon.key}`,
        matchedCuratedSlug: curatedBySci.get(sci.toLowerCase()),
      });
    }
  } else {
    hadFailure = true;
  }

  return { results, cached: false, degraded: hadFailure && results.length === 0 };
}

async function fetchLiveEnrichmentDirect(species: SpeciesRecord): Promise<LiveSpeciesEnrichment | null> {
  const knownGbifKey = species.externalIds?.gbifUsageKey;
  const knownInatId = species.externalIds?.inatTaxonId;
  const scientificName = species.scientificName;

  const enrichment: LiveSpeciesEnrichment = {
    gbif: {
      usageKey: knownGbifKey ?? null,
      scientificName: null,
      taxonomicStatus: null,
      countryDistributions: [],
      totalOccurrences: null,
      sourceUrl: knownGbifKey ? `https://www.gbif.org/species/${knownGbifKey}` : null,
    },
    inaturalist: {
      taxonId: knownInatId ?? null,
      observationsCount: null,
      wikipediaUrl: null,
      conservationStatus: null,
      photos: [],
      sourceUrl: knownInatId ? `https://www.inaturalist.org/taxa/${knownInatId}` : null,
    },
    cached: false,
    fetchedAt: new Date().toISOString(),
  };

  try {
    let usageKey = knownGbifKey ?? null;
    if (!usageKey) {
      const match = await fetchDirectJson<{ usageKey?: number; scientificName?: string; status?: string }>(
        `https://api.gbif.org/v1/species/match?name=${encodeURIComponent(scientificName)}`,
      ).catch(() => null);
      if (match?.usageKey) {
        usageKey = match.usageKey;
        enrichment.gbif.usageKey = usageKey;
        enrichment.gbif.scientificName = match.scientificName || null;
        enrichment.gbif.taxonomicStatus = match.status || null;
        enrichment.gbif.sourceUrl = `https://www.gbif.org/species/${usageKey}`;
      }
    }

    const [occRes, inatRes] = await Promise.allSettled([
      usageKey
        ? fetchDirectJson<{
            count?: number;
            facets?: { field: string; counts?: { name: string; count: number }[] }[];
          }>(`https://api.gbif.org/v1/occurrence/search?taxonKey=${usageKey}&limit=0&facet=country&facetLimit=20`)
        : Promise.resolve(null),
      knownInatId
        ? fetchDirectJson<{ results?: DirectInatTaxonRaw[] }>(`https://api.inaturalist.org/v1/taxa/${knownInatId}`)
        : fetchDirectJson<{ results?: DirectInatTaxonRaw[] }>(
            `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(scientificName)}&per_page=1`,
          ),
    ]);

    if (occRes.status === 'fulfilled' && occRes.value) {
      enrichment.gbif.totalOccurrences = typeof occRes.value.count === 'number' ? occRes.value.count : null;
      const countryFacet = occRes.value.facets?.find((f) => f.field === 'COUNTRY');
      enrichment.gbif.countryDistributions = (countryFacet?.counts || []).map((c) => ({
        countryCode: c.name,
        count: c.count,
      }));
    }

    if (inatRes.status === 'fulfilled' && inatRes.value?.results?.[0]) {
      const t = inatRes.value.results[0];
      enrichment.inaturalist.taxonId = t.id;
      enrichment.inaturalist.observationsCount = typeof t.observations_count === 'number' ? t.observations_count : null;
      enrichment.inaturalist.wikipediaUrl = t.wikipedia_url || null;
      enrichment.inaturalist.conservationStatus = t.conservation_status?.status_name || null;
      enrichment.inaturalist.sourceUrl = `https://www.inaturalist.org/taxa/${t.id}`;

      const photoPool: DirectInatPhotoRaw[] = (t.taxon_photos || [])
        .map((tp) => tp.photo)
        .filter((p): p is DirectInatPhotoRaw => Boolean(p && (p.large_url || p.medium_url || p.url)));
      if (photoPool.length === 0 && t.default_photo && (t.default_photo.large_url || t.default_photo.medium_url || t.default_photo.url)) {
        photoPool.push(t.default_photo);
      }

      enrichment.inaturalist.photos = photoPool.slice(0, 6).map<SpeciesMediaItem>((p) => ({
        url: (p.large_url || p.medium_url || p.url) as string,
        thumbnailUrl: p.medium_url || p.square_url,
        type: 'Photograph',
        caption: `${scientificName} community research-grade observation photo`,
        attribution: p.attribution || 'iNaturalist contributor',
        license: p.license_code ? p.license_code.toUpperCase() : 'All rights reserved (via iNaturalist)',
        sourceName: 'iNaturalist',
        sourceUrl: `https://www.inaturalist.org/taxa/${t.id}`,
      }));
    }

    return enrichment;
  } catch {
    return null;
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
  try {
    const sp = new URLSearchParams({ q: clean, limit: String(limit) });
    const res = await fetch(apiUrl(`/api/public/species/live/search?${sp.toString()}`));
    if (res.ok && isJsonResponse(res)) {
      return (await res.json()) as { results: LiveTaxonSearchResult[]; cached: boolean; degraded: boolean };
    }
  } catch {
    // Fallback to direct public CORS-enabled biodiversity registries (used on static hosts such as Vercel)
  }
  return searchLiveGlobalDirect(clean, limit);
}

export async function getSpeciesLiveEnrichment(
  slug: string,
  speciesHint?: SpeciesRecord,
): Promise<LiveSpeciesEnrichment | null> {
  const cacheKey = slug.toLowerCase();
  const cached = directEnrichmentCache.get(cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch(apiUrl(`/api/public/species/${encodeURIComponent(slug)}/live`));
    if (res.ok && isJsonResponse(res)) {
      const data = (await res.json()) as LiveSpeciesEnrichment;
      directEnrichmentCache.set(cacheKey, data);
      return data;
    }
  } catch {
    // Backend unavailable; fall back to direct public APIs below
  }

  const resolvedSpecies = speciesHint || getSpeciesBySlug(slug);
  if (!resolvedSpecies) return null;

  const direct = await fetchLiveEnrichmentDirect(resolvedSpecies);
  if (direct) {
    directEnrichmentCache.set(cacheKey, direct);
  }
  return direct;
}
