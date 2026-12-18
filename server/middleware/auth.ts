import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { config } from '../config.js';
import { execute, queryOne } from '../db/database.js';

export const ADMIN_COOKIE_NAME = 'uf_admin_session';

export interface AuthenticatedAdmin {
  id: string;
  username: string;
  email: string;
  displayName: string;
  role: 'admin';
  sessionId: string;
  csrfToken: string;
}

declare global {
  namespace Express {
    interface Request {
      admin?: AuthenticatedAdmin;
    }
  }
}

export function hashSessionToken(rawToken: string): string {
  return crypto
    .createHmac('sha256', config.sessionSecret)
    .update(rawToken)
    .digest('hex');
}

export function getClientIp(req: Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function isRequestHttps(req: Request | undefined): boolean {
  if (!req) return false;
  if (req.secure) return true;
  if (config.trustProxy) {
    const proto = req.headers['x-forwarded-proto'];
    if (typeof proto === 'string') {
      return proto.split(',')[0].trim() === 'https';
    }
  }
  return false;
}

export function setAdminSessionCookie(res: Response, rawToken: string, expiresAt: Date): void {
  const isHttps = isRequestHttps(res.req);
  res.cookie(ADMIN_COOKIE_NAME, rawToken, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });
}

export function clearAdminSessionCookie(res: Response): void {
  const isHttps = isRequestHttps(res.req);
  res.clearCookie(ADMIN_COOKIE_NAME, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'lax',
    path: '/',
  });
}

function extractSessionToken(req: Request): string | null {
  const cookieToken = req.cookies?.[ADMIN_COOKIE_NAME];
  if (typeof cookieToken === 'string' && cookieToken.length > 0) {
    return cookieToken;
  }
  return null;
}

export function createStatelessSessionEnvelope(payload: {
  id: string;
  username: string;
  email: string;
  displayName: string;
  csrfToken: string;
  expiresAt: string;
}): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', config.sessionSecret).update(encoded).digest('hex');
  return `sv1.${encoded}.${sig}`;
}

function verifyStatelessSessionEnvelope(rawToken: string): {
  id: string;
  username: string;
  email: string;
  displayName: string;
  csrfToken: string;
  expiresAt: string;
} | null {
  if (!rawToken.startsWith('sv1.')) return null;
  const parts = rawToken.split('.');
  if (parts.length !== 3) return null;
  const [, encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', config.sessionSecret).update(encoded).digest('hex');
  if (sig.length !== expectedSig.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig, 'utf8'), Buffer.from(expectedSig, 'utf8'))) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      id: string;
      username: string;
      email: string;
      displayName: string;
      csrfToken: string;
      expiresAt: string;
    };
    if (!parsed?.id || !parsed?.username || !parsed?.csrfToken || !parsed?.expiresAt) return null;
    if (new Date(parsed.expiresAt).getTime() <= Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const rawToken = extractSessionToken(req);
  if (!rawToken) {
    res.status(401).json({ error: 'Authentication required', code: 'UNAUTHORIZED' });
    return;
  }

  const sessionId = hashSessionToken(rawToken);
  const row = queryOne<{
    session_id: string;
    csrf_token: string;
    expires_at: string;
    last_active_at: string;
    revoked_at: string | null;
    admin_id: string;
    username: string;
    email: string;
    display_name: string;
    role: string;
    is_active: number;
  }>(
    `SELECT s.id AS session_id, s.csrf_token, s.expires_at, s.last_active_at, s.revoked_at,
            a.id AS admin_id, a.username, a.email, a.display_name, a.role, a.is_active
     FROM admin_sessions s
     JOIN admins a ON a.id = s.admin_id
     WHERE s.id = ?`,
    [sessionId],
  );

  if (row?.revoked_at) {
    clearAdminSessionCookie(res);
    res.status(401).json({ error: 'Invalid or expired session', code: 'SESSION_INVALID' });
    return;
  }

  if (!row) {
    if (config.isVercel && config.hasConfiguredSessionSecret) {
      const envPayload = verifyStatelessSessionEnvelope(rawToken);
      if (envPayload) {
        req.admin = {
          id: envPayload.id,
          username: envPayload.username,
          email: envPayload.email,
          displayName: envPayload.displayName,
          role: 'admin',
          sessionId,
          csrfToken: envPayload.csrfToken,
        };
        next();
        return;
      }
    }
    clearAdminSessionCookie(res);
    res.status(401).json({ error: 'Invalid or expired session', code: 'SESSION_INVALID' });
    return;
  }

  const now = Date.now();
  if (new Date(row.expires_at).getTime() <= now) {
    execute('UPDATE admin_sessions SET revoked_at = ? WHERE id = ?', [new Date(now).toISOString(), sessionId]);
    clearAdminSessionCookie(res);
    res.status(401).json({ error: 'Session expired. Please sign in again.', code: 'SESSION_EXPIRED' });
    return;
  }

  if (row.role !== 'admin' || row.is_active !== 1) {
    res.status(403).json({ error: 'Administrator privileges required', code: 'FORBIDDEN' });
    return;
  }

  // Throttle session activity updates to once per 60 seconds
  if (now - new Date(row.last_active_at).getTime() > 60_000) {
    execute('UPDATE admin_sessions SET last_active_at = ? WHERE id = ?', [new Date(now).toISOString(), sessionId]);
  }

  req.admin = {
    id: row.admin_id,
    username: row.username,
    email: row.email,
    displayName: row.display_name,
    role: 'admin',
    sessionId: row.session_id,
    csrfToken: row.csrf_token,
  };

  next();
}

export function requireCsrf(req: Request, res: Response, next: NextFunction): void {
  const safeMethods = ['GET', 'HEAD', 'OPTIONS'];
  if (safeMethods.includes(req.method.toUpperCase())) {
    next();
    return;
  }

  const admin = req.admin;
  if (!admin) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  const headerToken = req.get('X-CSRF-Token');
  if (!headerToken || headerToken.length !== admin.csrfToken.length) {
    res.status(403).json({ error: 'Invalid or missing CSRF token', code: 'CSRF_INVALID' });
    return;
  }

  const a = Buffer.from(headerToken, 'utf8');
  const b = Buffer.from(admin.csrfToken, 'utf8');
  if (!crypto.timingSafeEqual(a, b)) {
    res.status(403).json({ error: 'Invalid CSRF token', code: 'CSRF_INVALID' });
    return;
  }

  next();
}

export function logAdminAudit(
  admin: Pick<AuthenticatedAdmin, 'id' | 'username'> | null,
  action: string,
  entityType: string,
  entityId: string | null,
  summary: string,
  ipAddress: string,
): void {
  execute(
    `INSERT INTO audit_logs (id, admin_id, admin_username, action, entity_type, entity_id, summary, ip_address, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      crypto.randomUUID(),
      admin?.id ?? null,
      admin?.username ?? 'system',
      action,
      entityType,
      entityId,
      summary,
      ipAddress,
      new Date().toISOString(),
    ],
  );
}
