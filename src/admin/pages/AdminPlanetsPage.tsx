import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, ExternalLink, Globe, Image as ImageIcon, Plus, Search, Trash2, X } from 'lucide-react';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { ConfirmDialog, MediaPickerModal, StatusBadge, useAdminToast } from '../components/AdminUI';
import { DEFAULT_COSMIC_FALLBACK, SafeImage } from '../../components/SafeImage';

type PlanetCategory = 'Terrestrial' | 'Gas Giant' | 'Ice Giant' | 'Dwarf Planet';

interface PlanetFormState {
  name: string;
  type: PlanetCategory;
  solarOrder: number;
  subtitle: string;
  summary: string;
  image: string;
  mediaKind: string;
  mediaCredit: string;
  discoveryInfo: string;
  ringsInfo: string;
  interiorConfidence: string;
  diameter: string;
  axialDimensions: string;
  mass: string;
  gravity: string;
  density: string;
  escapeVelocity: string;
  averageTemp: string;
  distanceFromSun: string;
  orbitalPeriod: string;
  orbitalSpeed: string;
  eccentricity: string;
  axialTilt: string;
  dayLength: string;
  solarDayLength: string;
  atmosphereDesc: string;
  atmospherePressure: string;
  atmosphereComp: string;
  geology: string;
  surfaceFeatures: string;
  moonCount: number;
  moonsUpdatedAt: string;
  moonsList: string;
  notableMissions: string;
  sourceUrl: string;
  status: 'draft' | 'published' | 'archived';
}

const EMPTY_PLANET: PlanetFormState = {
  name: '',
  type: 'Terrestrial',
  solarOrder: 14,
  subtitle: '',
  summary: '',
  image: '/images/planets/earth.webp',
  mediaKind: 'Processed Spacecraft Image',
  mediaCredit: 'NASA/JPL-Caltech',
  discoveryInfo: '',
  ringsInfo: 'No planetary ring system.',
  interiorConfidence: 'Gravity & Magnetic Models',
  diameter: '',
  axialDimensions: '',
  mass: '',
  gravity: '',
  density: '',
  escapeVelocity: '',
  averageTemp: '',
  distanceFromSun: '',
  orbitalPeriod: '',
  orbitalSpeed: '',
  eccentricity: '',
  axialTilt: '',
  dayLength: '',
  solarDayLength: '',
  atmosphereDesc: '',
  atmospherePressure: '',
  atmosphereComp: '',
  geology: '',
  surfaceFeatures: '',
  moonCount: 0,
  moonsUpdatedAt: 'Dec 2026',
  moonsList: '',
  notableMissions: '',
  sourceUrl: 'https://science.nasa.gov/solar-system/planets/',
  status: 'published',
};

export const AdminPlanetsPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [planets, setPlanets] = useState<any[]>([]);
  const [media, setMedia] = useState<AdminMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [editingPlanet, setEditingPlanet] = useState<any | null>(null);
  const [form, setForm] = useState<PlanetFormState>(EMPTY_PLANET);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadData = useCallback(() => {
    setLoading(true);
    Promise.all([adminApi.getPlanets(), adminApi.getMedia()])
      .then(([pRes, mRes]) => {
        const sorted = [...(pRes.planets || [])].sort((a, b) => (a.solarOrder ?? 99) - (b.solarOrder ?? 99));
        setPlanets(sorted);
        setMedia(mRes.media || []);
      })
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const categories = useMemo(
    () => [
      { id: 'All', count: planets.length },
      { id: 'Terrestrial', count: planets.filter((p) => p.type === 'Terrestrial').length },
      { id: 'Gas Giant', count: planets.filter((p) => p.type === 'Gas Giant').length },
      { id: 'Ice Giant', count: planets.filter((p) => p.type === 'Ice Giant').length },
      { id: 'Dwarf Planet', count: planets.filter((p) => p.type === 'Dwarf Planet').length },
    ],
    [planets],
  );

  const filteredPlanets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return planets.filter((p) => {
      if (filterCategory !== 'All' && p.type !== filterCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.subtitle || '').toLowerCase().includes(q) ||
        (p.type || '').toLowerCase().includes(q)
      );
    });
  }, [planets, filterCategory, searchQuery]);

  const openCreate = () => {
    setEditingPlanet(null);
    setForm({ ...EMPTY_PLANET, solarOrder: planets.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (p: any) => {
    setEditingPlanet(p);
    setForm({
      name: p.name || '',
      type: p.type || 'Terrestrial',
      solarOrder: Number(p.solarOrder ?? 1),
      subtitle: p.subtitle || '',
      summary: p.summary || '',
      image: p.image || '/images/planets/earth.webp',
      mediaKind: p.mediaKind || 'Processed Spacecraft Image',
      mediaCredit: p.mediaCredit || 'NASA/JPL-Caltech',
      discoveryInfo: p.discoveryInfo || '',
      ringsInfo: p.ringsInfo || '',
      interiorConfidence: p.interiorConfidence || 'Gravity & Magnetic Models',
      diameter: p.physical?.diameter || '',
      axialDimensions: p.physical?.axialDimensions || '',
      mass: p.physical?.mass || '',
      gravity: p.physical?.gravity || '',
      density: p.physical?.density || '',
      escapeVelocity: p.physical?.escapeVelocity || '',
      averageTemp: p.physical?.averageTemp || '',
      distanceFromSun: p.orbit?.distanceFromSun || '',
      orbitalPeriod: p.orbit?.orbitalPeriod || '',
      orbitalSpeed: p.orbit?.orbitalSpeed || '',
      eccentricity: p.orbit?.eccentricity || '',
      axialTilt: p.orbit?.axialTilt || '',
      dayLength: p.orbit?.dayLength || '',
      solarDayLength: p.orbit?.solarDayLength || '',
      atmosphereDesc: p.atmosphere?.description || '',
      atmospherePressure: p.atmosphere?.pressure || '',
      atmosphereComp: (p.atmosphere?.composition || []).join(', '),
      geology: p.surface?.geology || '',
      surfaceFeatures: (p.surface?.features || []).join(', '),
      moonCount: Number(p.moonCount || 0),
      moonsUpdatedAt: p.moonsUpdatedAt || 'Dec 2026',
      moonsList: (p.moons || []).join(', '),
      notableMissions: (p.notableMissions || []).join(', '),
      sourceUrl: p.sources?.[0]?.url || 'https://science.nasa.gov/solar-system/planets/',
      status: p.status || 'published',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const splitList = (raw: string) =>
        raw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

      const payload: Record<string, unknown> = {
        name: form.name,
        type: form.type,
        solarOrder: Number(form.solarOrder) || 1,
        subtitle: form.subtitle,
        summary: form.summary,
        image: form.image,
        heroImage: form.image,
        mediaKind: form.mediaKind,
        mediaCredit: form.mediaCredit,
        discoveryInfo: form.discoveryInfo || undefined,
        ringsInfo: form.ringsInfo || undefined,
        interiorConfidence: form.interiorConfidence || undefined,
        moonsUpdatedAt: form.moonsUpdatedAt || undefined,
        physical: {
          diameter: form.diameter,
          axialDimensions: form.axialDimensions || undefined,
          mass: form.mass,
          gravity: form.gravity,
          density: form.density || undefined,
          escapeVelocity: form.escapeVelocity || undefined,
          averageTemp: form.averageTemp,
        },
        orbit: {
          distanceFromSun: form.distanceFromSun,
          orbitalPeriod: form.orbitalPeriod,
          orbitalSpeed: form.orbitalSpeed || undefined,
          eccentricity: form.eccentricity || undefined,
          axialTilt: form.axialTilt || undefined,
          dayLength: form.dayLength,
          solarDayLength: form.solarDayLength || undefined,
        },
        atmosphere: {
          composition: splitList(form.atmosphereComp),
          pressure: form.atmospherePressure || undefined,
          description: form.atmosphereDesc,
        },
        surface: {
          geology: form.geology,
          features: splitList(form.surfaceFeatures),
        },
        moonCount: Number(form.moonCount),
        moons: splitList(form.moonsList),
        notableMissions: splitList(form.notableMissions),
        sources: [{ name: 'NASA', url: form.sourceUrl }],
        status: form.status,
      };

      if (editingPlanet) {
        if (editingPlanet.compositionLayers) {
          payload.compositionLayers = editingPlanet.compositionLayers;
        }
        if (editingPlanet.verifiedFacts) {
          payload.verifiedFacts = editingPlanet.verifiedFacts;
        }
        await adminApi.updatePlanet(editingPlanet.id, payload);
        notify(`Updated ${form.name}. Public planet profile & catalog synced.`, 'success');
      } else {
        await adminApi.createPlanet(payload);
        notify(`Created world ${form.name}.`, 'success');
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
      notify('World deleted from database.', 'success');
      setDeleteId(null);
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-6 h-6 text-cyan-500" />
            <span>Planets &amp; Dwarf Worlds</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Manage all 8 Solar System planets &amp; 5 IAU dwarf planets—verified images, physical/orbital telemetry, media credits, and publishing status.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto shrink-0">
          {planets.find((p) => p.id === 'earth') && (
            <button
              type="button"
              onClick={() => {
                const earth = planets.find((p) => p.id === 'earth');
                if (earth) openEdit(earth);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Edit Earth (/earth)</span>
            </button>
          )}
          <Link
            to="/admin/facts?category=Earth%20%26%20Moon"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs font-semibold"
          >
            <span>Earth Facts</span>
          </Link>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Add World</span>
          </button>
        </div>
      </div>

      {/* Category Filter Bar & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
                filterCategory === cat.id
                  ? 'bg-cyan-600 text-white'
                  : 'bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-cyan-500/40'
              }`}
            >
              {cat.id} ({cat.count})
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter worlds…"
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-56 rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      ) : filteredPlanets.length === 0 ? (
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">No worlds matched this filter.</p>
          <button
            type="button"
            onClick={() => {
              setFilterCategory('All');
              setSearchQuery('');
            }}
            className="px-3.5 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPlanets.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div className="relative h-44 bg-black">
                <SafeImage
                  src={p.image}
                  fallbackSrc={DEFAULT_COSMIC_FALLBACK}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-contain p-3"
                />
                <div className="absolute top-3 left-3 right-3 flex justify-between items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/85 text-cyan-300 border border-cyan-500/35">
                    {p.type}
                  </span>
                  <StatusBadge status={p.status || 'published'} />
                </div>
                {p.mediaKind && (
                  <span className="absolute bottom-2.5 left-3 px-2 py-0.5 rounded bg-slate-950/85 border border-white/15 text-[10px] font-mono text-slate-300">
                    {p.mediaKind}
                  </span>
                )}
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">{p.name}</h3>
                    {p.solarOrder && (
                      <span className="text-[10px] font-mono text-slate-500">Order #{p.solarOrder}</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{p.subtitle}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10">
                  <div className="min-w-0 truncate">
                    Diameter: <strong>{p.physical?.diameter}</strong>
                  </div>
                  <div className="min-w-0 truncate">
                    Gravity: <strong>{p.physical?.gravity}</strong>
                  </div>
                  <div className="min-w-0 truncate">
                    Distance: <strong>{p.orbit?.distanceFromSun}</strong>
                  </div>
                  <div className="min-w-0 truncate">
                    Moons: <strong>{p.moonCount}</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-white/5">
                  <Link
                    to={p.id === 'earth' ? '/earth' : `/planets/${p.id}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    <span>View Live</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300"
                      title="Edit world"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteId(p.id)}
                      className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
                      title="Delete world"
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
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="w-full max-w-3xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-5 sm:p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {editingPlanet ? `Edit ${form.name}` : 'Add New Solar System World'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold">Name *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Classification *</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as PlanetCategory })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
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

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="space-y-1 sm:col-span-3">
                <label className="text-xs font-semibold">Subtitle *</label>
                <input required value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Solar Order</label>
                <input type="number" min={1} max={100} value={form.solarOrder} onChange={(e) => setForm({ ...form, solarOrder: Number(e.target.value) })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Summary *</label>
              <textarea required rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            </div>

            {/* Image & Attribution */}
            <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-white/10">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Planet Image URL *</label>
                <div className="flex flex-wrap sm:flex-nowrap gap-2">
                  <input required value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full sm:flex-1 min-w-0 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs" />
                  <button type="button" onClick={() => setMediaOpen(true)} className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 shrink-0">
                    <ImageIcon className="w-4 h-4 text-cyan-500" />
                    <span>Library</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Media Classification</label>
                  <select value={form.mediaKind} onChange={(e) => setForm({ ...form, mediaKind: e.target.value })} className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs">
                    <option value="Real Spacecraft Photo">Real Spacecraft Photo</option>
                    <option value="Processed Spacecraft Image">Processed Spacecraft Image</option>
                    <option value="Telescope Photograph">Telescope Photograph</option>
                    <option value="Radar-Derived Image">Radar-Derived Image</option>
                    <option value="Artist Impression">Artist Impression</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Image Credit</label>
                  <input value={form.mediaCredit} onChange={(e) => setForm({ ...form, mediaCredit: e.target.value })} placeholder="NASA/JPL-Caltech" className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs" />
                </div>
              </div>
            </div>

            {/* Physical Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Mean Diameter *</label>
                <input required value={form.diameter} onChange={(e) => setForm({ ...form, diameter: e.target.value })} placeholder="12,742 km" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Mass *</label>
                <input required value={form.mass} onChange={(e) => setForm({ ...form, mass: e.target.value })} placeholder="5.972 × 10²⁴ kg" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Surface Gravity *</label>
                <input required value={form.gravity} onChange={(e) => setForm({ ...form, gravity: e.target.value })} placeholder="9.807 m/s²" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Temperature Context *</label>
                <input required value={form.averageTemp} onChange={(e) => setForm({ ...form, averageTemp: e.target.value })} placeholder="15°C mean" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Triaxial Axes (if non-spherical)</label>
                <input value={form.axialDimensions} onChange={(e) => setForm({ ...form, axialDimensions: e.target.value })} placeholder="e.g. 2,100 × 1,680 × 1,074 km" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Mean Density</label>
                <input value={form.density} onChange={(e) => setForm({ ...form, density: e.target.value })} placeholder="5.514 g/cm³" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Escape Velocity</label>
                <input value={form.escapeVelocity} onChange={(e) => setForm({ ...form, escapeVelocity: e.target.value })} placeholder="11.186 km/s" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            {/* Orbital & Rotation Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Mean Solar Distance</label>
                <input value={form.distanceFromSun} onChange={(e) => setForm({ ...form, distanceFromSun: e.target.value })} placeholder="149.60 million km (1.00 AU)" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Orbital Period *</label>
                <input required value={form.orbitalPeriod} onChange={(e) => setForm({ ...form, orbitalPeriod: e.target.value })} placeholder="365.256 Earth days" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Sidereal Rotation *</label>
                <input required value={form.dayLength} onChange={(e) => setForm({ ...form, dayLength: e.target.value })} placeholder="23h 56m 4s" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Axial Tilt</label>
                <input value={form.axialTilt} onChange={(e) => setForm({ ...form, axialTilt: e.target.value })} placeholder="23.44°" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Mean Solar Day (if distinct)</label>
                <input value={form.solarDayLength} onChange={(e) => setForm({ ...form, solarDayLength: e.target.value })} placeholder="e.g. 175.94 Earth days" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Known Moons</label>
                <input type="number" min={0} value={form.moonCount} onChange={(e) => setForm({ ...form, moonCount: Number(e.target.value) })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Moons Updated Date</label>
                <input value={form.moonsUpdatedAt} onChange={(e) => setForm({ ...form, moonsUpdatedAt: e.target.value })} placeholder="Dec 2026" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            {/* Atmosphere, Geology, Rings, Discovery & Missions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Atmosphere Composition (comma-separated)</label>
                <input value={form.atmosphereComp} onChange={(e) => setForm({ ...form, atmosphereComp: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Notable Moons (comma-separated)</label>
                <input value={form.moonsList} onChange={(e) => setForm({ ...form, moonsList: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Atmosphere Description</label>
                <textarea rows={2} value={form.atmosphereDesc} onChange={(e) => setForm({ ...form, atmosphereDesc: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Surface &amp; Interior Notes</label>
                <textarea rows={2} value={form.geology} onChange={(e) => setForm({ ...form, geology: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Ring System Information</label>
                <input value={form.ringsInfo} onChange={(e) => setForm({ ...form, ringsInfo: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Interior Confidence</label>
                <select value={form.interiorConfidence} onChange={(e) => setForm({ ...form, interiorConfidence: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
                  <option value="Direct / Seismic & Gravity">Direct / Seismic &amp; Gravity</option>
                  <option value="Gravity & Magnetic Models">Gravity &amp; Magnetic Models</option>
                  <option value="Inferred Interior Model">Inferred Interior Model</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Exploration Missions (comma-separated)</label>
                <input value={form.notableMissions} onChange={(e) => setForm({ ...form, notableMissions: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Official Reference URL</label>
                <input type="url" value={form.sourceUrl} onChange={(e) => setForm({ ...form, sourceUrl: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Discovery Record</label>
              <input value={form.discoveryInfo} onChange={(e) => setForm({ ...form, discoveryInfo: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-white/10">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white disabled:opacity-60">
                {saving ? 'Saving…' : editingPlanet ? 'Save Changes' : 'Create World'}
              </button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal open={mediaOpen} media={media} onSelect={(url) => setForm((f) => ({ ...f, image: url }))} onClose={() => setMediaOpen(false)} />

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete World Record"
        description="Are you sure you want to permanently remove this world from the database?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
