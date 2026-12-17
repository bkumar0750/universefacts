import crypto from 'node:crypto';
import { Router, type Response } from 'express';
import { z } from 'zod';
import { config } from '../config.js';
import { execute, queryAll, queryOne } from '../db/database.js';
import { ensureAdminProvisionedFromEnv } from '../db/seed.js';
import { getClientIp } from '../middleware/auth.js';
import {
  contactLimiter,
  searchLimiter,
  telemetryLimiter,
  upstreamProxyLimiter,
} from '../middleware/rateLimit.js';
import {
  getApodData,
  getEpicData,
  getExoplanetsData,
  getNeoData,
  searchNasaImagesProxy,
} from '../services/nasaService.js';
import {
  safeJsonParse,
  serializeAtlasItem,
  serializeEvolutionChapter,
  serializeEvolutionEpoch,
  serializeEvolutionEra,
  serializeFact,
  serializeGalaxy,
  serializeMission,
  serializePlanet,
  serializeSpecies,
  serializeStar,
  type AtlasItemRow,
  type ChapterContentBlockRow,
  type ChapterQuizRow,
  type ChapterReferenceRow,
  type EvolutionChapterRow,
  type EvolutionEpochRow,
  type EvolutionEraRow,
  type FactRow,
  type GalaxyRow,
  type MissionRow,
  type PlanetRow,
  type SpeciesRow,
  type StarRow,
} from '../services/serializers.js';
import { getLiveSpeciesEnrichment, searchLiveBiodiversityTaxa } from '../services/biodiversityService.js';

export const publicRouter = Router();

function escapeLike(input: string): string {
  return input.replace(/[\\%_]/g, '\\$&');
}

function setPublicCache(res: Response, maxAgeSeconds = 60): void {
  res.setHeader('Cache-Control', `public, max-age=${maxAgeSeconds}, stale-while-revalidate=${maxAgeSeconds * 4}`);
}

publicRouter.get('/health', async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    await ensureAdminProvisionedFromEnv();
    const row = queryOne<{ ok: number }>('SELECT 1 AS ok');
    const payload: Record<string, unknown> = {
      status: row?.ok === 1 ? 'healthy' : 'degraded',
      service: 'UniverseFacts API',
      timestamp: new Date().toISOString(),
    };
    if (!config.isProd) {
      const adminRow = queryOne<{ cnt: number }>('SELECT COUNT(*) AS cnt FROM admins');
      payload.adminProvisioned = (adminRow?.cnt ?? 0) > 0;
    }
    res.json(payload);
  } catch {
    res.status(503).json({ status: 'unhealthy' });
  }
});

publicRouter.get('/public/home', (_req, res) => {
  const counts = {
    facts: queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM facts WHERE status = 'published'")?.cnt ?? 0,
    planets: queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM planets WHERE status = 'published'")?.cnt ?? 0,
    galaxies: queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM galaxies WHERE status = 'published'")?.cnt ?? 0,
    stars: queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM stars WHERE status = 'published'")?.cnt ?? 0,
    missions: queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM missions WHERE status = 'published'")?.cnt ?? 0,
    species: queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM species WHERE status = 'published'")?.cnt ?? 0,
    evolutionEpochs: queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM evolution_epochs WHERE status = 'published'")?.cnt ?? 0,
    atlasItems: queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM atlas_items WHERE status = 'published'")?.cnt ?? 0,
  };

  const featuredFacts = queryAll<FactRow>(
    "SELECT * FROM facts WHERE status = 'published' ORDER BY featured DESC, updated_at DESC LIMIT 6",
  ).map(serializeFact);

  const latestMissions = queryAll<MissionRow>(
    "SELECT * FROM missions WHERE status = 'published' ORDER BY updated_at DESC LIMIT 4",
  ).map(serializeMission);

  const settingsRows = queryAll<{ key: string; value_json: string }>('SELECT key, value_json FROM site_settings');
  const settings: Record<string, unknown> = {};
  for (const row of settingsRows) {
    settings[row.key] = safeJsonParse(row.value_json, row.value_json);
  }

  res.json({
    counts,
    featuredFacts,
    latestMissions,
    settings,
  });
});

publicRouter.get('/public/facts', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  const search = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  let sql = "SELECT * FROM facts WHERE status = 'published'";
  const params: (string | number)[] = [];

  if (category && category !== 'All') {
    sql += ' AND category = ?';
    params.push(category);
  }
  if (search) {
    sql += " AND (LOWER(fact) LIKE ? ESCAPE '\\' OR LOWER(category) LIKE ? ESCAPE '\\' OR LOWER(source_name) LIKE ? ESCAPE '\\')";
    const like = `%${escapeLike(search)}%`;
    params.push(like, like, like);
  }

  sql += ' ORDER BY featured DESC, updated_at DESC';
  const rows = queryAll<FactRow>(sql, params);
  setPublicCache(res, 60);
  res.json({ facts: rows.map(serializeFact) });
});

publicRouter.get('/public/facts/random', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  const excludeParam = typeof req.query.exclude === 'string' ? req.query.exclude : '';
  const excludedIds = new Set(
    excludeParam
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  );

  let sql = "SELECT * FROM facts WHERE status = 'published'";
  const params: string[] = [];
  if (category && category !== 'All') {
    sql += ' AND category = ?';
    params.push(category);
  }

  const all = queryAll<FactRow>(sql, params);
  if (all.length === 0) {
    res.status(404).json({ error: 'No published astronomy facts available.' });
    return;
  }

  const unseen = all.filter((f) => !excludedIds.has(f.id));
  const pool = unseen.length > 0 ? unseen : all;
  const chosen = pool[Math.floor(Math.random() * pool.length)];

  res.json({
    fact: serializeFact(chosen),
    totalPublished: all.length,
    exhaustedCycle: unseen.length === 0 && all.length > 1,
  });
});

publicRouter.get('/public/planets', (req, res) => {
  const type = typeof req.query.type === 'string' ? req.query.type.trim() : '';
  let sql = "SELECT * FROM planets WHERE status = 'published'";
  const params: string[] = [];
  if (type && type !== 'All') {
    sql += ' AND type = ?';
    params.push(type);
  }
  sql += ' ORDER BY created_at ASC';
  const rows = queryAll<PlanetRow>(sql, params);
  const planets = rows.map(serializePlanet).sort((a, b) => (a.solarOrder ?? 99) - (b.solarOrder ?? 99));
  res.json({ planets });
});

publicRouter.get('/public/planets/:slug', (req, res) => {
  const row = queryOne<PlanetRow>(
    "SELECT * FROM planets WHERE (LOWER(slug) = LOWER(?) OR LOWER(id) = LOWER(?)) AND status = 'published'",
    [req.params.slug, req.params.slug],
  );
  if (!row) {
    res.status(404).json({ error: 'Planet not found' });
    return;
  }
  res.json({ planet: serializePlanet(row) });
});

publicRouter.get('/public/galaxies', (req, res) => {
  const type = typeof req.query.type === 'string' ? req.query.type.trim() : '';
  let sql = "SELECT * FROM galaxies WHERE status = 'published'";
  const params: string[] = [];
  if (type && type !== 'All') {
    sql += ' AND type = ?';
    params.push(type);
  }
  sql += ' ORDER BY created_at ASC';
  const rows = queryAll<GalaxyRow>(sql, params);
  res.json({ galaxies: rows.map(serializeGalaxy) });
});

publicRouter.get('/public/galaxies/:slug', (req, res) => {
  const row = queryOne<GalaxyRow>(
    "SELECT * FROM galaxies WHERE (LOWER(slug) = LOWER(?) OR LOWER(id) = LOWER(?)) AND status = 'published'",
    [req.params.slug, req.params.slug],
  );
  if (!row) {
    res.status(404).json({ error: 'Galaxy not found' });
    return;
  }
  res.json({ galaxy: serializeGalaxy(row) });
});

publicRouter.get('/public/stars', (req, res) => {
  const type = typeof req.query.type === 'string' ? req.query.type.trim() : '';
  let sql = "SELECT * FROM stars WHERE status = 'published'";
  const params: string[] = [];
  if (type && type !== 'All') {
    sql += ' AND type = ?';
    params.push(type);
  }
  sql += ' ORDER BY created_at ASC';
  const rows = queryAll<StarRow>(sql, params);
  res.json({ stars: rows.map(serializeStar) });
});

publicRouter.get('/public/missions', (req, res) => {
  const agency = typeof req.query.agency === 'string' ? req.query.agency.trim() : '';
  const statusFilter = typeof req.query.missionStatus === 'string' ? req.query.missionStatus.trim() : '';
  let sql = "SELECT * FROM missions WHERE status = 'published'";
  const params: string[] = [];

  if (agency && agency !== 'ALL') {
    sql += " AND (agency = ? OR partner_agencies_json LIKE ? ESCAPE '\\')";
    params.push(agency, `%${escapeLike(agency)}%`);
  }
  if (statusFilter && statusFilter !== 'ALL') {
    sql += ' AND mission_status = ?';
    params.push(statusFilter);
  }

  sql += ' ORDER BY updated_at DESC';
  const rows = queryAll<MissionRow>(sql, params);
  res.json({ missions: rows.map(serializeMission) });
});

publicRouter.get('/public/missions/:slug', (req, res) => {
  const row = queryOne<MissionRow>(
    "SELECT * FROM missions WHERE (LOWER(slug) = LOWER(?) OR LOWER(id) = LOWER(?)) AND status = 'published'",
    [req.params.slug, req.params.slug],
  );
  if (!row) {
    res.status(404).json({ error: 'Mission not found' });
    return;
  }
  res.json({ mission: serializeMission(row) });
});

const TOPIC_INDEX = [
  { id: 'page-home', name: 'Home — Explore Cosmic Atlas', sub: 'Main discovery hub, scale explorer, live NASA feeds & directory', path: '/', source: 'UniverseFacts', category: 'Pages' },
  { id: 'page-earth', name: 'Planet Earth 3D & Tectonics', sub: 'Atmosphere, oceans, day/night terminator, interior layers', path: '/earth', source: 'NASA / USGS', category: 'Pages' },
  { id: 'page-solar-system', name: 'Solar System Orbital Atlas', sub: 'Orbits, Sun, Lagrange points, Kuiper Belt & calculators', path: '/solar-system', source: 'NASA JPL', category: 'Pages' },
  { id: 'page-planets', name: 'Planets & Dwarf Worlds Catalog', sub: 'Mercury through Neptune plus Pluto, Ceres, Eris', path: '/planets', source: 'NASA Solar System', category: 'Pages' },
  { id: 'page-moons', name: 'Moons Explorer', sub: 'Titan, Europa, Enceladus, Io, Ganymede, and Earth’s Moon', path: '/moons', source: 'NASA / JPL', category: 'Pages' },
  { id: 'page-compare', name: 'Planet Comparison Analyzer', sub: 'Compare planetary diameter, mass, gravity, and orbital period', path: '/planet-compare', source: 'NASA JPL', category: 'Pages' },
  { id: 'page-species', name: 'Species Explorer — Discover Life on Earth', sub: 'Animals, plants, fungi, microorganisms, sensory biology, and live GBIF/iNaturalist biodiversity', path: '/species', source: 'GBIF / iNaturalist / IUCN', category: 'Pages' },
  { id: 'page-evolution', name: 'Evolution & Biodiversity', sub: 'Cosmic nucleosynthesis, LUCA, DNA, 8.7M species, and evolutionary mechanisms', path: '/evolution', source: 'NASA Astrobiology / Smithsonian', category: 'Pages' },
  { id: 'page-evolution-of-everything', name: 'Evolution of Everything', sub: '13.8-billion-year interactive chapter-by-chapter documentary from Big Bang to AI & Spaceflight', path: '/evolution-of-everything', source: 'NASA / ESA / Smithsonian', category: 'Pages' },
  { id: 'page-stars', name: 'Stars & Stellar Evolution', sub: 'Main-sequence stars, red supergiants, pulsars & light curves', path: '/stars', source: 'ESA Gaia / NASA', category: 'Pages' },
  { id: 'page-galaxies', name: 'Galaxies & Extragalactic Atlas', sub: 'Milky Way cutaway, Andromeda, dark matter curves & galaxy collisions', path: '/galaxies', source: 'NASA / ESA', category: 'Pages' },
  { id: 'page-nebulae', name: 'Nebulae & Stellar Nurseries', sub: 'Orion Nebula, Crab Nebula, Ring Nebula & Pillars of Creation', path: '/nebulae', source: 'STScI / NASA', category: 'Pages' },
  { id: 'page-black-holes', name: 'Black Holes Archive', sub: 'Event horizons, EHT shadows, Sagittarius A* & M87*', path: ' /black-holes'.trim(), source: 'EHT / NASA', category: 'Pages' },
  { id: 'page-exoplanets', name: 'Confirmed Exoplanets Catalog', sub: '5,600+ extrasolar worlds from NASA Exoplanet Archive', path: '/exoplanets', source: 'NASA Caltech', category: 'Pages' },
  { id: 'page-universe', name: 'Observable Universe & Big Bang', sub: 'Cosmic scale, CMB, dark matter, dark energy & expansion', path: '/universe', source: 'ESA Planck / NASA', category: 'Pages' },
  { id: 'page-multiverse', name: 'Multiverse Hypotheses', sub: 'Eternal inflation, Many-Worlds, and theoretical cosmology', path: '/multiverse', source: 'Theoretical Physics', category: 'Pages' },
  { id: 'page-missions', name: 'Space Missions Archive', sub: 'NASA, ESA, ISRO & JAXA active and historic spacecraft', path: '/missions', source: 'NASA / ESA / ISRO', category: 'Pages' },
  { id: 'page-facts', name: 'Verified Astronomy Facts', sub: 'Curated cosmic and planetary facts with source links', path: '/facts', source: 'UniverseFacts', category: 'Pages' },
  { id: 'page-timeline', name: 'Cosmic Timeline (13.8 Billion Years)', sub: 'From Big Bang and first stars to modern spaceflight', path: '/timeline', source: 'Cosmology', category: 'Pages' },
  { id: 'page-sources', name: 'Scientific Data Sources', sub: 'NASA, JPL, ESA, ISRO, IAU, GBIF, iNaturalist & IUCN provenance', path: '/sources', source: 'UniverseFacts', category: 'Pages' },
  { id: 'page-about', name: 'About UniverseFacts', sub: 'Editorial standards, platform mission, and architecture', path: '/about', source: 'UniverseFacts', category: 'Pages' },
  { id: 'page-contact', name: 'Contact & Inquiries', sub: 'Reader corrections, scientific feedback & observatory inquiries', path: '/contact', source: 'UniverseFacts', category: 'Pages' },
  { id: 'page-privacy', name: 'Privacy Policy & Governance', sub: 'Search privacy guarantees, zero personal tracking & terms', path: '/privacy', source: 'UniverseFacts', category: 'Pages' },
];

publicRouter.get('/public/search', searchLimiter, (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 120) : '';
  const type = typeof req.query.type === 'string' ? req.query.type.trim().toLowerCase() : 'all';
  const needle = q.toLowerCase();

  type SearchGroup = {
    group: string;
    items: { id: string; name: string; sub: string; path: string; source: string; category: string }[];
  };

  const groups: SearchGroup[] = [];

  if (!needle) {
    // Return curated quick suggestions across live DB items
    const planets = queryAll<PlanetRow>("SELECT * FROM planets WHERE status = 'published' LIMIT 4");
    const galaxies = queryAll<GalaxyRow>("SELECT * FROM galaxies WHERE status = 'published' LIMIT 3");
    const missions = queryAll<MissionRow>("SELECT * FROM missions WHERE status = 'published' LIMIT 4");

    groups.push({
      group: 'Planets & Worlds',
      items: planets.map((p) => ({
        id: p.id,
        name: p.name,
        sub: p.subtitle,
        path: p.id === 'earth' ? '/earth' : `/planets/${p.slug}`,
        source: 'NASA',
        category: 'Planets',
      })),
    });
    groups.push({
      group: 'Galaxies',
      items: galaxies.map((g) => ({
        id: g.id,
        name: g.name,
        sub: `${g.type} Galaxy • ${g.distance}`,
        path: `/galaxies/${g.slug}`,
        source: 'NASA / ESA',
        category: 'Galaxies',
      })),
    });
    groups.push({
      group: 'Space Missions',
      items: missions.map((m) => ({
        id: m.id,
        name: m.name,
        sub: `${m.agency} • ${m.destination}`,
        path: `/missions/${m.slug}`,
        source: m.agency,
        category: 'Missions',
      })),
    });
    groups.push({ group: 'Astronomy Topics', items: TOPIC_INDEX.slice(0, 4) });
    res.json({ groups, totalResults: groups.reduce((acc, g) => acc + g.items.length, 0) });
    return;
  }

  const like = `%${escapeLike(needle)}%`;

  if (type === 'all' || type === 'pages') {
    const matchedPages = TOPIC_INDEX.filter(
      (t) => t.name.toLowerCase().includes(needle) || t.sub.toLowerCase().includes(needle) || t.path.toLowerCase().includes(needle),
    ).slice(0, 8);
    if (matchedPages.length > 0) {
      groups.push({ group: 'Pages & Atlas Sections', items: matchedPages });
    }
  }

  if (type === 'all' || type === 'planets') {
    const planets = queryAll<PlanetRow>(
      "SELECT * FROM planets WHERE status = 'published' AND (LOWER(name) LIKE ? ESCAPE '\\' OR LOWER(subtitle) LIKE ? ESCAPE '\\' OR LOWER(summary) LIKE ? ESCAPE '\\' OR LOWER(type) LIKE ? ESCAPE '\\') LIMIT 10",
      [like, like, like, like],
    );
    if (planets.length > 0) {
      groups.push({
        group: 'Planets & Dwarf Worlds',
        items: planets.map((p) => ({
          id: p.id,
          name: p.name,
          sub: `${p.type} — ${p.subtitle}`,
          path: p.id === 'earth' ? '/earth' : `/planets/${p.slug}`,
          source: 'NASA Solar System',
          category: 'Planets',
        })),
      });
    }
  }

  if (type === 'all' || type === 'galaxies') {
    const galaxies = queryAll<GalaxyRow>(
      "SELECT * FROM galaxies WHERE status = 'published' AND (LOWER(name) LIKE ? ESCAPE '\\' OR LOWER(type) LIKE ? ESCAPE '\\' OR LOWER(description) LIKE ? ESCAPE '\\') LIMIT 10",
      [like, like, like],
    );
    if (galaxies.length > 0) {
      groups.push({
        group: 'Galaxies',
        items: galaxies.map((g) => ({
          id: g.id,
          name: g.name,
          sub: `${g.type} • ${g.distance}`,
          path: `/galaxies/${g.slug}`,
          source: 'NASA / ESA',
          category: 'Galaxies',
        })),
      });
    }
  }

  if (type === 'all' || type === 'stars') {
    const stars = queryAll<StarRow>(
      "SELECT * FROM stars WHERE status = 'published' AND (LOWER(name) LIKE ? ESCAPE '\\' OR LOWER(type) LIKE ? ESCAPE '\\' OR LOWER(constellation) LIKE ? ESCAPE '\\' OR LOWER(description) LIKE ? ESCAPE '\\') LIMIT 10",
      [like, like, like, like],
    );
    if (stars.length > 0) {
      groups.push({
        group: 'Stars',
        items: stars.map((s) => ({
          id: s.id,
          name: s.name,
          sub: `${s.type} • ${s.distanceFromEarth}`,
          path: '/stars',
          source: 'NASA / ESA',
          category: 'Stars',
        })),
      });
    }
  }

  if (type === 'all' || type === 'missions') {
    const missions = queryAll<MissionRow>(
      "SELECT * FROM missions WHERE status = 'published' AND (LOWER(name) LIKE ? ESCAPE '\\' OR LOWER(agency) LIKE ? ESCAPE '\\' OR LOWER(destination) LIKE ? ESCAPE '\\' OR LOWER(description) LIKE ? ESCAPE '\\') LIMIT 10",
      [like, like, like, like],
    );
    if (missions.length > 0) {
      groups.push({
        group: 'Space Missions',
        items: missions.map((m) => ({
          id: m.id,
          name: m.name,
          sub: `${m.agency} (${m.mission_status}) — ${m.destination}`,
          path: `/missions/${m.slug}`,
          source: m.agency,
          category: 'Missions',
        })),
      });
    }
  }

  if (type === 'all' || type === 'facts') {
    const facts = queryAll<FactRow>(
      "SELECT * FROM facts WHERE status = 'published' AND (LOWER(fact) LIKE ? ESCAPE '\\' OR LOWER(category) LIKE ? ESCAPE '\\') LIMIT 8",
      [like, like],
    );
    if (facts.length > 0) {
      groups.push({
        group: 'Verified Astronomy Facts',
        items: facts.map((f) => ({
          id: f.id,
          name: f.category,
          sub: f.fact.length > 110 ? `${f.fact.slice(0, 110)}…` : f.fact,
          path: `/facts?highlight=${encodeURIComponent(f.id)}`,
          source: f.source_name,
          category: 'Facts',
        })),
      });
    }
  }

  if (type === 'all' || type === 'moons') {
    const matchedMoons = queryAll<AtlasItemRow>(
      "SELECT * FROM atlas_items WHERE status = 'published' AND item_type = 'moon' AND (LOWER(title) LIKE ? ESCAPE '\\' OR LOWER(subtitle) LIKE ? ESCAPE '\\' OR LOWER(category) LIKE ? ESCAPE '\\' OR LOWER(description) LIKE ? ESCAPE '\\') LIMIT 8",
      [like, like, like, like],
    ).map((a) => ({
      id: a.id,
      name: a.title,
      sub: `${a.subtitle || a.category} — Planetary Moon`,
      path: '/moons',
      source: 'NASA / JPL',
      category: 'Moons',
    }));
    if (matchedMoons.length > 0) {
      groups.push({ group: 'Moons', items: matchedMoons });
    }
  }

  if (type === 'all' || type === 'topics') {
    const matchedAtlas = queryAll<AtlasItemRow>(
      "SELECT * FROM atlas_items WHERE status = 'published' AND item_type != 'moon' AND (LOWER(title) LIKE ? ESCAPE '\\' OR LOWER(subtitle) LIKE ? ESCAPE '\\' OR LOWER(description) LIKE ? ESCAPE '\\') LIMIT 12",
      [like, like, like],
    ).map((a) => ({
      id: a.id,
      name: a.title,
      sub: `${a.subtitle} — ${a.category}`,
      path:
        a.item_type === 'nebula'
          ? '/nebulae'
          : a.item_type === 'black-hole'
            ? '/black-holes'
            : '/timeline',
      source: 'UniverseFacts Atlas',
      category:
        a.item_type === 'nebula'
          ? 'Nebulae'
          : a.item_type === 'black-hole'
            ? 'Black Holes'
            : 'Timeline',
    }));

    const matchedEvolution = queryAll<EvolutionEpochRow>(
      "SELECT * FROM evolution_epochs WHERE status = 'published' AND (LOWER(title) LIKE ? ESCAPE '\\' OR LOWER(summary) LIKE ? ESCAPE '\\') LIMIT 5",
      [like, like],
    ).map((e) => ({
      id: e.id,
      name: `${e.title} (${e.time_ago})`,
      sub: e.era,
      path: '/evolution',
      source: 'Cosmic & Biological Evolution',
      category: 'Evolution',
    }));

    const matchedChapters = queryAll<EvolutionChapterRow>(
      "SELECT * FROM evolution_chapters WHERE status = 'published' AND (LOWER(title) LIKE ? ESCAPE '\\' OR LOWER(subtitle) LIKE ? ESCAPE '\\' OR LOWER(short_description) LIKE ? ESCAPE '\\') ORDER BY sort_order ASC, chapter_number ASC LIMIT 6",
      [like, like, like],
    ).map((c) => ({
      id: c.slug,
      name: `Chapter ${c.chapter_number}: ${c.title}`,
      sub: `${c.time_period} • ${c.short_description}`,
      path: `/evolution-of-everything/${c.slug}`,
      source: 'Evolution of Everything',
      category: 'Evolution Chapters',
    }));

    const deepItems = [...matchedChapters, ...matchedAtlas, ...matchedEvolution];
    if (deepItems.length > 0) {
      groups.push({ group: 'Deep Space & Topics', items: deepItems });
    }
  }

  if (type === 'all' || type === 'species') {
    const allPublishedSpecies = queryAll<SpeciesRow>("SELECT * FROM species WHERE status = 'published'").map(
      serializeSpecies,
    );
    const matchedSpecies = allPublishedSpecies
      .filter(
        (s) =>
          s.commonName.toLowerCase().includes(needle) ||
          s.scientificName.toLowerCase().includes(needle) ||
          s.category.toLowerCase().includes(needle) ||
          s.alternativeNames.some((n) => n.toLowerCase().includes(needle)),
      )
      .slice(0, 8)
      .map((s) => ({
        id: s.slug,
        name: `${s.commonName} (${s.scientificName})`,
        sub: `${s.category} • ${s.habitat.primaryHabitat}`,
        path: `/species/${s.slug}`,
        source: 'GBIF / iNaturalist',
        category: 'Species',
      }));
    if (matchedSpecies.length > 0) {
      groups.push({ group: 'Life on Earth (Species)', items: matchedSpecies });
    }
  }

  res.json({
    groups,
    totalResults: groups.reduce((acc, g) => acc + g.items.length, 0),
  });
});

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  email: z.string().trim().email('Valid email address is required').max(150),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(3000),
});

publicRouter.post('/public/contact', contactLimiter, (req, res, next) => {
  try {
    const data = contactSchema.parse(req.body);
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const ip = getClientIp(req);

    execute(
      `INSERT INTO contact_inquiries (id, name, email, subject, message, status, ip_address, created_at)
       VALUES (?, ?, ?, ?, ?, 'new', ?, ?)`,
      [id, data.name, data.email.toLowerCase(), data.subject, data.message, ip, now],
    );

    res.status(201).json({
      id,
      message: 'Your scientific inquiry has been recorded securely.',
      createdAt: now,
    });
  } catch (err) {
    next(err);
  }
});

const analyticsTrackSchema = z.object({
  eventType: z.enum(['pageview', 'search', 'fact_view', 'interaction']),
  path: z.string().trim().min(1).max(200),
  referrer: z.string().trim().max(250).optional(),
  deviceType: z.enum(['desktop', 'tablet', 'mobile']).default('desktop'),
  searchQuery: z.string().trim().max(100).optional(),
  topic: z.string().trim().max(100).optional(),
});

publicRouter.post('/public/analytics/track', telemetryLimiter, (req, res, next) => {
  try {
    const parsed = analyticsTrackSchema.parse(req.body);
    // Do not track admin paths in public visitor analytics
    if (parsed.path.startsWith('/admin')) {
      res.status(204).end();
      return;
    }

    const ip = getClientIp(req);
    const ua = req.get('user-agent') || '';
    const daySalt = new Date().toISOString().slice(0, 10);
    // Privacy-preserving daily visitor hash (cannot reconstruct raw IP)
    const visitorHash = crypto
      .createHmac('sha256', config.sessionSecret)
      .update(`${daySalt}:${ip}:${ua}`)
      .digest('hex')
      .slice(0, 24);

    execute(
      `INSERT INTO analytics_events (id, event_type, path, referrer, device_type, search_query, topic, visitor_hash, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        crypto.randomUUID(),
        parsed.eventType,
        parsed.path,
        parsed.referrer || null,
        parsed.deviceType,
        // Never persist private search queries in server analytics
        null,
        parsed.topic || null,
        visitorHash,
        new Date().toISOString(),
      ],
    );

    res.status(202).json({ tracked: true });
  } catch (err) {
    next(err);
  }
});

// ── SERVER-SIDE NASA / CALTECH PROXIES ───────────────────────────────────────
publicRouter.get('/nasa/apod', upstreamProxyLimiter, async (req, res, next) => {
  try {
    const date = typeof req.query.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(req.query.date)
      ? req.query.date
      : undefined;
    const result = await getApodData(date);
    setPublicCache(res, 300);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/nasa/neo', upstreamProxyLimiter, async (req, res, next) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const startDate = typeof req.query.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(req.query.startDate)
      ? req.query.startDate
      : today;
    const endDate = typeof req.query.endDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(req.query.endDate)
      ? req.query.endDate
      : today;
    const result = await getNeoData(startDate, endDate);
    setPublicCache(res, 300);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/nasa/images', searchLimiter, async (req, res, next) => {
  try {
    const q = typeof req.query.q === 'string' && req.query.q.trim() ? req.query.q.trim() : 'galaxy';
    const mediaType = req.query.mediaType === 'video' ? 'video' : 'image';
    const limit = Number(req.query.limit || 12);
    const result = await searchNasaImagesProxy(q, mediaType, Number.isFinite(limit) ? limit : 12);
    setPublicCache(res, 300);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/nasa/epic', upstreamProxyLimiter, async (_req, res, next) => {
  try {
    const result = await getEpicData();
    setPublicCache(res, 300);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/exoplanets', upstreamProxyLimiter, async (req, res, next) => {
  try {
    const limit = Number(req.query.limit || 40);
    const result = await getExoplanetsData(Number.isFinite(limit) ? limit : 40);
    setPublicCache(res, 300);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// ── EVOLUTION & ATLAS PUBLIC CATALOGS ────────────────────────────────────────
publicRouter.get('/public/evolution', (_req, res) => {
  const epochs = queryAll<EvolutionEpochRow>(
    "SELECT * FROM evolution_epochs WHERE status = 'published' ORDER BY sort_order ASC, created_at ASC",
  ).map(serializeEvolutionEpoch);

  const imgRow = queryOne<{ value_json: string }>(
    "SELECT value_json FROM site_settings WHERE key = 'evolutionInfographicUrl'",
  );
  const infographicUrl = imgRow
    ? safeJsonParse<string>(imgRow.value_json, '/images/diversity-of-life-evolution.jpg')
    : '/images/diversity-of-life-evolution.jpg';

  res.json({ epochs, infographicUrl });
});

publicRouter.get('/public/atlas', (req, res) => {
  const itemType = typeof req.query.type === 'string' ? req.query.type.trim().toLowerCase() : '';
  let sql = "SELECT * FROM atlas_items WHERE status = 'published'";
  const params: string[] = [];
  if (itemType && ['moon', 'nebula', 'black-hole', 'timeline'].includes(itemType)) {
    sql += ' AND item_type = ?';
    params.push(itemType);
  }
  sql += ' ORDER BY sort_order ASC, created_at ASC';
  const items = queryAll<AtlasItemRow>(sql, params).map(serializeAtlasItem);
  res.json({ items });
});

// ── SPECIES EXPLORER & BIODIVERSITY PROXIES ──────────────────────────────────
const CONSERVATION_RANK: Record<string, number> = {
  'Critically Endangered': 1,
  Endangered: 2,
  Vulnerable: 3,
  'Near Threatened': 4,
  'Least Concern': 5,
  'Data Deficient': 6,
  'Not Evaluated': 7,
};

publicRouter.get('/public/species', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : 'All';
  const habitat = typeof req.query.habitat === 'string' ? req.query.habitat.trim() : 'All';
  const continent = typeof req.query.continent === 'string' ? req.query.continent.trim() : 'All';
  const conservationStatus =
    typeof req.query.conservationStatus === 'string' ? req.query.conservationStatus.trim() : 'All';
  const tag = typeof req.query.tag === 'string' ? req.query.tag.trim() : 'All';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
  const sort = typeof req.query.sort === 'string' ? req.query.sort.trim() : 'featured';
  const page = Math.max(1, Number(req.query.page || 1) || 1);
  const limit = Math.min(250, Math.max(1, Number(req.query.limit || 20) || 20));

  const publishedRows = queryAll<SpeciesRow>("SELECT * FROM species WHERE status = 'published'").map(serializeSpecies);

  const filtered = publishedRows.filter((s) => {
    const catOk =
      !category ||
      category === 'All' ||
      s.category === category ||
      Boolean(s.secondaryCategories?.includes(category));
    const habOk = !habitat || habitat === 'All' || s.habitat.habitats.includes(habitat);
    const contOk = !continent || continent === 'All' || s.habitat.continents.includes(continent);
    const statusOk = !conservationStatus || conservationStatus === 'All' || s.conservation.status === conservationStatus;
    const tagOk = !tag || tag === 'All' || s.tags.includes(tag);
    const qOk =
      !q ||
      s.commonName.toLowerCase().includes(q) ||
      s.scientificName.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.shortFact.toLowerCase().includes(q) ||
      s.alternativeNames.some((n) => n.toLowerCase().includes(q)) ||
      s.taxonomy.family.toLowerCase().includes(q);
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

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const items = sorted.slice((safePage - 1) * limit, safePage * limit);

  const categoryCounts: Record<string, number> = {};
  for (const s of publishedRows) {
    categoryCounts[s.category] = (categoryCounts[s.category] || 0) + 1;
    for (const sec of s.secondaryCategories || []) {
      categoryCounts[sec] = (categoryCounts[sec] || 0) + 1;
    }
  }

  res.json({ items, total, page: safePage, limit, totalPages, categoryCounts });
});

publicRouter.get('/public/species/random', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : 'All';
  const excludeRaw = typeof req.query.exclude === 'string' ? req.query.exclude : '';
  const excluded = new Set(
    excludeRaw
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean),
  );

  const all = queryAll<SpeciesRow>("SELECT * FROM species WHERE status = 'published'").map(serializeSpecies);
  if (all.length === 0) {
    res.status(404).json({ error: 'No published species records available.' });
    return;
  }

  const pool =
    category && category !== 'All'
      ? all.filter((s) => s.category === category || s.secondaryCategories?.includes(category))
      : all;
  const unseen = pool.filter((s) => !excluded.has(s.slug.toLowerCase()));
  const candidates = unseen.length > 0 ? unseen : pool.length > 0 ? pool : all;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  res.json({ species: pick });
});

publicRouter.get('/public/species/live/search', searchLimiter, async (req, res, next) => {
  try {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const limit = Number(req.query.limit || 10);
    if (q.length < 2) {
      res.json({ results: [], cached: false, degraded: false });
      return;
    }
    const payload = await searchLiveBiodiversityTaxa(q, Number.isFinite(limit) ? limit : 10);
    setPublicCache(res, 120);
    res.json(payload);
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/public/species/:slug/live', upstreamProxyLimiter, async (req, res, next) => {
  try {
    const row = queryOne<SpeciesRow>(
      "SELECT * FROM species WHERE (LOWER(slug) = LOWER(?) OR LOWER(id) = LOWER(?)) AND status = 'published'",
      [req.params.slug, req.params.slug],
    );
    if (!row) {
      res.status(404).json({ error: 'Species record not found' });
      return;
    }
    const record = serializeSpecies(row);
    const payload = await getLiveSpeciesEnrichment(
      record.scientificName,
      record.externalIds.gbifUsageKey,
      record.externalIds.inatTaxonId,
    );
    res.json(payload);
  } catch (err) {
    next(err);
  }
});

publicRouter.get('/public/species/:slug', (req, res) => {
  const row = queryOne<SpeciesRow>(
    "SELECT * FROM species WHERE (LOWER(slug) = LOWER(?) OR LOWER(id) = LOWER(?)) AND status = 'published'",
    [req.params.slug, req.params.slug],
  );
  if (!row) {
    res.status(404).json({ error: 'Species record not found' });
    return;
  }
  res.json({ species: serializeSpecies(row) });
});

// ── EVOLUTION OF EVERYTHING (CHAPTER-BASED STORYTELLING) ──────────────────────
function hydrateChapterRelations(chapter: EvolutionChapterRow) {
  const blocks = queryAll<ChapterContentBlockRow>(
    'SELECT * FROM chapter_content_blocks WHERE chapter_id = ? ORDER BY sort_order ASC',
    [chapter.id],
  );
  const references = queryAll<ChapterReferenceRow>(
    'SELECT * FROM chapter_references WHERE chapter_id = ? ORDER BY sort_order ASC',
    [chapter.id],
  );
  const quizzes = queryAll<ChapterQuizRow>(
    'SELECT * FROM chapter_quizzes WHERE chapter_id = ? ORDER BY sort_order ASC',
    [chapter.id],
  );
  return serializeEvolutionChapter(chapter, blocks, references, quizzes);
}

publicRouter.get('/public/evolution-of-everything/overview', (req, res) => {
  const eraFilter = typeof req.query.era === 'string' ? req.query.era.trim().toLowerCase() : 'all';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  const eraRows = queryAll<EvolutionEraRow>(
    "SELECT * FROM evolution_eras WHERE status = 'published' ORDER BY sort_order ASC, era_number ASC",
  );
  const eraMap = new Map(eraRows.map((e) => [e.id, e]));

  const chapterRows = queryAll<EvolutionChapterRow>(
    "SELECT * FROM evolution_chapters WHERE status = 'published' ORDER BY sort_order ASC, chapter_number ASC",
  ).filter((c) => eraMap.has(c.era_id));

  const countsByEra: Record<string, number> = {};
  for (const ch of chapterRows) {
    countsByEra[ch.era_id] = (countsByEra[ch.era_id] || 0) + 1;
  }

  const eras = eraRows.map((e) => ({
    ...serializeEvolutionEra(e),
    publishedChapters: countsByEra[e.id] || 0,
  }));

  const filteredChapters = chapterRows
    .filter((ch) => {
      const eraObj = eraMap.get(ch.era_id);
      const eraOk =
        !eraFilter ||
        eraFilter === 'all' ||
        ch.era_id.toLowerCase() === eraFilter ||
        eraObj?.slug.toLowerCase() === eraFilter;
      const qOk =
        !q ||
        ch.title.toLowerCase().includes(q) ||
        ch.subtitle.toLowerCase().includes(q) ||
        ch.short_description.toLowerCase().includes(q) ||
        ch.time_period.toLowerCase().includes(q) ||
        String(ch.chapter_number) === q;
      return eraOk && qOk;
    })
    .map((ch) => {
      const parentEra = eraMap.get(ch.era_id);
      const base = serializeEvolutionChapter(ch, [], [], []);
      return {
        ...base,
        eraTitle: parentEra?.title || '',
        eraNumber: parentEra?.eraNumber ?? Number(parentEra?.era_number || 1),
      };
    });

  res.json({
    eras,
    chapters: filteredChapters,
    totalPublished: chapterRows.length,
  });
});

publicRouter.get('/public/evolution-of-everything/random', (req, res) => {
  const excludeRaw = typeof req.query.exclude === 'string' ? req.query.exclude : '';
  const excluded = new Set(excludeRaw.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean));
  const chapters = queryAll<EvolutionChapterRow>(
    `SELECT c.* FROM evolution_chapters c
     INNER JOIN evolution_eras e ON e.id = c.era_id
     WHERE c.status = 'published' AND e.status = 'published'
     ORDER BY c.sort_order ASC, c.chapter_number ASC`,
  );
  if (chapters.length === 0) {
    res.status(404).json({ error: 'No published chapters available.' });
    return;
  }
  const unseen = chapters.filter((c) => !excluded.has(c.slug.toLowerCase()));
  const pool = unseen.length > 0 ? unseen : chapters;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  const parentEra = queryOne<EvolutionEraRow>('SELECT * FROM evolution_eras WHERE id = ?', [pick.era_id]);
  res.json({
    chapter: {
      ...hydrateChapterRelations(pick),
      eraTitle: parentEra?.title || '',
      eraNumber: parentEra?.era_number ?? 1,
    },
  });
});

publicRouter.get('/public/evolution-of-everything/chapters/:slug', (req, res) => {
  const row = queryOne<EvolutionChapterRow>(
    `SELECT c.* FROM evolution_chapters c
     INNER JOIN evolution_eras e ON e.id = c.era_id
     WHERE (LOWER(c.slug) = LOWER(?) OR LOWER(c.id) = LOWER(?))
       AND c.status = 'published' AND e.status = 'published'`,
    [req.params.slug, req.params.slug],
  );
  if (!row) {
    res.status(404).json({ error: 'Evolution chapter not found' });
    return;
  }

  const allPublished = queryAll<EvolutionChapterRow>(
    `SELECT c.* FROM evolution_chapters c
     INNER JOIN evolution_eras e ON e.id = c.era_id
     WHERE c.status = 'published' AND e.status = 'published'
     ORDER BY c.sort_order ASC, c.chapter_number ASC`,
  );
  const idx = allPublished.findIndex((c) => c.id === row.id);
  const prevRow = idx > 0 ? allPublished[idx - 1] : null;
  const nextRow = idx >= 0 && idx < allPublished.length - 1 ? allPublished[idx + 1] : null;
  const eraRow = queryOne<EvolutionEraRow>('SELECT * FROM evolution_eras WHERE id = ?', [row.era_id]);

  const serialized = hydrateChapterRelations(row);
  const related = serialized.relatedChapterSlugs
    .map((relSlug) => allPublished.find((c) => c.slug === relSlug || c.id === relSlug))
    .filter((r): r is EvolutionChapterRow => Boolean(r))
    .map((r) => serializeEvolutionChapter(r, [], [], []));

  res.json({
    chapter: {
      ...serialized,
      eraTitle: eraRow?.title || '',
      eraNumber: eraRow?.era_number ?? 1,
    },
    era: eraRow ? serializeEvolutionEra(eraRow) : null,
    prevChapter: prevRow ? serializeEvolutionChapter(prevRow, [], [], []) : null,
    nextChapter: nextRow ? serializeEvolutionChapter(nextRow, [], [], []) : null,
    relatedChapters: related,
    totalChapters: allPublished.length,
    chapterIndex: idx + 1,
  });
});

publicRouter.post('/public/evolution-of-everything/chapters/:slug/track', telemetryLimiter, (req, res) => {
  const action = req.body && req.body.action === 'complete' ? 'complete' : 'view';
  const row = queryOne<EvolutionChapterRow>(
    "SELECT id FROM evolution_chapters WHERE (LOWER(slug) = LOWER(?) OR LOWER(id) = LOWER(?)) AND status = 'published'",
    [req.params.slug, req.params.slug],
  );
  if (!row) {
    res.status(404).json({ error: 'Chapter not found' });
    return;
  }
  if (action === 'complete') {
    execute('UPDATE evolution_chapters SET completion_count = completion_count + 1 WHERE id = ?', [row.id]);
  } else {
    execute('UPDATE evolution_chapters SET view_count = view_count + 1 WHERE id = ?', [row.id]);
  }
  res.json({ ok: true });
});

function parseValidVisitorId(req: { header: (name: string) => string | undefined }): string | null {
  const raw = req.header('x-visitor-id');
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return /^[a-zA-Z0-9_-]{8,80}$/.test(trimmed) ? trimmed : null;
}

publicRouter.get('/public/evolution-of-everything/progress', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const visitorId = parseValidVisitorId(req);
  if (!visitorId) {
    res.json({ bookmarks: [] });
    return;
  }
  const rows = queryAll<{
    chapter_id: string;
    progress_percent: number;
    bookmarked: number;
    completed: number;
    last_read_at: string;
  }>('SELECT chapter_id, progress_percent, bookmarked, completed, last_read_at FROM chapter_bookmarks WHERE visitor_id = ?', [
    visitorId,
  ]);
  res.json({
    bookmarks: rows.map((r) => ({
      chapterId: r.chapter_id,
      progressPercent: r.progress_percent,
      bookmarked: r.bookmarked === 1,
      completed: r.completed === 1,
      lastReadAt: r.last_read_at,
    })),
  });
});

const bookmarkSchema = z.object({
  chapterId: z.string().trim().min(1).max(120),
  progressPercent: z.number().int().min(0).max(100).default(0),
  bookmarked: z.boolean().default(false),
  completed: z.boolean().default(false),
});

publicRouter.post('/public/evolution-of-everything/progress', telemetryLimiter, (req, res, next) => {
  try {
    const visitorId = parseValidVisitorId(req);
    if (!visitorId) {
      res.status(400).json({ error: 'Invalid or missing visitor identifier' });
      return;
    }
    const body = bookmarkSchema.parse(req.body);
    const exists = queryOne<{ id: string }>('SELECT id FROM evolution_chapters WHERE id = ? OR slug = ?', [
      body.chapterId,
      body.chapterId,
    ]);
    if (!exists) {
      res.status(404).json({ error: 'Chapter not found' });
      return;
    }
    const now = new Date().toISOString();
    const recordId = `${visitorId}:${exists.id}`;
    execute(
      `INSERT INTO chapter_bookmarks (id, visitor_id, chapter_id, progress_percent, bookmarked, completed, last_read_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(visitor_id, chapter_id) DO UPDATE SET
         progress_percent = MAX(chapter_bookmarks.progress_percent, excluded.progress_percent),
         bookmarked = excluded.bookmarked,
         completed = MAX(chapter_bookmarks.completed, excluded.completed),
         last_read_at = excluded.last_read_at`,
      [
        recordId,
        visitorId,
        exists.id,
        body.progressPercent,
        body.bookmarked ? 1 : 0,
        body.completed ? 1 : 0,
        now,
      ],
    );
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});
