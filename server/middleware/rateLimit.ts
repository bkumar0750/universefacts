import type { Request, Response } from 'express';
import { rateLimit, type Options } from 'express-rate-limit';
import { queryOne } from '../db/database.js';

function createTieredLimiter(
  windowMs: number,
  max: number,
  errorMessage: string,
  extra?: Partial<Options>,
) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler(req: Request, res: Response) {
      const rateInfo = (req as Request & { rateLimit?: { resetTime?: Date } }).rateLimit;
      const retryAfterSeconds = rateInfo?.resetTime
        ? Math.max(1, Math.ceil((rateInfo.resetTime.getTime() - Date.now()) / 1000))
        : Math.ceil(windowMs / 1000);
      res.setHeader('Retry-After', String(retryAfterSeconds));
      res.status(429).json({
        error: errorMessage,
        code: 'RATE_LIMITED',
        retryAfterSeconds,
      });
    },
    ...extra,
  });
}

// Baseline public catalog reads (240 req/min/IP)
export const publicApiLimiter = createTieredLimiter(
  60 * 1000,
  240,
  'Too many requests. Please slow down and try again shortly.',
);

// Search endpoints (60 req/min/IP)
export const searchLimiter = createTieredLimiter(
  60 * 1000,
  60,
  'Search rate limit exceeded. Please wait a moment before searching again.',
);

// External NASA / Caltech / GBIF / iNaturalist proxies (45 req/min/IP)
export const upstreamProxyLimiter = createTieredLimiter(
  60 * 1000,
  45,
  'Live observatory feed rate limit reached. Please wait a minute.',
);

// Public telemetry & reading progress writes (90 req/min/IP)
export const telemetryLimiter = createTieredLimiter(
  60 * 1000,
  90,
  'Too many telemetry updates. Please try again shortly.',
);

// Public contact form (8 submissions / 15 min / IP)
export const contactLimiter = createTieredLimiter(
  15 * 60 * 1000,
  8,
  'Too many inquiries submitted. Please wait 15 minutes before sending another.',
);

// Admin login IP limiter (20 attempts / 15 min / IP)
export const loginIpLimiter = createTieredLimiter(
  15 * 60 * 1000,
  20,
  'Too many login requests from this network. Try again in 15 minutes.',
);

// Admin profile/password updates (10 attempts / 15 min / IP)
export const profileSecurityLimiter = createTieredLimiter(
  15 * 60 * 1000,
  10,
  'Too many credential update attempts. Please wait 15 minutes.',
);

// Admin CMS writes (120 mutations / min / IP)
export const adminMutationLimiter = createTieredLimiter(
  60 * 1000,
  120,
  'Too many administrative changes in a short window. Please slow down.',
  {
    skip: (req) => ['GET', 'HEAD', 'OPTIONS'].includes(req.method.toUpperCase()),
  },
);

// Admin media uploads (20 uploads / 15 min / IP)
export const uploadLimiter = createTieredLimiter(
  15 * 60 * 1000,
  20,
  'Too many file uploads. Please wait before uploading more media.',
);

const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS_PER_PAIR = 5;
const MAX_FAILED_ATTEMPTS_PER_IP = 5;
const MAX_FAILED_ATTEMPTS_PER_ACCOUNT = 10;

export function checkLoginLockout(identifier: string, ipAddress: string): { locked: boolean; retryAfterSeconds: number } {
  const cutoffIso = new Date(Date.now() - LOCKOUT_WINDOW_MS).toISOString();

  // 1. Strict per-(IP + identifier) threshold (5 failures in 15m)
  const pairRow = queryOne<{ fail_count: number; latest_fail: string | null }>(
    `SELECT COUNT(*) AS fail_count, MAX(created_at) AS latest_fail
     FROM login_attempts
     WHERE success = 0
       AND created_at >= ?
       AND ip_address = ?
       AND LOWER(identifier) = LOWER(?)`,
    [cutoffIso, ipAddress, identifier],
  );

  // 2. Per-IP threshold across all accounts (12 failures in 15m)
  const ipRow = queryOne<{ fail_count: number; latest_fail: string | null }>(
    `SELECT COUNT(*) AS fail_count, MAX(created_at) AS latest_fail
     FROM login_attempts
     WHERE success = 0
       AND created_at >= ?
       AND ip_address = ?`,
    [cutoffIso, ipAddress],
  );

  // 3. Distributed brute-force protection per account identifier (10 failures in 15m)
  const accountRow = queryOne<{ fail_count: number; latest_fail: string | null }>(
    `SELECT COUNT(*) AS fail_count, MAX(created_at) AS latest_fail
     FROM login_attempts
     WHERE success = 0
       AND created_at >= ?
       AND LOWER(identifier) = LOWER(?)`,
    [cutoffIso, identifier],
  );

  const candidates = [
    { row: pairRow, max: MAX_FAILED_ATTEMPTS_PER_PAIR },
    { row: ipRow, max: MAX_FAILED_ATTEMPTS_PER_IP },
    { row: accountRow, max: MAX_FAILED_ATTEMPTS_PER_ACCOUNT },
  ];

  let maxRemainingMs = 0;
  for (const { row, max } of candidates) {
    const count = Number(row?.fail_count || 0);
    if (count >= max && row?.latest_fail) {
      const unlockAt = new Date(row.latest_fail).getTime() + LOCKOUT_WINDOW_MS;
      const remainingMs = Math.max(0, unlockAt - Date.now());
      if (remainingMs > maxRemainingMs) {
        maxRemainingMs = remainingMs;
      }
    }
  }

  if (maxRemainingMs > 0) {
    return {
      locked: true,
      retryAfterSeconds: Math.ceil(maxRemainingMs / 1000),
    };
  }

  return { locked: false, retryAfterSeconds: 0 };
}
