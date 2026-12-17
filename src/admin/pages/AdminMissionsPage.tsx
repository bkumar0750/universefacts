import React, { useCallback, useEffect, useState } from 'react';
import { Edit3, Image as ImageIcon, Plus, Rocket, Trash2, X } from 'lucide-react';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { ConfirmDialog, MediaPickerModal, StatusBadge, useAdminToast } from '../components/AdminUI';

const EMPTY_MISSION = {
  name: '',
  agency: 'NASA' as 'NASA' | 'ISRO' | 'ESA' | 'JAXA' | 'CNSA' | 'Roscosmos',
  partnerAgenciesText: '',
  launchDate: '',
  destination: '',
  missionStatus: 'Active' as 'Active' | 'Completed' | 'Planned' | 'Extended Mission',
  missionType: 'Space Telescope',
  distance: '',
  duration: '',
  rocket: '',
  description: '',
  majorDiscoveriesText: '',
  image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/James_Webb_Space_Telescope_Mirror_37.jpg/1024px-James_Webb_Space_Telescope_Mirror_37.jpg',
  imageType: 'REAL IMAGE' as 'REAL IMAGE' | 'SCIENTIFIC DATA VISUALIZATION' | 'SIMULATION' | 'ARTIST CONCEPT',
  imageCredit: 'NASA / ISRO',
  officialUrl: 'https://www.nasa.gov/',
  riskLevel: 'MODERATE',
  scienceScore: 9,
  discoveriesCount: 0,
  status: 'published' as 'draft' | 'published' | 'archived',
};

export const AdminMissionsPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [missions, setMissions] = useState<any[]>([]);
  const [media, setMedia] = useState<AdminMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_MISSION);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadData = useCallback(() => {
    setLoading(true);
    Promise.all([adminApi.getMissions(), adminApi.getMedia()])
      .then(([mRes, medRes]) => {
        setMissions(mRes.missions);
        setMedia(medRes.media);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openEdit = (m: any) => {
    setEditingId(m.id);
    setForm({
      name: m.name,
      agency: m.agency,
      partnerAgenciesText: (m.partnerAgencies || []).join(', '),
      launchDate: m.launchDate,
      destination: m.destination,
      missionStatus: m.status,
      missionType: m.missionType,
      distance: m.distance,
      duration: m.duration,
      rocket: m.rocket,
      description: m.description,
      majorDiscoveriesText: (m.majorDiscoveries || []).join('\n'),
      image: m.image,
      imageType: m.imageType || 'REAL IMAGE',
      imageCredit: m.imageCredit || 'NASA',
      officialUrl: m.officialUrl || m.sourceUrl || 'https://www.nasa.gov/',
      riskLevel: m.dna?.riskLevel || 'MODERATE',
      scienceScore: Number(m.dna?.scienceScore || 9),
      discoveriesCount: Number(m.dna?.discoveriesCount || 0),
      status: m.publishStatus || 'published',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        agency: form.agency,
        partnerAgencies: form.partnerAgenciesText.split(',').map((s) => s.trim()).filter(Boolean),
        launchDate: form.launchDate,
        destination: form.destination,
        missionStatus: form.missionStatus,
        missionType: form.missionType,
        distance: form.distance,
        duration: form.duration,
        rocket: form.rocket,
        description: form.description,
        majorDiscoveries: form.majorDiscoveriesText.split('\n').map((s) => s.trim()).filter(Boolean),
        image: form.image,
        imageType: form.imageType,
        imageCredit: form.imageCredit,
        officialUrl: form.officialUrl,
        riskLevel: form.riskLevel,
        scienceScore: Number(form.scienceScore),
        discoveriesCount: Number(form.discoveriesCount),
        status: form.status,
      };
      if (editingId) {
        await adminApi.updateMission(editingId, payload);
        notify(`Updated mission ${form.name}.`, 'success');
      } else {
        await adminApi.createMission(payload);
        notify(`Created mission ${form.name}.`, 'success');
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
      await adminApi.deleteMission(deleteId);
      notify('Mission deleted.', 'success');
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
            <Rocket className="w-6 h-6 text-emerald-500" />
            <span>Space Missions</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Manage NASA, ESA, ISRO, and JAXA spaceflight records, mission status, and discoveries.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_MISSION);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add Mission</span>
        </button>
      </div>

      {loading ? (
        <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {missions.map((m) => (
            <div key={m.id} className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between">
              <div className="relative h-40 bg-slate-950">
                <img src={m.image} alt={m.name} className="w-full h-full object-cover opacity-85" />
                <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/80 text-cyan-300 border border-cyan-500/30">
                    {m.agency} • {m.status}
                  </span>
                  <StatusBadge status={m.publishStatus || 'published'} />
                </div>
              </div>
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">{m.name}</h3>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">{m.launchDate} • {m.destination}</p>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{m.description}</p>
                </div>
                <div className="flex justify-end gap-1 pt-2 border-t border-slate-100 dark:border-white/5">
                  <button onClick={() => openEdit(m)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10" title="Edit mission">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setDeleteId(m.id)} className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500" title="Delete mission">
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
          <form onSubmit={handleSave} className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <h2 className="font-display font-bold text-lg">{editingId ? `Edit ${form.name}` : 'Add Space Mission'}</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required placeholder="Mission Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <select value={form.agency} onChange={(e) => setForm({ ...form, agency: e.target.value as any })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                <option value="NASA">NASA</option>
                <option value="ISRO">ISRO</option>
                <option value="ESA">ESA</option>
                <option value="JAXA">JAXA</option>
                <option value="CNSA">CNSA</option>
                <option value="Roscosmos">Roscosmos</option>
              </select>
              <select value={form.missionStatus} onChange={(e) => setForm({ ...form, missionStatus: e.target.value as any })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
                <option value="Planned">Planned</option>
                <option value="Extended Mission">Extended Mission</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <input required placeholder="Launch Date *" value={form.launchDate} onChange={(e) => setForm({ ...form, launchDate: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Destination *" value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Rocket *" value={form.rocket} onChange={(e) => setForm({ ...form, rocket: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Mission Type *" value={form.missionType} onChange={(e) => setForm({ ...form, missionType: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required placeholder="Distance *" value={form.distance} onChange={(e) => setForm({ ...form, distance: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input required placeholder="Duration *" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <textarea required rows={3} placeholder="Mission Description *" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            <textarea rows={3} placeholder="Major Discoveries (one per line)" value={form.majorDiscoveriesText} onChange={(e) => setForm({ ...form, majorDiscoveriesText: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            <div className="flex flex-wrap sm:flex-nowrap gap-2">
              <input required placeholder="Image URL *" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full sm:flex-1 min-w-0 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <button type="button" onClick={() => setMediaOpen(true)} className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold flex items-center gap-1 shrink-0">
                <ImageIcon className="w-4 h-4 text-cyan-500" />
                <span>Library</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input required placeholder="Image Credit" value={form.imageCredit} onChange={(e) => setForm({ ...form, imageCredit: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              <input type="url" required placeholder="Official Reference URL *" value={form.officialUrl} onChange={(e) => setForm({ ...form, officialUrl: e.target.value })} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-white/10">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800">Cancel</button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl text-xs font-bold bg-cyan-600 text-white">{saving ? 'Saving…' : 'Save Mission'}</button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal open={mediaOpen} media={media} onSelect={(url) => setForm((f) => ({ ...f, image: url }))} onClose={() => setMediaOpen(false)} />
      <ConfirmDialog open={Boolean(deleteId)} title="Delete Space Mission" description="Permanently delete this space mission record?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
};
