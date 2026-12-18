import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js';
import { config } from '../config.js';

let SQL: SqlJsStatic | null = null;
let db: Database | null = null;
let inTransaction = false;
let lastSyncedMtimeMs = 0;

type SqlParam = string | number | Uint8Array | null;

function ensureDir(filePath: string) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function recordDiskMtime(): void {
  try {
    if (fs.existsSync(config.databasePath)) {
      lastSyncedMtimeMs = fs.statSync(config.databasePath).mtimeMs;
    }
  } catch {
    // ignore stat errors
  }
}

export function persistDatabase(): void {
  if (!db) return;
  ensureDir(config.databasePath);
  const data = db.export();
  const buffer = Buffer.from(data);
  const tmpPath = `${config.databasePath}.tmp`;
  fs.writeFileSync(tmpPath, buffer);
  fs.renameSync(tmpPath, config.databasePath);
  recordDiskMtime();
}

export function syncDatabaseFromDiskIfNewer(): void {
  if (!SQL || !db || inTransaction || config.nodeEnv === 'test') return;
  try {
    if (!fs.existsSync(config.databasePath)) return;
    const diskMtime = fs.statSync(config.databasePath).mtimeMs;
    if (diskMtime > lastSyncedMtimeMs + 5) {
      const fileBuffer = fs.readFileSync(config.databasePath);
      const reloaded = new SQL.Database(fileBuffer);
      reloaded.run('PRAGMA foreign_keys = ON;');
      db.close();
      db = reloaded;
      lastSyncedMtimeMs = diskMtime;
    }
  } catch {
    // ignore concurrent disk sync errors
  }
}

export async function initDatabase(customPath?: string): Promise<Database> {
  if (customPath) {
    config.databasePath = path.resolve(customPath);
  }
  if (!SQL) {
    const candidates = [
      path.resolve(process.cwd(), 'node_modules/sql.js/dist/sql-wasm.wasm'),
    ];
    try {
      const req = createRequire(import.meta.url);
      candidates.push(req.resolve('sql.js/dist/sql-wasm.wasm'));
    } catch {
      // ignore resolve failures
    }
    const wasmFile = candidates.find((p) => fs.existsSync(p));
    SQL = await initSqlJs(wasmFile ? { locateFile: () => wasmFile } : undefined);
  }

  ensureDir(config.databasePath);

  if (fs.existsSync(config.databasePath)) {
    const fileBuffer = fs.readFileSync(config.databasePath);
    db = new SQL.Database(fileBuffer);
    recordDiskMtime();
  } else {
    db = new SQL.Database();
  }

  db.run('PRAGMA foreign_keys = ON;');
  createSchema(db);
  persistDatabase();
  return db;
}

export function getDb(): Database {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
}

export function closeDatabase(): void {
  if (db) {
    persistDatabase();
    db.close();
    db = null;
  }
}

export function queryAll<T extends Record<string, unknown>>(sql: string, params: SqlParam[] = []): T[] {
  const database = getDb();
  const stmt = database.prepare(sql);
  try {
    stmt.bind(params);
    const rows: T[] = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject() as T);
    }
    return rows;
  } finally {
    stmt.free();
  }
}

export function queryOne<T extends Record<string, unknown>>(sql: string, params: SqlParam[] = []): T | null {
  const rows = queryAll<T>(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

export function execute(sql: string, params: SqlParam[] = []): { changes: number } {
  const database = getDb();
  const stmt = database.prepare(sql);
  try {
    stmt.bind(params);
    stmt.step();
    const changes = database.getRowsModified();
    if (!inTransaction) {
      persistDatabase();
    }
    return { changes };
  } finally {
    stmt.free();
  }
}

export function transaction<T>(fn: () => T): T {
  const database = getDb();
  if (inTransaction) {
    return fn();
  }
  inTransaction = true;
  database.run('BEGIN IMMEDIATE;');
  try {
    const result = fn();
    database.run('COMMIT;');
    inTransaction = false;
    persistDatabase();
    return result;
  } catch (err) {
    try {
      database.run('ROLLBACK;');
    } catch {
      // ignore rollback error if transaction already aborted
    }
    inTransaction = false;
    throw err;
  }
}

function createSchema(database: Database): void {
  database.run(`
    CREATE TABLE IF NOT EXISTS admins (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      display_name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin')),
      password_hash TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      last_login_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admin_sessions (
      id TEXT PRIMARY KEY,
      admin_id TEXT NOT NULL,
      csrf_token TEXT NOT NULL,
      ip_address TEXT,
      user_agent TEXT,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      last_active_at TEXT NOT NULL,
      revoked_at TEXT,
      FOREIGN KEY (admin_id) REFERENCES admins(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS login_attempts (
      id TEXT PRIMARY KEY,
      identifier TEXT NOT NULL,
      ip_address TEXT NOT NULL,
      success INTEGER NOT NULL,
      failure_reason TEXT,
      user_agent TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      admin_id TEXT,
      admin_username TEXT NOT NULL,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT,
      summary TEXT NOT NULL,
      ip_address TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      entity_type TEXT NOT NULL DEFAULT 'general',
      description TEXT,
      color TEXT DEFAULT '#06b6d4',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS facts (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      fact TEXT NOT NULL,
      category TEXT NOT NULL,
      source_name TEXT NOT NULL,
      source_url TEXT NOT NULL,
      article_title TEXT,
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
      featured INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS planets (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      summary TEXT NOT NULL,
      image TEXT NOT NULL,
      hero_image TEXT,
      physical_json TEXT NOT NULL,
      orbit_json TEXT NOT NULL,
      atmosphere_json TEXT NOT NULL,
      surface_json TEXT NOT NULL,
      composition_layers_json TEXT NOT NULL,
      moon_count INTEGER NOT NULL DEFAULT 0,
      moons_json TEXT NOT NULL,
      notable_missions_json TEXT NOT NULL,
      verified_facts_json TEXT NOT NULL,
      sources_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
      last_updated TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS galaxies (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      distance TEXT NOT NULL,
      diameter TEXT NOT NULL,
      star_count_estimate TEXT NOT NULL,
      description TEXT NOT NULL,
      notable_features_json TEXT NOT NULL,
      image TEXT NOT NULL,
      sources_json TEXT NOT NULL,
      constellation TEXT,
      central_black_hole TEXT,
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS stars (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      constellation TEXT NOT NULL,
      distance_from_earth TEXT NOT NULL,
      mass TEXT NOT NULL,
      radius TEXT NOT NULL,
      temperature TEXT NOT NULL,
      luminosity TEXT NOT NULL,
      description TEXT NOT NULL,
      evolution_stage TEXT NOT NULL,
      image TEXT NOT NULL,
      sources_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS missions (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      agency TEXT NOT NULL,
      partner_agencies_json TEXT NOT NULL,
      launch_date TEXT NOT NULL,
      destination TEXT NOT NULL,
      mission_status TEXT NOT NULL,
      mission_type TEXT NOT NULL,
      distance TEXT NOT NULL,
      duration TEXT NOT NULL,
      rocket TEXT NOT NULL,
      description TEXT NOT NULL,
      major_discoveries_json TEXT NOT NULL,
      image TEXT NOT NULL,
      image_type TEXT NOT NULL DEFAULT 'REAL IMAGE',
      image_credit TEXT NOT NULL,
      official_url TEXT NOT NULL,
      sources_json TEXT NOT NULL,
      dna_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
      last_verified TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS media (
      id TEXT PRIMARY KEY,
      filename TEXT NOT NULL UNIQUE,
      original_name TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL,
      url TEXT NOT NULL,
      alt_text TEXT NOT NULL DEFAULT '',
      caption TEXT NOT NULL DEFAULT '',
      credit TEXT NOT NULL DEFAULT '',
      tags_json TEXT NOT NULL DEFAULT '[]',
      uploaded_by TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      updated_by TEXT
    );

    CREATE TABLE IF NOT EXISTS contact_inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewed', 'resolved')),
      ip_address TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS analytics_events (
      id TEXT PRIMARY KEY,
      event_type TEXT NOT NULL CHECK (event_type IN ('pageview', 'search', 'fact_view', 'interaction')),
      path TEXT NOT NULL,
      referrer TEXT,
      device_type TEXT NOT NULL DEFAULT 'desktop',
      search_query TEXT,
      topic TEXT,
      visitor_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS external_api_cache (
      cache_key TEXT PRIMARY KEY,
      source TEXT NOT NULL,
      payload_json TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      fetched_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS species (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      common_name TEXT NOT NULL,
      scientific_name TEXT NOT NULL,
      alternative_names_json TEXT NOT NULL DEFAULT '[]',
      category TEXT NOT NULL,
      secondary_categories_json TEXT NOT NULL DEFAULT '[]',
      tags_json TEXT NOT NULL DEFAULT '[]',
      short_fact TEXT NOT NULL,
      description TEXT NOT NULL,
      taxonomy_json TEXT NOT NULL,
      discovery_history TEXT NOT NULL,
      physical_json TEXT NOT NULL,
      senses_json TEXT NOT NULL,
      special_abilities_json TEXT NOT NULL,
      habitat_json TEXT NOT NULL,
      diet_and_behavior_json TEXT NOT NULL,
      conservation_json TEXT NOT NULL,
      amazing_facts_json TEXT NOT NULL DEFAULT '[]',
      media_json TEXT NOT NULL DEFAULT '[]',
      external_ids_json TEXT NOT NULL DEFAULT '{}',
      references_json TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS evolution_epochs (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      sort_order INTEGER NOT NULL DEFAULT 0,
      era TEXT NOT NULL,
      time_ago TEXT NOT NULL,
      title TEXT NOT NULL,
      domain TEXT NOT NULL,
      summary TEXT NOT NULL,
      milestone TEXT NOT NULL,
      key_evidence TEXT NOT NULL,
      atmosphere_state TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS evolution_eras (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      era_number INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      time_span TEXT NOT NULL DEFAULT '',
      chapter_range TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL DEFAULT '',
      hero_image TEXT NOT NULL DEFAULT '',
      hero_image_credit TEXT NOT NULL DEFAULT '',
      hero_image_type TEXT NOT NULL DEFAULT 'scientific-photo' CHECK (hero_image_type IN ('scientific-photo', 'educational-illustration')),
      hero_image_license TEXT NOT NULL DEFAULT '',
      hero_image_source_url TEXT NOT NULL DEFAULT '',
      accent_color TEXT NOT NULL DEFAULT '#0ea5e9',
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS evolution_chapters (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      era_id TEXT NOT NULL REFERENCES evolution_eras(id) ON DELETE CASCADE,
      chapter_number INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      short_description TEXT NOT NULL DEFAULT '',
      time_period TEXT NOT NULL DEFAULT '',
      hero_image TEXT NOT NULL DEFAULT '',
      hero_image_alt TEXT NOT NULL DEFAULT '',
      hero_image_credit TEXT NOT NULL DEFAULT '',
      hero_image_source_url TEXT NOT NULL DEFAULT '',
      hero_image_license TEXT NOT NULL DEFAULT '',
      hero_image_type TEXT NOT NULL DEFAULT 'scientific-photo' CHECK (hero_image_type IN ('scientific-photo', 'educational-illustration')),
      introduction TEXT NOT NULL DEFAULT '',
      estimated_read_minutes INTEGER NOT NULL DEFAULT 5,
      timeline_json TEXT NOT NULL DEFAULT '[]',
      discoveries_json TEXT NOT NULL DEFAULT '[]',
      interesting_facts_json TEXT NOT NULL DEFAULT '[]',
      scientific_evidence TEXT NOT NULL DEFAULT '',
      evidence_category TEXT NOT NULL DEFAULT 'established' CHECK (evidence_category IN ('established', 'mixed', 'hypothesis')),
      related_chapters_json TEXT NOT NULL DEFAULT '[]',
      next_preview_hook TEXT NOT NULL DEFAULT '',
      visual_theme TEXT NOT NULL DEFAULT 'cosmic',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      view_count INTEGER NOT NULL DEFAULT 0,
      completion_count INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS chapter_content_blocks (
      id TEXT PRIMARY KEY,
      chapter_id TEXT NOT NULL REFERENCES evolution_chapters(id) ON DELETE CASCADE,
      block_type TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      payload_json TEXT NOT NULL DEFAULT '{}'
    );

    CREATE TABLE IF NOT EXISTS chapter_references (
      id TEXT PRIMARY KEY,
      chapter_id TEXT NOT NULL REFERENCES evolution_chapters(id) ON DELETE CASCADE,
      sort_order INTEGER NOT NULL DEFAULT 0,
      title TEXT NOT NULL,
      source TEXT NOT NULL,
      url TEXT NOT NULL,
      year TEXT NOT NULL DEFAULT '',
      evidence_type TEXT NOT NULL DEFAULT 'peer-reviewed'
    );

    CREATE TABLE IF NOT EXISTS chapter_quizzes (
      id TEXT PRIMARY KEY,
      chapter_id TEXT NOT NULL REFERENCES evolution_chapters(id) ON DELETE CASCADE,
      sort_order INTEGER NOT NULL DEFAULT 0,
      question TEXT NOT NULL,
      options_json TEXT NOT NULL DEFAULT '[]',
      correct_index INTEGER NOT NULL DEFAULT 0,
      explanation TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS chapter_bookmarks (
      id TEXT PRIMARY KEY,
      visitor_id TEXT NOT NULL,
      chapter_id TEXT NOT NULL REFERENCES evolution_chapters(id) ON DELETE CASCADE,
      progress_percent INTEGER NOT NULL DEFAULT 0,
      bookmarked INTEGER NOT NULL DEFAULT 0,
      completed INTEGER NOT NULL DEFAULT 0,
      last_read_at TEXT NOT NULL,
      UNIQUE(visitor_id, chapter_id)
    );

    CREATE TABLE IF NOT EXISTS atlas_items (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      item_type TEXT NOT NULL CHECK (item_type IN ('moon', 'nebula', 'black-hole', 'timeline')),
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL,
      image TEXT NOT NULL DEFAULT '',
      metadata_json TEXT NOT NULL DEFAULT '{}',
      sources_json TEXT NOT NULL DEFAULT '[]',
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_admin_sessions_admin ON admin_sessions(admin_id);
    CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires ON admin_sessions(expires_at);
    CREATE INDEX IF NOT EXISTS idx_login_attempts_ip_time ON login_attempts(ip_address, created_at);
    CREATE INDEX IF NOT EXISTS idx_login_attempts_ident_time ON login_attempts(identifier, created_at);
    CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_facts_status_cat ON facts(status, category);
    CREATE INDEX IF NOT EXISTS idx_planets_status ON planets(status);
    CREATE INDEX IF NOT EXISTS idx_galaxies_status_type ON galaxies(status, type);
    CREATE INDEX IF NOT EXISTS idx_stars_status_type ON stars(status, type);
    CREATE INDEX IF NOT EXISTS idx_missions_status_agency ON missions(status, agency);
    CREATE INDEX IF NOT EXISTS idx_species_status_cat ON species(status, category);
    CREATE INDEX IF NOT EXISTS idx_evolution_status_order ON evolution_epochs(status, sort_order);
    CREATE INDEX IF NOT EXISTS idx_evolution_eras_status_order ON evolution_eras(status, sort_order);
    CREATE INDEX IF NOT EXISTS idx_evolution_chapters_era_order ON evolution_chapters(era_id, status, sort_order);
    CREATE INDEX IF NOT EXISTS idx_evolution_chapters_num ON evolution_chapters(status, chapter_number);
    CREATE INDEX IF NOT EXISTS idx_chapter_blocks_chap_order ON chapter_content_blocks(chapter_id, sort_order);
    CREATE INDEX IF NOT EXISTS idx_chapter_refs_chap_order ON chapter_references(chapter_id, sort_order);
    CREATE INDEX IF NOT EXISTS idx_chapter_quiz_chap_order ON chapter_quizzes(chapter_id, sort_order);
    CREATE INDEX IF NOT EXISTS idx_chapter_bookmarks_visitor ON chapter_bookmarks(visitor_id, bookmarked);
    CREATE INDEX IF NOT EXISTS idx_atlas_type_status ON atlas_items(item_type, status, sort_order);
    CREATE INDEX IF NOT EXISTS idx_analytics_created ON analytics_events(created_at);
    CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON analytics_events(event_type, path);
    CREATE INDEX IF NOT EXISTS idx_analytics_event_created ON analytics_events(event_type, created_at);
    CREATE INDEX IF NOT EXISTS idx_analytics_created_visitor ON analytics_events(created_at, visitor_hash);
    CREATE INDEX IF NOT EXISTS idx_inquiries_status_created ON contact_inquiries(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_facts_status_featured ON facts(status, featured, updated_at);
    CREATE INDEX IF NOT EXISTS idx_missions_status_updated ON missions(status, updated_at);
    CREATE INDEX IF NOT EXISTS idx_media_created ON media(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_external_cache_expires ON external_api_cache(expires_at);
  `);
}
