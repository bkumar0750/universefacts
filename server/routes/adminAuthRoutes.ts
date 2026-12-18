import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { z } from 'zod';
import { config } from '../config.js';
import { execute, queryOne } from '../db/database.js';
import { ensureAdminProvisionedFromEnv } from '../db/seed.js';
import {
  clearAdminSessionCookie,
  createStatelessSessionEnvelope,
  getClientIp,
  hashSessionToken,
  logAdminAudit,
  requireAdmin,
  requireCsrf,
  setAdminSessionCookie,
} from '../middleware/auth.js';
import { checkLoginLockout, loginIpLimiter, profileSecurityLimiter } from '../middleware/rateLimit.js';

export const adminAuthRouter = Router();

adminAuthRouter.use((_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, private');
  next();
});

const loginSchema = z.object({
  identifier: z.string().trim().min(2, 'Username or email is required').max(150),
  password: z.string().min(1, 'Password is required').max(200),
});

const profileUpdateSchema = z.object({
  displayName: z.string().trim().min(2).max(80).optional(),
  email: z.string().trim().email().max(150).optional(),
  currentPassword: z.string().min(1).max(200).optional(),
  newPassword: z
    .string()
    .min(10, 'New password must be at least 10 characters long')
    .max(200)
    .optional(),
});

function recordLoginAttempt(identifier: string, ip: string, success: boolean, reason: string | null, userAgent: string) {
  execute(
    `INSERT INTO login_attempts (id, identifier, ip_address, success, failure_reason, user_agent, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [crypto.randomUUID(), identifier.slice(0, 150), ip, success ? 1 : 0, reason, userAgent.slice(0, 250), new Date().toISOString()],
  );
}

adminAuthRouter.post('/login', loginIpLimiter, async (req, res, next) => {
  try {
    const parsed = loginSchema.parse(req.body);
    const identifier = parsed.identifier.toLowerCase();
    const ip = getClientIp(req);
    const ua = req.get('user-agent') || 'unknown';

    const lockout = checkLoginLockout(identifier, ip);
    if (lockout.locked) {
      res.setHeader('Retry-After', String(lockout.retryAfterSeconds));
      res.status(429).json({
        error: `Too many failed login attempts. Try again in ${Math.ceil(lockout.retryAfterSeconds / 60)} minute(s).`,
        code: 'RATE_LIMITED',
        retryAfterSeconds: lockout.retryAfterSeconds,
      });
      return;
    }

    await ensureAdminProvisionedFromEnv();
    const adminCount = queryOne<{ cnt: number }>('SELECT COUNT(*) as cnt FROM admins')?.cnt ?? 0;
    if (adminCount === 0) {
      res.status(503).json({
        error:
          'Administrator account is not provisioned yet. Set ADMIN_INITIAL_PASSWORD (min 10 chars) in .env and restart the server (or run npm run admin:setup).',
        code: 'ADMIN_NOT_PROVISIONED',
      });
      return;
    }

    const admin = queryOne<{
      id: string;
      username: string;
      email: string;
      display_name: string;
      role: string;
      password_hash: string;
      is_active: number;
    }>(
      `SELECT id, username, email, display_name, role, password_hash, is_active
       FROM admins
       WHERE LOWER(username) = ? OR LOWER(email) = ?
       LIMIT 1`,
      [identifier, identifier],
    );

    if (!admin) {
      // Constant-time mitigation against user enumeration
      await bcrypt.hash(parsed.password, 10);
      recordLoginAttempt(identifier, ip, false, 'unknown_account', ua);
      res.status(401).json({ error: 'Invalid administrator credentials.', code: 'INVALID_CREDENTIALS' });
      return;
    }

    if (admin.is_active !== 1 || admin.role !== 'admin') {
      recordLoginAttempt(identifier, ip, false, 'account_disabled_or_forbidden', ua);
      res.status(403).json({ error: 'Administrator access is disabled for this account.', code: 'FORBIDDEN' });
      return;
    }

    const passwordMatches = await bcrypt.compare(parsed.password, admin.password_hash);
    if (!passwordMatches) {
      recordLoginAttempt(identifier, ip, false, 'wrong_password', ua);
      res.status(401).json({ error: 'Invalid administrator credentials.', code: 'INVALID_CREDENTIALS' });
      return;
    }

    // Create secure session (with HMAC envelope support for cross-lambda Vercel serverless)
    const now = new Date();
    const expiresAt = new Date(now.getTime() + config.sessionTtlMs);
    const csrfToken = crypto.randomBytes(32).toString('hex');
    const rawToken =
      config.isVercel && config.hasConfiguredSessionSecret
        ? createStatelessSessionEnvelope({
            id: admin.id,
            username: admin.username,
            email: admin.email,
            displayName: admin.display_name,
            csrfToken,
            expiresAt: expiresAt.toISOString(),
          })
        : crypto.randomBytes(32).toString('hex');
    const sessionId = hashSessionToken(rawToken);

    execute(
      `INSERT INTO admin_sessions (id, admin_id, csrf_token, ip_address, user_agent, expires_at, created_at, last_active_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [sessionId, admin.id, csrfToken, ip, ua.slice(0, 250), expiresAt.toISOString(), now.toISOString(), now.toISOString()],
    );

    execute('UPDATE admins SET last_login_at = ?, updated_at = ? WHERE id = ?', [
      now.toISOString(),
      now.toISOString(),
      admin.id,
    ]);

    recordLoginAttempt(identifier, ip, true, null, ua);
    logAdminAudit(
      { id: admin.id, username: admin.username },
      'ADMIN_LOGIN',
      'session',
      sessionId.slice(0, 12),
      `Administrator ${admin.username} signed in`,
      ip,
    );

    setAdminSessionCookie(res, rawToken, expiresAt);

    res.json({
      admin: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
        displayName: admin.display_name,
        role: 'admin',
      },
      csrfToken,
      expiresAt: expiresAt.toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

adminAuthRouter.get('/me', requireAdmin, (req, res) => {
  const admin = req.admin!;
  const row = queryOne<{ last_login_at: string | null; created_at: string }>(
    'SELECT last_login_at, created_at FROM admins WHERE id = ?',
    [admin.id],
  );

  res.json({
    admin: {
      id: admin.id,
      username: admin.username,
      email: admin.email,
      displayName: admin.displayName,
      role: admin.role,
      lastLoginAt: row?.last_login_at ?? null,
      createdAt: row?.created_at ?? null,
    },
    csrfToken: admin.csrfToken,
  });
});

adminAuthRouter.post('/logout', requireAdmin, requireCsrf, (req, res) => {
  const admin = req.admin!;
  const ip = getClientIp(req);

  execute('UPDATE admin_sessions SET revoked_at = ? WHERE id = ?', [new Date().toISOString(), admin.sessionId]);
  logAdminAudit(admin, 'ADMIN_LOGOUT', 'session', admin.sessionId.slice(0, 12), 'Administrator signed out', ip);
  clearAdminSessionCookie(res);

  res.json({ ok: true });
});

adminAuthRouter.put('/profile', profileSecurityLimiter, requireAdmin, requireCsrf, async (req, res, next) => {
  try {
    const admin = req.admin!;
    const ip = getClientIp(req);
    const body = profileUpdateSchema.parse(req.body);
    const now = new Date().toISOString();

    const current = queryOne<{
      id: string;
      username: string;
      email: string;
      display_name: string;
      password_hash: string;
    }>('SELECT id, username, email, display_name, password_hash FROM admins WHERE id = ?', [admin.id]);

    if (!current) {
      res.status(404).json({ error: 'Administrator account not found' });
      return;
    }

    let nextPasswordHash = current.password_hash;
    if (body.newPassword) {
      if (!body.currentPassword) {
        res.status(400).json({ error: 'Current password is required to set a new password.' });
        return;
      }
      const valid = await bcrypt.compare(body.currentPassword, current.password_hash);
      if (!valid) {
        res.status(401).json({ error: 'Current password is incorrect.' });
        return;
      }
      nextPasswordHash = await bcrypt.hash(body.newPassword, 12);
    }

    const nextDisplayName = body.displayName ?? current.display_name;
    const nextEmail = body.email ? body.email.toLowerCase() : current.email;

    execute(
      `UPDATE admins SET display_name = ?, email = ?, password_hash = ?, updated_at = ? WHERE id = ?`,
      [nextDisplayName, nextEmail, nextPasswordHash, now, admin.id],
    );

    if (body.newPassword) {
      // Revoke all other active sessions for this admin when password changes
      execute(
        `UPDATE admin_sessions SET revoked_at = ? WHERE admin_id = ? AND id != ? AND revoked_at IS NULL`,
        [now, admin.id, admin.sessionId],
      );
    }

    logAdminAudit(
      admin,
      body.newPassword ? 'UPDATE_PASSWORD' : 'UPDATE_PROFILE',
      'admin',
      admin.id,
      `Updated profile for ${admin.username}${body.newPassword ? ' (including password)' : ''}`,
      ip,
    );

    res.json({
      admin: {
        id: admin.id,
        username: current.username,
        email: nextEmail,
        displayName: nextDisplayName,
        role: 'admin',
      },
    });
  } catch (err) {
    next(err);
  }
});
