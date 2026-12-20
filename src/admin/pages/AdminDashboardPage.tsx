import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  BookOpen,
  CircleDot,
  Dna,
  Globe,
  History,
  Image as ImageIcon,
  Plus,
  Rocket,
  ShieldAlert,
  Sun,
} from 'lucide-react';
import { adminApi } from '../api/adminClient';
import { StatusBadge } from '../components/AdminUI';
import { GalaxySpiralIcon } from '../../components/AstronomyIcons';

export const AdminDashboardPage: React.FC = () => {
  const { t } = useTranslation(['admin']);
  const [data, setData] = useState<Awaited<ReturnType<typeof adminApi.getDashboard>> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    adminApi
      .getDashboard()
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-56 bg-slate-200 dark:bg-slate-800 rounded-xl" />
        <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
          <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-sm text-rose-600 dark:text-rose-300">
        {error || 'Unable to load dashboard metrics.'}
      </div>
    );
  }

  const totalContent =
    data.statusBreakdown.published + data.statusBreakdown.draft + data.statusBreakdown.archived;

  const collections = [
    { label: t('admin:nav.facts'), count: data.counts.facts ?? 0, path: '/admin/facts', icon: BookOpen },
    { label: t('admin:nav.planets'), count: data.counts.planets ?? 0, path: '/admin/planets', icon: Globe },
    { label: t('admin:nav.galaxies'), count: data.counts.galaxies ?? 0, path: '/admin/galaxies', icon: GalaxySpiralIcon },
    { label: t('admin:nav.stars'), count: data.counts.stars ?? 0, path: '/admin/stars', icon: Sun },
    { label: t('admin:nav.missions'), count: data.counts.missions ?? 0, path: '/admin/missions', icon: Rocket },
    { label: t('admin:nav.species'), count: (data.counts as any).species ?? 0, path: '/admin/species', icon: Dna },
    { label: t('admin:nav.evolution'), count: (data.counts as any).evolutionEpochs ?? 0, path: '/admin/evolution', icon: History },
    { label: t('admin:nav.atlas'), count: (data.counts as any).atlasItems ?? 0, path: '/admin/atlas', icon: CircleDot },
    { label: t('admin:nav.media'), count: data.counts.media ?? 0, path: '/admin/media', icon: ImageIcon },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t('admin:dashboard.title')}
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            {t('admin:dashboard.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/facts"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>New Fact</span>
          </Link>
          <Link
            to="/admin/species"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>New Species</span>
          </Link>
          <Link
            to="/admin/missions"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500/40"
          >
            <Plus className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
            <span>New Mission</span>
          </Link>
          <Link
            to="/admin/media"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500/40"
          >
            <ImageIcon className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
            <span>Upload Media</span>
          </Link>
        </div>
      </div>

      {/* Security Alert */}
      {data.security.failedLogins24h > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs">
          <div className="flex items-center gap-2.5 text-amber-800 dark:text-amber-300 min-w-0">
            <ShieldAlert className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>
              <strong>{data.security.failedLogins24h}</strong> failed login attempt(s) recorded in the last 24 hours.
            </span>
          </div>
          <Link to="/admin/profile" className="font-mono font-semibold text-amber-700 dark:text-amber-300 hover:underline shrink-0">
            Review Logs →
          </Link>
        </div>
      )}

      {/* Primary KPI Summary Strip (Grouped single surface) */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-5 divide-slate-200 dark:divide-slate-800 lg:divide-x">
        <div className="p-4 sm:p-5 border-b border-r lg:border-b-0 lg:border-r-0 border-slate-200 dark:border-slate-800">
          <span className="text-[11px] font-mono text-slate-500 uppercase">Published Records</span>
          <p className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {data.statusBreakdown.published.toLocaleString()}
          </p>
        </div>
        <div className="p-4 sm:p-5 border-b lg:border-b-0 border-slate-200 dark:border-slate-800">
          <span className="text-[11px] font-mono text-slate-500 uppercase">Draft Queue</span>
          <p className="font-display text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">
            {data.statusBreakdown.draft.toLocaleString()}
          </p>
        </div>
        <div className="p-4 sm:p-5 border-b border-r lg:border-b-0 lg:border-r-0 border-slate-200 dark:border-slate-800">
          <span className="text-[11px] font-mono text-slate-500 uppercase">30-Day Pageviews</span>
          <p className="font-display text-2xl font-bold text-sky-600 dark:text-sky-400 mt-1">
            {data.visits.thirtyDayPageviews.toLocaleString()}
          </p>
        </div>
        <div className="p-4 sm:p-5 border-b lg:border-b-0 border-slate-200 dark:border-slate-800">
          <span className="text-[11px] font-mono text-slate-500 uppercase">Today Visitors</span>
          <p className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {data.visits.todayVisitors.toLocaleString()}
          </p>
        </div>
        <div className="p-4 sm:p-5 col-span-2 lg:col-span-1">
          <span className="text-[11px] font-mono text-slate-500 uppercase">New Inquiries</span>
          <p className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {(data.counts.inquiriesNew ?? 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Collection Inventory + Publishing Health */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">Database Collections</h2>
            <Link to="/admin/content" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline">
              Unified Index →
            </Link>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {collections.map((col) => {
              const Icon = col.icon;
              return (
                <Link
                  key={col.label}
                  to={col.path}
                  className="px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-sky-600 dark:text-sky-400" strokeWidth={1.75} />
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{col.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">{col.count}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.75} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-5 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">Publishing Workflow</h2>
              <span className="text-xs font-mono text-slate-500">{totalContent} total</span>
            </div>

            <div className="space-y-3">
              {[
                { label: 'Published', value: data.statusBreakdown.published, bar: 'bg-emerald-500' },
                { label: 'Draft', value: data.statusBreakdown.draft, bar: 'bg-amber-500' },
                { label: 'Archived', value: data.statusBreakdown.archived, bar: 'bg-slate-500' },
              ].map((row) => {
                const pct = totalContent > 0 ? Math.round((row.value / totalContent) * 100) : 0;
                return (
                  <div key={row.label} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-700 dark:text-slate-300">{row.label}</span>
                      <span className="font-mono text-slate-500">
                        {row.value} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-500">Today pageviews: <strong className="font-mono text-slate-900 dark:text-white">{data.visits.todayPageviews}</strong></span>
            <Link to="/admin/analytics" className="font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline">
              Analytics →
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Content & Activity Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Recently Updated Content</h3>
          </div>
          {data.recentlyUpdated.length === 0 ? (
            <p className="p-6 text-xs text-slate-500">No content records yet.</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {data.recentlyUpdated.map((item) => (
                <div key={`${item.entityType}-${item.id}`} className="px-5 py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900 dark:text-slate-100 truncate">{item.title}</p>
                    <p className="text-[11px] font-mono text-slate-500">{item.entityType}</p>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Administrative Audit Log</h3>
            <Link to="/admin/profile" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline">
              All Logs →
            </Link>
          </div>
          {data.recentActivities.length === 0 ? (
            <p className="p-6 text-xs text-slate-500">No administrative actions recorded yet.</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {data.recentActivities.slice(0, 6).map((act) => (
                <div key={act.id} className="px-5 py-3 text-xs space-y-0.5">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="font-semibold text-sky-600 dark:text-sky-400">{act.action}</span>
                    <span className="text-slate-500">{new Date(act.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 truncate">{act.summary}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
