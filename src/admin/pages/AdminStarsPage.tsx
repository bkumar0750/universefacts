import React, { useCallback, useEffect, useState } from 'react';
import { Edit3, Image as ImageIcon, Plus, Sun, Trash2, X } from 'lucide-react';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { ConfirmDialog, MediaPickerModal, StatusBadge, useAdminToast } from '../components/AdminUI';

const EMPTY_STAR = {
  name: '',
  type: 'Yellow Star' as 'Red Dwarf' | 'Yellow Star' | 'Blue Giant' | 'Supergiant' | 'White Dwarf' | 'Neutron Star',
  constellation: '',
  distanceFromEarth: '',
  mass: '',
  radius: '',
  temperature: '',
  luminosity: '',
  description: '',
  evolutionStage: '',
  image: 'https://images.unsplash.com/photo-1532635241-17e820acc59f?q=80&w=1000&auto=format&fit=crop',
  sourceUrl: 'https://science.nasa.gov/universe/stars/',
  status: 'published' as 'draft' | 'published' | 'archived',
};

export const AdminStarsPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [stars, setStars] = useState<any[]>([]);
  const [media, setMedia] = useState<AdminMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_STAR);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadData = useCallback(() => {
    setLoading(true);
    Promise.all([adminApi.getStars(), adminApi.getMedia()])
      .then(([sRes, mRes]) => {
        setStars(sRes.stars);
        setMedia(mRes.media);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openEdit = (s: any) => {
    setEditingId(s.id);
    setForm({
      name: s.name,
      type: s.type,
      constellation: s.constellation,
      distanceFromEarth: s.distanceFromEarth,
      mass: s.mass,
      radius: s.radius,
      temperature: s.temperature,
      luminosity: s.luminosity,
      description: s.description,
      evolutionStage: s.evolutionStage,
      image: s.image,
      sourceUrl: s.sources?.[0]?.url || 'https://science.nasa.gov/universe/stars/',
      status: s.status || 'published',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        sources: [{ name: 'NASA / ESA', url: form.sourceUrl }],
      };
      if (editingId) {
        await adminApi.updateStar(editingId, payload);
        notify(`Updated star ${form.name}.`, 'success');
      } else {
        await adminApi.createStar(payload);
        notify(`Created star ${form.name}.`, 'success');
      }
      setModalOpen(false);
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteStar(deleteId);
      notify('Star deleted.', 'success');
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
            <Sun className="w-6 h-6 text-amber-500" />
            <span>Stars & Stellar Objects</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Add and manage stars, spectral classifications, and evolutionary stages.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_STAR);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add Star</span>
        </button>
      </div>

      {loading ? (
        <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stars.map((s) => (
            <div key={s.id} className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between">
              <div className="relative h-36 bg-slate-950">
                <img src={s.image} alt={s.name} className="w-full h-full object-cover opacity-85" />
                <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/80 text-amber-300 border border-amber-500/30">
                    {s.type}
                  </span>
                  <StatusBadge status={s.status || 'published'} />
                </div>
              </div>
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">{s.name}</h3>
                  <p className="text-[11px] font-mono text-amber-600 dark:text-amber-400">{s.constellation}</p>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{s.description}</p>
                </div>
                <div className="flex justify-end gap-1 pt-2 border-t border-slate-100 dark:border-white/5">
                  <button onClick={() => openEdit(s)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10" title="Edit star">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setDeleteId(s.id)} className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500" title="Delete star">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <form onSubmit={handleSave} className="w-full max-w-xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <h2 className="font-display font-bold text-lg">{editingId ? `Edit ${form.name}` : 'Add Star'}</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required placeholder="Star Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as any })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                <option value="Yellow Star">Yellow Star</option>
                <option value="Red Dwarf">Red Dwarf</option>
                <option value="Blue Giant">Blue Giant</option>
                <option value="Supergiant">Supergiant</option>
                <option value="White Dwarf">White Dwarf</option>
                <option value="Neutron Star">Neutron Star</option>
              </select>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required placeholder="Constellation *" value={form.constellation} onChange={(e) => setForm({ ...form, constellation: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Distance *" value={form.distanceFromEarth} onChange={(e) => setForm({ ...form, distanceFromEarth: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Mass *" value={form.mass} onChange={(e) => setForm({ ...form, mass: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Radius *" value={form.radius} onChange={(e) => setForm({ ...form, radius: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Temperature *" value={form.temperature} onChange={(e) => setForm({ ...form, temperature: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Luminosity *" value={form.luminosity} onChange={(e) => setForm({ ...form, luminosity: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            </div>
            <input required placeholder="Evolution Stage *" value={form.evolutionStage} onChange={(e) => setForm({ ...form, evolutionStage: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            <textarea required rows={3} placeholder="Description *" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            <div className="flex flex-wrap sm:flex-nowrap gap-2">
              <input required placeholder="Image URL *" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full sm:flex-1 min-w-0 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <button type="button" onClick={() => setMediaOpen(true)} className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center gap-1 shrink-0">
                <ImageIcon className="w-4 h-4 text-cyan-500" />
                <span>Library</span>
              </button>
            </div>
            <input type="url" required placeholder="Reference URL *" value={form.sourceUrl} onChange={(e) => setForm({ ...form, sourceUrl: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800">Cancel</button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl text-xs font-bold bg-cyan-600 text-white">{saving ? 'Saving…' : 'Save Star'}</button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal open={mediaOpen} media={media} onSelect={(url) => setForm((f) => ({ ...f, image: url }))} onClose={() => setMediaOpen(false)} />
      <ConfirmDialog open={Boolean(deleteId)} title="Delete Star" description="Permanently delete this star record?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
};
