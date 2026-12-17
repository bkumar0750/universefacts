// ─── RUNTIME API & ASSET URL HELPER ──────────────────────────────────────────
// Preserves relative `/api/...` paths when frontend & backend share an origin,
// while supporting optional `VITE_API_BASE_URL` for split static + API deploys.

const RAW_API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim().replace(/\/+$/, '') || '';

export function getApiBaseUrl(): string {
  return RAW_API_BASE;
}

export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = getApiBaseUrl();
  if (!base) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function assetUrl(path: string): string {
  if (!path || /^https?:\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }
  if (path.startsWith('/uploads/')) {
    const base = getApiBaseUrl();
    return base ? `${base}${path}` : path;
  }
  return path;
}
