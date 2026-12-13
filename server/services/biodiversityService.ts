import { speciesData } from '../../src/data/speciesData.js';
import type { LiveSpeciesEnrichment, LiveTaxonSearchResult, SpeciesMediaItem } from '../../src/types/species.js';
import { execute, queryOne } from '../db/database.js';

const REQUEST_TIMEOUT_MS = 8_000;

async function fetchJsonWithTimeout<T>(url: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'UniverseFacts-SpeciesExplorer/1.0 (https://universefacts.org)',
      },
    });
    if (response.status === 429) {
      throw new Error('Upstream biodiversity API rate limit reached');
    }
    if (!response.ok) {
      throw new Error(`Upstream API returned status ${response.status}`);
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

interface InatPhotoRaw {
  large_url?: string;
  medium_url?: string;
  square_url?: string;
  url?: string;
  attribution?: string;
  license_code?: string | null;
}

interface InatTaxonRaw {
  id: number;
  name: string;
  preferred_common_name?: string;
  rank?: string;
  observations_count?: number;
  wikipedia_url?: string | null;
  conservation_status?: { status_name?: string; authority?: string } | null;
  default_photo?: InatPhotoRaw | null;
  taxon_photos?: { photo?: InatPhotoRaw }[];
}

export async function searchLiveBiodiversityTaxa(
  query: string,
  limit = 10,
): Promise<{ results: LiveTaxonSearchResult[]; cached: boolean; degraded: boolean }> {
  const clean = query.trim().slice(0, 100);
  if (clean.length < 2) {
    return { results: [], cached: false, degraded: false };
  }

  const safeLimit = Math.min(Math.max(1, Math.floor(limit)), 15);
  const cacheKey = `bio:live-search:${clean.toLowerCase()}:${safeLimit}`;
  const cached = getCached<LiveTaxonSearchResult[]>(cacheKey);
  if (cached && !cached.expired) {
    return { results: cached.payload, cached: true, degraded: false };
  }

  const results: LiveTaxonSearchResult[] = [];
  let hadFailure = false;

  const curatedBySci = new Map(speciesData.map((s) => [s.scientificName.toLowerCase(), s.slug]));

  const [inatOutcome, gbifOutcome] = await Promise.allSettled([
    fetchJsonWithTimeout<{ results?: InatTaxonRaw[] }>(
      `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(clean)}&per_page=${safeLimit}`,
    ),
    fetchJsonWithTimeout<{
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

  if (inatOutcome.status === 'fulfilled') {
    for (const t of inatOutcome.value.results || []) {
      const sciLower = (t.name || '').toLowerCase();
      results.push({
        source: 'iNaturalist',
        taxonId: String(t.id),
        scientificName: t.name,
        commonName: t.preferred_common_name || t.name,
        rank: t.rank || 'species',
        taxonomySummary: `iNaturalist Taxon #${t.id}`,
        observationsCount: typeof t.observations_count === 'number' ? t.observations_count : undefined,
        imageUrl: t.default_photo?.medium_url || t.default_photo?.large_url || t.default_photo?.url,
        attribution: t.default_photo?.attribution,
        license: t.default_photo?.license_code || undefined,
        sourceUrl: `https://www.inaturalist.org/taxa/${t.id}`,
        matchedCuratedSlug: curatedBySci.get(sciLower),
      });
    }
  } else {
    hadFailure = true;
  }

  const seenSci = new Set(results.map((r) => r.scientificName.toLowerCase()));
  if (gbifOutcome.status === 'fulfilled') {
    for (const g of gbifOutcome.value.results || []) {
      const sciName = (g.canonicalName || g.scientificName || '').trim();
      if (!sciName || seenSci.has(sciName.toLowerCase()) || !g.key) continue;
      seenSci.add(sciName.toLowerCase());
      const engName =
        g.vernacularNames?.find((v) => v.language === 'eng')?.vernacularName ||
        g.vernacularNames?.[0]?.vernacularName ||
        sciName;
      results.push({
        source: 'GBIF',
        taxonId: String(g.key),
        scientificName: sciName,
        commonName: engName,
        rank: (g.rank || 'SPECIES').toLowerCase(),
        taxonomySummary: [g.kingdom, g.phylum, g.class, g.family].filter(Boolean).join(' › ') || 'GBIF Taxonomic Backbone',
        sourceUrl: `https://www.gbif.org/species/${g.key}`,
        matchedCuratedSlug: curatedBySci.get(sciName.toLowerCase()),
      });
    }
  } else {
    hadFailure = true;
  }

  if (results.length > 0) {
    setCached(cacheKey, 'iNaturalist + GBIF', results, 6 * 60 * 60 * 1000);
    return { results, cached: false, degraded: hadFailure };
  }

  if (cached) {
    return { results: cached.payload, cached: true, degraded: true };
  }

  return { results: [], cached: false, degraded: true };
}

export async function getLiveSpeciesEnrichment(
  scientificName: string,
  knownGbifKey?: number,
  knownInatId?: number,
): Promise<LiveSpeciesEnrichment> {
  const cacheKey = `bio:enrich:${scientificName.toLowerCase()}`;
  const cached = getCached<LiveSpeciesEnrichment>(cacheKey);
  if (cached && !cached.expired) {
    return { ...cached.payload, cached: true, fetchedAt: cached.fetchedAt };
  }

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
      const match = await fetchJsonWithTimeout<{ usageKey?: number; scientificName?: string; status?: string }>(
        `https://api.gbif.org/v1/species/match?name=${encodeURIComponent(scientificName)}`,
      );
      if (match.usageKey) {
        usageKey = match.usageKey;
        enrichment.gbif.usageKey = usageKey;
        enrichment.gbif.scientificName = match.scientificName || null;
        enrichment.gbif.taxonomicStatus = match.status || null;
        enrichment.gbif.sourceUrl = `https://www.gbif.org/species/${usageKey}`;
      }
    }

    const [occRes, inatRes] = await Promise.allSettled([
      usageKey
        ? fetchJsonWithTimeout<{
            count?: number;
            facets?: { field: string; counts?: { name: string; count: number }[] }[];
          }>(
            `https://api.gbif.org/v1/occurrence/search?taxonKey=${usageKey}&limit=0&facet=country&facetLimit=20`,
          )
        : Promise.resolve(null),
      knownInatId
        ? fetchJsonWithTimeout<{ results?: InatTaxonRaw[] }>(`https://api.inaturalist.org/v1/taxa/${knownInatId}`)
        : fetchJsonWithTimeout<{ results?: InatTaxonRaw[] }>(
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

      const rawPhotos = (t.taxon_photos || [])
        .map((tp) => tp.photo)
        .filter((p): p is InatPhotoRaw => Boolean(p && (p.large_url || p.medium_url || p.url)));

      enrichment.inaturalist.photos = rawPhotos.slice(0, 6).map<SpeciesMediaItem>((p) => ({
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

    setCached(cacheKey, 'GBIF + iNaturalist', enrichment, 24 * 60 * 60 * 1000);
    return enrichment;
  } catch {
    if (cached) {
      return { ...cached.payload, cached: true, fetchedAt: cached.fetchedAt };
    }
    return enrichment;
  }
}
