import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FolderKanban, Search } from 'lucide-react';
import { adminApi } from '../api/adminClient';
import { StatusBadge } from '../components/AdminUI';

const ROUTE_MAP: Record<string, string> = {
  fact: '/admin/facts',
  planet: '/admin/planets',
  galaxy: '/admin/galaxies',
  star: '/admin/stars',
  mission: '/admin/missions',
  species: '/admin/species',
  evolution: '/admin/evolution',
  atlas: '/admin/atlas',
};

export const AdminContentPage: React.FC = () => {
  const [items, setItems] = useState<
    { id: string; title: string; subtitle: string; entityType: string; status: string; updatedAt: string }[]
  >([]);
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      adminApi
        .getContent({ type: typeFilter, status: statusFilter, q })
        .then((res) => setItems(res.items))
        .finally(() => setLoading(false));
    }, 200);
    return () => clearTimeout(timer);
  }, [typeFilter, statusFilter, q]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-cyan-500" />
            <span>Content Management</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Unified index across all astronomy facts, planets, galaxies, stars, and missions.
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10">
          {items.length} records matched
        </span>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search across all cosmic records…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-cyan-500"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-medium"
          aria-label="Filter by content type"
        >
          <option value="all">All Types</option>
          <option value="fact">Astronomy Facts</option>
          <option value="planet">Planets</option>
          <option value="galaxy">Galaxies</option>
          <option value="star">Stars</option>
          <option value="mission">Missions</option>
          <option value="species">Species Explorer</option>
          <option value="evolution">Evolution Epochs</option>
          <option value="atlas">Moons, Nebulae & Timeline</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-medium"
          aria-label="Filter by publishing status"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {/* Mobile Cards + Desktop Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden">
        {/* Mobile Card View (< md) */}
        <div className="md:hidden divide-y divide-slate-100 dark:divide-white/5 text-xs">
          {loading ? (
            <div className="p-8 text-center text-slate-500">Loading content index…</div>
          ) : items.length === 0 ? (
            <div className="p-8 text-center text-slate-500">No content records match your filters.</div>
          ) : (
            items.map((item) => (
              <div key={`${item.entityType}-${item.id}`} className="p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-mono uppercase text-[10px] font-bold text-cyan-600 dark:text-cyan-400">
                      {item.entityType}
                    </span>
                    <p className="font-semibold text-slate-900 dark:text-white mt-0.5 break-words">{item.title}</p>
                    <p className="text-[11px] text-slate-500 break-words">{item.subtitle}</p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
                <div className="flex items-center justify-between pt-1 text-[11px]">
                  <span className="font-mono text-slate-500">
                    Updated {new Date(item.updatedAt).toLocaleDateString()}
                  </span>
                  <Link
                    to={ROUTE_MAP[item.entityType] || '/admin/dashboard'}
                    className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-400 font-semibold py-1"
                  >
                    <span>Open Editor</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table View (md+) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-white/10 text-[11px] font-mono uppercase text-slate-500">
              <tr>
                <th className="p-3.5">Title</th>
                <th className="p-3.5">Type</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Updated</th>
                <th className="p-3.5 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Loading content index…
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    No content records match your filters.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={`${item.entityType}-${item.id}`} className="hover:bg-slate-50 dark:hover:bg-white/5">
                    <td className="p-3.5">
                      <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                      <p className="text-[11px] text-slate-500">{item.subtitle}</p>
                    </td>
                    <td className="p-3.5 font-mono uppercase text-[11px] text-cyan-600 dark:text-cyan-400">
                      {item.entityType}
                    </td>
                    <td className="p-3.5">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="p-3.5 font-mono text-[11px] text-slate-500">
                      {new Date(item.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="p-3.5 text-right">
                      <Link
                        to={ROUTE_MAP[item.entityType] || '/admin/dashboard'}
                        className="inline-flex items-center gap-1 text-cyan-600 dark:text-cyan-400 font-semibold hover:underline"
                      >
                        <span>Open Editor</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
