import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Edit3, ExternalLink, Globe, Plus, Search, Sparkles, Trash2, X } from 'lucide-react';
import { adminApi } from '../api/adminClient';
import { ConfirmDialog, StatusBadge, useAdminToast } from '../components/AdminUI';

interface FactItem {
  id: string;
  fact: string;
  category: string;
  source: { name: string; url: string; articleTitle?: string };
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  updatedAt: string;
}

const EMPTY_FORM = {
  fact: '',
  category: 'Planets',
  sourceName: 'NASA',
  sourceUrl: 'https://science.nasa.gov/',
  articleTitle: '',
  status: 'published' as 'draft' | 'published' | 'archived',
  featured: false,
};

export const AdminFactsPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const [facts, setFacts] = useState<FactItem[]>([]);
  const [categories, setCategories] = useState<string[]>(['Planets', 'Stars', 'Galaxies', 'ISRO & Missions', 'Earth & Moon', 'Universe']);
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState(initialCategory || 'All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState<{ id: string } | { bulk: true } | null>(null);

  const loadFacts = useCallback(() => {
    setLoading(true);
    adminApi
      .getFacts({ status: statusFilter, category: categoryFilter, q: search, page, limit: 15 })
      .then((res) => {
        setFacts(res.facts);
        setTotalPages(res.pagination.totalPages);
        setTotal(res.pagination.total);
        setSelectedIds([]);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [statusFilter, categoryFilter, search, page, notify]);

  useEffect(() => {
    const t = setTimeout(loadFacts, 180);
    return () => clearTimeout(t);
  }, [loadFacts]);

  useEffect(() => {
    adminApi
      .getCategories()
      .then((res) => {
        if (res.categories.length > 0) {
          setCategories(res.categories.map((c: any) => c.name));
        }
      })
      .catch(() => {});
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (item: FactItem) => {
    setEditingId(item.id);
    setForm({
      fact: item.fact,
      category: item.category,
      sourceName: item.source.name,
      sourceUrl: item.source.url,
      articleTitle: item.source.articleTitle || '',
      status: item.status,
      featured: item.featured,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.fact.trim().length < 10) {
      notify('Fact description must be at least 10 characters.', 'error');
      return;
    }
    setSaving(true);
    try {
      if (editingId) {
        await adminApi.updateFact(editingId, form);
        notify('Astronomy fact updated.', 'success');
      } else {
        await adminApi.createFact(form);
        notify('New astronomy fact created.', 'success');
      }
      setModalOpen(false);
      loadFacts();
    } catch (err: any) {
      notify(err.message || 'Failed to save fact', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleBulkAction = async (action: 'publish' | 'draft' | 'archive' | 'delete') => {
    if (selectedIds.length === 0) return;
    if (action === 'delete') {
      setConfirmDelete({ bulk: true });
      return;
    }
    try {
      await adminApi.bulkFacts(selectedIds, action);
      notify(`Updated ${selectedIds.length} fact(s).`, 'success');
      loadFacts();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  const executeDelete = async () => {
    if (!confirmDelete) return;
    try {
      if ('bulk' in confirmDelete) {
        await adminApi.bulkFacts(selectedIds, 'delete');
        notify(`Deleted ${selectedIds.length} fact(s).`, 'success');
      } else {
        await adminApi.deleteFact(confirmDelete.id);
        notify('Fact deleted.', 'success');
      }
      setConfirmDelete(null);
      loadFacts();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  const toggleAll = () => {
    if (selectedIds.length === facts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(facts.map((f) => f.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500" />
            <span>Astronomy Facts</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Publish verified space facts directly to the public Explore & Random Fact explorer ({total} total).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/planets"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs font-semibold"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-500" />
            <span>Planets &amp; Earth</span>
          </Link>
          <Link
            to="/earth"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold"
          >
            <span>View /earth</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Add Astronomy Fact</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search facts or scientific sources…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-cyan-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setPage(1);
          }}
          className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
          aria-label="Filter by category"
        >
          <option value="All">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
          aria-label="Filter by status"
        >
          <option value="all">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {/* Bulk Toolbar */}
      {selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs">
          <span className="font-mono font-bold text-cyan-700 dark:text-cyan-300">
            {selectedIds.length} selected
          </span>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => handleBulkAction('publish')} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold">
              Publish
            </button>
            <button onClick={() => handleBulkAction('draft')} className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-semibold">
              Set Draft
            </button>
            <button onClick={() => handleBulkAction('archive')} className="px-3 py-1.5 rounded-lg bg-slate-600 text-white font-semibold">
              Archive
            </button>
            <button onClick={() => handleBulkAction('delete')} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-semibold">
              Delete Selected
            </button>
          </div>
        </div>
      )}

      {/* Facts List */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden">
        {/* Mobile Card View (< md) */}
        <div className="md:hidden divide-y divide-slate-100 dark:divide-white/5 text-xs">
          {loading ? (
            <div className="p-8 text-center text-slate-500">Loading astronomy facts…</div>
          ) : facts.length === 0 ? (
            <div className="p-8 text-center text-slate-500">No facts found. Click "Add Astronomy Fact" to publish one.</div>
          ) : (
            facts.map((item) => {
              const checked = selectedIds.includes(item.id);
              return (
                <div key={item.id} className="p-4 space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setSelectedIds((prev) =>
                          checked ? prev.filter((x) => x !== item.id) : [...prev, item.id],
                        )
                      }
                      className="mt-1 w-4 h-4 shrink-0"
                      aria-label={`Select fact ${item.id}`}
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          {item.category}
                        </span>
                        <StatusBadge status={item.status} />
                      </div>
                      <p className="text-slate-900 dark:text-slate-100 leading-relaxed">{item.fact}</p>
                      {item.featured && (
                        <span className="inline-block text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400">
                          ★ FEATURED
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pl-6 pt-1">
                    <a
                      href={item.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400 hover:underline"
                    >
                      {item.source.name}
                    </a>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                        title="Edit fact"
                        aria-label="Edit fact"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete({ id: item.id })}
                        className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg bg-rose-500/10 text-rose-500"
                        title="Delete fact"
                        aria-label="Delete fact"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Desktop Table View (md+) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-white/10 text-[11px] font-mono uppercase text-slate-500">
              <tr>
                <th className="p-3.5 w-10">
                  <button
                    type="button"
                    onClick={toggleAll}
                    className={`w-4 h-4 rounded border flex items-center justify-center ${
                      facts.length > 0 && selectedIds.length === facts.length
                        ? 'bg-cyan-500 border-cyan-500 text-white'
                        : 'border-slate-400'
                    }`}
                    aria-label="Select all facts on page"
                  >
                    {facts.length > 0 && selectedIds.length === facts.length && <Check className="w-3 h-3" />}
                  </button>
                </th>
                <th className="p-3.5">Fact Statement</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Source</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    Loading astronomy facts…
                  </td>
                </tr>
              ) : facts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    No facts found. Click "Add Astronomy Fact" to publish one.
                  </td>
                </tr>
              ) : (
                facts.map((item) => {
                  const checked = selectedIds.includes(item.id);
                  return (
                    <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-white/5">
                      <td className="p-3.5">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setSelectedIds((prev) =>
                              checked ? prev.filter((x) => x !== item.id) : [...prev, item.id],
                            )
                          }
                          aria-label={`Select fact ${item.id}`}
                        />
                      </td>
                      <td className="p-3.5 max-w-md">
                        <p className="text-slate-900 dark:text-slate-100 leading-relaxed line-clamp-2">{item.fact}</p>
                        {item.featured && (
                          <span className="inline-block mt-1 text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400">
                            ★ FEATURED
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 font-mono text-[11px]">{item.category}</td>
                      <td className="p-3.5 font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                        <a href={item.source.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {item.source.name}
                        </a>
                      </td>
                      <td className="p-3.5">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="p-3.5 text-right space-x-1 whitespace-nowrap">
                        <button
                          onClick={() => openEdit(item)}
                          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300"
                          title="Edit fact"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setConfirmDelete({ id: item.id })}
                          className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
                          title="Delete fact"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 dark:border-white/10 text-xs font-mono">
            <span className="text-slate-500">
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1 rounded-lg border border-slate-200 dark:border-white/10 disabled:opacity-40"
              >
                Prev
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1 rounded-lg border border-slate-200 dark:border-white/10 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {editingId ? 'Edit Astronomy Fact' : 'Create Astronomy Fact'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Scientific Fact Statement *</label>
              <textarea
                rows={4}
                required
                value={form.fact}
                onChange={(e) => setForm({ ...form, fact: e.target.value })}
                placeholder="Enter verified astronomy fact…"
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Category *</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Publish Status *</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as any })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Scientific Source Name *</label>
                <input
                  required
                  value={form.sourceName}
                  onChange={(e) => setForm({ ...form, sourceName: e.target.value })}
                  placeholder="NASA / ESA / ISRO"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Source Reference URL *</label>
                <input
                  required
                  type="url"
                  value={form.sourceUrl}
                  onChange={(e) => setForm({ ...form, sourceUrl: e.target.value })}
                  placeholder="https://science.nasa.gov/..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              <span>Feature this fact on the public Homepage & Explore highlights</span>
            </label>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white disabled:opacity-60"
              >
                {saving ? 'Saving…' : editingId ? 'Save Changes' : 'Create Fact'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title="Delete Astronomy Fact(s)"
        description="This permanently removes the selected astronomy fact(s) from the database. Consider archiving instead if you may need them later."
        onConfirm={executeDelete}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
};
