import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Router } from 'express';
import multer from 'multer';
import { z } from 'zod';
import { config } from '../config.js';
import { execute, queryAll, queryOne, transaction } from '../db/database.js';
import { getClientIp, logAdminAudit, requireAdmin, requireCsrf } from '../middleware/auth.js';
import { adminMutationLimiter, uploadLimiter } from '../middleware/rateLimit.js';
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
  slugify,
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

export const adminCmsRouter = Router();

adminCmsRouter.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, private');
  next();
});
adminCmsRouter.use(requireAdmin);
adminCmsRouter.use(requireCsrf);
adminCmsRouter.use(adminMutationLimiter);

const statusEnum = z.enum(['draft', 'published', 'archived']);

function isSafeHttpUrl(val: string): boolean {
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const httpUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(1000)
  .refine(isSafeHttpUrl, 'URL must use https:// or http://');

const optionalHttpUrlSchema = z
  .string()
  .trim()
  .max(1000)
  .default('')
  .refine((val) => val === '' || isSafeHttpUrl(val), 'URL must use https:// or http://');

const imageUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(1000)
  .refine(
    (val) =>
      isSafeHttpUrl(val) ||
      val.startsWith('/uploads/') ||
      val.startsWith('/images/'),
    'Image URL must be an https://, http://, /uploads/, or /images/ path',
  );

// ── DASHBOARD OVERVIEW ────────────────────────────────────────────────────────
adminCmsRouter.get('/dashboard', (_req, res) => {
  const tableStats = (table: string) =>
    queryOne<{ total: number; published: number; draft: number; archived: number }>(
      `SELECT COUNT(*) AS total,
              COALESCE(SUM(CASE WHEN status = 'published' THEN 1 ELSE 0 END), 0) AS published,
              COALESCE(SUM(CASE WHEN status = 'draft' THEN 1 ELSE 0 END), 0) AS draft,
              COALESCE(SUM(CASE WHEN status = 'archived' THEN 1 ELSE 0 END), 0) AS archived
       FROM ${table}`,
    ) ?? { total: 0, published: 0, draft: 0, archived: 0 };

  const factsStats = tableStats('facts');
  const planetsStats = tableStats('planets');
  const galaxiesStats = tableStats('galaxies');
  const starsStats = tableStats('stars');
  const missionsStats = tableStats('missions');
  const speciesStats = tableStats('species');
  const evoStats = tableStats('evolution_epochs');
  const atlasStats = tableStats('atlas_items');

  const counts = {
    facts: factsStats.total,
    planets: planetsStats.total,
    galaxies: galaxiesStats.total,
    stars: starsStats.total,
    missions: missionsStats.total,
    species: speciesStats.total,
    evolutionEpochs: evoStats.total,
    atlasItems: atlasStats.total,
    media: queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM media')?.cnt ?? 0,
    categories: queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM categories')?.cnt ?? 0,
    inquiriesNew: queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM contact_inquiries WHERE status = 'new'")?.cnt ?? 0,
  };

  const allStats = [factsStats, planetsStats, galaxiesStats, starsStats, missionsStats, speciesStats, evoStats, atlasStats];
  const statusBreakdown = {
    published: allStats.reduce((sum, s) => sum + Number(s.published || 0), 0),
    draft: allStats.reduce((sum, s) => sum + Number(s.draft || 0), 0),
    archived: allStats.reduce((sum, s) => sum + Number(s.archived || 0), 0),
  };

  const todayIso = new Date().toISOString().slice(0, 10);
  const thirtyDaysAgo = new Date(Date.now() - 30 * 86400_000).toISOString();

  const visits = {
    todayPageviews:
      queryOne<{ cnt: number }>(
        "SELECT COUNT(*) as cnt FROM analytics_events WHERE event_type = 'pageview' AND created_at >= ?",
        [todayIso],
      )?.cnt ?? 0,
    todayVisitors:
      queryOne<{ cnt: number }>(
        "SELECT COUNT(DISTINCT visitor_hash) as cnt FROM analytics_events WHERE event_type = 'pageview' AND created_at >= ?",
        [todayIso],
      )?.cnt ?? 0,
    thirtyDayPageviews:
      queryOne<{ cnt: number }>(
        "SELECT COUNT(*) as cnt FROM analytics_events WHERE event_type = 'pageview' AND created_at >= ?",
        [thirtyDaysAgo],
      )?.cnt ?? 0,
    thirtyDayVisitors:
      queryOne<{ cnt: number }>(
        "SELECT COUNT(DISTINCT visitor_hash) as cnt FROM analytics_events WHERE event_type = 'pageview' AND created_at >= ?",
        [thirtyDaysAgo],
      )?.cnt ?? 0,
  };

  const recentContentQuery = `
    SELECT id, name AS title, 'Planet' AS entityType, status, created_at AS createdAt, updated_at AS updatedAt FROM planets
    UNION ALL
    SELECT id, category || ': ' || SUBSTR(fact, 1, 60) AS title, 'Fact' AS entityType, status, created_at AS createdAt, updated_at AS updatedAt FROM facts
    UNION ALL
    SELECT id, name AS title, 'Galaxy' AS entityType, status, created_at AS createdAt, updated_at AS updatedAt FROM galaxies
    UNION ALL
    SELECT id, name AS title, 'Star' AS entityType, status, created_at AS createdAt, updated_at AS updatedAt FROM stars
    UNION ALL
    SELECT id, name AS title, 'Mission' AS entityType, status, created_at AS createdAt, updated_at AS updatedAt FROM missions
    UNION ALL
    SELECT id, common_name AS title, 'Species' AS entityType, status, created_at AS createdAt, updated_at AS updatedAt FROM species
    UNION ALL
    SELECT id, title AS title, 'Evolution' AS entityType, status, created_at AS createdAt, updated_at AS updatedAt FROM evolution_epochs
    UNION ALL
    SELECT id, title AS title, 'Atlas' AS entityType, status, created_at AS createdAt, updated_at AS updatedAt FROM atlas_items
  `;

  const recentlyAdded = queryAll(`${recentContentQuery} ORDER BY createdAt DESC LIMIT 6`);
  const recentlyUpdated = queryAll(`${recentContentQuery} ORDER BY updatedAt DESC LIMIT 6`);

  const recentActivities = queryAll(
    'SELECT id, admin_username, action, entity_type, entity_id, summary, ip_address, created_at FROM audit_logs ORDER BY created_at DESC LIMIT 12',
  );

  const failedLogins24h =
    queryOne<{ cnt: number }>(
      'SELECT COUNT(*) as cnt FROM login_attempts WHERE success = 0 AND created_at >= ?',
      [new Date(Date.now() - 86400_000).toISOString()],
    )?.cnt ?? 0;

  res.json({
    counts,
    statusBreakdown,
    visits,
    recentlyAdded,
    recentlyUpdated,
    recentActivities,
    security: {
      failedLogins24h,
    },
  });
});

// ── UNIFIED CONTENT MANAGEMENT LIST ───────────────────────────────────────────
adminCmsRouter.get('/content', (req, res) => {
  const typeFilter = typeof req.query.type === 'string' ? req.query.type.toLowerCase() : 'all';
  const statusFilter = typeof req.query.status === 'string' ? req.query.status.toLowerCase() : 'all';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  const allItems: {
    id: string;
    title: string;
    subtitle: string;
    entityType: 'fact' | 'planet' | 'galaxy' | 'star' | 'mission' | 'species' | 'evolution' | 'atlas';
    status: string;
    updatedAt: string;
  }[] = [];

  if (typeFilter === 'all' || typeFilter === 'fact') {
    for (const f of queryAll<FactRow>('SELECT * FROM facts')) {
      allItems.push({
        id: f.id,
        title: f.fact.slice(0, 90) + (f.fact.length > 90 ? '…' : ''),
        subtitle: `${f.category} • ${f.source_name}`,
        entityType: 'fact',
        status: f.status,
        updatedAt: f.updated_at,
      });
    }
  }

  if (typeFilter === 'all' || typeFilter === 'planet') {
    for (const p of queryAll<PlanetRow>('SELECT * FROM planets')) {
      allItems.push({
        id: p.id,
        title: p.name,
        subtitle: `${p.type} • ${p.moon_count} moons`,
        entityType: 'planet',
        status: p.status,
        updatedAt: p.updated_at,
      });
    }
  }

  if (typeFilter === 'all' || typeFilter === 'galaxy') {
    for (const g of queryAll<GalaxyRow>('SELECT * FROM galaxies')) {
      allItems.push({
        id: g.id,
        title: g.name,
        subtitle: `${g.type} • ${g.distance}`,
        entityType: 'galaxy',
        status: g.status,
        updatedAt: g.updated_at,
      });
    }
  }

  if (typeFilter === 'all' || typeFilter === 'star') {
    for (const s of queryAll<StarRow>('SELECT * FROM stars')) {
      allItems.push({
        id: s.id,
        title: s.name,
        subtitle: `${s.type} • ${s.constellation}`,
        entityType: 'star',
        status: s.status,
        updatedAt: s.updated_at,
      });
    }
  }

  if (typeFilter === 'all' || typeFilter === 'mission') {
    for (const m of queryAll<MissionRow>('SELECT * FROM missions')) {
      allItems.push({
        id: m.id,
        title: m.name,
        subtitle: `${m.agency} • ${m.mission_status}`,
        entityType: 'mission',
        status: m.status,
        updatedAt: m.updated_at,
      });
    }
  }

  if (typeFilter === 'all' || typeFilter === 'species') {
    for (const s of queryAll<SpeciesRow>('SELECT * FROM species')) {
      allItems.push({
        id: s.id,
        title: s.common_name,
        subtitle: `${s.scientific_name} • ${s.category}`,
        entityType: 'species',
        status: s.status,
        updatedAt: s.updated_at,
      });
    }
  }

  if (typeFilter === 'all' || typeFilter === 'evolution') {
    for (const ep of queryAll<EvolutionEpochRow>('SELECT * FROM evolution_epochs')) {
      allItems.push({
        id: ep.id,
        title: ep.title,
        subtitle: `${ep.time_ago} • ${ep.domain}`,
        entityType: 'evolution',
        status: ep.status,
        updatedAt: ep.updated_at,
      });
    }
  }

  if (typeFilter === 'all' || typeFilter === 'atlas') {
    for (const a of queryAll<AtlasItemRow>('SELECT * FROM atlas_items')) {
      allItems.push({
        id: a.id,
        title: a.title,
        subtitle: `${a.item_type} • ${a.subtitle}`,
        entityType: 'atlas',
        status: a.status,
        updatedAt: a.updated_at,
      });
    }
  }

  const filtered = allItems
    .filter((item) => (statusFilter === 'all' ? true : item.status === statusFilter))
    .filter((item) =>
      q ? item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) : true,
    )
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  res.json({ items: filtered, total: filtered.length });
});

// ── ASTRONOMY FACTS CRUD ──────────────────────────────────────────────────────
const factSchema = z.object({
  fact: z.string().trim().min(10, 'Fact must be at least 10 characters').max(1500),
  category: z.string().trim().min(2).max(80),
  sourceName: z.string().trim().min(2).max(100),
  sourceUrl: httpUrlSchema,
  articleTitle: z.string().trim().max(250).optional().nullable(),
  status: statusEnum.default('published'),
  featured: z.boolean().default(false),
});

adminCmsRouter.get('/facts', (req, res) => {
  const status = typeof req.query.status === 'string' ? req.query.status : 'all';
  const category = typeof req.query.category === 'string' ? req.query.category : 'All';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
  const page = Math.max(1, Math.floor(Number(req.query.page) || 1));
  const limit = Math.min(100, Math.max(1, Math.floor(Number(req.query.limit) || 25)));

  let where = 'WHERE 1=1';
  const params: (string | number)[] = [];
  if (status !== 'all') {
    where += ' AND status = ?';
    params.push(status);
  }
  if (category !== 'All') {
    where += ' AND category = ?';
    params.push(category);
  }
  if (q) {
    where += ' AND (LOWER(fact) LIKE ? OR LOWER(category) LIKE ? OR LOWER(source_name) LIKE ?)';
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }

  const total = queryOne<{ cnt: number }>(`SELECT COUNT(*) as cnt FROM facts ${where}`, params)?.cnt ?? 0;
  const rows = queryAll<FactRow>(
    `SELECT * FROM facts ${where} ORDER BY featured DESC, updated_at DESC LIMIT ? OFFSET ?`,
    [...params, limit, (page - 1) * limit],
  );

  res.json({
    facts: rows.map(serializeFact),
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  });
});

adminCmsRouter.post('/facts', (req, res, next) => {
  try {
    const body = factSchema.parse(req.body);
    const id = crypto.randomUUID();
    const slug = `${slugify(body.category)}-${id.slice(0, 8)}`;
    const now = new Date().toISOString();

    execute(
      `INSERT INTO facts (id, slug, fact, category, source_name, source_url, article_title, status, featured, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        slug,
        body.fact,
        body.category,
        body.sourceName,
        body.sourceUrl,
        body.articleTitle || null,
        body.status,
        body.featured ? 1 : 0,
        now,
        now,
      ],
    );

    logAdminAudit(req.admin!, 'CREATE_FACT', 'fact', id, `Created fact in ${body.category}`, getClientIp(req));
    const created = queryOne<FactRow>('SELECT * FROM facts WHERE id = ?', [id])!;
    res.status(201).json({ fact: serializeFact(created) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/facts/:id', (req, res, next) => {
  try {
    const existing = queryOne<FactRow>('SELECT * FROM facts WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Fact not found' });
      return;
    }
    const body = factSchema.parse(req.body);
    const now = new Date().toISOString();

    execute(
      `UPDATE facts
       SET fact = ?, category = ?, source_name = ?, source_url = ?, article_title = ?, status = ?, featured = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.fact,
        body.category,
        body.sourceName,
        body.sourceUrl,
        body.articleTitle || null,
        body.status,
        body.featured ? 1 : 0,
        now,
        req.params.id,
      ],
    );

    logAdminAudit(req.admin!, 'UPDATE_FACT', 'fact', req.params.id, `Updated fact (${body.status})`, getClientIp(req));
    const updated = queryOne<FactRow>('SELECT * FROM facts WHERE id = ?', [req.params.id])!;
    res.json({ fact: serializeFact(updated) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.post('/facts/bulk', (req, res, next) => {
  try {
    const bulkSchema = z.object({
      ids: z.array(z.string().min(1)).min(1).max(100),
      action: z.enum(['publish', 'draft', 'archive', 'delete']),
    });
    const { ids, action } = bulkSchema.parse(req.body);
    const now = new Date().toISOString();

    transaction(() => {
      for (const id of ids) {
        if (action === 'delete') {
          execute('DELETE FROM facts WHERE id = ?', [id]);
        } else {
          const nextStatus = action === 'publish' ? 'published' : action === 'draft' ? 'draft' : 'archived';
          execute('UPDATE facts SET status = ?, updated_at = ? WHERE id = ?', [nextStatus, now, id]);
        }
      }
    });

    logAdminAudit(
      req.admin!,
      `BULK_${action.toUpperCase()}_FACTS`,
      'fact',
      null,
      `Bulk action '${action}' on ${ids.length} facts`,
      getClientIp(req),
    );

    res.json({ ok: true, affected: ids.length });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/facts/:id', (req, res) => {
  const existing = queryOne<FactRow>('SELECT id FROM facts WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Fact not found' });
    return;
  }
  execute('DELETE FROM facts WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_FACT', 'fact', req.params.id, `Deleted fact ${req.params.id}`, getClientIp(req));
  res.json({ ok: true });
});

// ── PLANETS CRUD ──────────────────────────────────────────────────────────────
const planetSchema = z.object({
  id: z.string().trim().min(2).max(80).optional(),
  name: z.string().trim().min(2).max(100),
  type: z.enum(['Terrestrial', 'Gas Giant', 'Ice Giant', 'Dwarf Planet']),
  subtitle: z.string().trim().min(3).max(250),
  summary: z.string().trim().min(10).max(4000),
  image: imageUrlSchema,
  heroImage: imageUrlSchema.optional(),
  physical: z.object({
    diameter: z.string().trim().min(1),
    mass: z.string().trim().min(1),
    gravity: z.string().trim().min(1),
    averageTemp: z.string().trim().min(1),
    surfaceArea: z.string().optional(),
    density: z.string().optional(),
    escapeVelocity: z.string().optional(),
    radius: z.string().optional(),
    axialDimensions: z.string().optional(),
  }),
  orbit: z.object({
    distanceFromSun: z.string().optional(),
    distanceFromEarth: z.string().optional(),
    orbitalPeriod: z.string().trim().min(1),
    orbitalSpeed: z.string().optional(),
    eccentricity: z.string().optional(),
    axialTilt: z.string().optional(),
    dayLength: z.string().trim().min(1),
    solarDayLength: z.string().optional(),
  }),
  atmosphere: z
    .object({
      composition: z.array(z.string()).default([]),
      pressure: z.string().optional(),
      description: z.string().default(''),
    })
    .default({ composition: [], description: '' }),
  surface: z
    .object({
      geology: z.string().default(''),
      features: z.array(z.string()).default([]),
    })
    .default({ geology: '', features: [] }),
  solarOrder: z.number().int().min(1).max(200).optional(),
  mediaKind: z.string().trim().max(120).optional(),
  mediaCredit: z.string().trim().max(250).optional(),
  discoveryInfo: z.string().trim().max(1000).optional(),
  ringsInfo: z.string().trim().max(1000).optional(),
  interiorConfidence: z.string().trim().max(120).optional(),
  moonsUpdatedAt: z.string().trim().max(80).optional(),
  compositionLayers: z
    .array(
      z.object({
        name: z.string(),
        depth: z.string(),
        description: z.string(),
        color: z.string(),
      }),
    )
    .optional(),
  verifiedFacts: z
    .array(
      z.object({
        fact: z.string(),
        source: z.object({
          name: z.string(),
          url: httpUrlSchema,
          articleTitle: z.string().optional(),
        }),
      }),
    )
    .optional(),
  moonCount: z.number().int().min(0).max(1000).default(0),
  moons: z.array(z.string()).default([]),
  notableMissions: z.array(z.string()).default([]),
  sources: z
    .array(
      z.object({
        name: z.string().trim().min(1),
        url: httpUrlSchema,
        articleTitle: z.string().optional(),
      }),
    )
    .default([]),
  status: statusEnum.default('published'),
});

adminCmsRouter.get('/planets', (_req, res) => {
  const rows = queryAll<PlanetRow>('SELECT * FROM planets ORDER BY created_at ASC');
  const planets = rows.map(serializePlanet).sort((a, b) => (a.solarOrder ?? 99) - (b.solarOrder ?? 99));
  res.json({ planets });
});

adminCmsRouter.post('/planets', (req, res, next) => {
  try {
    const body = planetSchema.parse(req.body);
    const id = body.id ? slugify(body.id) : slugify(body.name);
    const existing = queryOne<{ id: string }>('SELECT id FROM planets WHERE id = ? OR slug = ?', [id, id]);
    if (existing) {
      res.status(409).json({ error: `A planet with slug '${id}' already exists.` });
      return;
    }

    const now = new Date().toISOString();
    const surfacePayload = {
      ...body.surface,
      __meta: {
        solarOrder: body.solarOrder,
        mediaKind: body.mediaKind,
        mediaCredit: body.mediaCredit,
        discoveryInfo: body.discoveryInfo,
        ringsInfo: body.ringsInfo,
        interiorConfidence: body.interiorConfidence,
        moonsUpdatedAt: body.moonsUpdatedAt,
      },
    };
    execute(
      `INSERT INTO planets (
        id, slug, name, type, subtitle, summary, image, hero_image,
        physical_json, orbit_json, atmosphere_json, surface_json,
        composition_layers_json, moon_count, moons_json, notable_missions_json,
        verified_facts_json, sources_json, status, last_updated, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        id,
        body.name,
        body.type,
        body.subtitle,
        body.summary,
        body.image,
        body.heroImage || body.image,
        JSON.stringify(body.physical),
        JSON.stringify(body.orbit),
        JSON.stringify(body.atmosphere),
        JSON.stringify(surfacePayload),
        JSON.stringify(body.compositionLayers || []),
        body.moonCount,
        JSON.stringify(body.moons),
        JSON.stringify(body.notableMissions),
        JSON.stringify(body.verifiedFacts || []),
        JSON.stringify(body.sources),
        body.status,
        now.slice(0, 10),
        now,
        now,
      ],
    );

    logAdminAudit(req.admin!, 'CREATE_PLANET', 'planet', id, `Created planet ${body.name}`, getClientIp(req));
    const created = queryOne<PlanetRow>('SELECT * FROM planets WHERE id = ?', [id])!;
    res.status(201).json({ planet: serializePlanet(created) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/planets/:id', (req, res, next) => {
  try {
    const existing = queryOne<PlanetRow>('SELECT * FROM planets WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Planet not found' });
      return;
    }
    const body = planetSchema.parse(req.body);
    const now = new Date().toISOString();
    const prevSerialized = serializePlanet(existing);

    const surfacePayload = {
      ...body.surface,
      __meta: {
        solarOrder: body.solarOrder ?? prevSerialized.solarOrder,
        mediaKind: body.mediaKind ?? prevSerialized.mediaKind,
        mediaCredit: body.mediaCredit ?? prevSerialized.mediaCredit,
        discoveryInfo: body.discoveryInfo ?? prevSerialized.discoveryInfo,
        ringsInfo: body.ringsInfo ?? prevSerialized.ringsInfo,
        interiorConfidence: body.interiorConfidence ?? prevSerialized.interiorConfidence,
        moonsUpdatedAt: body.moonsUpdatedAt ?? prevSerialized.moonsUpdatedAt,
      },
    };
    const nextLayers = body.compositionLayers ?? prevSerialized.compositionLayers ?? [];
    const nextFacts = body.verifiedFacts ?? prevSerialized.verifiedFacts ?? [];

    execute(
      `UPDATE planets
       SET name = ?, type = ?, subtitle = ?, summary = ?, image = ?, hero_image = ?,
           physical_json = ?, orbit_json = ?, atmosphere_json = ?, surface_json = ?,
           composition_layers_json = ?, moon_count = ?, moons_json = ?, notable_missions_json = ?,
           verified_facts_json = ?, sources_json = ?, status = ?, last_updated = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.name,
        body.type,
        body.subtitle,
        body.summary,
        body.image,
        body.heroImage || body.image,
        JSON.stringify(body.physical),
        JSON.stringify(body.orbit),
        JSON.stringify(body.atmosphere),
        JSON.stringify(surfacePayload),
        JSON.stringify(nextLayers),
        body.moonCount,
        JSON.stringify(body.moons),
        JSON.stringify(body.notableMissions),
        JSON.stringify(nextFacts),
        JSON.stringify(body.sources),
        body.status,
        now.slice(0, 10),
        now,
        req.params.id,
      ],
    );

    logAdminAudit(req.admin!, 'UPDATE_PLANET', 'planet', req.params.id, `Updated planet ${body.name}`, getClientIp(req));
    const updated = queryOne<PlanetRow>('SELECT * FROM planets WHERE id = ?', [req.params.id])!;
    res.json({ planet: serializePlanet(updated) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/planets/:id', (req, res) => {
  const existing = queryOne<PlanetRow>('SELECT id, name FROM planets WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Planet not found' });
    return;
  }
  execute('DELETE FROM planets WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_PLANET', 'planet', req.params.id, `Deleted planet ${existing.name}`, getClientIp(req));
  res.json({ ok: true });
});

// ── GALAXIES CRUD ─────────────────────────────────────────────────────────────
const galaxySchema = z.object({
  name: z.string().trim().min(2).max(120),
  type: z.enum(['Spiral', 'Elliptical', 'Irregular', 'Lenticular']),
  distance: z.string().trim().min(1).max(120),
  diameter: z.string().trim().min(1).max(120),
  starCountEstimate: z.string().trim().min(1).max(120),
  description: z.string().trim().min(10).max(4000),
  notableFeatures: z.array(z.string()).default([]),
  image: imageUrlSchema,
  constellation: z.string().trim().max(100).optional().nullable(),
  centralBlackHole: z.string().trim().max(150).optional().nullable(),
  sources: z
    .array(z.object({ name: z.string().trim().min(1), url: httpUrlSchema }))
    .default([]),
  status: statusEnum.default('published'),
});

adminCmsRouter.get('/galaxies', (_req, res) => {
  const rows = queryAll<GalaxyRow>('SELECT * FROM galaxies ORDER BY created_at ASC');
  res.json({ galaxies: rows.map(serializeGalaxy) });
});

adminCmsRouter.post('/galaxies', (req, res, next) => {
  try {
    const body = galaxySchema.parse(req.body);
    let slug = slugify(body.name);
    if (queryOne('SELECT id FROM galaxies WHERE id = ? OR slug = ?', [slug, slug])) {
      slug = `${slug}-${crypto.randomUUID().slice(0, 5)}`;
    }
    const now = new Date().toISOString();

    execute(
      `INSERT INTO galaxies (
        id, slug, name, type, distance, diameter, star_count_estimate,
        description, notable_features_json, image, sources_json,
        constellation, central_black_hole, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        slug,
        body.name,
        body.type,
        body.distance,
        body.diameter,
        body.starCountEstimate,
        body.description,
        JSON.stringify(body.notableFeatures),
        body.image,
        JSON.stringify(body.sources),
        body.constellation || 'Deep Sky',
        body.centralBlackHole || null,
        body.status,
        now,
        now,
      ],
    );

    logAdminAudit(req.admin!, 'CREATE_GALAXY', 'galaxy', slug, `Created galaxy ${body.name}`, getClientIp(req));
    const created = queryOne<GalaxyRow>('SELECT * FROM galaxies WHERE id = ?', [slug])!;
    res.status(201).json({ galaxy: serializeGalaxy(created) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/galaxies/:id', (req, res, next) => {
  try {
    const existing = queryOne<GalaxyRow>('SELECT * FROM galaxies WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Galaxy not found' });
      return;
    }
    const body = galaxySchema.parse(req.body);
    const now = new Date().toISOString();

    execute(
      `UPDATE galaxies
       SET name = ?, type = ?, distance = ?, diameter = ?, star_count_estimate = ?,
           description = ?, notable_features_json = ?, image = ?, sources_json = ?,
           constellation = ?, central_black_hole = ?, status = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.name,
        body.type,
        body.distance,
        body.diameter,
        body.starCountEstimate,
        body.description,
        JSON.stringify(body.notableFeatures),
        body.image,
        JSON.stringify(body.sources),
        body.constellation || 'Deep Sky',
        body.centralBlackHole || null,
        body.status,
        now,
        req.params.id,
      ],
    );

    logAdminAudit(req.admin!, 'UPDATE_GALAXY', 'galaxy', req.params.id, `Updated galaxy ${body.name}`, getClientIp(req));
    const updated = queryOne<GalaxyRow>('SELECT * FROM galaxies WHERE id = ?', [req.params.id])!;
    res.json({ galaxy: serializeGalaxy(updated) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/galaxies/:id', (req, res) => {
  const existing = queryOne<GalaxyRow>('SELECT id, name FROM galaxies WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Galaxy not found' });
    return;
  }
  execute('DELETE FROM galaxies WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_GALAXY', 'galaxy', req.params.id, `Deleted galaxy ${existing.name}`, getClientIp(req));
  res.json({ ok: true });
});

// ── STARS CRUD ────────────────────────────────────────────────────────────────
const starSchema = z.object({
  name: z.string().trim().min(2).max(120),
  type: z.enum(['Red Dwarf', 'Yellow Star', 'Blue Giant', 'Supergiant', 'White Dwarf', 'Neutron Star']),
  constellation: z.string().trim().min(1).max(120),
  distanceFromEarth: z.string().trim().min(1).max(120),
  mass: z.string().trim().min(1).max(120),
  radius: z.string().trim().min(1).max(120),
  temperature: z.string().trim().min(1).max(120),
  luminosity: z.string().trim().min(1).max(120),
  description: z.string().trim().min(10).max(4000),
  evolutionStage: z.string().trim().min(2).max(250),
  image: imageUrlSchema,
  sources: z
    .array(z.object({ name: z.string().trim().min(1), url: httpUrlSchema }))
    .default([]),
  status: statusEnum.default('published'),
});

adminCmsRouter.get('/stars', (_req, res) => {
  const rows = queryAll<StarRow>('SELECT * FROM stars ORDER BY created_at ASC');
  res.json({ stars: rows.map(serializeStar) });
});

adminCmsRouter.post('/stars', (req, res, next) => {
  try {
    const body = starSchema.parse(req.body);
    let slug = slugify(body.name);
    if (queryOne('SELECT id FROM stars WHERE id = ? OR slug = ?', [slug, slug])) {
      slug = `${slug}-${crypto.randomUUID().slice(0, 5)}`;
    }
    const now = new Date().toISOString();

    execute(
      `INSERT INTO stars (
        id, slug, name, type, constellation, distance_from_earth, mass, radius,
        temperature, luminosity, description, evolution_stage, image, sources_json,
        status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        slug,
        body.name,
        body.type,
        body.constellation,
        body.distanceFromEarth,
        body.mass,
        body.radius,
        body.temperature,
        body.luminosity,
        body.description,
        body.evolutionStage,
        body.image,
        JSON.stringify(body.sources),
        body.status,
        now,
        now,
      ],
    );

    logAdminAudit(req.admin!, 'CREATE_STAR', 'star', slug, `Created star ${body.name}`, getClientIp(req));
    const created = queryOne<StarRow>('SELECT * FROM stars WHERE id = ?', [slug])!;
    res.status(201).json({ star: serializeStar(created) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/stars/:id', (req, res, next) => {
  try {
    const existing = queryOne<StarRow>('SELECT * FROM stars WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Star not found' });
      return;
    }
    const body = starSchema.parse(req.body);
    const now = new Date().toISOString();

    execute(
      `UPDATE stars
       SET name = ?, type = ?, constellation = ?, distance_from_earth = ?, mass = ?, radius = ?,
           temperature = ?, luminosity = ?, description = ?, evolution_stage = ?, image = ?,
           sources_json = ?, status = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.name,
        body.type,
        body.constellation,
        body.distanceFromEarth,
        body.mass,
        body.radius,
        body.temperature,
        body.luminosity,
        body.description,
        body.evolutionStage,
        body.image,
        JSON.stringify(body.sources),
        body.status,
        now,
        req.params.id,
      ],
    );

    logAdminAudit(req.admin!, 'UPDATE_STAR', 'star', req.params.id, `Updated star ${body.name}`, getClientIp(req));
    const updated = queryOne<StarRow>('SELECT * FROM stars WHERE id = ?', [req.params.id])!;
    res.json({ star: serializeStar(updated) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/stars/:id', (req, res) => {
  const existing = queryOne<StarRow>('SELECT id, name FROM stars WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Star not found' });
    return;
  }
  execute('DELETE FROM stars WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_STAR', 'star', req.params.id, `Deleted star ${existing.name}`, getClientIp(req));
  res.json({ ok: true });
});

// ── MISSIONS CRUD ─────────────────────────────────────────────────────────────
const missionSchema = z.object({
  name: z.string().trim().min(2).max(150),
  agency: z.enum(['NASA', 'ISRO', 'ESA', 'JAXA', 'CNSA', 'Roscosmos']),
  partnerAgencies: z.array(z.string()).default([]),
  launchDate: z.string().trim().min(2).max(100),
  destination: z.string().trim().min(2).max(150),
  missionStatus: z.enum(['Active', 'Completed', 'Planned', 'Extended Mission']),
  missionType: z.string().trim().min(2).max(120),
  distance: z.string().trim().min(1).max(120),
  duration: z.string().trim().min(1).max(120),
  rocket: z.string().trim().min(1).max(120),
  description: z.string().trim().min(10).max(4000),
  majorDiscoveries: z.array(z.string()).default([]),
  image: imageUrlSchema,
  imageType: z
    .enum(['REAL IMAGE', 'SCIENTIFIC DATA VISUALIZATION', 'SIMULATION', 'ARTIST CONCEPT'])
    .default('REAL IMAGE'),
  imageCredit: z.string().trim().min(1).max(150).default('NASA / ISRO / ESA'),
  officialUrl: httpUrlSchema,
  riskLevel: z.string().trim().max(100).default('MODERATE'),
  scienceScore: z.number().int().min(1).max(10).default(9),
  discoveriesCount: z.number().int().min(0).default(0),
  status: statusEnum.default('published'),
});

adminCmsRouter.get('/missions', (_req, res) => {
  const rows = queryAll<MissionRow>('SELECT * FROM missions ORDER BY updated_at DESC');
  res.json({ missions: rows.map(serializeMission) });
});

adminCmsRouter.post('/missions', (req, res, next) => {
  try {
    const body = missionSchema.parse(req.body);
    let slug = slugify(body.name);
    if (queryOne('SELECT id FROM missions WHERE id = ? OR slug = ?', [slug, slug])) {
      slug = `${slug}-${crypto.randomUUID().slice(0, 5)}`;
    }
    const now = new Date().toISOString();
    const dna = {
      riskLevel: body.riskLevel,
      scienceScore: body.scienceScore,
      discoveriesCount: body.discoveriesCount,
      dataAvailable: true,
    };

    execute(
      `INSERT INTO missions (
        id, slug, name, agency, partner_agencies_json, launch_date, destination,
        mission_status, mission_type, distance, duration, rocket, description,
        major_discoveries_json, image, image_type, image_credit, official_url,
        sources_json, dna_json, status, last_verified, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        slug,
        body.name,
        body.agency,
        JSON.stringify(body.partnerAgencies),
        body.launchDate,
        body.destination,
        body.missionStatus,
        body.missionType,
        body.distance,
        body.duration,
        body.rocket,
        body.description,
        JSON.stringify(body.majorDiscoveries),
        body.image,
        body.imageType,
        body.imageCredit,
        body.officialUrl,
        JSON.stringify([{ name: body.agency, url: body.officialUrl }]),
        JSON.stringify(dna),
        body.status,
        now.slice(0, 10),
        now,
        now,
      ],
    );

    logAdminAudit(req.admin!, 'CREATE_MISSION', 'mission', slug, `Created mission ${body.name}`, getClientIp(req));
    const created = queryOne<MissionRow>('SELECT * FROM missions WHERE id = ?', [slug])!;
    res.status(201).json({ mission: serializeMission(created) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/missions/:id', (req, res, next) => {
  try {
    const existing = queryOne<MissionRow>('SELECT * FROM missions WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Mission not found' });
      return;
    }
    const body = missionSchema.parse(req.body);
    const now = new Date().toISOString();
    const dna = {
      riskLevel: body.riskLevel,
      scienceScore: body.scienceScore,
      discoveriesCount: body.discoveriesCount,
      dataAvailable: true,
    };

    execute(
      `UPDATE missions
       SET name = ?, agency = ?, partner_agencies_json = ?, launch_date = ?, destination = ?,
           mission_status = ?, mission_type = ?, distance = ?, duration = ?, rocket = ?,
           description = ?, major_discoveries_json = ?, image = ?, image_type = ?, image_credit = ?,
           official_url = ?, sources_json = ?, dna_json = ?, status = ?, last_verified = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.name,
        body.agency,
        JSON.stringify(body.partnerAgencies),
        body.launchDate,
        body.destination,
        body.missionStatus,
        body.missionType,
        body.distance,
        body.duration,
        body.rocket,
        body.description,
        JSON.stringify(body.majorDiscoveries),
        body.image,
        body.imageType,
        body.imageCredit,
        body.officialUrl,
        JSON.stringify([{ name: body.agency, url: body.officialUrl }]),
        JSON.stringify(dna),
        body.status,
        now.slice(0, 10),
        now,
        req.params.id,
      ],
    );

    logAdminAudit(req.admin!, 'UPDATE_MISSION', 'mission', req.params.id, `Updated mission ${body.name}`, getClientIp(req));
    const updated = queryOne<MissionRow>('SELECT * FROM missions WHERE id = ?', [req.params.id])!;
    res.json({ mission: serializeMission(updated) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/missions/:id', (req, res) => {
  const existing = queryOne<MissionRow>('SELECT id, name FROM missions WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Mission not found' });
    return;
  }
  execute('DELETE FROM missions WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_MISSION', 'mission', req.params.id, `Deleted mission ${existing.name}`, getClientIp(req));
  res.json({ ok: true });
});

// ── CATEGORIES CRUD ───────────────────────────────────────────────────────────
const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  entityType: z.enum(['fact', 'planet', 'galaxy', 'star', 'mission', 'species', 'evolution', 'atlas', 'general']).default('general'),
  description: z.string().trim().max(300).default(''),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Color must be a 6-digit hex code').default('#06b6d4'),
});

adminCmsRouter.get('/categories', (_req, res) => {
  const rows = queryAll('SELECT * FROM categories ORDER BY name ASC');
  res.json({ categories: rows });
});

adminCmsRouter.post('/categories', (req, res, next) => {
  try {
    const body = categorySchema.parse(req.body);
    const id = crypto.randomUUID();
    const slug = slugify(body.name);
    if (queryOne('SELECT id FROM categories WHERE slug = ?', [slug])) {
      res.status(409).json({ error: 'Category already exists' });
      return;
    }
    const now = new Date().toISOString();
    execute(
      `INSERT INTO categories (id, slug, name, entity_type, description, color, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, slug, body.name, body.entityType, body.description, body.color, now, now],
    );
    logAdminAudit(req.admin!, 'CREATE_CATEGORY', 'category', id, `Created category ${body.name}`, getClientIp(req));
    res.status(201).json({ category: queryOne('SELECT * FROM categories WHERE id = ?', [id]) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/categories/:id', (req, res) => {
  const existing = queryOne<{ id: string; name: string }>('SELECT id, name FROM categories WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Category not found' });
    return;
  }
  execute('DELETE FROM categories WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_CATEGORY', 'category', req.params.id, `Deleted category ${existing.name}`, getClientIp(req));
  res.json({ ok: true });
});

// ── MEDIA LIBRARY & SAFE IMAGE UPLOADS ────────────────────────────────────────
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
});

function detectImageType(buffer: Buffer): { mime: string; ext: string } | null {
  if (buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mime: 'image/jpeg', ext: '.jpg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
    return { mime: 'image/png', ext: '.png' };
  }
  // GIF: GIF87a / GIF89a
  if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x38) {
    return { mime: 'image/gif', ext: '.gif' };
  }
  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { mime: 'image/webp', ext: '.webp' };
  }
  return null;
}

adminCmsRouter.get('/media', (_req, res) => {
  const rows = queryAll<{
    id: string;
    filename: string;
    original_name: string;
    mime_type: string;
    size_bytes: number;
    url: string;
    alt_text: string;
    caption: string;
    credit: string;
    tags_json: string;
    uploaded_by: string | null;
    created_at: string;
    updated_at: string;
  }>('SELECT * FROM media ORDER BY created_at DESC');

  res.json({
    media: rows.map((m) => ({
      id: m.id,
      filename: m.filename,
      originalName: m.original_name,
      mimeType: m.mime_type,
      sizeBytes: m.size_bytes,
      url: m.url,
      altText: m.alt_text,
      caption: m.caption,
      credit: m.credit,
      tags: safeJsonParse<string[]>(m.tags_json, []),
      uploadedBy: m.uploaded_by,
      createdAt: m.created_at,
      updatedAt: m.updated_at,
    })),
  });
});

adminCmsRouter.post('/media', uploadLimiter, upload.single('file'), (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'No image file provided.' });
      return;
    }

    const detected = detectImageType(req.file.buffer);
    if (!detected) {
      res.status(400).json({
        error: 'Unsupported or invalid image signature. Allowed formats: JPEG, PNG, WebP, GIF.',
      });
      return;
    }

    const metaSchema = z.object({
      altText: z.string().trim().max(250).default(''),
      caption: z.string().trim().max(500).default(''),
      credit: z.string().trim().max(150).default(''),
      tags: z.string().trim().max(300).default(''),
    });
    const meta = metaSchema.parse(req.body || {});

    if (!fs.existsSync(config.uploadDir)) {
      fs.mkdirSync(config.uploadDir, { recursive: true });
    }

    const id = crypto.randomUUID();
    const safeFilename = `${id}${detected.ext}`;
    const destPath = path.join(config.uploadDir, safeFilename);
    fs.writeFileSync(destPath, req.file.buffer);

    const url = `/uploads/${safeFilename}`;
    const now = new Date().toISOString();
    const tags = meta.tags
      ? meta.tags.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

    execute(
      `INSERT INTO media (id, filename, original_name, mime_type, size_bytes, url, alt_text, caption, credit, tags_json, uploaded_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        safeFilename,
        req.file.originalname.slice(0, 180),
        detected.mime,
        req.file.size,
        url,
        meta.altText || req.file.originalname.replace(/\.[^.]+$/, ''),
        meta.caption,
        meta.credit,
        JSON.stringify(tags),
        req.admin!.username,
        now,
        now,
      ],
    );

    logAdminAudit(req.admin!, 'UPLOAD_MEDIA', 'media', id, `Uploaded ${safeFilename} (${req.file.size} bytes)`, getClientIp(req));
    res.status(201).json({
      media: {
        id,
        filename: safeFilename,
        originalName: req.file.originalname,
        mimeType: detected.mime,
        sizeBytes: req.file.size,
        url,
        altText: meta.altText,
        caption: meta.caption,
        credit: meta.credit,
        tags,
        createdAt: now,
      },
    });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/media/:id', (req, res, next) => {
  try {
    const existing = queryOne<{ id: string }>('SELECT id FROM media WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Media item not found' });
      return;
    }
    const schema = z.object({
      altText: z.string().trim().max(250).default(''),
      caption: z.string().trim().max(500).default(''),
      credit: z.string().trim().max(150).default(''),
      tags: z.array(z.string()).default([]),
    });
    const body = schema.parse(req.body);
    const now = new Date().toISOString();

    execute(
      'UPDATE media SET alt_text = ?, caption = ?, credit = ?, tags_json = ?, updated_at = ? WHERE id = ?',
      [body.altText, body.caption, body.credit, JSON.stringify(body.tags), now, req.params.id],
    );

    logAdminAudit(req.admin!, 'UPDATE_MEDIA', 'media', req.params.id, `Updated media metadata ${req.params.id}`, getClientIp(req));
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/media/:id', (req, res) => {
  const existing = queryOne<{ id: string; filename: string; url: string }>(
    'SELECT id, filename, url FROM media WHERE id = ?',
    [req.params.id],
  );
  if (!existing) {
    res.status(404).json({ error: 'Media item not found' });
    return;
  }

  const force = req.query.force === 'true';
  if (!force) {
    const urlLike = `%${existing.url.replace(/[\\%_]/g, '\\$&')}%`;
    const inPlanets = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM planets WHERE image = ? OR hero_image = ?', [existing.url, existing.url])?.cnt ?? 0;
    const inGalaxies = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM galaxies WHERE image = ?', [existing.url])?.cnt ?? 0;
    const inStars = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM stars WHERE image = ?', [existing.url])?.cnt ?? 0;
    const inMissions = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM missions WHERE image = ?', [existing.url])?.cnt ?? 0;
    const inAtlas = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM atlas_items WHERE image = ?', [existing.url])?.cnt ?? 0;
    const inEras = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM evolution_eras WHERE hero_image = ?', [existing.url])?.cnt ?? 0;
    const inChapters = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM evolution_chapters WHERE hero_image = ?', [existing.url])?.cnt ?? 0;
    const inSpecies = queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM species WHERE media_json LIKE ? ESCAPE '\\'", [urlLike])?.cnt ?? 0;
    const inBlocks = queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM chapter_content_blocks WHERE payload_json LIKE ? ESCAPE '\\'", [urlLike])?.cnt ?? 0;
    const inSettings = queryOne<{ cnt: number }>("SELECT COUNT(*) as cnt FROM site_settings WHERE value_json LIKE ? ESCAPE '\\'", [urlLike])?.cnt ?? 0;
    const totalRefs = inPlanets + inGalaxies + inStars + inMissions + inAtlas + inEras + inChapters + inSpecies + inBlocks + inSettings;
    if (totalRefs > 0) {
      res.status(409).json({
        error: `This image is currently referenced by ${totalRefs} content record(s). Pass ?force=true to delete anyway.`,
      });
      return;
    }
  }

  const uploadRoot = config.uploadDir.endsWith(path.sep) ? config.uploadDir : `${config.uploadDir}${path.sep}`;
  const filePath = path.resolve(config.uploadDir, path.basename(existing.filename));
  if (filePath.startsWith(uploadRoot) && fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  execute('DELETE FROM media WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_MEDIA', 'media', req.params.id, `Deleted media ${existing.filename}`, getClientIp(req));
  res.json({ ok: true });
});

// ── ANALYTICS (REAL DB AGGREGATIONS) ──────────────────────────────────────────
adminCmsRouter.get('/analytics', (req, res) => {
  const range = req.query.range === '7d' ? 7 : req.query.range === '90d' ? 90 : 30;
  const cutoffIso = new Date(Date.now() - range * 86400_000).toISOString();

  const totalPageviews =
    queryOne<{ cnt: number }>(
      "SELECT COUNT(*) as cnt FROM analytics_events WHERE event_type = 'pageview' AND created_at >= ?",
      [cutoffIso],
    )?.cnt ?? 0;

  const uniqueVisitors =
    queryOne<{ cnt: number }>(
      "SELECT COUNT(DISTINCT visitor_hash) as cnt FROM analytics_events WHERE event_type = 'pageview' AND created_at >= ?",
      [cutoffIso],
    )?.cnt ?? 0;

  const totalSearches =
    queryOne<{ cnt: number }>(
      "SELECT COUNT(*) as cnt FROM analytics_events WHERE event_type = 'search' AND created_at >= ?",
      [cutoffIso],
    )?.cnt ?? 0;

  const dailySeries = queryAll<{ day: string; pageviews: number; visitors: number }>(
    `SELECT SUBSTR(created_at, 1, 10) AS day,
            COUNT(*) AS pageviews,
            COUNT(DISTINCT visitor_hash) AS visitors
     FROM analytics_events
     WHERE event_type = 'pageview' AND created_at >= ?
     GROUP BY SUBSTR(created_at, 1, 10)
     ORDER BY day ASC`,
    [cutoffIso],
  );

  const topPages = queryAll<{ path: string; views: number }>(
    `SELECT path, COUNT(*) AS views
     FROM analytics_events
     WHERE event_type = 'pageview' AND created_at >= ?
     GROUP BY path
     ORDER BY views DESC
     LIMIT 10`,
    [cutoffIso],
  );

  const popularTopics = queryAll<{ topic: string; count: number }>(
    `SELECT topic, COUNT(*) AS count
     FROM analytics_events
     WHERE topic IS NOT NULL AND topic != '' AND created_at >= ?
     GROUP BY topic
     ORDER BY count DESC
     LIMIT 10`,
    [cutoffIso],
  );

  const topSearches = queryAll<{ query: string; count: number }>(
    `SELECT LOWER(search_query) AS query, COUNT(*) AS count
     FROM analytics_events
     WHERE event_type = 'search' AND search_query IS NOT NULL AND search_query != '' AND created_at >= ?
     GROUP BY LOWER(search_query)
     ORDER BY count DESC
     LIMIT 10`,
    [cutoffIso],
  );

  const deviceBreakdown = queryAll<{ device: string; count: number }>(
    `SELECT device_type AS device, COUNT(*) AS count
     FROM analytics_events
     WHERE event_type = 'pageview' AND created_at >= ?
     GROUP BY device_type
     ORDER BY count DESC`,
    [cutoffIso],
  );

  res.json({
    rangeDays: range,
    summary: {
      totalPageviews,
      uniqueVisitors,
      totalSearches,
    },
    dailySeries,
    topPages,
    popularTopics,
    topSearches,
    deviceBreakdown,
  });
});

// ── SETTINGS, INQUIRIES, AUDIT LOGS ───────────────────────────────────────────
adminCmsRouter.get('/settings', (_req, res) => {
  const rows = queryAll<{ key: string; value_json: string; updated_at: string }>('SELECT * FROM site_settings');
  const settings: Record<string, unknown> = {};
  for (const r of rows) {
    settings[r.key] = safeJsonParse(r.value_json, r.value_json);
  }
  res.json({ settings });
});

const settingsImageUrlSchema = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) => val === '' || isSafeHttpUrl(val) || val.startsWith('/uploads/') || val.startsWith('/images/'),
    'Image URL must be https://, http://, /uploads/..., or /images/...',
  );

const settingsPatchSchema = z.object({
  siteName: z.string().trim().min(2).max(80).optional(),
  brandSubtitle: z.string().trim().min(2).max(120).optional(),
  heroHeadline: z.string().trim().min(3).max(150).optional(),
  heroDescription: z.string().trim().min(10).max(500).optional(),
  contactEmail: z.string().trim().email().max(150).optional(),
  nasaApodEnabled: z.boolean().optional(),
  nasaNeoEnabled: z.boolean().optional(),
  exoplanetLiveEnabled: z.boolean().optional(),
  announcementBanner: z.string().trim().max(300).optional(),
  analyticsEnabled: z.boolean().optional(),
  evolutionInfographicUrl: settingsImageUrlSchema.optional(),
});

adminCmsRouter.put('/settings', (req, res, next) => {
  try {
    const parsed = settingsPatchSchema.parse(req.body);
    if (Object.keys(parsed).length === 0) {
      res.status(400).json({ error: 'No valid settings fields provided.' });
      return;
    }
    const now = new Date().toISOString();

    transaction(() => {
      for (const [key, val] of Object.entries(parsed)) {
        if (val === undefined) continue;
        execute(
          `INSERT INTO site_settings (key, value_json, updated_at, updated_by)
           VALUES (?, ?, ?, ?)
           ON CONFLICT(key) DO UPDATE SET
             value_json = excluded.value_json,
             updated_at = excluded.updated_at,
             updated_by = excluded.updated_by`,
          [key, JSON.stringify(val), now, req.admin!.username],
        );
      }
    });

    const rows = queryAll<{ key: string; value_json: string }>('SELECT key, value_json FROM site_settings');
    const merged: Record<string, unknown> = {};
    for (const r of rows) {
      merged[r.key] = safeJsonParse(r.value_json, r.value_json);
    }

    logAdminAudit(req.admin!, 'UPDATE_SETTINGS', 'settings', 'global', 'Updated platform configuration', getClientIp(req));
    res.json({ settings: merged });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.get('/inquiries', (_req, res) => {
  const rows = queryAll('SELECT id, name, email, subject, message, status, created_at FROM contact_inquiries ORDER BY created_at DESC LIMIT 100');
  res.json({ inquiries: rows });
});

adminCmsRouter.patch('/inquiries/:id', (req, res, next) => {
  try {
    const existing = queryOne<{ id: string }>('SELECT id FROM contact_inquiries WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Inquiry not found' });
      return;
    }
    const { status } = z.object({ status: z.enum(['new', 'reviewed', 'resolved']) }).parse(req.body);
    execute('UPDATE contact_inquiries SET status = ? WHERE id = ?', [status, req.params.id]);
    logAdminAudit(req.admin!, 'UPDATE_INQUIRY', 'inquiry', req.params.id, `Marked inquiry as ${status}`, getClientIp(req));
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.get('/audit-logs', (_req, res) => {
  const logs = queryAll('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100');
  const loginAttempts = queryAll('SELECT id, identifier, ip_address, success, failure_reason, created_at FROM login_attempts ORDER BY created_at DESC LIMIT 50');
  res.json({ logs, loginAttempts });
});

// ── SPECIES EXPLORER CRUD ─────────────────────────────────────────────────────
const speciesPayloadSchema = z.object({
  commonName: z.string().trim().min(2).max(120),
  scientificName: z.string().trim().min(2).max(160),
  alternativeNames: z.array(z.string()).default([]),
  category: z.enum([
    'Mammals',
    'Birds',
    'Reptiles',
    'Amphibians',
    'Fish',
    'Insects',
    'Arachnids',
    'Marine Animals',
    'Plants',
    'Fungi',
    'Microorganisms',
  ]),
  secondaryCategories: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  shortFact: z.string().trim().min(10).max(500),
  description: z.string().trim().min(15).max(5000),
  taxonomy: z.object({
    kingdom: z.string().trim().min(1),
    phylum: z.string().trim().default('Unknown'),
    class: z.string().trim().default('Unknown'),
    order: z.string().trim().default('Unknown'),
    family: z.string().trim().default('Unknown'),
    genus: z.string().trim().default('Unknown'),
    species: z.string().trim().min(1),
  }),
  discoveryHistory: z.string().trim().max(1500).default('Documented in taxonomic literature.'),
  physical: z.record(z.string(), z.unknown()),
  senses: z.record(z.string(), z.unknown()),
  specialAbilities: z.record(z.string(), z.unknown()),
  habitat: z.record(z.string(), z.unknown()),
  dietAndBehavior: z.record(z.string(), z.unknown()),
  conservation: z.record(z.string(), z.unknown()),
  amazingFacts: z.array(z.record(z.string(), z.unknown())).default([]),
  media: z.array(z.record(z.string(), z.unknown())).default([]),
  externalIds: z.record(z.string(), z.unknown()).default({}),
  references: z.array(z.record(z.string(), z.unknown())).default([]),
  status: statusEnum.default('published'),
});

adminCmsRouter.get('/species', (_req, res) => {
  const rows = queryAll<SpeciesRow>('SELECT * FROM species ORDER BY updated_at DESC');
  res.json({ species: rows.map(serializeSpecies) });
});

adminCmsRouter.post('/species', (req, res, next) => {
  try {
    const body = speciesPayloadSchema.parse(req.body);
    let slug = slugify(body.commonName);
    if (queryOne('SELECT id FROM species WHERE id = ? OR slug = ?', [slug, slug])) {
      slug = `${slug}-${crypto.randomUUID().slice(0, 5)}`;
    }
    const now = new Date().toISOString();

    execute(
      `INSERT INTO species (
        id, slug, common_name, scientific_name, alternative_names_json,
        category, secondary_categories_json, tags_json, short_fact, description,
        taxonomy_json, discovery_history, physical_json, senses_json,
        special_abilities_json, habitat_json, diet_and_behavior_json,
        conservation_json, amazing_facts_json, media_json, external_ids_json,
        references_json, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        slug,
        body.commonName,
        body.scientificName,
        JSON.stringify(body.alternativeNames),
        body.category,
        JSON.stringify(body.secondaryCategories),
        JSON.stringify(body.tags),
        body.shortFact,
        body.description,
        JSON.stringify(body.taxonomy),
        body.discoveryHistory,
        JSON.stringify(body.physical),
        JSON.stringify(body.senses),
        JSON.stringify(body.specialAbilities),
        JSON.stringify(body.habitat),
        JSON.stringify(body.dietAndBehavior),
        JSON.stringify(body.conservation),
        JSON.stringify(body.amazingFacts),
        JSON.stringify(body.media),
        JSON.stringify(body.externalIds),
        JSON.stringify(body.references),
        body.status,
        now,
        now,
      ],
    );

    logAdminAudit(req.admin!, 'CREATE_SPECIES', 'species', slug, `Created species ${body.commonName}`, getClientIp(req));
    const created = queryOne<SpeciesRow>('SELECT * FROM species WHERE id = ?', [slug])!;
    res.status(201).json({ species: serializeSpecies(created) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/species/:id', (req, res, next) => {
  try {
    const existing = queryOne<SpeciesRow>('SELECT * FROM species WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Species not found' });
      return;
    }
    const body = speciesPayloadSchema.parse(req.body);
    const now = new Date().toISOString();

    execute(
      `UPDATE species
       SET common_name = ?, scientific_name = ?, alternative_names_json = ?,
           category = ?, secondary_categories_json = ?, tags_json = ?,
           short_fact = ?, description = ?, taxonomy_json = ?, discovery_history = ?,
           physical_json = ?, senses_json = ?, special_abilities_json = ?,
           habitat_json = ?, diet_and_behavior_json = ?, conservation_json = ?,
           amazing_facts_json = ?, media_json = ?, external_ids_json = ?,
           references_json = ?, status = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.commonName,
        body.scientificName,
        JSON.stringify(body.alternativeNames),
        body.category,
        JSON.stringify(body.secondaryCategories),
        JSON.stringify(body.tags),
        body.shortFact,
        body.description,
        JSON.stringify(body.taxonomy),
        body.discoveryHistory,
        JSON.stringify(body.physical),
        JSON.stringify(body.senses),
        JSON.stringify(body.specialAbilities),
        JSON.stringify(body.habitat),
        JSON.stringify(body.dietAndBehavior),
        JSON.stringify(body.conservation),
        JSON.stringify(body.amazingFacts),
        JSON.stringify(body.media),
        JSON.stringify(body.externalIds),
        JSON.stringify(body.references),
        body.status,
        now,
        req.params.id,
      ],
    );

    logAdminAudit(req.admin!, 'UPDATE_SPECIES', 'species', req.params.id, `Updated species ${body.commonName}`, getClientIp(req));
    const updated = queryOne<SpeciesRow>('SELECT * FROM species WHERE id = ?', [req.params.id])!;
    res.json({ species: serializeSpecies(updated) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/species/:id', (req, res) => {
  const existing = queryOne<SpeciesRow>('SELECT id, common_name FROM species WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Species not found' });
    return;
  }
  execute('DELETE FROM species WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_SPECIES', 'species', req.params.id, `Deleted species ${existing.common_name}`, getClientIp(req));
  res.json({ ok: true });
});

// ── EVOLUTION EPOCHS CRUD ─────────────────────────────────────────────────────
const evolutionEpochSchema = z.object({
  sortOrder: z.number().int().min(0).max(999).default(1),
  era: z.string().trim().min(2).max(120),
  timeAgo: z.string().trim().min(2).max(120),
  title: z.string().trim().min(3).max(200),
  domain: z.enum(['Cosmic', 'Prebiotic', 'Microbial', 'Multicellular', 'Hominin']).default('Cosmic'),
  summary: z.string().trim().min(10).max(3000),
  milestone: z.string().trim().min(3).max(600),
  keyEvidence: z.string().trim().min(3).max(600),
  atmosphereState: z.string().trim().min(3).max(400),
  status: statusEnum.default('published'),
});

adminCmsRouter.get('/evolution', (_req, res) => {
  const rows = queryAll<EvolutionEpochRow>('SELECT * FROM evolution_epochs ORDER BY sort_order ASC, updated_at DESC');
  res.json({ epochs: rows.map(serializeEvolutionEpoch) });
});

adminCmsRouter.post('/evolution', (req, res, next) => {
  try {
    const body = evolutionEpochSchema.parse(req.body);
    let slug = slugify(body.title);
    if (queryOne('SELECT id FROM evolution_epochs WHERE id = ? OR slug = ?', [slug, slug])) {
      slug = `${slug}-${crypto.randomUUID().slice(0, 5)}`;
    }
    const now = new Date().toISOString();

    execute(
      `INSERT INTO evolution_epochs (
        id, slug, sort_order, era, time_ago, title, domain,
        summary, milestone, key_evidence, atmosphere_state, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        slug,
        body.sortOrder,
        body.era,
        body.timeAgo,
        body.title,
        body.domain,
        body.summary,
        body.milestone,
        body.keyEvidence,
        body.atmosphereState,
        body.status,
        now,
        now,
      ],
    );

    logAdminAudit(req.admin!, 'CREATE_EVOLUTION', 'evolution', slug, `Created evolution epoch ${body.title}`, getClientIp(req));
    const created = queryOne<EvolutionEpochRow>('SELECT * FROM evolution_epochs WHERE id = ?', [slug])!;
    res.status(201).json({ epoch: serializeEvolutionEpoch(created) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/evolution/:id', (req, res, next) => {
  try {
    const existing = queryOne<EvolutionEpochRow>('SELECT * FROM evolution_epochs WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Evolution epoch not found' });
      return;
    }
    const body = evolutionEpochSchema.parse(req.body);
    const now = new Date().toISOString();

    execute(
      `UPDATE evolution_epochs
       SET sort_order = ?, era = ?, time_ago = ?, title = ?, domain = ?,
           summary = ?, milestone = ?, key_evidence = ?, atmosphere_state = ?,
           status = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.sortOrder,
        body.era,
        body.timeAgo,
        body.title,
        body.domain,
        body.summary,
        body.milestone,
        body.keyEvidence,
        body.atmosphereState,
        body.status,
        now,
        req.params.id,
      ],
    );

    logAdminAudit(req.admin!, 'UPDATE_EVOLUTION', 'evolution', req.params.id, `Updated evolution epoch ${body.title}`, getClientIp(req));
    const updated = queryOne<EvolutionEpochRow>('SELECT * FROM evolution_epochs WHERE id = ?', [req.params.id])!;
    res.json({ epoch: serializeEvolutionEpoch(updated) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/evolution/:id', (req, res) => {
  const existing = queryOne<EvolutionEpochRow>('SELECT id, title FROM evolution_epochs WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Evolution epoch not found' });
    return;
  }
  execute('DELETE FROM evolution_epochs WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_EVOLUTION', 'evolution', req.params.id, `Deleted evolution epoch ${existing.title}`, getClientIp(req));
  res.json({ ok: true });
});

// ── ATLAS ITEMS (MOONS, NEBULAE, BLACK HOLES, TIMELINE) CRUD ──────────────────
const optionalImageSchema = z
  .string()
  .trim()
  .max(1000)
  .default('')
  .refine(
    (val) =>
      val === '' ||
      isSafeHttpUrl(val) ||
      val.startsWith('/uploads/') ||
      val.startsWith('/images/'),
    'Image URL must be https://, http://, /uploads/..., or /images/...',
  );

const atlasItemSchema = z.object({
  itemType: z.enum(['moon', 'nebula', 'black-hole', 'timeline']),
  title: z.string().trim().min(2).max(160),
  subtitle: z.string().trim().max(200).default(''),
  category: z.string().trim().max(120).default(''),
  description: z.string().trim().min(10).max(3000),
  image: optionalImageSchema,
  metadata: z.record(z.string(), z.unknown()).default({}),
  sources: z
    .array(
      z
        .object({
          name: z.string().trim().min(1).max(150).optional(),
          url: httpUrlSchema.optional(),
        })
        .passthrough(),
    )
    .default([]),
  sortOrder: z.number().int().min(0).max(999).default(1),
  status: statusEnum.default('published'),
});

adminCmsRouter.get('/atlas', (req, res) => {
  const itemType = typeof req.query.type === 'string' ? req.query.type.trim().toLowerCase() : '';
  let sql = 'SELECT * FROM atlas_items';
  const params: string[] = [];
  if (itemType && ['moon', 'nebula', 'black-hole', 'timeline'].includes(itemType)) {
    sql += ' WHERE item_type = ?';
    params.push(itemType);
  }
  sql += ' ORDER BY item_type ASC, sort_order ASC, updated_at DESC';
  const rows = queryAll<AtlasItemRow>(sql, params);
  res.json({ items: rows.map(serializeAtlasItem) });
});

adminCmsRouter.post('/atlas', (req, res, next) => {
  try {
    const body = atlasItemSchema.parse(req.body);
    let slug = `${body.itemType}-${slugify(body.title)}`;
    if (queryOne('SELECT id FROM atlas_items WHERE id = ? OR slug = ?', [slug, slug])) {
      slug = `${slug}-${crypto.randomUUID().slice(0, 5)}`;
    }
    const now = new Date().toISOString();

    execute(
      `INSERT INTO atlas_items (
        id, slug, item_type, title, subtitle, category, description,
        image, metadata_json, sources_json, sort_order, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        slug,
        body.itemType,
        body.title,
        body.subtitle,
        body.category,
        body.description,
        body.image,
        JSON.stringify(body.metadata),
        JSON.stringify(body.sources),
        body.sortOrder,
        body.status,
        now,
        now,
      ],
    );

    logAdminAudit(req.admin!, 'CREATE_ATLAS_ITEM', 'atlas', slug, `Created ${body.itemType}: ${body.title}`, getClientIp(req));
    const created = queryOne<AtlasItemRow>('SELECT * FROM atlas_items WHERE id = ?', [slug])!;
    res.status(201).json({ item: serializeAtlasItem(created) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/atlas/:id', (req, res, next) => {
  try {
    const existing = queryOne<AtlasItemRow>('SELECT * FROM atlas_items WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Atlas item not found' });
      return;
    }
    const body = atlasItemSchema.parse(req.body);
    const now = new Date().toISOString();

    execute(
      `UPDATE atlas_items
       SET item_type = ?, title = ?, subtitle = ?, category = ?, description = ?,
           image = ?, metadata_json = ?, sources_json = ?, sort_order = ?,
           status = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.itemType,
        body.title,
        body.subtitle,
        body.category,
        body.description,
        body.image,
        JSON.stringify(body.metadata),
        JSON.stringify(body.sources),
        body.sortOrder,
        body.status,
        now,
        req.params.id,
      ],
    );

    logAdminAudit(req.admin!, 'UPDATE_ATLAS_ITEM', 'atlas', req.params.id, `Updated ${body.itemType}: ${body.title}`, getClientIp(req));
    const updated = queryOne<AtlasItemRow>('SELECT * FROM atlas_items WHERE id = ?', [req.params.id])!;
    res.json({ item: serializeAtlasItem(updated) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/atlas/:id', (req, res) => {
  const existing = queryOne<AtlasItemRow>('SELECT id, title, item_type FROM atlas_items WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Atlas item not found' });
    return;
  }
  execute('DELETE FROM atlas_items WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_ATLAS_ITEM', 'atlas', req.params.id, `Deleted ${existing.item_type}: ${existing.title}`, getClientIp(req));
  res.json({ ok: true });
});

// ── EVOLUTION OF EVERYTHING (ERAS, CHAPTERS, BLOCKS, QUIZZES, ANALYTICS) ──────
const evolutionMediaTypeEnum = z.enum(['scientific-photo', 'educational-illustration']);

const evolutionEraSchema = z.object({
  eraNumber: z.number().int().min(1).max(999).default(1),
  sortOrder: z.number().int().min(0).max(999).default(1),
  title: z.string().trim().min(2).max(160),
  subtitle: z.string().trim().max(300).default(''),
  timeSpan: z.string().trim().min(2).max(120),
  chapterRange: z.string().trim().max(80).default(''),
  summary: z.string().trim().max(2500).default(''),
  heroImage: optionalImageSchema,
  heroImageCredit: z.string().trim().max(240).default(''),
  heroImageType: evolutionMediaTypeEnum.default('scientific-photo'),
  heroImageLicense: z.string().trim().max(160).default(''),
  heroImageSourceUrl: optionalHttpUrlSchema,
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).default('#0ea5e9'),
  status: statusEnum.default('published'),
});

const contentBlockSchema = z
  .object({
    id: z.string().trim().max(120).optional(),
    type: z.enum([
      'paragraph',
      'heading',
      'image',
      'gallery',
      'video',
      'quote',
      'timeline',
      'fact',
      'science',
      'comparison',
      'diagram',
      'quiz',
      'reference',
    ]),
    sortOrder: z.number().int().min(0).max(999).default(0),
    imageUrl: optionalImageSchema.optional(),
    videoUrl: optionalHttpUrlSchema.optional(),
    url: optionalHttpUrlSchema.optional(),
  })
  .passthrough();

const chapterReferenceSchema = z.object({
  id: z.string().trim().max(120).optional(),
  title: z.string().trim().min(2).max(260),
  source: z.string().trim().min(1).max(180),
  url: httpUrlSchema,
  year: z.string().trim().max(40).optional().default(''),
  evidenceType: z.enum(['observation', 'fossil-record', 'peer-reviewed', 'synthesis']).default('peer-reviewed'),
});

const chapterQuizSchema = z.object({
  id: z.string().trim().max(120).optional(),
  question: z.string().trim().min(5).max(500),
  options: z.array(z.string().trim().min(1).max(280)).min(2).max(6),
  correctIndex: z.number().int().min(0).max(5),
  explanation: z.string().trim().max(600).default(''),
});

const evolutionChapterSchema = z.object({
  eraId: z.string().trim().min(1).max(120),
  chapterNumber: z.number().int().min(1).max(100),
  sortOrder: z.number().int().min(0).max(999).default(1),
  slug: z.string().trim().max(180).optional(),
  title: z.string().trim().min(3).max(220),
  subtitle: z.string().trim().max(320).default(''),
  shortDescription: z.string().trim().max(600).default(''),
  timePeriod: z.string().trim().max(140).default(''),
  heroImage: optionalImageSchema,
  heroImageAlt: z.string().trim().max(260).default(''),
  heroImageCredit: z.string().trim().max(240).default(''),
  heroImageSourceUrl: optionalHttpUrlSchema,
  heroImageLicense: z.string().trim().max(180).default(''),
  heroImageType: evolutionMediaTypeEnum.default('scientific-photo'),
  introduction: z.string().trim().max(5000).default(''),
  estimatedReadMinutes: z.number().int().min(1).max(60).default(5),
  blocks: z.array(contentBlockSchema).max(120).default([]),
  timeline: z
    .array(
      z.object({
        timeLabel: z.string().trim().min(1).max(120),
        title: z.string().trim().min(1).max(200),
        detail: z.string().trim().min(1).max(1000),
        evidenceNote: z.string().trim().max(400).optional(),
      }),
    )
    .max(40)
    .default([]),
  discoveries: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(200),
        dateOrYear: z.string().trim().min(1).max(100),
        detail: z.string().trim().min(1).max(1000),
        locationOrMission: z.string().trim().max(200).optional(),
      }),
    )
    .max(40)
    .default([]),
  interestingFacts: z.array(z.string().trim().min(2).max(800)).max(30).default([]),
  scientificEvidence: z.string().trim().max(3000).default(''),
  evidenceCategory: z.enum(['established', 'mixed', 'hypothesis']).default('established'),
  references: z.array(chapterReferenceSchema).max(40).default([]),
  quiz: z.array(chapterQuizSchema).max(20).default([]),
  relatedChapterSlugs: z.array(z.string().trim().max(180)).max(15).default([]),
  nextPreviewHook: z.string().trim().max(600).default(''),
  visualTheme: z.string().trim().max(60).default('cosmic'),
  seoTitle: z.string().trim().max(200).default(''),
  seoDescription: z.string().trim().max(360).default(''),
  status: statusEnum.default('draft'),
});

function hydrateAdminChapter(row: EvolutionChapterRow) {
  const blocks = queryAll<ChapterContentBlockRow>(
    'SELECT * FROM chapter_content_blocks WHERE chapter_id = ? ORDER BY sort_order ASC',
    [row.id],
  );
  const refs = queryAll<ChapterReferenceRow>(
    'SELECT * FROM chapter_references WHERE chapter_id = ? ORDER BY sort_order ASC',
    [row.id],
  );
  const quizzes = queryAll<ChapterQuizRow>(
    'SELECT * FROM chapter_quizzes WHERE chapter_id = ? ORDER BY sort_order ASC',
    [row.id],
  );
  return serializeEvolutionChapter(row, blocks, refs, quizzes);
}

function replaceChapterRelations(
  chapterId: string,
  blocks: z.infer<typeof contentBlockSchema>[],
  references: z.infer<typeof chapterReferenceSchema>[],
  quiz: z.infer<typeof chapterQuizSchema>[],
) {
  execute('DELETE FROM chapter_content_blocks WHERE chapter_id = ?', [chapterId]);
  execute('DELETE FROM chapter_references WHERE chapter_id = ?', [chapterId]);
  execute('DELETE FROM chapter_quizzes WHERE chapter_id = ?', [chapterId]);

  blocks.forEach((blk, idx) => {
    const { id: blkId, type: blkType, sortOrder: blkSort, ...rest } = blk;
    execute(
      `INSERT INTO chapter_content_blocks (id, chapter_id, block_type, sort_order, payload_json)
       VALUES (?, ?, ?, ?, ?)`,
      [blkId || crypto.randomUUID(), chapterId, blkType, blkSort ?? idx + 1, JSON.stringify(rest)],
    );
  });

  references.forEach((ref, idx) => {
    execute(
      `INSERT INTO chapter_references (id, chapter_id, sort_order, title, source, url, year, evidence_type)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [ref.id || crypto.randomUUID(), chapterId, idx + 1, ref.title, ref.source, ref.url, ref.year || '', ref.evidenceType],
    );
  });

  quiz.forEach((q, idx) => {
    execute(
      `INSERT INTO chapter_quizzes (id, chapter_id, sort_order, question, options_json, correct_index, explanation)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        q.id || crypto.randomUUID(),
        chapterId,
        idx + 1,
        q.question,
        JSON.stringify(q.options),
        Math.min(q.correctIndex, Math.max(0, q.options.length - 1)),
        q.explanation,
      ],
    );
  });
}

// Eras CRUD & Reorder
adminCmsRouter.get('/evolution/eras', (_req, res) => {
  const eras = queryAll<EvolutionEraRow>('SELECT * FROM evolution_eras ORDER BY sort_order ASC, era_number ASC');
  const chaps = queryAll<{ era_id: string; status: string }>('SELECT era_id, status FROM evolution_chapters');
  const totals = new Map<string, { total: number; published: number }>();
  for (const c of chaps) {
    const entry = totals.get(c.era_id) || { total: 0, published: 0 };
    entry.total += 1;
    if (c.status === 'published') entry.published += 1;
    totals.set(c.era_id, entry);
  }
  res.json({
    eras: eras.map((e) => ({
      ...serializeEvolutionEra(e),
      totalChapters: totals.get(e.id)?.total ?? 0,
      publishedChapters: totals.get(e.id)?.published ?? 0,
    })),
  });
});

adminCmsRouter.post('/evolution/eras', (req, res, next) => {
  try {
    const body = evolutionEraSchema.parse(req.body);
    let slug = slugify(body.title);
    if (queryOne('SELECT id FROM evolution_eras WHERE id = ? OR slug = ?', [slug, slug])) {
      slug = `${slug}-${crypto.randomUUID().slice(0, 5)}`;
    }
    const now = new Date().toISOString();
    execute(
      `INSERT INTO evolution_eras (
        id, slug, era_number, sort_order, title, subtitle, time_span, chapter_range,
        summary, hero_image, hero_image_credit, hero_image_type, hero_image_license,
        hero_image_source_url, accent_color, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        slug,
        body.eraNumber,
        body.sortOrder,
        body.title,
        body.subtitle,
        body.timeSpan,
        body.chapterRange,
        body.summary,
        body.heroImage,
        body.heroImageCredit,
        body.heroImageType,
        body.heroImageLicense,
        body.heroImageSourceUrl,
        body.accentColor,
        body.status,
        now,
        now,
      ],
    );
    logAdminAudit(req.admin!, 'CREATE_EVOLUTION_ERA', 'evolution_era', slug, `Created era ${body.title}`, getClientIp(req));
    const created = queryOne<EvolutionEraRow>('SELECT * FROM evolution_eras WHERE id = ?', [slug])!;
    res.status(201).json({ era: serializeEvolutionEra(created) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/evolution/eras/:id', (req, res, next) => {
  try {
    const existing = queryOne<EvolutionEraRow>('SELECT * FROM evolution_eras WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Evolution era not found' });
      return;
    }
    const body = evolutionEraSchema.parse(req.body);
    const now = new Date().toISOString();
    execute(
      `UPDATE evolution_eras
       SET era_number = ?, sort_order = ?, title = ?, subtitle = ?, time_span = ?,
           chapter_range = ?, summary = ?, hero_image = ?, hero_image_credit = ?,
           hero_image_type = ?, hero_image_license = ?, hero_image_source_url = ?,
           accent_color = ?, status = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.eraNumber,
        body.sortOrder,
        body.title,
        body.subtitle,
        body.timeSpan,
        body.chapterRange,
        body.summary,
        body.heroImage,
        body.heroImageCredit,
        body.heroImageType,
        body.heroImageLicense,
        body.heroImageSourceUrl,
        body.accentColor,
        body.status,
        now,
        req.params.id,
      ],
    );
    logAdminAudit(req.admin!, 'UPDATE_EVOLUTION_ERA', 'evolution_era', req.params.id, `Updated era ${body.title}`, getClientIp(req));
    const updated = queryOne<EvolutionEraRow>('SELECT * FROM evolution_eras WHERE id = ?', [req.params.id])!;
    res.json({ era: serializeEvolutionEra(updated) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/evolution/eras-reorder', (req, res, next) => {
  try {
    const { orderedIds } = z.object({ orderedIds: z.array(z.string().trim().min(1)).min(1) }).parse(req.body);
    const now = new Date().toISOString();
    transaction(() => {
      orderedIds.forEach((id, idx) => {
        execute('UPDATE evolution_eras SET sort_order = ?, era_number = ?, updated_at = ? WHERE id = ?', [
          idx + 1,
          idx + 1,
          now,
          id,
        ]);
      });
    });
    logAdminAudit(req.admin!, 'REORDER_EVOLUTION_ERAS', 'evolution_era', 'bulk', `Reordered ${orderedIds.length} eras`, getClientIp(req));
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/evolution/eras/:id', (req, res) => {
  const existing = queryOne<EvolutionEraRow>('SELECT * FROM evolution_eras WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Evolution era not found' });
    return;
  }
  const force = req.query.force === 'true';
  const childCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM evolution_chapters WHERE era_id = ?', [
    req.params.id,
  ])?.cnt ?? 0;
  if (childCount > 0 && !force) {
    res.status(409).json({
      error: `This era currently contains ${childCount} chapter(s). Pass ?force=true to confirm deletion.`,
    });
    return;
  }
  execute('DELETE FROM evolution_eras WHERE id = ?', [req.params.id]);
  logAdminAudit(req.admin!, 'DELETE_EVOLUTION_ERA', 'evolution_era', req.params.id, `Deleted era ${existing.title}`, getClientIp(req));
  res.json({ ok: true });
});

// Chapters CRUD, Reorder, Publish Validation & Analytics
adminCmsRouter.get('/evolution/chapters', (req, res) => {
  const eraId = typeof req.query.eraId === 'string' ? req.query.eraId.trim() : '';
  const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  const eras = queryAll<EvolutionEraRow>('SELECT id, title, era_number FROM evolution_eras');
  const eraMap = new Map(eras.map((e) => [e.id, e]));

  const rows = queryAll<EvolutionChapterRow>('SELECT * FROM evolution_chapters ORDER BY sort_order ASC, chapter_number ASC');
  const filtered = rows.filter((r) => {
    if (eraId && eraId !== 'all' && r.era_id !== eraId) return false;
    if (status && status !== 'all' && r.status !== status) return false;
    if (q) {
      const hay = `${r.title} ${r.subtitle} ${r.short_description} ${r.chapter_number}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  // Batch-load relations in 3 queries instead of 3*N queries
  const blocksByChap = new Map<string, ChapterContentBlockRow[]>();
  for (const b of queryAll<ChapterContentBlockRow>('SELECT * FROM chapter_content_blocks ORDER BY sort_order ASC')) {
    const arr = blocksByChap.get(b.chapter_id) || [];
    arr.push(b);
    blocksByChap.set(b.chapter_id, arr);
  }
  const refsByChap = new Map<string, ChapterReferenceRow[]>();
  for (const r of queryAll<ChapterReferenceRow>('SELECT * FROM chapter_references ORDER BY sort_order ASC')) {
    const arr = refsByChap.get(r.chapter_id) || [];
    arr.push(r);
    refsByChap.set(r.chapter_id, arr);
  }
  const quizzesByChap = new Map<string, ChapterQuizRow[]>();
  for (const qz of queryAll<ChapterQuizRow>('SELECT * FROM chapter_quizzes ORDER BY sort_order ASC')) {
    const arr = quizzesByChap.get(qz.chapter_id) || [];
    arr.push(qz);
    quizzesByChap.set(qz.chapter_id, arr);
  }

  res.json({
    chapters: filtered.map((r) => ({
      ...serializeEvolutionChapter(
        r,
        blocksByChap.get(r.id) || [],
        refsByChap.get(r.id) || [],
        quizzesByChap.get(r.id) || [],
      ),
      eraTitle: eraMap.get(r.era_id)?.title || '',
      eraNumber: eraMap.get(r.era_id)?.era_number ?? 1,
    })),
  });
});

adminCmsRouter.get('/evolution/chapters/:id', (req, res) => {
  const row = queryOne<EvolutionChapterRow>('SELECT * FROM evolution_chapters WHERE id = ? OR slug = ?', [
    req.params.id,
    req.params.id,
  ]);
  if (!row) {
    res.status(404).json({ error: 'Evolution chapter not found' });
    return;
  }
  const era = queryOne<EvolutionEraRow>('SELECT id, title, era_number FROM evolution_eras WHERE id = ?', [row.era_id]);
  res.json({
    chapter: {
      ...hydrateAdminChapter(row),
      eraTitle: era?.title || '',
      eraNumber: era?.era_number ?? 1,
    },
  });
});

adminCmsRouter.post('/evolution/chapters', (req, res, next) => {
  try {
    const body = evolutionChapterSchema.parse(req.body);
    const parentEra = queryOne<EvolutionEraRow>('SELECT id FROM evolution_eras WHERE id = ?', [body.eraId]);
    if (!parentEra) {
      res.status(400).json({ error: 'Selected Era does not exist.' });
      return;
    }
    if (body.status === 'published' && (!body.introduction.trim() && body.blocks.length === 0)) {
      res.status(400).json({ error: 'Publishing requires either an introduction or at least one content block.' });
      return;
    }

    const numConflict = queryOne<{ id: string }>(
      'SELECT id FROM evolution_chapters WHERE chapter_number = ?',
      [body.chapterNumber],
    );
    if (numConflict) {
      res.status(409).json({ error: `Another chapter already uses Chapter #${body.chapterNumber}.` });
      return;
    }

    let slug = body.slug ? slugify(body.slug) : slugify(`ch-${body.chapterNumber}-${body.title}`);
    const slugConflict = queryOne<{ id: string }>(
      'SELECT id FROM evolution_chapters WHERE id = ? OR slug = ?',
      [slug, slug],
    );
    if (slugConflict) {
      if (body.slug?.trim()) {
        res.status(409).json({ error: `Another chapter already uses slug "${slug}".` });
        return;
      }
      slug = `${slug}-${crypto.randomUUID().slice(0, 5)}`;
    }
    const now = new Date().toISOString();

    transaction(() => {
      execute(
        `INSERT INTO evolution_chapters (
          id, slug, era_id, chapter_number, sort_order, title, subtitle, short_description,
          time_period, hero_image, hero_image_alt, hero_image_credit, hero_image_source_url,
          hero_image_license, hero_image_type, introduction, estimated_read_minutes,
          timeline_json, discoveries_json, interesting_facts_json, scientific_evidence,
          evidence_category, related_chapters_json, next_preview_hook, visual_theme,
          seo_title, seo_description, view_count, completion_count, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?)`,
        [
          slug,
          slug,
          body.eraId,
          body.chapterNumber,
          body.sortOrder,
          body.title,
          body.subtitle,
          body.shortDescription,
          body.timePeriod,
          body.heroImage,
          body.heroImageAlt,
          body.heroImageCredit,
          body.heroImageSourceUrl,
          body.heroImageLicense,
          body.heroImageType,
          body.introduction,
          body.estimatedReadMinutes,
          JSON.stringify(body.timeline),
          JSON.stringify(body.discoveries),
          JSON.stringify(body.interestingFacts),
          body.scientificEvidence,
          body.evidenceCategory,
          JSON.stringify(body.relatedChapterSlugs),
          body.nextPreviewHook,
          body.visualTheme,
          body.seoTitle,
          body.seoDescription,
          body.status,
          now,
          now,
        ],
      );
      replaceChapterRelations(slug, body.blocks, body.references, body.quiz);
    });

    logAdminAudit(req.admin!, 'CREATE_EVOLUTION_CHAPTER', 'evolution_chapter', slug, `Created Chapter ${body.chapterNumber}: ${body.title}`, getClientIp(req));
    const created = queryOne<EvolutionChapterRow>('SELECT * FROM evolution_chapters WHERE id = ?', [slug])!;
    res.status(201).json({ chapter: hydrateAdminChapter(created) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/evolution/chapters/:id', (req, res, next) => {
  try {
    const existing = queryOne<EvolutionChapterRow>('SELECT * FROM evolution_chapters WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Evolution chapter not found' });
      return;
    }
    const body = evolutionChapterSchema.parse(req.body);
    if (body.status === 'published' && (!body.introduction.trim() && body.blocks.length === 0)) {
      res.status(400).json({ error: 'Publishing requires either an introduction or at least one content block.' });
      return;
    }
    const nextSlug = body.slug ? slugify(body.slug) : existing.slug;
    const conflict = queryOne<{ id: string }>('SELECT id FROM evolution_chapters WHERE slug = ? AND id != ?', [
      nextSlug,
      req.params.id,
    ]);
    if (conflict) {
      res.status(409).json({ error: `Another chapter already uses slug "${nextSlug}".` });
      return;
    }
    const numConflict = queryOne<{ id: string }>(
      'SELECT id FROM evolution_chapters WHERE chapter_number = ? AND id != ?',
      [body.chapterNumber, req.params.id],
    );
    if (numConflict) {
      res.status(409).json({ error: `Another chapter already uses Chapter #${body.chapterNumber}.` });
      return;
    }

    const now = new Date().toISOString();
    transaction(() => {
      execute(
        `UPDATE evolution_chapters
         SET slug = ?, era_id = ?, chapter_number = ?, sort_order = ?, title = ?, subtitle = ?,
             short_description = ?, time_period = ?, hero_image = ?, hero_image_alt = ?,
             hero_image_credit = ?, hero_image_source_url = ?, hero_image_license = ?,
             hero_image_type = ?, introduction = ?, estimated_read_minutes = ?,
             timeline_json = ?, discoveries_json = ?, interesting_facts_json = ?,
             scientific_evidence = ?, evidence_category = ?, related_chapters_json = ?,
             next_preview_hook = ?, visual_theme = ?, seo_title = ?, seo_description = ?,
             status = ?, updated_at = ?
         WHERE id = ?`,
        [
          nextSlug,
          body.eraId,
          body.chapterNumber,
          body.sortOrder,
          body.title,
          body.subtitle,
          body.shortDescription,
          body.timePeriod,
          body.heroImage,
          body.heroImageAlt,
          body.heroImageCredit,
          body.heroImageSourceUrl,
          body.heroImageLicense,
          body.heroImageType,
          body.introduction,
          body.estimatedReadMinutes,
          JSON.stringify(body.timeline),
          JSON.stringify(body.discoveries),
          JSON.stringify(body.interestingFacts),
          body.scientificEvidence,
          body.evidenceCategory,
          JSON.stringify(body.relatedChapterSlugs),
          body.nextPreviewHook,
          body.visualTheme,
          body.seoTitle,
          body.seoDescription,
          body.status,
          now,
          req.params.id,
        ],
      );
      replaceChapterRelations(req.params.id, body.blocks, body.references, body.quiz);
    });

    logAdminAudit(req.admin!, 'UPDATE_EVOLUTION_CHAPTER', 'evolution_chapter', req.params.id, `Updated Chapter ${body.chapterNumber}: ${body.title}`, getClientIp(req));
    const updated = queryOne<EvolutionChapterRow>('SELECT * FROM evolution_chapters WHERE id = ?', [req.params.id])!;
    res.json({ chapter: hydrateAdminChapter(updated) });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.patch('/evolution/chapters/:id/status', (req, res, next) => {
  try {
    const existing = queryOne<EvolutionChapterRow>('SELECT * FROM evolution_chapters WHERE id = ?', [req.params.id]);
    if (!existing) {
      res.status(404).json({ error: 'Evolution chapter not found' });
      return;
    }
    const { status } = z.object({ status: statusEnum }).parse(req.body);
    if (status === 'published') {
      const blkCount =
        queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM chapter_content_blocks WHERE chapter_id = ?', [req.params.id])
          ?.cnt ?? 0;
      if (!existing.introduction.trim() && blkCount === 0) {
        res.status(400).json({ error: 'Add an introduction or content block before publishing.' });
        return;
      }
    }
    const now = new Date().toISOString();
    execute('UPDATE evolution_chapters SET status = ?, updated_at = ? WHERE id = ?', [status, now, req.params.id]);
    logAdminAudit(req.admin!, 'STATUS_EVOLUTION_CHAPTER', 'evolution_chapter', req.params.id, `Set chapter "${existing.title}" to ${status}`, getClientIp(req));
    res.json({ ok: true, status });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.put('/evolution/chapters-reorder', (req, res, next) => {
  try {
    const { orderedIds } = z.object({ orderedIds: z.array(z.string().trim().min(1)).min(1) }).parse(req.body);
    const now = new Date().toISOString();
    transaction(() => {
      orderedIds.forEach((id, idx) => {
        execute('UPDATE evolution_chapters SET sort_order = ?, updated_at = ? WHERE id = ?', [idx + 1, now, id]);
      });
    });
    logAdminAudit(req.admin!, 'REORDER_EVOLUTION_CHAPTERS', 'evolution_chapter', 'bulk', `Reordered ${orderedIds.length} chapters`, getClientIp(req));
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

adminCmsRouter.delete('/evolution/chapters/:id', (req, res) => {
  const existing = queryOne<EvolutionChapterRow>('SELECT id, title FROM evolution_chapters WHERE id = ?', [req.params.id]);
  if (!existing) {
    res.status(404).json({ error: 'Evolution chapter not found' });
    return;
  }
  transaction(() => {
    execute('DELETE FROM chapter_content_blocks WHERE chapter_id = ?', [req.params.id]);
    execute('DELETE FROM chapter_references WHERE chapter_id = ?', [req.params.id]);
    execute('DELETE FROM chapter_quizzes WHERE chapter_id = ?', [req.params.id]);
    execute('DELETE FROM chapter_bookmarks WHERE chapter_id = ?', [req.params.id]);
    execute('DELETE FROM evolution_chapters WHERE id = ?', [req.params.id]);
  });
  logAdminAudit(req.admin!, 'DELETE_EVOLUTION_CHAPTER', 'evolution_chapter', req.params.id, `Deleted chapter ${existing.title}`, getClientIp(req));
  res.json({ ok: true });
});

adminCmsRouter.get('/evolution/analytics', (_req, res) => {
  const chapters = queryAll<{
    id: string;
    slug: string;
    chapter_number: number;
    title: string;
    era_id: string;
    status: string;
    view_count: number;
    completion_count: number;
  }>('SELECT id, slug, chapter_number, title, era_id, status, view_count, completion_count FROM evolution_chapters ORDER BY sort_order ASC, chapter_number ASC');

  const eras = queryAll<{ id: string; title: string }>('SELECT id, title FROM evolution_eras');
  const eraTitleMap = new Map(eras.map((e) => [e.id, e.title]));

  let totalViews = 0;
  let totalCompletions = 0;
  let publishedCount = 0;
  let draftCount = 0;

  const perChapter = chapters.map((c) => {
    totalViews += Number(c.view_count || 0);
    totalCompletions += Number(c.completion_count || 0);
    if (c.status === 'published') publishedCount += 1;
    else if (c.status === 'draft') draftCount += 1;
    return {
      id: c.id,
      slug: c.slug,
      chapterNumber: c.chapter_number,
      title: c.title,
      eraTitle: eraTitleMap.get(c.era_id) || '',
      status: c.status,
      viewCount: Number(c.view_count || 0),
      completionCount: Number(c.completion_count || 0),
    };
  });

  const bookmarkStats = queryOne<{ totalBookmarks: number }>(
    'SELECT COUNT(*) as totalBookmarks FROM chapter_bookmarks WHERE bookmarked = 1',
  );

  res.json({
    summary: {
      totalEras: eras.length,
      totalChapters: chapters.length,
      publishedCount,
      draftCount,
      totalViews,
      totalCompletions,
      totalBookmarks: bookmarkStats?.totalBookmarks ?? 0,
    },
    chapters: perChapter,
  });
});
