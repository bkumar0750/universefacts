import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { config } from '../config.js';
import { execute, queryOne, syncDatabaseFromDiskIfNewer, transaction } from './database.js';
import { randomFacts } from '../../src/data/randomFacts.js';
import { planetsData } from '../../src/data/planetsData.js';
import { galaxiesData } from '../../src/data/galaxiesData.js';
import { starsData } from '../../src/data/starsData.js';
import { EXTENDED_MISSIONS_DATA } from '../../src/data/missionsData.js';
import { speciesData } from '../../src/data/speciesData.js';
import { EVOLUTION_EPOCHS_DATA } from '../../src/data/evolutionData.js';
import { EVOLUTION_ERAS_DATA } from '../../src/data/evolutionEras.js';
import { EVOLUTION_CHAPTERS_DATA } from '../../src/data/evolutionChapters.js';
import { moonsData } from '../../src/data/moonsData.js';
import { nebulaeData } from '../../src/data/nebulaeData.js';
import { blackHolesData } from '../../src/data/blackHolesData.js';
import { timelineData } from '../../src/data/timelineData.js';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || crypto.randomUUID().slice(0, 8);
}

export async function provisionInitialAdmin(): Promise<{ provisioned: boolean; message: string }> {
  const existing = queryOne<{ id: string }>(
    'SELECT id FROM admins WHERE username = ? OR email = ?',
    [config.adminUsername, config.adminEmail],
  );

  if (existing) {
    return { provisioned: false, message: 'Administrator account already provisioned.' };
  }

  const anyAdmin = queryOne<{ id: string }>('SELECT id FROM admins LIMIT 1');
  if (anyAdmin) {
    return { provisioned: false, message: 'Administrator account already exists.' };
  }

  const initialPassword = config.adminInitialPassword;
  if (!initialPassword || initialPassword.startsWith('CHANGE_ME') || initialPassword.length < 10) {
    const msg =
      '[ADMIN PROVISIONING] No admin account exists yet. Set a strong ADMIN_INITIAL_PASSWORD (>= 10 chars) in your private environment variables and restart to provision the initial administrator.';
    console.warn(msg);
    return { provisioned: false, message: msg };
  }

  const now = new Date().toISOString();
  const passwordHash = await bcrypt.hash(initialPassword, 12);

  execute(
    `INSERT INTO admins (id, username, email, display_name, role, password_hash, is_active, created_at, updated_at)
     VALUES (?, ?, ?, ?, 'admin', ?, 1, ?, ?)`,
    [
      crypto.randomUUID(),
      config.adminUsername,
      config.adminEmail,
      'UniverseFacts Control',
      passwordHash,
      now,
      now,
    ],
  );

  execute(
    `INSERT INTO audit_logs (id, admin_id, admin_username, action, entity_type, entity_id, summary, ip_address, created_at)
     VALUES (?, NULL, ?, 'PROVISION_ADMIN', 'admin', ?, ?, 'system', ?)`,
    [
      crypto.randomUUID(),
      config.adminUsername,
      config.adminUsername,
      `Initial administrator account (${config.adminUsername}) provisioned from environment`,
      now,
    ],
  );

  console.info(`[ADMIN PROVISIONING] Initial administrator '${config.adminUsername}' provisioned successfully.`);
  return { provisioned: true, message: 'Initial administrator provisioned.' };
}

export async function ensureAdminProvisionedFromEnv(): Promise<void> {
  syncDatabaseFromDiskIfNewer();
  const adminCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM admins')?.cnt ?? 0;
  if (adminCount > 0 || config.nodeEnv === 'test') {
    return;
  }

  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    try {
      const parsed = dotenv.parse(fs.readFileSync(envPath, 'utf8'));
      if (parsed.ADMIN_USERNAME?.trim()) {
        config.adminUsername = parsed.ADMIN_USERNAME.trim().toLowerCase();
      }
      if (parsed.ADMIN_EMAIL?.trim()) {
        config.adminEmail = parsed.ADMIN_EMAIL.trim().toLowerCase();
      }
      if (parsed.ADMIN_INITIAL_PASSWORD) {
        config.adminInitialPassword = parsed.ADMIN_INITIAL_PASSWORD;
      }
    } catch {
      // ignore .env parse failures during runtime refresh
    }
  }

  await provisionInitialAdmin();
}

export async function seedDatabase(): Promise<void> {
  await provisionInitialAdmin();

  const now = new Date().toISOString();

  transaction(() => {
    // 1. Categories
    const catCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM categories');
    if (!catCount || catCount.cnt === 0) {
      const defaultCategories = [
        { name: 'Planets', entity_type: 'fact', color: '#06b6d4', description: 'Planetary science & solar system worlds' },
        { name: 'Stars', entity_type: 'fact', color: '#f59e0b', description: 'Stellar astrophysics & evolution' },
        { name: 'Galaxies', entity_type: 'fact', color: '#8b5cf6', description: 'Extragalactic astronomy & Milky Way' },
        { name: 'ISRO & Missions', entity_type: 'mission', color: '#10b981', description: 'ISRO, NASA, ESA & JAXA spacecraft missions' },
        { name: 'Earth & Moon', entity_type: 'fact', color: '#3b82f6', description: 'Earth system science & lunar exploration' },
        { name: 'Universe', entity_type: 'fact', color: '#ec4899', description: 'Cosmology, Big Bang & dark universe' },
        { name: 'Exoplanets & Giants', entity_type: 'fact', color: '#14b8a6', description: 'Worlds beyond our Solar System' },
        { name: 'Black Holes', entity_type: 'fact', color: '#f43f5e', description: 'Relativistic singularities & EHT' },
      ];

      for (const cat of defaultCategories) {
        execute(
          `INSERT OR IGNORE INTO categories (id, slug, name, entity_type, description, color, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [crypto.randomUUID(), slugify(cat.name), cat.name, cat.entity_type, cat.description, cat.color, now, now],
        );
      }
    }

    // 2. Astronomy Facts
    const factsCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM facts');
    if (!factsCount || factsCount.cnt === 0) {
      randomFacts.forEach((item, index) => {
        execute(
          `INSERT OR IGNORE INTO facts (id, slug, fact, category, source_name, source_url, article_title, status, featured, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, ?)`,
          [
            item.id || crypto.randomUUID(),
            slugify(item.id || `fact-${index + 1}`),
            item.fact,
            item.category,
            item.source.name,
            item.source.url,
            item.source.articleTitle || null,
            index < 6 ? 1 : 0,
            now,
            now,
          ],
        );
      });
    }

    // 3. Planets
    const planetsCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM planets');
    const buildPlanetSurfaceJson = (p: (typeof planetsData)[number]) =>
      JSON.stringify({
        ...p.surface,
        __meta: {
          solarOrder: p.solarOrder,
          mediaKind: p.mediaKind,
          mediaCredit: p.mediaCredit,
          discoveryInfo: p.discoveryInfo,
          ringsInfo: p.ringsInfo,
          interiorConfidence: p.interiorConfidence,
          moonsUpdatedAt: p.moonsUpdatedAt,
        },
      });

    if (!planetsCount || planetsCount.cnt === 0) {
      for (const p of planetsData) {
        execute(
          `INSERT OR IGNORE INTO planets (
            id, slug, name, type, subtitle, summary, image, hero_image,
            physical_json, orbit_json, atmosphere_json, surface_json,
            composition_layers_json, moon_count, moons_json, notable_missions_json,
            verified_facts_json, sources_json, status, last_updated, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, ?)`,
          [
            p.id,
            p.id,
            p.name,
            p.type,
            p.subtitle,
            p.summary,
            p.image,
            p.heroImage || p.image,
            JSON.stringify(p.physical),
            JSON.stringify(p.orbit),
            JSON.stringify(p.atmosphere),
            buildPlanetSurfaceJson(p),
            JSON.stringify(p.compositionLayers || []),
            p.moonCount,
            JSON.stringify(p.moons || []),
            JSON.stringify(p.notableMissions || []),
            JSON.stringify(p.verifiedFacts || []),
            JSON.stringify(p.sources || []),
            p.lastUpdated || now.slice(0, 10),
            now,
            now,
          ],
        );
      }
    }

    const planetsUpgradeFlag = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_planets_scientific_upgrade_v1'",
    );
    if (!planetsUpgradeFlag) {
      for (const p of planetsData) {
        const exists = queryOne<{ id: string }>('SELECT id FROM planets WHERE id = ?', [p.id]);
        if (exists) {
          execute(
            `UPDATE planets
             SET name = ?, type = ?, subtitle = ?, summary = ?, image = ?, hero_image = ?,
                 physical_json = ?, orbit_json = ?, atmosphere_json = ?, surface_json = ?,
                 composition_layers_json = ?, moon_count = ?, moons_json = ?, notable_missions_json = ?,
                 verified_facts_json = ?, sources_json = ?, last_updated = ?, updated_at = ?
             WHERE id = ?`,
            [
              p.name,
              p.type,
              p.subtitle,
              p.summary,
              p.image,
              p.heroImage || p.image,
              JSON.stringify(p.physical),
              JSON.stringify(p.orbit),
              JSON.stringify(p.atmosphere),
              buildPlanetSurfaceJson(p),
              JSON.stringify(p.compositionLayers || []),
              p.moonCount,
              JSON.stringify(p.moons || []),
              JSON.stringify(p.notableMissions || []),
              JSON.stringify(p.verifiedFacts || []),
              JSON.stringify(p.sources || []),
              p.lastUpdated || now.slice(0, 10),
              now,
              p.id,
            ],
          );
        } else {
          execute(
            `INSERT OR IGNORE INTO planets (
              id, slug, name, type, subtitle, summary, image, hero_image,
              physical_json, orbit_json, atmosphere_json, surface_json,
              composition_layers_json, moon_count, moons_json, notable_missions_json,
              verified_facts_json, sources_json, status, last_updated, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, ?)`,
            [
              p.id,
              p.id,
              p.name,
              p.type,
              p.subtitle,
              p.summary,
              p.image,
              p.heroImage || p.image,
              JSON.stringify(p.physical),
              JSON.stringify(p.orbit),
              JSON.stringify(p.atmosphere),
              buildPlanetSurfaceJson(p),
              JSON.stringify(p.compositionLayers || []),
              p.moonCount,
              JSON.stringify(p.moons || []),
              JSON.stringify(p.notableMissions || []),
              JSON.stringify(p.verifiedFacts || []),
              JSON.stringify(p.sources || []),
              p.lastUpdated || now.slice(0, 10),
              now,
              now,
            ],
          );
        }
      }
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_planets_scientific_upgrade_v1', 'true', ?, 'system')`,
        [now],
      );
    }

    // 4. Galaxies
    const galaxiesCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM galaxies');
    if (!galaxiesCount || galaxiesCount.cnt === 0) {
      for (const g of galaxiesData) {
        execute(
          `INSERT OR IGNORE INTO galaxies (
            id, slug, name, type, distance, diameter, star_count_estimate,
            description, notable_features_json, image, sources_json, constellation,
            central_black_hole, status, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)`,
          [
            g.id,
            g.id,
            g.name,
            g.type,
            g.distance,
            g.diameter,
            g.starCountEstimate,
            g.description,
            JSON.stringify(g.notableFeatures || []),
            g.image,
            JSON.stringify(g.sources || []),
            g.id === 'milky-way' ? 'Sagittarius' : g.id === 'andromeda' ? 'Andromeda' : 'Deep Sky',
            g.id === 'milky-way' ? 'Sagittarius A* (4.15M M☉)' : g.id === 'sombrero' ? '1 Billion M☉ SMBH' : null,
            now,
            now,
          ],
        );
      }
    }

    // 5. Stars
    const starsCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM stars');
    if (!starsCount || starsCount.cnt === 0) {
      for (const s of starsData) {
        execute(
          `INSERT OR IGNORE INTO stars (
            id, slug, name, type, constellation, distance_from_earth,
            mass, radius, temperature, luminosity, description, evolution_stage,
            image, sources_json, status, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)`,
          [
            s.id,
            s.id,
            s.name,
            s.type,
            s.constellation,
            s.distanceFromEarth,
            s.mass,
            s.radius,
            s.temperature,
            s.luminosity,
            s.description,
            s.evolutionStage,
            s.image,
            JSON.stringify(s.sources || []),
            now,
            now,
          ],
        );
      }
    }

    // 6. Missions
    const missionsCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM missions');
    if (!missionsCount || missionsCount.cnt === 0) {
      for (const m of EXTENDED_MISSIONS_DATA) {
        execute(
          `INSERT OR IGNORE INTO missions (
            id, slug, name, agency, partner_agencies_json, launch_date,
            destination, mission_status, mission_type, distance, duration,
            rocket, description, major_discoveries_json, image, image_type,
            image_credit, official_url, sources_json, dna_json, status,
            last_verified, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, ?)`,
          [
            m.id,
            m.id,
            m.name,
            m.agency,
            JSON.stringify(m.partnerAgencies || []),
            m.launchDate,
            m.destination,
            m.status,
            m.missionType,
            m.distance,
            m.duration,
            m.rocket,
            m.description,
            JSON.stringify(m.majorDiscoveries || []),
            m.image,
            m.imageType,
            m.imageCredit,
            m.sourceUrl,
            JSON.stringify([{ name: m.agency, url: m.sourceUrl }]),
            JSON.stringify(m.dna),
            m.lastVerified,
            now,
            now,
          ],
        );
      }
    }

    // 7. Default Site Settings
    const defaultSettings: Record<string, unknown> = {
      siteName: 'UniverseFacts',
      brandSubtitle: 'Interactive Cosmic Atlas',
      heroHeadline: 'The Universe Is Infinite',
      heroDescription:
        'Explore worlds, stars, galaxies and the mysteries of existence through one interactive cosmic atlas — powered by real NASA, ESA, and ISRO data.',
      contactEmail: 'imbhuvi91@gmail.com',
      nasaApodEnabled: true,
      nasaNeoEnabled: true,
      exoplanetLiveEnabled: true,
      announcementBanner: '',
      analyticsEnabled: true,
      evolutionInfographicUrl: '/images/diversity-of-life-evolution.jpg',
    };

    for (const [key, value] of Object.entries(defaultSettings)) {
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES (?, ?, ?, 'system')`,
        [key, JSON.stringify(value), now],
      );
    }

    // 8. Register bundled evolution infographic in Media Library if file exists
    const evoPublicPath = path.resolve(process.cwd(), 'public', 'images', 'diversity-of-life-evolution.jpg');
    const evoUploadPath = path.resolve(config.uploadDir, 'diversity-of-life-evolution.jpg');
    if (fs.existsSync(evoPublicPath)) {
      if (!fs.existsSync(config.uploadDir)) {
        fs.mkdirSync(config.uploadDir, { recursive: true });
      }
      if (!fs.existsSync(evoUploadPath)) {
        fs.copyFileSync(evoPublicPath, evoUploadPath);
      }
      const evoStats = fs.statSync(evoUploadPath);
      execute(
        `INSERT OR IGNORE INTO media (
          id, filename, original_name, mime_type, size_bytes, url,
          alt_text, caption, credit, tags_json, uploaded_by, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'system', ?, ?)`,
        [
          'media-diversity-of-life-evolution',
          'diversity-of-life-evolution.jpg',
          'diversity-of-life-evolution.jpg',
          'image/jpeg',
          evoStats.size,
          '/uploads/diversity-of-life-evolution.jpg',
          'The Incredible Diversity of Life on Earth scale chart from quantum particles and DNA to whales, redwoods, Earth, and galaxies',
          'Biological and cosmic scale spectrum (~8.7 million eukaryotic species estimate)',
          'UniverseFacts Atlas',
          JSON.stringify(['evolution', 'biodiversity', 'earth', 'scale']),
          now,
          now,
        ],
      );
    }

    // 9. Species Catalog (initial seed + idempotent spices, reptilia, amphibia, aves, pisces & microorganisms expansions)
    const speciesCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM species');
    const spicesSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_spices_v2'",
    );
    const reptiliaSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_reptilia_v1'",
    );
    const amphibiaSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_amphibia_v1'",
    );
    const avesSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_aves_v1'",
    );
    const piscesSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_pisces_v1'",
    );
    const microbesSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_microorganisms_v1'",
    );
    const fungiSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_fungi_v1'",
    );
    const marineSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_marine_v1'",
    );
    const insectsSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_insects_v1'",
    );
    const arachnidsSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_arachnids_v1'",
    );
    const plantsSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_plants_v1'",
    );
    const mammalsSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_mammals_v1'",
    );
    const dailyMammalsSeeded = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_species_daily_mammals_v1'",
    );
    if (
      !speciesCount ||
      speciesCount.cnt === 0 ||
      !spicesSeeded ||
      !reptiliaSeeded ||
      !amphibiaSeeded ||
      !avesSeeded ||
      !piscesSeeded ||
      !microbesSeeded ||
      !fungiSeeded ||
      !marineSeeded ||
      !insectsSeeded ||
      !arachnidsSeeded ||
      !plantsSeeded ||
      !mammalsSeeded ||
      !dailyMammalsSeeded
    ) {
      for (const s of speciesData) {
        execute(
          `INSERT OR IGNORE INTO species (
            id, slug, common_name, scientific_name, alternative_names_json,
            category, secondary_categories_json, tags_json, short_fact, description,
            taxonomy_json, discovery_history, physical_json, senses_json,
            special_abilities_json, habitat_json, diet_and_behavior_json,
            conservation_json, amazing_facts_json, media_json, external_ids_json,
            references_json, status, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)`,
          [
            s.slug,
            s.slug,
            s.commonName,
            s.scientificName,
            JSON.stringify(s.alternativeNames || []),
            s.category,
            JSON.stringify(s.secondaryCategories || []),
            JSON.stringify(s.tags || []),
            s.shortFact,
            s.description,
            JSON.stringify(s.taxonomy),
            s.discoveryHistory,
            JSON.stringify(s.physical),
            JSON.stringify(s.senses),
            JSON.stringify(s.specialAbilities),
            JSON.stringify(s.habitat),
            JSON.stringify(s.dietAndBehavior),
            JSON.stringify(s.conservation),
            JSON.stringify(s.amazingFacts || []),
            JSON.stringify(s.media || []),
            JSON.stringify(s.externalIds || {}),
            JSON.stringify(s.references || []),
            now,
            now,
          ],
        );
      }
      execute(
        `UPDATE species SET common_name = 'Nutmeg & Mace' WHERE slug = 'nutmeg' AND common_name = 'Nutmeg'`,
      );
      execute(
        `UPDATE species SET common_name = 'Ajwain / Ajowan / Carom Seeds' WHERE slug = 'ajwain-carom-seeds' AND common_name = 'Ajwain / Carom Seeds'`,
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_spices_v2', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_reptilia_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_amphibia_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_aves_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_pisces_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_microorganisms_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_fungi_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_marine_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_insects_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_arachnids_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_plants_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_mammals_v1', 'true', ?, 'system')`,
        [now],
      );
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_species_daily_mammals_v1', 'true', ?, 'system')`,
        [now],
      );
    }

    // 10. Evolution Epochs
    const evoCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM evolution_epochs');
    if (!evoCount || evoCount.cnt === 0) {
      for (let i = 0; i < EVOLUTION_EPOCHS_DATA.length; i++) {
        const ep = EVOLUTION_EPOCHS_DATA[i];
        execute(
          `INSERT OR IGNORE INTO evolution_epochs (
            id, slug, sort_order, era, time_ago, title, domain,
            summary, milestone, key_evidence, atmosphere_state,
            status, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)`,
          [
            ep.id,
            ep.id,
            ep.sortOrder ?? i + 1,
            ep.era,
            ep.timeAgo,
            ep.title,
            ep.domain,
            ep.summary,
            ep.milestone,
            ep.keyEvidence,
            ep.atmosphereState,
            now,
            now,
          ],
        );
      }
    }

    // 11. Atlas Items (Moons, Nebulae, Black Holes, Timeline Events)
    const atlasCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM atlas_items');
    if (!atlasCount || atlasCount.cnt === 0) {
      moonsData.forEach((m, idx) => {
        execute(
          `INSERT OR IGNORE INTO atlas_items (
            id, slug, item_type, title, subtitle, category, description,
            image, metadata_json, sources_json, sort_order, status, created_at, updated_at
          ) VALUES (?, ?, 'moon', ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)`,
          [
            `moon-${m.id}`,
            m.id,
            m.name,
            `Moon of ${m.parentPlanet}`,
            m.parentPlanet,
            m.description,
            m.image,
            JSON.stringify({
              parentPlanet: m.parentPlanet,
              diameter: m.diameter,
              orbitalPeriod: m.orbitalPeriod,
              distanceFromParent: m.distanceFromParent,
              keyDiscovery: m.keyDiscovery,
            }),
            JSON.stringify(m.sources || []),
            idx + 1,
            now,
            now,
          ],
        );
      });

      nebulaeData.forEach((n, idx) => {
        execute(
          `INSERT OR IGNORE INTO atlas_items (
            id, slug, item_type, title, subtitle, category, description,
            image, metadata_json, sources_json, sort_order, status, created_at, updated_at
          ) VALUES (?, ?, 'nebula', ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)`,
          [
            `nebula-${n.id}`,
            n.id,
            n.name,
            `${n.type} Nebula • ${n.constellation}`,
            n.type,
            n.description,
            n.image,
            JSON.stringify({
              type: n.type,
              constellation: n.constellation,
              distance: n.distance,
              size: n.size,
            }),
            JSON.stringify(n.sources || []),
            idx + 1,
            now,
            now,
          ],
        );
      });

      blackHolesData.forEach((bh, idx) => {
        execute(
          `INSERT OR IGNORE INTO atlas_items (
            id, slug, item_type, title, subtitle, category, description,
            image, metadata_json, sources_json, sort_order, status, created_at, updated_at
          ) VALUES (?, ?, 'black-hole', ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)`,
          [
            `bh-${bh.id}`,
            bh.id,
            bh.name,
            `${bh.type} • ${bh.distanceFromEarth}`,
            bh.type,
            bh.description,
            bh.image,
            JSON.stringify({
              type: bh.type,
              mass: bh.mass,
              location: bh.location,
              distanceFromEarth: bh.distanceFromEarth,
              eventHorizonRadius: bh.eventHorizonRadius,
              isObserved: bh.isObserved,
            }),
            JSON.stringify(bh.sources || []),
            idx + 1,
            now,
            now,
          ],
        );
      });

      timelineData.forEach((evt, idx) => {
        execute(
          `INSERT OR IGNORE INTO atlas_items (
            id, slug, item_type, title, subtitle, category, description,
            image, metadata_json, sources_json, sort_order, status, created_at, updated_at
          ) VALUES (?, ?, 'timeline', ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)`,
          [
            `tl-${evt.id}`,
            `tl-${evt.id}`,
            evt.title,
            evt.timeAgo,
            evt.category,
            evt.description,
            evt.image || '',
            JSON.stringify({
              timeAgo: evt.timeAgo,
              yearsAgoValue: evt.yearsAgoValue,
              era: evt.era || '',
              redshiftOrConstraint: evt.redshiftOrConstraint || '',
              milestones: evt.milestones || [],
              keyEvidence: evt.keyEvidence || '',
              significance: evt.significance,
              statusLabel: evt.status,
            }),
            JSON.stringify(evt.sources || []),
            idx + 1,
            now,
            now,
          ],
        );
      });
    }

    // 12. Evolution of Everything (10 Eras & Launch Chapters + Blocks, References & Quizzes)
    const erasCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM evolution_eras');
    if (!erasCount || erasCount.cnt === 0) {
      for (const era of EVOLUTION_ERAS_DATA) {
        execute(
          `INSERT OR IGNORE INTO evolution_eras (
            id, slug, era_number, sort_order, title, subtitle, time_span, chapter_range,
            summary, hero_image, hero_image_credit, hero_image_type, hero_image_license,
            hero_image_source_url, accent_color, status, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            era.id,
            era.slug,
            era.eraNumber,
            era.sortOrder,
            era.title,
            era.subtitle,
            era.timeSpan,
            era.chapterRange,
            era.summary,
            era.heroImage,
            era.heroImageCredit,
            era.heroImageType,
            era.heroImageLicense,
            era.heroImageSourceUrl,
            era.accentColor,
            era.status,
            now,
            now,
          ],
        );
      }
    }

    const seedEvolutionChapterTree = (ch: (typeof EVOLUTION_CHAPTERS_DATA)[number]) => {
      execute(
        `INSERT OR IGNORE INTO evolution_chapters (
          id, slug, era_id, chapter_number, sort_order, title, subtitle, short_description,
          time_period, hero_image, hero_image_alt, hero_image_credit, hero_image_source_url,
          hero_image_license, hero_image_type, introduction, estimated_read_minutes,
          timeline_json, discoveries_json, interesting_facts_json, scientific_evidence,
          evidence_category, related_chapters_json, next_preview_hook, visual_theme,
          seo_title, seo_description, view_count, completion_count, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?)`,
        [
          ch.id,
          ch.slug,
          ch.eraId,
          ch.chapterNumber,
          ch.sortOrder,
          ch.title,
          ch.subtitle,
          ch.shortDescription,
          ch.timePeriod,
          ch.heroImage,
          ch.heroImageAlt,
          ch.heroImageCredit,
          ch.heroImageSourceUrl,
          ch.heroImageLicense,
          ch.heroImageType,
          ch.introduction,
          ch.estimatedReadMinutes,
          JSON.stringify(ch.timeline || []),
          JSON.stringify(ch.discoveries || []),
          JSON.stringify(ch.interestingFacts || []),
          ch.scientificEvidence,
          ch.evidenceCategory,
          JSON.stringify(ch.relatedChapterSlugs || []),
          ch.nextPreviewHook,
          ch.visualTheme,
          ch.seoTitle,
          ch.seoDescription,
          ch.status,
          now,
          now,
        ],
      );

      for (let bi = 0; bi < (ch.blocks || []).length; bi++) {
        const blk = ch.blocks[bi];
        const { id: blkId, type: blkType, sortOrder: blkSort, ...restPayload } = blk;
        execute(
          `INSERT OR IGNORE INTO chapter_content_blocks (id, chapter_id, block_type, sort_order, payload_json)
           VALUES (?, ?, ?, ?, ?)`,
          [
            blkId || `${ch.id}-blk-${bi + 1}`,
            ch.id,
            blkType,
            blkSort ?? bi + 1,
            JSON.stringify(restPayload),
          ],
        );
      }

      for (let ri = 0; ri < (ch.references || []).length; ri++) {
        const ref = ch.references[ri];
        execute(
          `INSERT OR IGNORE INTO chapter_references (id, chapter_id, sort_order, title, source, url, year, evidence_type)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            ref.id || `${ch.id}-ref-${ri + 1}`,
            ch.id,
            ri + 1,
            ref.title,
            ref.source,
            ref.url,
            ref.year || '',
            ref.evidenceType || 'peer-reviewed',
          ],
        );
      }

      for (let qi = 0; qi < (ch.quiz || []).length; qi++) {
        const qz = ch.quiz[qi];
        execute(
          `INSERT OR IGNORE INTO chapter_quizzes (id, chapter_id, sort_order, question, options_json, correct_index, explanation)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            qz.id || `${ch.id}-quiz-${qi + 1}`,
            ch.id,
            qi + 1,
            qz.question,
            JSON.stringify(qz.options || []),
            qz.correctIndex,
            qz.explanation,
          ],
        );
      }
    };

    const chaptersCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM evolution_chapters');
    if (!chaptersCount || chaptersCount.cnt === 0) {
      for (const ch of EVOLUTION_CHAPTERS_DATA) {
        seedEvolutionChapterTree(ch);
      }
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_evolution_100_chapters_v1', 'true', ?, 'system')`,
        [now],
      );
    }

    // One-time non-destructive additive seeding: insert missing chapters 1..100 without overwriting existing rows
    const complete100Flag = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_evolution_100_chapters_v1'",
    );
    if (!complete100Flag) {
      // Align pre-existing sparse sort_order (12..31) with chapter_number so Prev/Next runs 1..100 cleanly
      execute('UPDATE evolution_chapters SET sort_order = chapter_number WHERE sort_order != chapter_number');
      for (const ch of EVOLUTION_CHAPTERS_DATA) {
        const existingRow = queryOne<{ id: string }>(
          'SELECT id FROM evolution_chapters WHERE id = ? OR slug = ? OR chapter_number = ?',
          [ch.id, ch.slug, ch.chapterNumber],
        );
        if (!existingRow) {
          seedEvolutionChapterTree(ch);
        }
      }
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_evolution_100_chapters_v1', 'true', ?, 'system')`,
        [now],
      );
    }

    // One-time upgrade: sync verified unique local hero imagery onto seeded Evolution eras & chapters
    const evoMediaFlag = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_evolution_media_v1'",
    );
    if (!evoMediaFlag) {
      for (const era of EVOLUTION_ERAS_DATA) {
        execute(
          `UPDATE evolution_eras
           SET hero_image = ?, hero_image_credit = ?, hero_image_type = ?,
               hero_image_license = ?, hero_image_source_url = ?, updated_at = ?
           WHERE id = ?`,
          [
            era.heroImage,
            era.heroImageCredit,
            era.heroImageType,
            era.heroImageLicense,
            era.heroImageSourceUrl,
            now,
            era.id,
          ],
        );
      }
      for (const ch of EVOLUTION_CHAPTERS_DATA) {
        execute(
          `UPDATE evolution_chapters
           SET hero_image = ?, hero_image_alt = ?, hero_image_credit = ?,
               hero_image_source_url = ?, hero_image_license = ?, hero_image_type = ?, updated_at = ?
           WHERE id = ?`,
          [
            ch.heroImage,
            ch.heroImageAlt,
            ch.heroImageCredit,
            ch.heroImageSourceUrl,
            ch.heroImageLicense,
            ch.heroImageType,
            now,
            ch.id,
          ],
        );
      }
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_evolution_media_v1', 'true', ?, 'system')`,
        [now],
      );
    }

    // One-time upgrades: sync expanded chapter dossiers onto existing DB rows
    const chapterUpgrades = [
      { flag: 'seed_evolution_ch01_upgrade_v1', chapterId: 'ch-01-cosmic-inflation-space-time' },
      { flag: 'seed_evolution_ch02_upgrade_v1', chapterId: 'ch-02-fundamental-forces-symmetry' },
      { flag: 'seed_evolution_ch03_upgrade_v1', chapterId: 'ch-03-quarks-hadrons-antimatter' },
      { flag: 'seed_evolution_ch04_upgrade_v1', chapterId: 'ch-04-big-bang-nucleosynthesis' },
      { flag: 'seed_evolution_ch05_upgrade_v1', chapterId: 'ch-05-the-opaque-plasma-era' },
      { flag: 'seed_evolution_ch06_upgrade_v1', chapterId: 'ch-06-first-light-cmb-recombination' },
      { flag: 'seed_evolution_ch07_upgrade_v1', chapterId: 'ch-07-cosmic-dark-ages' },
      { flag: 'seed_evolution_ch08_upgrade_v1', chapterId: 'ch-08-dark-matter-cosmic-web' },
      { flag: 'seed_evolution_ch09_upgrade_v1', chapterId: 'ch-09-hydrogen-chemistry-he-h-plus' },
      { flag: 'seed_evolution_ch10_upgrade_v1', chapterId: 'ch-10-cosmic-expansion-acceleration' },
      { flag: 'seed_evolution_ch11_upgrade_v1', chapterId: 'ch-11-population-iii-stars' },
      { flag: 'seed_evolution_ch12_upgrade_v1', chapterId: 'ch-12-first-galaxies-cosmic-structure' },
      { flag: 'seed_evolution_ch13_upgrade_v1', chapterId: 'ch-13-lives-and-deaths-of-first-stars' },
      { flag: 'seed_evolution_ch14_upgrade_v1', chapterId: 'ch-14-supernovae-heavy-elements' },
      { flag: 'seed_evolution_ch15_upgrade_v1', chapterId: 'ch-15-stellar-nurseries-new-stars' },
      { flag: 'seed_evolution_ch16_upgrade_v1', chapterId: 'ch-16-birth-of-supermassive-black-holes' },
      { flag: 'seed_evolution_ch17_upgrade_v2', chapterId: 'ch-17-cosmic-reionization' },
      { flag: 'seed_evolution_ch18_upgrade_v1', chapterId: 'ch-18-assembling-the-milky-way' },
      { flag: 'seed_evolution_ch19_upgrade_v1', chapterId: 'ch-19-local-group-galactic-neighbours' },
      { flag: 'seed_evolution_ch20_upgrade_v1', chapterId: 'ch-20-structure-of-solar-neighbourhood' },
      { flag: 'seed_evolution_ch21_upgrade_v1', chapterId: 'ch-21-birth-of-the-sun' },
      { flag: 'seed_evolution_ch22_upgrade_v1', chapterId: 'ch-22-solar-nebula-planetary-ingredients' },
      { flag: 'seed_evolution_ch23_upgrade_v1', chapterId: 'ch-23-dust-to-planetesimals-building-planets' },
      { flag: 'seed_evolution_ch24_upgrade_v1', chapterId: 'ch-24-earth-giant-impact-moon' },
    ];
    for (const upgrade of chapterUpgrades) {
      const upgraded = queryOne<{ key: string }>(
        'SELECT key FROM site_settings WHERE key = ?',
        [upgrade.flag],
      );
      const sourceChapter = EVOLUTION_CHAPTERS_DATA.find((c) => c.id === upgrade.chapterId);
      if (upgraded || !sourceChapter) continue;

      execute(
        `UPDATE evolution_chapters
         SET title = ?, subtitle = ?, short_description = ?, time_period = ?,
             hero_image = ?, hero_image_alt = ?, hero_image_credit = ?,
             hero_image_source_url = ?, hero_image_license = ?, hero_image_type = ?,
             introduction = ?, estimated_read_minutes = ?, timeline_json = ?,
             discoveries_json = ?, interesting_facts_json = ?, scientific_evidence = ?,
             evidence_category = ?, related_chapters_json = ?, next_preview_hook = ?,
             seo_title = ?, seo_description = ?, updated_at = ?
         WHERE id = ?`,
        [
          sourceChapter.title,
          sourceChapter.subtitle,
          sourceChapter.shortDescription,
          sourceChapter.timePeriod,
          sourceChapter.heroImage,
          sourceChapter.heroImageAlt,
          sourceChapter.heroImageCredit,
          sourceChapter.heroImageSourceUrl,
          sourceChapter.heroImageLicense,
          sourceChapter.heroImageType,
          sourceChapter.introduction,
          sourceChapter.estimatedReadMinutes,
          JSON.stringify(sourceChapter.timeline || []),
          JSON.stringify(sourceChapter.discoveries || []),
          JSON.stringify(sourceChapter.interestingFacts || []),
          sourceChapter.scientificEvidence,
          sourceChapter.evidenceCategory,
          JSON.stringify(sourceChapter.relatedChapterSlugs || []),
          sourceChapter.nextPreviewHook,
          sourceChapter.seoTitle,
          sourceChapter.seoDescription,
          now,
          sourceChapter.id,
        ],
      );

      execute('DELETE FROM chapter_content_blocks WHERE chapter_id = ?', [sourceChapter.id]);
      for (let bi = 0; bi < (sourceChapter.blocks || []).length; bi++) {
        const blk = sourceChapter.blocks[bi];
        const { id: blkId, type: blkType, sortOrder: blkSort, ...restPayload } = blk;
        execute(
          `INSERT INTO chapter_content_blocks (id, chapter_id, block_type, sort_order, payload_json)
           VALUES (?, ?, ?, ?, ?)`,
          [
            blkId || `${sourceChapter.id}-blk-${bi + 1}`,
            sourceChapter.id,
            blkType,
            blkSort ?? bi + 1,
            JSON.stringify(restPayload),
          ],
        );
      }

      execute('DELETE FROM chapter_references WHERE chapter_id = ?', [sourceChapter.id]);
      for (let ri = 0; ri < (sourceChapter.references || []).length; ri++) {
        const ref = sourceChapter.references[ri];
        execute(
          `INSERT INTO chapter_references (id, chapter_id, sort_order, title, source, url, year, evidence_type)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            ref.id || `${sourceChapter.id}-ref-${ri + 1}`,
            sourceChapter.id,
            ri + 1,
            ref.title,
            ref.source,
            ref.url,
            ref.year || '',
            ref.evidenceType || 'peer-reviewed',
          ],
        );
      }

      execute('DELETE FROM chapter_quizzes WHERE chapter_id = ?', [sourceChapter.id]);
      for (let qi = 0; qi < (sourceChapter.quiz || []).length; qi++) {
        const qz = sourceChapter.quiz[qi];
        execute(
          `INSERT INTO chapter_quizzes (id, chapter_id, sort_order, question, options_json, correct_index, explanation)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            qz.id || `${sourceChapter.id}-quiz-${qi + 1}`,
            sourceChapter.id,
            qi + 1,
            qz.question,
            JSON.stringify(qz.options || []),
            qz.correctIndex,
            qz.explanation,
          ],
        );
      }

      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES (?, 'true', ?, 'system')`,
        [upgrade.flag, now],
      );
    }

    // One-time upgrade v2: bind unique topic-matched local images onto all 69 added chapters (cards + inline plate)
    const evoUniqueMediaFlag = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_evolution_unique_chapter_images_v2'",
    );
    if (!evoUniqueMediaFlag) {
      const existing31Nums = new Set([
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 14, 18, 21, 24, 28, 31, 35, 38, 42, 47, 51, 58, 62, 67,
        71, 75, 81, 88, 91, 100,
      ]);
      for (const ch of EVOLUTION_CHAPTERS_DATA) {
        if (existing31Nums.has(ch.chapterNumber)) continue;
        execute(
          `UPDATE evolution_chapters
           SET hero_image = ?, hero_image_alt = ?, hero_image_credit = ?,
               hero_image_source_url = ?, hero_image_license = ?, hero_image_type = ?, updated_at = ?
           WHERE id = ?`,
          [
            ch.heroImage,
            ch.heroImageAlt,
            ch.heroImageCredit,
            ch.heroImageSourceUrl,
            ch.heroImageLicense,
            ch.heroImageType,
            now,
            ch.id,
          ],
        );

        const imgBlock = (ch.blocks || []).find((b) => b.type === 'image');
        if (imgBlock) {
          const { id: blkId, type: _blkType, sortOrder: _blkSort, ...restPayload } = imgBlock;
          execute(
            `UPDATE chapter_content_blocks
             SET payload_json = ?
             WHERE chapter_id = ? AND id = ? AND block_type = 'image'`,
            [JSON.stringify(restPayload), ch.id, blkId],
          );
        }
      }
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_evolution_unique_chapter_images_v2', 'true', ?, 'system')`,
        [now],
      );
    }

    // One-time upgrade v2: synchronize /timeline & /admin/atlas cosmic timeline with scientific revision (13 entries)
    const timelineRevFlag = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_timeline_scientific_revision_v2'",
    );
    if (!timelineRevFlag) {
      execute("DELETE FROM atlas_items WHERE item_type = 'timeline' AND id = 'tl-space-age'");
      timelineData.forEach((evt, idx) => {
        execute(
          `INSERT INTO atlas_items (
            id, slug, item_type, title, subtitle, category, description,
            image, metadata_json, sources_json, sort_order, status, created_at, updated_at
          ) VALUES (?, ?, 'timeline', ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            slug = excluded.slug,
            title = excluded.title,
            subtitle = excluded.subtitle,
            category = excluded.category,
            description = excluded.description,
            image = excluded.image,
            metadata_json = excluded.metadata_json,
            sources_json = excluded.sources_json,
            sort_order = excluded.sort_order,
            status = 'published',
            updated_at = excluded.updated_at`,
          [
            `tl-${evt.id}`,
            `tl-${evt.id}`,
            evt.title,
            evt.timeAgo,
            evt.category,
            evt.description,
            evt.image || '',
            JSON.stringify({
              timeAgo: evt.timeAgo,
              yearsAgoValue: evt.yearsAgoValue,
              era: evt.era || '',
              redshiftOrConstraint: evt.redshiftOrConstraint || '',
              milestones: evt.milestones || [],
              keyEvidence: evt.keyEvidence || '',
              significance: evt.significance,
              statusLabel: evt.status,
            }),
            JSON.stringify(evt.sources || []),
            idx + 1,
            now,
            now,
          ],
        );
      });
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_timeline_scientific_revision_v2', 'true', ?, 'system')`,
        [now],
      );
    }

    // 14. Sync updated local nebulae assets and Cassiopeia A entry
    const nebulaeUpgradeDone = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_nebulae_local_images_v1'",
    );
    if (!nebulaeUpgradeDone) {
      nebulaeData.forEach((n, idx) => {
        execute(
          `INSERT INTO atlas_items (
            id, slug, item_type, title, subtitle, category, description,
            image, metadata_json, sources_json, sort_order, status, created_at, updated_at
          ) VALUES (?, ?, 'nebula', ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            title = excluded.title,
            subtitle = excluded.subtitle,
            category = excluded.category,
            description = excluded.description,
            image = excluded.image,
            metadata_json = excluded.metadata_json,
            sources_json = excluded.sources_json,
            sort_order = excluded.sort_order,
            status = 'published',
            updated_at = excluded.updated_at`,
          [
            `nebula-${n.id}`,
            n.id,
            n.name,
            `${n.type} Nebula • ${n.constellation}`,
            n.type,
            n.description,
            n.image,
            JSON.stringify({
              type: n.type,
              constellation: n.constellation,
              distance: n.distance,
              size: n.size,
            }),
            JSON.stringify(n.sources),
            idx + 1,
            now,
            now,
          ],
        );
      });
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_nebulae_local_images_v1', 'true', ?, 'system')`,
        [now],
      );
    }

    // 15. Sync updated local black hole assets and Abell2744-QSO1 benchmark
    const bhUpgradeDone = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_black_holes_local_images_v1'",
    );
    if (!bhUpgradeDone) {
      blackHolesData.forEach((bh, idx) => {
        execute(
          `INSERT INTO atlas_items (
            id, slug, item_type, title, subtitle, category, description,
            image, metadata_json, sources_json, sort_order, status, created_at, updated_at
          ) VALUES (?, ?, 'black-hole', ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            title = excluded.title,
            subtitle = excluded.subtitle,
            category = excluded.category,
            description = excluded.description,
            image = excluded.image,
            metadata_json = excluded.metadata_json,
            sources_json = excluded.sources_json,
            sort_order = excluded.sort_order,
            status = 'published',
            updated_at = excluded.updated_at`,
          [
            `bh-${bh.id}`,
            bh.id,
            bh.name,
            `${bh.type} Black Hole • ${bh.mass}`,
            bh.type,
            bh.description,
            bh.image,
            JSON.stringify({
              type: bh.type,
              mass: bh.mass,
              location: bh.location,
              distanceFromEarth: bh.distanceFromEarth,
              eventHorizonRadius: bh.eventHorizonRadius,
              isObserved: bh.isObserved,
            }),
            JSON.stringify(bh.sources),
            idx + 1,
            now,
            now,
          ],
        );
      });
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_black_holes_local_images_v1', 'true', ?, 'system')`,
        [now],
      );
    }

    // 25. Sync galaxies table images and ensure Messier 87 profile is published
    const galaxiesLocalImagesDone = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_galaxies_local_images_v1'",
    );
    if (!galaxiesLocalImagesDone) {
      galaxiesData.forEach((g) => {
        execute(
          `INSERT INTO galaxies (
            id, slug, name, type, distance, diameter, star_count_estimate,
            description, notable_features_json, image, sources_json, constellation,
            central_black_hole, status, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            image = excluded.image,
            sources_json = excluded.sources_json,
            updated_at = excluded.updated_at`,
          [
            g.id,
            g.id,
            g.name,
            g.type,
            g.distance,
            g.diameter,
            g.starCountEstimate,
            g.description,
            JSON.stringify(g.notableFeatures || []),
            g.image,
            JSON.stringify(g.sources || []),
            g.id === 'milky-way' ? 'Sagittarius' : g.id === 'andromeda' ? 'Andromeda' : g.id === 'm87' ? 'Virgo' : 'Deep Sky',
            g.id === 'milky-way' ? 'Sagittarius A* (4.15M M☉)' : g.id === 'sombrero' ? '1 Billion M☉ SMBH' : g.id === 'm87' ? 'M87* (6.5B M☉)' : null,
            now,
            now,
          ],
        );
      });
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_galaxies_local_images_v1', 'true', ?, 'system')`,
        [now],
      );
    }

    // 26. Sync stars table images to verified local assets and ensure Crab Pulsar is published
    const starsLocalImagesDone = queryOne<{ key: string }>(
      "SELECT key FROM site_settings WHERE key = 'seed_stars_local_images_v1'",
    );
    if (!starsLocalImagesDone) {
      starsData.forEach((s) => {
        execute(
          `INSERT INTO stars (
            id, slug, name, type, constellation, distance_from_earth,
            mass, radius, temperature, luminosity, description, evolution_stage,
            image, sources_json, status, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            image = excluded.image,
            sources_json = excluded.sources_json,
            updated_at = excluded.updated_at`,
          [
            s.id,
            s.id,
            s.name,
            s.type,
            s.constellation,
            s.distanceFromEarth,
            s.mass,
            s.radius,
            s.temperature,
            s.luminosity,
            s.description,
            s.evolutionStage,
            s.image,
            JSON.stringify(s.sources || []),
            now,
            now,
          ],
        );
      });
      execute(
        `INSERT OR IGNORE INTO site_settings (key, value_json, updated_at, updated_by)
         VALUES ('seed_stars_local_images_v1', 'true', ?, 'system')`,
        [now],
      );
    }
  });
}
