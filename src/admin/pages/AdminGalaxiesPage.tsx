import React, { useCallback, useEffect, useState } from 'react';
import { Edit3, Image as ImageIcon, Plus, Stars, Trash2, X } from 'lucide-react';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { ConfirmDialog, MediaPickerModal, StatusBadge, useAdminToast } from '../components/AdminUI';

const EMPTY_GALAXY = {
  name: '',
  type: 'Spiral' as 'Spiral' | 'Elliptical' | 'Irregular' | 'Lenticular',
  distance: '',
  diameter: '',
  starCountEstimate: '',
  description: '',
  notableFeaturesText: '',
  constellation: '',
  centralBlackHole: '',
  image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Milky_Way_IR_Spitzer.jpg/1280px-Milky_Way_IR_Spitzer.jpg',
  sourceUrl: 'https://science.nasa.gov/galaxies/',
  status: 'published' as 'draft' | 'published' | 'archived',
};

export const AdminGalaxiesPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [galaxies, setGalaxies] = useState<any[]>([]);
  const [media, setMedia] = useState<AdminMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_GALAXY);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadData = useCallback(() => {
    setLoading(true);
    Promise.all([adminApi.getGalaxies(), adminApi.getMedia()])
      .then(([gRes, mRes]) => {
        setGalaxies(gRes.galaxies);
        setMedia(mRes.media);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openEdit = (g: any) => {
    setEditingId(g.id);
    setForm({
      name: g.name,
      type: g.type,
      distance: g.distance,
      diameter: g.diameter,
      starCountEstimate: g.starCountEstimate,
      description: g.description,
      notableFeaturesText: (g.notableFeatures || []).join('\n'),
      constellation: g.constellation || '',
      centralBlackHole: g.centralBlackHole || '',
      image: g.image,
      sourceUrl: g.sources?.[0]?.url || 'https://science.nasa.gov/galaxies/',
      status: g.status || 'published',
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
        distance: form.distance,
        diameter: form.diameter,
        starCountEstimate: form.starCountEstimate,
        description: form.description,
        notableFeatures: form.notableFeaturesText.split('\n').map((s) => s.trim()).filter(Boolean),
        constellation: form.constellation || null,
        centralBlackHole: form.centralBlackHole || null,
        image: form.image,
        sources: [{ name: 'NASA / ESA', url: form.sourceUrl }],
        status: form.status,
      };
      if (editingId) {
        await adminApi.updateGalaxy(editingId, payload);
        notify(`Updated galaxy ${form.name}.`, 'success');
      } else {
        await adminApi.createGalaxy(payload);
        notify(`Created galaxy ${form.name}.`, 'success');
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
      await adminApi.deleteGalaxy(deleteId);
      notify('Galaxy deleted.', 'success');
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
            <Stars className="w-6 h-6 text-violet-500" />
            <span>Galaxies</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Add and manage galaxy records, classifications, images, and references.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_GALAXY);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add Galaxy</span>
        </button>
      </div>

      {loading ? (
        <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {galaxies.map((g) => (
            <div key={g.id} className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between">
              <div className="relative h-40 bg-slate-950">
                <img src={g.image} alt={g.name} className="w-full h-full object-cover opacity-85" />
                <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/80 text-violet-300 border border-violet-500/30">
                    {g.type}
                  </span>
                  <StatusBadge status={g.status || 'published'} />
                </div>
              </div>
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">{g.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{g.description}</p>
                </div>
                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400 space-y-1">
                  <div>Distance: <strong>{g.distance}</strong></div>
                  <div>Diameter: <strong>{g.diameter}</strong></div>
                </div>
                <div className="flex justify-end gap-1 pt-2 border-t border-slate-100 dark:border-white/5">
                  <button onClick={() => openEdit(g)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10" title="Edit galaxy">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setDeleteId(g.id)} className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500" title="Delete galaxy">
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
              <h2 className="font-display font-bold text-lg">{editingId ? `Edit ${form.name}` : 'Add Galaxy'}</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required placeholder="Galaxy Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as any })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                <option value="Spiral">Spiral</option>
                <option value="Elliptical">Elliptical</option>
                <option value="Irregular">Irregular</option>
                <option value="Lenticular">Lenticular</option>
              </select>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required placeholder="Distance *" value={form.distance} onChange={(e) => setForm({ ...form, distance: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Diameter *" value={form.diameter} onChange={(e) => setForm({ ...form, diameter: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Star Count Estimate *" value={form.starCountEstimate} onChange={(e) => setForm({ ...form, starCountEstimate: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input placeholder="Constellation" value={form.constellation} onChange={(e) => setForm({ ...form, constellation: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input placeholder="Central Black Hole" value={form.centralBlackHole} onChange={(e) => setForm({ ...form, centralBlackHole: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            </div>
            <textarea required rows={3} placeholder="Scientific Description *" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            <textarea rows={3} placeholder="Notable Features (one per line)" value={form.notableFeaturesText} onChange={(e) => setForm({ ...form, notableFeaturesText: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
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
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl text-xs font-bold bg-cyan-600 text-white">{saving ? 'Saving…' : 'Save Galaxy'}</button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal open={mediaOpen} media={media} onSelect={(url) => setForm((f) => ({ ...f, image: url }))} onClose={() => setMediaOpen(false)} />
      <ConfirmDialog open={Boolean(deleteId)} title="Delete Galaxy" description="Permanently delete this galaxy record?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
};
