import dotenv from 'dotenv';
import crypto from 'node:crypto';
import path from 'node:path';

dotenv.config();

const isProd = process.env.NODE_ENV === 'production';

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
  if (!raw || raw === 'false' || raw === '0') return false;
  if (raw === 'true') return 1;
  const num = Number(raw);
  return Number.isInteger(num) && num >= 0 ? num : false;
}

export const config = {
  port: Number(process.env.PORT || 3001),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd,
  databasePath: path.resolve(process.cwd(), process.env.DATABASE_PATH || './data/universefacts.db'),
  uploadDir: path.resolve(process.cwd(), process.env.UPLOAD_DIR || './uploads'),
  nasaApiKey: process.env.NASA_API_KEY?.trim() || process.env.VITE_NASA_API_KEY?.trim() || 'DEMO_KEY',
  adminUsername: (process.env.ADMIN_USERNAME?.trim() || 'universefactcontrol').toLowerCase(),
  adminEmail: (process.env.ADMIN_EMAIL?.trim() || 'imbhuvi@gmail.com').toLowerCase(),
  adminInitialPassword: process.env.ADMIN_INITIAL_PASSWORD || '',
  sessionSecret: resolveSessionSecret(),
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
