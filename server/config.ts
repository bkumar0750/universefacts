import dotenv from 'dotenv';
import crypto from 'node:crypto';
import os from 'node:os';
import path from 'node:path';

dotenv.config();

const isProd = process.env.NODE_ENV === 'production';
const isVercel = Boolean(process.env.VERCEL);

let ephemeralSessionSecret: string | null = null;
function resolveSessionSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 32 && !envSecret.startsWith('CHANGE_ME')) {
    return envSecret;
  }
  if (isProd) {
    console.warn('[SECURITY WARNING] SESSION_SECRET is missing or weak in production. Using ephemeral secret; sessions will reset on restart.');
  }
  if (!ephemeralSessionSecret) {
    ephemeralSessionSecret = crypto.randomBytes(48).toString('hex');
  }
  return ephemeralSessionSecret;
}

const defaultAllowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3001',
  'http://127.0.0.1:3001',
  'https://www.universefacts.space',
  'https://universefacts.space',
];

function parseTrustProxy(raw: string | undefined): boolean | number {
  if (raw === undefined) {
    return isVercel ? 1 : false;
  }
  if (raw === 'false' || raw === '0') return false;
  if (raw === 'true') return 1;
  const num = Number(raw);
  return Number.isInteger(num) && num >= 0 ? num : false;
}

const defaultDbPath = isVercel
  ? path.join(os.tmpdir(), 'universefacts', 'universefacts.db')
  : './data/universefacts.db';
const defaultUploadDir = isVercel
  ? path.join(os.tmpdir(), 'universefacts', 'uploads')
  : './uploads';

export const config = {
  port: Number(process.env.PORT || 3001),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd,
  isVercel,
  databasePath: path.resolve(process.cwd(), process.env.DATABASE_PATH || defaultDbPath),
  uploadDir: path.resolve(process.cwd(), process.env.UPLOAD_DIR || defaultUploadDir),
  nasaApiKey: process.env.NASA_API_KEY?.trim() || process.env.VITE_NASA_API_KEY?.trim() || 'DEMO_KEY',
  adminUsername: (process.env.ADMIN_USERNAME?.trim() || 'universefactcontrol').toLowerCase(),
  adminEmail: (process.env.ADMIN_EMAIL?.trim() || 'imbhuvi@gmail.com').toLowerCase(),
  adminInitialPassword: process.env.ADMIN_INITIAL_PASSWORD || '',
  sessionSecret: resolveSessionSecret(),
  hasConfiguredSessionSecret: Boolean(
    process.env.SESSION_SECRET?.trim() &&
      process.env.SESSION_SECRET.trim().length >= 32 &&
      !process.env.SESSION_SECRET.trim().startsWith('CHANGE_ME'),
  ),
  sessionTtlMs: 8 * 60 * 60 * 1000, // 8 hours
  allowedOrigins: Array.from(
    new Set([
      ...defaultAllowedOrigins,
      ...(process.env.ALLOWED_ORIGINS || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    ]),
  ),
  trustProxy: parseTrustProxy(process.env.TRUST_PROXY),
};
