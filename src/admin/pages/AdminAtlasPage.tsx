import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CircleDot,
  Clock,
  Cloud,
  Edit3,
  ExternalLink,
  Image as ImageIcon,
  Moon,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { ConfirmDialog, MediaPickerModal, StatusBadge, useAdminToast } from '../components/AdminUI';

type AtlasType = 'moon' | 'nebula' | 'black-hole' | 'timeline';

const TYPE_TABS: { key: AtlasType; label: string; publicPath: string; icon: React.ComponentType<any> }[] = [
  { key: 'moon', label: 'Moons', publicPath: '/moons', icon: Moon },
  { key: 'nebula', label: 'Nebulae', publicPath: '/nebulae', icon: Cloud },
  { key: 'black-hole', label: 'Black Holes', publicPath: '/black-holes', icon: CircleDot },
  { key: 'timeline', label: 'Cosmic Timeline', publicPath: '/timeline', icon: Clock },
];

interface AtlasFormState {
  itemType: AtlasType;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  sortOrder: number;
  status: 'draft' | 'published' | 'archived';
  sourceName: string;
  sourceUrl: string;
  // Moon fields
  parentPlanet: string;
  diameter: string;
  orbitalPeriod: string;
  distanceFromParent: string;
  keyDiscovery: string;
  // Nebula & Black Hole shared/specific fields
  classificationType: string;
  constellation: string;
  distance: string;
  size: string;
  mass: string;
  location: string;
  distanceFromEarth: string;
  eventHorizonRadius: string;
  isObserved: boolean;
  // Timeline fields
  timeAgo: string;
  yearsAgoValue: string;
  era: string;
  redshiftOrConstraint: string;
  milestonesText: string;
  keyEvidence: string;
  statusLabel: string;
  significance: string;
}

function emptyAtlasForm(itemType: AtlasType, sortOrder = 1): AtlasFormState {
  return {
    itemType,
    title: '',
    subtitle: '',
    category: itemType === 'moon' ? 'Jupiter' : itemType === 'nebula' ? 'Emission' : itemType === 'black-hole' ? 'Supermassive' : 'Cosmic',
    description: '',
    image: '',
    sortOrder,
    status: 'published',
    sourceName: 'NASA Science',
    sourceUrl: 'https://science.nasa.gov/',
    parentPlanet: 'Jupiter',
    diameter: '',
    orbitalPeriod: '',
    distanceFromParent: '',
    keyDiscovery: '',
    classificationType: itemType === 'nebula' ? 'Emission' : 'Supermassive',
    constellation: '',
    distance: '',
    size: '',
    mass: '',
    location: '',
    distanceFromEarth: '',
    eventHorizonRadius: '',
    isObserved: true,
    timeAgo: '',
    yearsAgoValue: '0',
    era: '',
    redshiftOrConstraint: '',
    milestonesText: '',
    keyEvidence: '',
    statusLabel: 'Observed',
    significance: '',
  };
}

export const AdminAtlasPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [activeTab, setActiveTab] = useState<AtlasType>('moon');
  const [items, setItems] = useState<any[]>([]);
  const [media, setMedia] = useState<AdminMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AtlasFormState>(() => emptyAtlasForm('moon'));
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadData = useCallback(() => {
    setLoading(true);
    Promise.all([adminApi.getAtlas(), adminApi.getMedia()])
      .then(([aRes, mRes]) => {
        setItems(aRes.items || []);
        setMedia(mRes.media || []);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const tabItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (item.itemType !== activeTab) return false;
      if (!q) return true;
      return (
        String(item.title || '').toLowerCase().includes(q) ||
        String(item.category || '').toLowerCase().includes(q) ||
        String(item.description || '').toLowerCase().includes(q)
      );
    });
  }, [items, activeTab, search]);

  const countsByType = useMemo(() => {
    const map: Record<string, number> = { moon: 0, nebula: 0, 'black-hole': 0, timeline: 0 };
    for (const item of items) {
      map[item.itemType] = (map[item.itemType] || 0) + 1;
    }
    return map;
  }, [items]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyAtlasForm(activeTab, tabItems.length + 1));
    setModalOpen(true);
  };

  const openEdit = (item: any) => {
    setEditingId(item.id);
    const meta = item.metadata || {};
    const firstSource = item.sources?.[0];
    setForm({
      itemType: item.itemType,
      title: item.title || '',
      subtitle: item.subtitle || '',
      category: item.category || '',
      description: item.description || '',
      image: item.image || '',
      sortOrder: Number(item.sortOrder || 1),
      status: item.status || 'published',
      sourceName: firstSource?.name || 'NASA Science',
      sourceUrl: firstSource?.url || 'https://science.nasa.gov/',
      parentPlanet: String(meta.parentPlanet || item.category || ''),
      diameter: String(meta.diameter || ''),
      orbitalPeriod: String(meta.orbitalPeriod || ''),
      distanceFromParent: String(meta.distanceFromParent || ''),
      keyDiscovery: String(meta.keyDiscovery || ''),
      classificationType: String(meta.type || item.category || ''),
      constellation: String(meta.constellation || ''),
      distance: String(meta.distance || ''),
      size: String(meta.size || ''),
      mass: String(meta.mass || ''),
      location: String(meta.location || ''),
      distanceFromEarth: String(meta.distanceFromEarth || ''),
      eventHorizonRadius: String(meta.eventHorizonRadius || ''),
      isObserved: Boolean(meta.isObserved ?? true),
      timeAgo: String(meta.timeAgo || item.subtitle || ''),
      yearsAgoValue: String(meta.yearsAgoValue || 0),
      era: String(meta.era || ''),
      redshiftOrConstraint: String(meta.redshiftOrConstraint || ''),
      milestonesText: Array.isArray(meta.milestones) ? (meta.milestones as string[]).join('\n') : '',
      keyEvidence: String(meta.keyEvidence || ''),
      statusLabel: String(meta.statusLabel || 'Observed'),
      significance: String(meta.significance || ''),
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      let metadata: Record<string, unknown> = {};
      if (form.itemType === 'moon') {
        metadata = {
          parentPlanet: form.parentPlanet,
          diameter: form.diameter,
          orbitalPeriod: form.orbitalPeriod,
          distanceFromParent: form.distanceFromParent,
          keyDiscovery: form.keyDiscovery,
        };
      } else if (form.itemType === 'nebula') {
        metadata = {
          type: form.classificationType || form.category || 'Emission',
          constellation: form.constellation,
          distance: form.distance,
          size: form.size,
        };
      } else if (form.itemType === 'black-hole') {
        metadata = {
          type: form.classificationType || form.category || 'Supermassive',
          mass: form.mass,
          location: form.location,
          distanceFromEarth: form.distanceFromEarth,
          eventHorizonRadius: form.eventHorizonRadius,
          isObserved: form.isObserved,
        };
      } else {
        metadata = {
          timeAgo: form.timeAgo || form.subtitle,
          yearsAgoValue: Number(form.yearsAgoValue) || 0,
          era: form.era || '',
          redshiftOrConstraint: form.redshiftOrConstraint || '',
          milestones: form.milestonesText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          keyEvidence: form.keyEvidence || '',
          statusLabel: form.statusLabel || 'Observed',
          significance: form.significance,
        };
      }

      const payload = {
        itemType: form.itemType,
        title: form.title,
        subtitle: form.itemType === 'timeline' ? form.timeAgo || form.subtitle : form.subtitle,
        category:
          form.itemType === 'moon'
            ? form.parentPlanet || form.category
            : form.itemType === 'timeline'
              ? form.category || 'Cosmic'
              : form.classificationType || form.category,
        description: form.description,
        image: form.image,
        metadata,
        sources: form.sourceUrl.trim()
          ? [{ name: form.sourceName || 'NASA Science', url: form.sourceUrl.trim() }]
          : [],
        sortOrder: Number(form.sortOrder) || 1,
        status: form.status,
      };

      if (editingId) {
        await adminApi.updateAtlasItem(editingId, payload);
        notify(`Updated ${form.title}`);
      } else {
        await adminApi.createAtlasItem(payload);
        notify(`Added ${form.title}`);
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
      await adminApi.deleteAtlasItem(deleteId);
      notify('Atlas entry deleted');
      setDeleteId(null);
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  const activeMeta = TYPE_TABS.find((t) => t.key === activeTab)!;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <CircleDot className="w-6 h-6 text-indigo-500" />
            <span>Moons, Nebulae, Black Holes & Timeline</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Manage all remaining Cosmic Atlas directories published on /moons, /nebulae, /black-holes, and /timeline.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={activeMeta.publicPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View {activeMeta.publicPath}</span>
          </a>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Add {activeMeta.label.replace(/s$/, '')}</span>
          </button>
        </div>
      </div>

      {/* Type Tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white dark:bg-slate-900/75 p-4 rounded-2xl border border-slate-200 dark:border-white/10">
        <div className="flex flex-wrap gap-2">
          {TYPE_TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
                <span className="font-mono text-[10px] opacity-80">({countsByType[t.key] ?? 0})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${activeMeta.label.toLowerCase()}...`}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
          />
        </div>
      </div>

      {/* Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-44 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : tabItems.length === 0 ? (
        <div className="p-10 text-center rounded-2xl bg-white dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 text-xs text-slate-500">
          No {activeMeta.label.toLowerCase()} entries match your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tabItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between shadow-sm"
            >
              {item.image && (
                <div className="relative h-32 bg-slate-950">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-85" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/80 text-indigo-300 border border-indigo-500/30">
                      {item.category || activeMeta.label}
                    </span>
                    <StatusBadge status={item.status || 'published'} />
                  </div>
                </div>
              )}

              <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  {!item.image && (
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                        #{item.sortOrder} · {item.subtitle || item.category}
                      </span>
                      <StatusBadge status={item.status || 'published'} />
                    </div>
                  )}
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-1">{item.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-white/5">
                  <span className="text-[10px] font-mono text-slate-400">Order #{item.sortOrder}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(item)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300"
                      title="Edit entry"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteId(item.id)}
                      className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
                      title="Delete entry"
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
                {editingId ? `Edit ${form.title}` : `Add New ${activeMeta.label.replace(/s$/, '')}`}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold">Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Sort Order</label>
                <input
                  type="number"
                  min={1}
                  value={form.sortOrder}
                  onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                />
              </div>
            </div>

            {form.itemType === 'moon' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Parent Planet</label>
                  <input value={form.parentPlanet} onChange={(e) => setForm({ ...form, parentPlanet: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Diameter</label>
                  <input value={form.diameter} onChange={(e) => setForm({ ...form, diameter: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Orbital Period</label>
                  <input value={form.orbitalPeriod} onChange={(e) => setForm({ ...form, orbitalPeriod: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Distance from Parent</label>
                  <input value={form.distanceFromParent} onChange={(e) => setForm({ ...form, distanceFromParent: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold">Key Discovery</label>
                  <input value={form.keyDiscovery} onChange={(e) => setForm({ ...form, keyDiscovery: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
              </div>
            )}

            {form.itemType === 'nebula' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Nebula Type</label>
                  <input value={form.classificationType} onChange={(e) => setForm({ ...form, classificationType: e.target.value })} placeholder="Emission, Planetary, Supernova Remnant..." className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Constellation</label>
                  <input value={form.constellation} onChange={(e) => setForm({ ...form, constellation: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Distance</label>
                  <input value={form.distance} onChange={(e) => setForm({ ...form, distance: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Angular / Physical Size</label>
                  <input value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
              </div>
            )}

            {form.itemType === 'black-hole' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Classification</label>
                  <input value={form.classificationType} onChange={(e) => setForm({ ...form, classificationType: e.target.value })} placeholder="Supermassive, Stellar, Intermediate" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Mass</label>
                  <input value={form.mass} onChange={(e) => setForm({ ...form, mass: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Location / Host Galaxy</label>
                  <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Distance from Earth</label>
                  <input value={form.distanceFromEarth} onChange={(e) => setForm({ ...form, distanceFromEarth: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Event Horizon Radius</label>
                  <input value={form.eventHorizonRadius} onChange={(e) => setForm({ ...form, eventHorizonRadius: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold pt-5">
                  <input type="checkbox" checked={form.isObserved} onChange={(e) => setForm({ ...form, isObserved: e.target.checked })} />
                  <span>Direct EHT / Gravitational Observation</span>
                </label>
              </div>
            )}

            {form.itemType === 'timeline' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Time Ago Label *</label>
                  <input required value={form.timeAgo} onChange={(e) => setForm({ ...form, timeAgo: e.target.value })} placeholder="13.8 Billion Years Ago" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Timeline Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                    <option value="Cosmic">Cosmic</option>
                    <option value="Stellar">Stellar</option>
                    <option value="Planetary">Planetary</option>
                    <option value="Biological">Biological</option>
                    <option value="Human Spaceflight">Human Spaceflight</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Cosmic Era / Epoch Subtitle</label>
                  <input value={form.era} onChange={(e) => setForm({ ...form, era: e.target.value })} placeholder="Three-Stage Galactic Disk & Halo Assembly" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Confidence Status</label>
                  <select value={form.statusLabel} onChange={(e) => setForm({ ...form, statusLabel: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                    <option value="Measured">Measured</option>
                    <option value="Observed">Observed</option>
                    <option value="Modelled">Modelled</option>
                    <option value="Theory">Theory</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Redshift / Radiometric Constraint</label>
                  <input value={form.redshiftOrConstraint} onChange={(e) => setForm({ ...form, redshiftOrConstraint: e.target.value })} placeholder="z ≈ 2–20 | 40–90 Myr Post-CAIs" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Years Ago Numeric (Sort Metric)</label>
                  <input type="number" value={form.yearsAgoValue} onChange={(e) => setForm({ ...form, yearsAgoValue: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono" />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold">Key Stages / Sub-Milestones (one per line)</label>
                  <textarea rows={3} value={form.milestonesText} onChange={(e) => setForm({ ...form, milestonesText: e.target.value })} placeholder="~13.4 billion years ago: Earliest halo stars form..." className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold">Observational / Radiometric Evidence</label>
                  <input value={form.keyEvidence} onChange={(e) => setForm({ ...form, keyEvidence: e.target.value })} placeholder="ESA Gaia DR3 kinematics & [α/Fe] abundance maps..." className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-semibold">Scientific Significance</label>
                  <input value={form.significance} onChange={(e) => setForm({ ...form, significance: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-semibold">Description *</label>
              <textarea
                required
                minLength={10}
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Image URL</label>
              <div className="flex flex-wrap sm:flex-nowrap gap-2">
                <input
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="flex-1 min-w-0 w-full sm:w-auto p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => setMediaOpen(true)}
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold inline-flex items-center gap-1"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Media</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Source Label</label>
                <input value={form.sourceName} onChange={(e) => setForm({ ...form, sourceName: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Source URL</label>
                <input value={form.sourceUrl} onChange={(e) => setForm({ ...form, sourceUrl: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as any })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-white/10">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold disabled:opacity-60">
                {saving ? 'Saving...' : editingId ? 'Save Entry' : 'Create Entry'}
              </button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal
        open={mediaOpen}
        media={media}
        onClose={() => setMediaOpen(false)}
        onSelect={(url) => setForm({ ...form, image: url })}
      />

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Atlas Entry?"
        description="This will remove the record from both the admin database and public portal."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
