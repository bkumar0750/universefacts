import { rateLimit } from 'express-rate-limit';
import { queryOne } from '../db/database.js';

export const publicApiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 240,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many requests. Please slow down and try again shortly.' },
});

export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many inquiries submitted. Please wait 15 minutes before sending another.' },
});

export const loginIpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many login requests from this network. Try again in 15 minutes.' },
});

const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;

export function checkLoginLockout(identifier: string, ipAddress: string): { locked: boolean; retryAfterSeconds: number } {
  const cutoffIso = new Date(Date.now() - LOCKOUT_WINDOW_MS).toISOString();

  const row = queryOne<{ fail_count: number; latest_fail: string | null }>(
    `SELECT COUNT(*) AS fail_count, MAX(created_at) AS latest_fail
     FROM login_attempts
     WHERE success = 0
       AND created_at >= ?
       AND (ip_address = ? OR LOWER(identifier) = LOWER(?))`,
    [cutoffIso, ipAddress, identifier],
  );

  const count = Number(row?.fail_count || 0);
  if (count >= MAX_FAILED_ATTEMPTS && row?.latest_fail) {
    const unlockAt = new Date(row.latest_fail).getTime() + LOCKOUT_WINDOW_MS;
    const remainingMs = Math.max(0, unlockAt - Date.now());
    if (remainingMs > 0) {
      return {
        locked: true,
        retryAfterSeconds: Math.ceil(remainingMs / 1000),
      };
    }
  }

  return { locked: false, retryAfterSeconds: 0 };
}
