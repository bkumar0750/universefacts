import React, { useCallback, useEffect, useState } from 'react';
import { Edit3, Globe, Image as ImageIcon, Plus, Trash2, X } from 'lucide-react';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { ConfirmDialog, MediaPickerModal, StatusBadge, useAdminToast } from '../components/AdminUI';

const EMPTY_PLANET = {
  name: '',
  type: 'Terrestrial' as 'Terrestrial' | 'Gas Giant' | 'Ice Giant' | 'Dwarf Planet',
  subtitle: '',
  summary: '',
  image: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=800&auto=format&fit=crop',
  diameter: '',
  mass: '',
  gravity: '',
  averageTemp: '',
  distanceFromSun: '',
  orbitalPeriod: '',
  dayLength: '',
  atmosphereDesc: '',
  atmosphereComp: '',
  geology: '',
  moonCount: 0,
  sourceUrl: 'https://science.nasa.gov/solar-system/planets/',
  status: 'published' as 'draft' | 'published' | 'archived',
};

export const AdminPlanetsPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [planets, setPlanets] = useState<any[]>([]);
  const [media, setMedia] = useState<AdminMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_PLANET);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadData = useCallback(() => {
    setLoading(true);
    Promise.all([adminApi.getPlanets(), adminApi.getMedia()])
      .then(([pRes, mRes]) => {
        setPlanets(pRes.planets);
        setMedia(mRes.media);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_PLANET);
    setModalOpen(true);
  };

  const openEdit = (p: any) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      type: p.type,
      subtitle: p.subtitle,
      summary: p.summary,
      image: p.image,
      diameter: p.physical?.diameter || '',
      mass: p.physical?.mass || '',
      gravity: p.physical?.gravity || '',
      averageTemp: p.physical?.averageTemp || '',
      distanceFromSun: p.orbit?.distanceFromSun || '',
      orbitalPeriod: p.orbit?.orbitalPeriod || '',
      dayLength: p.orbit?.dayLength || '',
      atmosphereDesc: p.atmosphere?.description || '',
      atmosphereComp: (p.atmosphere?.composition || []).join(', '),
      geology: p.surface?.geology || '',
      moonCount: Number(p.moonCount || 0),
      sourceUrl: p.sources?.[0]?.url || 'https://science.nasa.gov/solar-system/planets/',
      status: p.status || 'published',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        type: form.type,
        subtitle: form.subtitle,
        summary: form.summary,
        image: form.image,
        heroImage: form.image,
        physical: {
          diameter: form.diameter,
          mass: form.mass,
          gravity: form.gravity,
          averageTemp: form.averageTemp,
        },
        orbit: {
          distanceFromSun: form.distanceFromSun,
          orbitalPeriod: form.orbitalPeriod,
          dayLength: form.dayLength,
        },
        atmosphere: {
          composition: form.atmosphereComp.split(',').map((s) => s.trim()).filter(Boolean),
          description: form.atmosphereDesc,
        },
        surface: {
          geology: form.geology,
          features: [],
        },
        moonCount: Number(form.moonCount),
        sources: [{ name: 'NASA', url: form.sourceUrl }],
        status: form.status,
      };

      if (editingId) {
        await adminApi.updatePlanet(editingId, payload);
        notify(`Updated ${form.name}. Public planet page updated.`, 'success');
      } else {
        await adminApi.createPlanet(payload);
        notify(`Created planet ${form.name}.`, 'success');
      }
      setModalOpen(false);
      loadData();
    } catch (err: any) {
      notify(err.message || 'Failed to save planet', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deletePlanet(deleteId);
      notify('Planet deleted.', 'success');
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
            <Globe className="w-6 h-6 text-cyan-500" />
            <span>Planets & Dwarf Worlds</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Manage planetary physical parameters, orbital dynamics, imagery, and publishing status.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add Planet</span>
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-56 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {planets.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div className="relative h-40 bg-slate-950">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover opacity-85" />
                <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/80 text-cyan-300 border border-cyan-500/30">
                    {p.type}
                  </span>
                  <StatusBadge status={p.status || 'published'} />
                </div>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">{p.name}</h3>
                  <p className="text-xs text-slate-500 line-clamp-1">{p.subtitle}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10">
                  <div>Diameter: <strong>{p.physical?.diameter}</strong></div>
                  <div>Gravity: <strong>{p.physical?.gravity}</strong></div>
                  <div>Orbit: <strong>{p.orbit?.orbitalPeriod}</strong></div>
                  <div>Moons: <strong>{p.moonCount}</strong></div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-white/5">
                  <span className="text-[10px] font-mono text-slate-400">Updated {p.lastUpdated}</span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => openEdit(p)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300"
                      title="Edit planet"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteId(p.id)}
                      className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
                      title="Delete planet"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {editingId ? `Edit ${form.name}` : 'Add New Planet'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Name *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Classification *</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as any })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                  <option value="Terrestrial">Terrestrial</option>
                  <option value="Gas Giant">Gas Giant</option>
                  <option value="Ice Giant">Ice Giant</option>
                  <option value="Dwarf Planet">Dwarf Planet</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Status *</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Subtitle *</label>
              <input required value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Summary *</label>
              <textarea required rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Planet Image URL *</label>
              <div className="flex flex-wrap sm:flex-nowrap gap-2">
                <input required value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full sm:flex-1 min-w-0 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                <button type="button" onClick={() => setMediaOpen(true)} className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 shrink-0">
                  <ImageIcon className="w-4 h-4 text-cyan-500" />
                  <span>Library</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Diameter *</label>
                <input required value={form.diameter} onChange={(e) => setForm({ ...form, diameter: e.target.value })} placeholder="12,742 km" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Mass *</label>
                <input required value={form.mass} onChange={(e) => setForm({ ...form, mass: e.target.value })} placeholder="5.97 × 10²⁴ kg" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Gravity *</label>
                <input required value={form.gravity} onChange={(e) => setForm({ ...form, gravity: e.target.value })} placeholder="9.807 m/s²" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Avg Temp *</label>
                <input required value={form.averageTemp} onChange={(e) => setForm({ ...form, averageTemp: e.target.value })} placeholder="15°C" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Distance from Sun</label>
                <input value={form.distanceFromSun} onChange={(e) => setForm({ ...form, distanceFromSun: e.target.value })} placeholder="149.6M km" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Orbital Period *</label>
                <input required value={form.orbitalPeriod} onChange={(e) => setForm({ ...form, orbitalPeriod: e.target.value })} placeholder="365.25 days" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Day Length *</label>
                <input required value={form.dayLength} onChange={(e) => setForm({ ...form, dayLength: e.target.value })} placeholder="23h 56m" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Known Moons</label>
                <input type="number" min={0} value={form.moonCount} onChange={(e) => setForm({ ...form, moonCount: Number(e.target.value) })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Atmosphere Composition (comma-separated)</label>
                <input value={form.atmosphereComp} onChange={(e) => setForm({ ...form, atmosphereComp: e.target.value })} placeholder="78% N2, 21% O2" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Official Reference URL</label>
                <input type="url" value={form.sourceUrl} onChange={(e) => setForm({ ...form, sourceUrl: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-white/10">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white disabled:opacity-60">
                {saving ? 'Saving…' : editingId ? 'Save Changes' : 'Create Planet'}
              </button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal open={mediaOpen} media={media} onSelect={(url) => setForm((f) => ({ ...f, image: url }))} onClose={() => setMediaOpen(false)} />

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Planet Record"
        description="Are you sure you want to permanently remove this planet from the database?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
