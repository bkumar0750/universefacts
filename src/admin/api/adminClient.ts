import { apiUrl } from '../../lib/runtime';

export class AdminApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, message: string, code = 'API_ERROR') {
    super(message);
    this.status = status;
    this.code = code;
  }
}

let csrfTokenStore: string | null = null;

export function setAdminCsrfToken(token: string | null) {
  csrfTokenStore = token;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method || 'GET').toUpperCase();
  const headers = new Headers(init.headers);

  if (!(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && csrfTokenStore) {
    headers.set('X-CSRF-Token', csrfTokenStore);
  }

  const res = await fetch(apiUrl(path), {
    ...init,
    headers,
    credentials: 'include',
  });

  const text = await res.text();
  let json: Record<string, unknown> = {};
  if (text) {
    try {
      json = JSON.parse(text) as Record<string, unknown>;
    } catch {
      json = { error: text };
    }
  }

  if (!res.ok) {
    const message = typeof json.error === 'string' ? json.error : `Request failed (${res.status})`;
    const code = typeof json.code === 'string' ? json.code : 'HTTP_ERROR';
    throw new AdminApiError(res.status, message, code);
  }

  return json as T;
}

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  displayName: string;
  role: 'admin';
  lastLoginAt?: string | null;
  createdAt?: string | null;
}

export interface AdminMediaItem {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  url: string;
  altText: string;
  caption: string;
  credit: string;
  tags: string[];
  uploadedBy?: string;
  createdAt: string;
}

export const adminApi = {
  // Auth
  login: async (identifier: string, password: string) => {
    const data = await request<{ admin: AdminUser; csrfToken: string; expiresAt: string }>(
      '/api/admin/auth/login',
      { method: 'POST', body: JSON.stringify({ identifier, password }) },
    );
    setAdminCsrfToken(data.csrfToken);
    return data;
  },
  me: async () => {
    const data = await request<{ admin: AdminUser; csrfToken: string }>('/api/admin/auth/me');
    setAdminCsrfToken(data.csrfToken);
    return data;
  },
  logout: async () => {
    try {
      await request('/api/admin/auth/logout', { method: 'POST' });
    } finally {
      setAdminCsrfToken(null);
    }
  },
  updateProfile: (payload: {
    displayName?: string;
    email?: string;
    currentPassword?: string;
    newPassword?: string;
  }) => request<{ admin: AdminUser }>('/api/admin/auth/profile', { method: 'PUT', body: JSON.stringify(payload) }),

  // Dashboard & Unified Content
  getDashboard: () => request<{
    counts: Record<string, number>;
    statusBreakdown: { published: number; draft: number; archived: number };
    visits: { todayPageviews: number; todayVisitors: number; thirtyDayPageviews: number; thirtyDayVisitors: number };
    recentlyAdded: { id: string; title: string; entityType: string; status: string; createdAt: string }[];
    recentlyUpdated: { id: string; title: string; entityType: string; status: string; updatedAt: string }[];
    recentActivities: { id: string; admin_username: string; action: string; entity_type: string; summary: string; created_at: string }[];
    security: { failedLogins24h: number };
  }>('/api/admin/dashboard'),

  getContent: (params?: { type?: string; status?: string; q?: string }) => {
    const sp = new URLSearchParams();
    if (params?.type) sp.set('type', params.type);
    if (params?.status) sp.set('status', params.status);
    if (params?.q) sp.set('q', params.q);
    return request<{
      items: { id: string; title: string; subtitle: string; entityType: string; status: string; updatedAt: string }[];
      total: number;
    }>(`/api/admin/content?${sp.toString()}`);
  },

  // Facts
  getFacts: (params?: { status?: string; category?: string; q?: string; page?: number; limit?: number }) => {
    const sp = new URLSearchParams();
    if (params?.status) sp.set('status', params.status);
    if (params?.category) sp.set('category', params.category);
    if (params?.q) sp.set('q', params.q);
    if (params?.page) sp.set('page', String(params.page));
    if (params?.limit) sp.set('limit', String(params.limit));
    return request<{
      facts: any[];
      pagination: { page: number; limit: number; total: number; totalPages: number };
    }>(`/api/admin/facts?${sp.toString()}`);
  },
  createFact: (payload: any) => request<{ fact: any }>('/api/admin/facts', { method: 'POST', body: JSON.stringify(payload) }),
  updateFact: (id: string, payload: any) => request<{ fact: any }>(`/api/admin/facts/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  bulkFacts: (ids: string[], action: 'publish' | 'draft' | 'archive' | 'delete') =>
    request<{ ok: boolean; affected: number }>('/api/admin/facts/bulk', { method: 'POST', body: JSON.stringify({ ids, action }) }),
  deleteFact: (id: string) => request<{ ok: boolean }>(`/api/admin/facts/${id}`, { method: 'DELETE' }),

  // Planets
  getPlanets: () => request<{ planets: any[] }>('/api/admin/planets'),
  createPlanet: (payload: any) => request<{ planet: any }>('/api/admin/planets', { method: 'POST', body: JSON.stringify(payload) }),
  updatePlanet: (id: string, payload: any) => request<{ planet: any }>(`/api/admin/planets/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deletePlanet: (id: string) => request<{ ok: boolean }>(`/api/admin/planets/${id}`, { method: 'DELETE' }),

  // Galaxies
  getGalaxies: () => request<{ galaxies: any[] }>('/api/admin/galaxies'),
  createGalaxy: (payload: any) => request<{ galaxy: any }>('/api/admin/galaxies', { method: 'POST', body: JSON.stringify(payload) }),
  updateGalaxy: (id: string, payload: any) => request<{ galaxy: any }>(`/api/admin/galaxies/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteGalaxy: (id: string) => request<{ ok: boolean }>(`/api/admin/galaxies/${id}`, { method: 'DELETE' }),

  // Stars
  getStars: () => request<{ stars: any[] }>('/api/admin/stars'),
  createStar: (payload: any) => request<{ star: any }>('/api/admin/stars', { method: 'POST', body: JSON.stringify(payload) }),
  updateStar: (id: string, payload: any) => request<{ star: any }>(`/api/admin/stars/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteStar: (id: string) => request<{ ok: boolean }>(`/api/admin/stars/${id}`, { method: 'DELETE' }),

  // Missions
  getMissions: () => request<{ missions: any[] }>('/api/admin/missions'),
  createMission: (payload: any) => request<{ mission: any }>('/api/admin/missions', { method: 'POST', body: JSON.stringify(payload) }),
  updateMission: (id: string, payload: any) => request<{ mission: any }>(`/api/admin/missions/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteMission: (id: string) => request<{ ok: boolean }>(`/api/admin/missions/${id}`, { method: 'DELETE' }),

  // Species Explorer
  getSpecies: () => request<{ species: any[] }>('/api/admin/species'),
  createSpecies: (payload: any) => request<{ species: any }>('/api/admin/species', { method: 'POST', body: JSON.stringify(payload) }),
  updateSpecies: (id: string, payload: any) => request<{ species: any }>(`/api/admin/species/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteSpecies: (id: string) => request<{ ok: boolean }>(`/api/admin/species/${id}`, { method: 'DELETE' }),

  // Evolution Epochs (/evolution overview)
  getEvolution: () => request<{ epochs: any[] }>('/api/admin/evolution'),
  createEvolution: (payload: any) => request<{ epoch: any }>('/api/admin/evolution', { method: 'POST', body: JSON.stringify(payload) }),
  updateEvolution: (id: string, payload: any) => request<{ epoch: any }>(`/api/admin/evolution/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteEvolution: (id: string) => request<{ ok: boolean }>(`/api/admin/evolution/${id}`, { method: 'DELETE' }),

  // Evolution of Everything (Eras, Chapters, Blocks, Quizzes, Reading Analytics)
  getEvolutionEras: () => request<{ eras: any[] }>('/api/admin/evolution/eras'),
  createEvolutionEra: (payload: any) =>
    request<{ era: any }>('/api/admin/evolution/eras', { method: 'POST', body: JSON.stringify(payload) }),
  updateEvolutionEra: (id: string, payload: any) =>
    request<{ era: any }>(`/api/admin/evolution/eras/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  reorderEvolutionEras: (orderedIds: string[]) =>
    request<{ ok: boolean }>('/api/admin/evolution/eras-reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    }),
  deleteEvolutionEra: (id: string, force = false) =>
    request<{ ok: boolean }>(`/api/admin/evolution/eras/${id}${force ? '?force=true' : ''}`, {
      method: 'DELETE',
    }),

  getEvolutionChapters: (params?: { eraId?: string; status?: string; q?: string }) => {
    const sp = new URLSearchParams();
    if (params?.eraId) sp.set('eraId', params.eraId);
    if (params?.status) sp.set('status', params.status);
    if (params?.q) sp.set('q', params.q);
    return request<{ chapters: any[] }>(`/api/admin/evolution/chapters?${sp.toString()}`);
  },
  getEvolutionChapter: (id: string) => request<{ chapter: any }>(`/api/admin/evolution/chapters/${id}`),
  createEvolutionChapter: (payload: any) =>
    request<{ chapter: any }>('/api/admin/evolution/chapters', { method: 'POST', body: JSON.stringify(payload) }),
  updateEvolutionChapter: (id: string, payload: any) =>
    request<{ chapter: any }>(`/api/admin/evolution/chapters/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  updateEvolutionChapterStatus: (id: string, status: 'draft' | 'published' | 'archived') =>
    request<{ ok: boolean; status: string }>(`/api/admin/evolution/chapters/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  reorderEvolutionChapters: (orderedIds: string[]) =>
    request<{ ok: boolean }>('/api/admin/evolution/chapters-reorder', {
      method: 'PUT',
      body: JSON.stringify({ orderedIds }),
    }),
  deleteEvolutionChapter: (id: string) =>
    request<{ ok: boolean }>(`/api/admin/evolution/chapters/${id}`, { method: 'DELETE' }),
  getEvolutionAnalytics: () =>
    request<{
      summary: {
        totalEras: number;
        totalChapters: number;
        publishedCount: number;
        draftCount: number;
        totalViews: number;
        totalCompletions: number;
        totalBookmarks: number;
      };
      chapters: {
        id: string;
        slug: string;
        chapterNumber: number;
        title: string;
        eraTitle: string;
        status: string;
        viewCount: number;
        completionCount: number;
      }[];
    }>('/api/admin/evolution/analytics'),

  // Atlas Items (Moons, Nebulae, Black Holes, Cosmic Timeline)
  getAtlas: (type?: 'moon' | 'nebula' | 'black-hole' | 'timeline') =>
    request<{ items: any[] }>(`/api/admin/atlas${type ? `?type=${encodeURIComponent(type)}` : ''}`),
  createAtlasItem: (payload: any) => request<{ item: any }>('/api/admin/atlas', { method: 'POST', body: JSON.stringify(payload) }),
  updateAtlasItem: (id: string, payload: any) => request<{ item: any }>(`/api/admin/atlas/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteAtlasItem: (id: string) => request<{ ok: boolean }>(`/api/admin/atlas/${id}`, { method: 'DELETE' }),

  // Categories
  getCategories: () => request<{ categories: any[] }>('/api/admin/categories'),
  createCategory: (payload: any) => request<{ category: any }>('/api/admin/categories', { method: 'POST', body: JSON.stringify(payload) }),
  deleteCategory: (id: string) => request<{ ok: boolean }>(`/api/admin/categories/${id}`, { method: 'DELETE' }),

  // Media
  getMedia: () => request<{ media: AdminMediaItem[] }>('/api/admin/media'),
  uploadMedia: (formData: FormData) => request<{ media: AdminMediaItem }>('/api/admin/media', { method: 'POST', body: formData }),
  updateMedia: (id: string, payload: { altText: string; caption: string; credit: string; tags: string[] }) =>
    request<{ ok: boolean }>(`/api/admin/media/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteMedia: (id: string, force = false) =>
    request<{ ok: boolean }>(`/api/admin/media/${id}${force ? '?force=true' : ''}`, { method: 'DELETE' }),

  // Analytics
  getAnalytics: (range: '7d' | '30d' | '90d' = '30d') =>
    request<{
      rangeDays: number;
      summary: { totalPageviews: number; uniqueVisitors: number; totalSearches: number };
      dailySeries: { day: string; pageviews: number; visitors: number }[];
      topPages: { path: string; views: number }[];
      popularTopics: { topic: string; count: number }[];
      topSearches: { query: string; count: number }[];
      deviceBreakdown: { device: string; count: number }[];
    }>(`/api/admin/analytics?range=${range}`),

  // Settings, Inquiries, Audit
  getSettings: () => request<{ settings: Record<string, any> }>('/api/admin/settings'),
  updateSettings: (settings: Record<string, any>) =>
    request<{ settings: Record<string, any> }>('/api/admin/settings', { method: 'PUT', body: JSON.stringify(settings) }),

  getInquiries: () => request<{ inquiries: any[] }>('/api/admin/inquiries'),
  updateInquiryStatus: (id: string, status: 'new' | 'reviewed' | 'resolved') =>
    request<{ ok: boolean }>(`/api/admin/inquiries/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),

  getAuditLogs: () => request<{ logs: any[]; loginAttempts: any[] }>('/api/admin/audit-logs'),
};
