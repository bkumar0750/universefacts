import React, { useCallback, useEffect, useState } from 'react';
import { Clock, Dna, Edit3, ExternalLink, Image as ImageIcon, Plus, Trash2, X } from 'lucide-react';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { ConfirmDialog, MediaPickerModal, StatusBadge, useAdminToast } from '../components/AdminUI';

const DOMAINS = ['Cosmic', 'Prebiotic', 'Microbial', 'Multicellular', 'Hominin'] as const;

const EMPTY_EPOCH = {
  sortOrder: 1,
  era: '',
  timeAgo: '',
  title: '',
  domain: 'Cosmic' as (typeof DOMAINS)[number],
  summary: '',
  milestone: '',
  keyEvidence: '',
  atmosphereState: '',
  status: 'published' as 'draft' | 'published' | 'archived',
};

export const AdminEvolutionPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [epochs, setEpochs] = useState<any[]>([]);
  const [media, setMedia] = useState<AdminMediaItem[]>([]);
  const [infographicUrl, setInfographicUrl] = useState('/images/diversity-of-life-evolution.jpg');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_EPOCH);
  const [saving, setSaving] = useState(false);
  const [savingPlate, setSavingPlate] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadData = useCallback(() => {
    setLoading(true);
    Promise.all([adminApi.getEvolution(), adminApi.getSettings(), adminApi.getMedia()])
      .then(([eRes, sRes, mRes]) => {
        setEpochs(eRes.epochs || []);
        setMedia(mRes.media || []);
        if (sRes.settings?.evolutionInfographicUrl) {
          setInfographicUrl(sRes.settings.evolutionInfographicUrl);
        }
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_EPOCH, sortOrder: epochs.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (ep: any) => {
    setEditingId(ep.id);
    setForm({
      sortOrder: Number(ep.sortOrder || 1),
      era: ep.era || '',
      timeAgo: ep.timeAgo || '',
      title: ep.title || '',
      domain: ep.domain || 'Cosmic',
      summary: ep.summary || '',
      milestone: ep.milestone || '',
      keyEvidence: ep.keyEvidence || '',
      atmosphereState: ep.atmosphereState || '',
      status: ep.status || 'published',
    });
    setModalOpen(true);
  };

  const handleSaveEpoch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, sortOrder: Number(form.sortOrder) || 1 };
      if (editingId) {
        await adminApi.updateEvolution(editingId, payload);
        notify(`Updated evolution epoch "${form.title}"`);
      } else {
        await adminApi.createEvolution(payload);
        notify(`Created evolution epoch "${form.title}"`);
      }
      setModalOpen(false);
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSavePlate = async (nextUrl = infographicUrl) => {
    setSavingPlate(true);
    try {
      await adminApi.updateSettings({ evolutionInfographicUrl: nextUrl.trim() });
      setInfographicUrl(nextUrl.trim());
      notify('Updated Evolution Diversity Infographic URL');
    } catch (err: any) {
      notify(err.message, 'error');
    } finally {
      setSavingPlate(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteEvolution(deleteId);
      notify('Evolution epoch deleted');
      setDeleteId(null);
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Dna className="w-6 h-6 text-sky-500" />
            <span>Cosmic & Biological Evolution</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Manage deep-time evolutionary epochs and the Diversity of Life chart displayed on /evolution.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/evolution"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View /evolution</span>
          </a>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Add Epoch</span>
          </button>
        </div>
      </div>

      {/* Featured Infographic Plate Editor */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 p-5 flex flex-col lg:flex-row gap-5 items-start lg:items-center">
        <img
          src={infographicUrl}
          alt="Evolution Infographic Preview"
          className="w-full lg:w-56 h-32 rounded-xl object-cover bg-slate-950 border border-slate-200 dark:border-white/10 shrink-0"
        />
        <div className="flex-1 w-full space-y-2">
          <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
            Featured Diversity of Life Plate (/evolution Hero Image)
          </h2>
          <p className="text-xs text-slate-500">
            Update the infographic path or select an asset from the Media Library. Changes reflect immediately on /evolution.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <input
              value={infographicUrl}
              onChange={(e) => setInfographicUrl(e.target.value)}
              className="flex-1 min-w-[220px] p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
            />
            <button
              type="button"
              onClick={() => setMediaOpen(true)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold inline-flex items-center gap-1"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Choose Media</span>
            </button>
            <button
              type="button"
              onClick={() => handleSavePlate()}
              disabled={savingPlate}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold disabled:opacity-60"
            >
              {savingPlate ? 'Saving...' : 'Save Plate URL'}
            </button>
          </div>
        </div>
      </div>

      {/* Epochs List */}
      {loading ? (
        <div className="space-y-3 animate-pulse">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {epochs.map((ep) => (
            <div
              key={ep.id}
              className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 font-bold">
                    #{ep.sortOrder}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-sky-500" />
                    {ep.timeAgo} · {ep.era}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {ep.domain}
                  </span>
                  <StatusBadge status={ep.status || 'published'} />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{ep.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{ep.summary}</p>
                <p className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                  Milestone: {ep.milestone}
                </p>
              </div>
              <div className="flex items-center gap-1 self-end sm:self-center">
                <button
                  onClick={() => openEdit(ep)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300"
                  title="Edit epoch"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteId(ep.id)}
                  className="p-2 rounded-lg hover:bg-rose-500/15 text-rose-500"
                  title="Delete epoch"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <form
            onSubmit={handleSaveEpoch}
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {editingId ? `Edit "${form.title}"` : 'Add Evolution Epoch'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Order *</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={form.sortOrder}
                  onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Time Ago Label *</label>
                <input
                  required
                  placeholder="e.g. 2.4 BYA"
                  value={form.timeAgo}
                  onChange={(e) => setForm({ ...form, timeAgo: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Domain</label>
                <select
                  value={form.domain}
                  onChange={(e) => setForm({ ...form, domain: e.target.value as any })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                >
                  {DOMAINS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Epoch Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Geological / Cosmic Era *</label>
                <input
                  required
                  value={form.era}
                  onChange={(e) => setForm({ ...form, era: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Scientific Summary *</label>
              <textarea
                required
                minLength={10}
                rows={3}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Key Evolutionary Milestone *</label>
              <input
                required
                value={form.milestone}
                onChange={(e) => setForm({ ...form, milestone: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Empirical Evidence *</label>
                <input
                  required
                  value={form.keyEvidence}
                  onChange={(e) => setForm({ ...form, keyEvidence: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Atmosphere / Environment *</label>
                <input
                  required
                  value={form.atmosphereState}
                  onChange={(e) => setForm({ ...form, atmosphereState: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as any })}
                className="w-full sm:w-48 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-white/10">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold disabled:opacity-60">
                {saving ? 'Saving...' : editingId ? 'Update Epoch' : 'Create Epoch'}
              </button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal
        open={mediaOpen}
        media={media}
        onClose={() => setMediaOpen(false)}
        onSelect={(url) => handleSavePlate(url)}
      />

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Evolution Epoch?"
        description="This will remove the epoch from /evolution and the SQLite database."
        confirmLabel="Delete Epoch"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
