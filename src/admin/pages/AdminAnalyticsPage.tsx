import React, { useEffect, useState } from 'react';
import { BarChart3, Eye, Monitor, Search, Smartphone, Tablet, Users } from 'lucide-react';
import { adminApi } from '../api/adminClient';

export const AdminAnalyticsPage: React.FC = () => {
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [data, setData] = useState<Awaited<ReturnType<typeof adminApi.getAnalytics>> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    adminApi
      .getAnalytics(range)
      .then(setData)
      .finally(() => setLoading(false));
  }, [range]);

  const maxViews = Math.max(1, ...(data?.dailySeries.map((d) => d.pageviews) || [1]));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-cyan-500" />
            <span>Traffic & Search Analytics</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Privacy-safe visitor telemetry collected from real public site navigation and search events.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-1 text-xs font-mono">
          {(['7d', '30d', '90d'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-lg font-semibold ${
                range === r ? 'bg-cyan-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {loading || !data ? (
        <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-500"><Eye className="w-4 h-4 text-cyan-500" /> Page Views</div>
              <p className="font-display text-3xl font-extrabold mt-2">{data.summary.totalPageviews.toLocaleString()}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-500"><Users className="w-4 h-4 text-emerald-500" /> Unique Daily Visitors</div>
              <p className="font-display text-3xl font-extrabold mt-2">{data.summary.uniqueVisitors.toLocaleString()}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-500"><Search className="w-4 h-4 text-violet-500" /> Global Searches</div>
              <p className="font-display text-3xl font-extrabold mt-2">{data.summary.totalSearches.toLocaleString()}</p>
            </div>
          </div>

          {/* Daily Traffic Chart */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-4">
            <h2 className="font-display font-bold text-base">Daily Traffic Trend ({range})</h2>
            {data.dailySeries.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-500">
                No visitor events recorded for this window yet. Browse the public website to generate live telemetry.
              </div>
            ) : (
              <div className="flex items-end gap-2 h-48 pt-6 overflow-x-auto mobile-touch-scroll pb-1">
                {data.dailySeries.map((day) => {
                  const pct = Math.max(8, Math.round((day.pageviews / maxViews) * 100));
                  return (
                    <div key={day.day} className="flex-1 min-w-[34px] flex flex-col items-center gap-1.5 group">
                      <span className="text-[10px] font-mono text-slate-600 dark:text-slate-300 font-semibold">{day.pageviews}</span>
                      <div
                        className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-cyan-600 to-indigo-500 transition-all"
                        style={{ height: `${pct}%` }}
                        title={`${day.day}: ${day.pageviews} views, ${day.visitors} visitors`}
                      />
                      <span className="text-[9px] font-mono text-slate-500 whitespace-nowrap">{day.day.slice(5)}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Breakdowns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-3">
              <h3 className="font-display font-bold text-sm">Most Visited Pages</h3>
              {data.topPages.length === 0 ? (
                <p className="text-xs text-slate-500 py-4">No pageview data recorded yet.</p>
              ) : (
                <div className="space-y-2 text-xs">
                  {data.topPages.map((p) => (
                    <div key={p.path} className="flex justify-between items-center gap-3 py-1.5 border-b border-slate-100 dark:border-white/5 last:border-0 min-w-0">
                      <span className="font-mono text-cyan-600 dark:text-cyan-400 truncate min-w-0">{p.path}</span>
                      <span className="font-mono font-bold shrink-0">{p.views}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-3">
              <h3 className="font-display font-bold text-sm">Top Search Queries</h3>
              {data.topSearches.length === 0 ? (
                <p className="text-xs text-slate-500 py-4">No search queries recorded yet.</p>
              ) : (
                <div className="space-y-2 text-xs">
                  {data.topSearches.map((s) => (
                    <div key={s.query} className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-white/5 last:border-0">
                      <span className="truncate">{s.query}</span>
                      <span className="font-mono font-bold">{s.count}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-3">
              <h3 className="font-display font-bold text-sm">Device Categories</h3>
              {data.deviceBreakdown.length === 0 ? (
                <p className="text-xs text-slate-500 py-4">No device telemetry recorded yet.</p>
              ) : (
                <div className="space-y-2.5 text-xs">
                  {data.deviceBreakdown.map((d) => (
                    <div key={d.device} className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-white/5 last:border-0">
                      <span className="flex items-center gap-2 capitalize">
                        {d.device === 'mobile' ? <Smartphone className="w-4 h-4 text-cyan-500" /> : d.device === 'tablet' ? <Tablet className="w-4 h-4 text-violet-500" /> : <Monitor className="w-4 h-4 text-emerald-500" />}
                        {d.device}
                      </span>
                      <span className="font-mono font-bold">{d.count}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
