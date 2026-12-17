import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  BookOpen,
  Clock,
  Dna,
  Edit3,
  ExternalLink,
  Eye,
  GripVertical,
  Image as ImageIcon,
  Layers,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { ConfirmDialog, MediaPickerModal, StatusBadge, useAdminToast } from '../components/AdminUI';
import {
  EvolutionChapterEditorModal,
  buildEmptyChapter,
} from '../components/EvolutionChapterEditorModal';
import type { EvolutionChapter, EvolutionEra } from '../../types/evolution';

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

const EMPTY_ERA: Omit<EvolutionEra, 'id' | 'slug'> = {
  eraNumber: 1,
  sortOrder: 1,
  title: '',
  subtitle: '',
  timeSpan: '',
  chapterRange: '',
  summary: '',
  heroImage: '/images/diversity-of-life-evolution.jpg',
  heroImageCredit: '',
  heroImageType: 'scientific-photo',
  heroImageLicense: 'Public Domain',
  heroImageSourceUrl: '',
  accentColor: '#0ea5e9',
  status: 'published',
};

export const AdminEvolutionPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [activeTab, setActiveTab] = useState<'chapters' | 'eras' | 'analytics' | 'epochs'>('chapters');

  // Evolution of Everything state
  const [eras, setEras] = useState<EvolutionEra[]>([]);
  const [chapters, setChapters] = useState<EvolutionChapter[]>([]);
  const [analytics, setAnalytics] = useState<{
    summary: {
      totalEras: number;
      totalChapters: number;
      publishedCount: number;
      draftCount: number;
      totalViews: number;
      totalCompletions: number;
      totalBookmarks: number;
    };
    chapters: {
      id: string;
      slug: string;
      chapterNumber: number;
      title: string;
      eraTitle: string;
      status: string;
      viewCount: number;
      completionCount: number;
    }[];
  } | null>(null);

  const [chapterEraFilter, setChapterEraFilter] = useState('all');
  const [chapterStatusFilter, setChapterStatusFilter] = useState('all');
  const [chapterQuery, setChapterQuery] = useState('');
  const [dragChapterIdx, setDragChapterIdx] = useState<number | null>(null);
  const [dragEraIdx, setDragEraIdx] = useState<number | null>(null);

  // Modals for Chapters & Eras
  const [chapterEditorOpen, setChapterEditorOpen] = useState(false);
  const [editingChapter, setEditingChapter] = useState<EvolutionChapter | null>(null);
  const [deleteChapterTarget, setDeleteChapterTarget] = useState<EvolutionChapter | null>(null);

  const [eraModalOpen, setEraModalOpen] = useState(false);
  const [editingEraId, setEditingEraId] = useState<string | null>(null);
  const [eraForm, setEraForm] = useState(EMPTY_ERA);
  const [savingEra, setSavingEra] = useState(false);
  const [deleteEraTarget, setDeleteEraTarget] = useState<EvolutionEra | null>(null);
  const [eraMediaOpen, setEraMediaOpen] = useState(false);

  // Preserved /evolution Overview Epochs & Infographic state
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
    Promise.all([
      adminApi.getEvolutionEras(),
      adminApi.getEvolutionChapters(),
      adminApi.getEvolutionAnalytics(),
      adminApi.getEvolution(),
      adminApi.getSettings(),
      adminApi.getMedia(),
    ])
      .then(([erasRes, chapsRes, analyticsRes, eRes, sRes, mRes]) => {
        setEras(erasRes.eras || []);
        setChapters(chapsRes.chapters || []);
        setAnalytics(analyticsRes);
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

  const filteredChapters = useMemo(() => {
    const q = chapterQuery.trim().toLowerCase();
    return chapters.filter((ch) => {
      if (chapterEraFilter !== 'all' && ch.eraId !== chapterEraFilter) return false;
      if (chapterStatusFilter !== 'all' && ch.status !== chapterStatusFilter) return false;
      if (q) {
        const hay = `${ch.title} ${ch.subtitle} ${ch.shortDescription} ${ch.chapterNumber}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [chapters, chapterEraFilter, chapterStatusFilter, chapterQuery]);

  // ── CHAPTER HANDLERS ───────────────────────────────────────────────────────
  const handleCreateChapter = () => {
    const usedNumbers = new Set(chapters.map((c) => Number(c.chapterNumber)));
    let nextNum = 1;
    while (usedNumbers.has(nextNum) && nextNum <= 100) {
      nextNum += 1;
    }
    if (nextNum > 100) {
      notify('All 100 chapter numbers (1–100) are already assigned. Edit an existing chapter instead.', 'error');
      return;
    }
    setEditingChapter(buildEmptyChapter(eras, nextNum));
    setChapterEditorOpen(true);
  };

  const handleOpenEditChapter = async (ch: EvolutionChapter) => {
    try {
      const full = await adminApi.getEvolutionChapter(ch.id);
      setEditingChapter(full.chapter);
      setChapterEditorOpen(true);
    } catch (err: any) {
      notify(err.message || 'Failed to load chapter details', 'error');
    }
  };

  const handleToggleChapterStatus = async (ch: EvolutionChapter) => {
    const nextStatus = ch.status === 'published' ? 'draft' : 'published';
    try {
      await adminApi.updateEvolutionChapterStatus(ch.id, nextStatus);
      notify(`Chapter ${ch.chapterNumber} is now ${nextStatus}`);
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  const handleMoveChapter = async (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= chapters.length || fromIdx === toIdx) return;
    const next = [...chapters];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setChapters(next);
    try {
      await adminApi.reorderEvolutionChapters(next.map((c) => c.id));
      notify('Updated chapter sequence');
    } catch (err: any) {
      notify(err.message, 'error');
      loadData();
    }
  };

  const handleConfirmDeleteChapter = async () => {
    if (!deleteChapterTarget) return;
    try {
      await adminApi.deleteEvolutionChapter(deleteChapterTarget.id);
      notify(`Deleted Chapter ${deleteChapterTarget.chapterNumber}: "${deleteChapterTarget.title}"`);
      setDeleteChapterTarget(null);
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  // ── ERA HANDLERS ───────────────────────────────────────────────────────────
  const openCreateEra = () => {
    setEditingEraId(null);
    setEraForm({ ...EMPTY_ERA, eraNumber: eras.length + 1, sortOrder: eras.length + 1 });
    setEraModalOpen(true);
  };

  const openEditEra = (era: EvolutionEra) => {
    setEditingEraId(era.id);
    setEraForm({
      eraNumber: era.eraNumber,
      sortOrder: era.sortOrder,
      title: era.title,
      subtitle: era.subtitle,
      timeSpan: era.timeSpan,
      chapterRange: era.chapterRange,
      summary: era.summary,
      heroImage: era.heroImage,
      heroImageCredit: era.heroImageCredit,
      heroImageType: era.heroImageType,
      heroImageLicense: era.heroImageLicense,
      heroImageSourceUrl: era.heroImageSourceUrl,
      accentColor: era.accentColor,
      status: era.status,
    });
    setEraModalOpen(true);
  };

  const handleSaveEra = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingEra(true);
    try {
      const payload = {
        ...eraForm,
        eraNumber: Number(eraForm.eraNumber) || 1,
        sortOrder: Number(eraForm.sortOrder) || 1,
      };
      if (editingEraId) {
        await adminApi.updateEvolutionEra(editingEraId, payload);
        notify(`Updated era "${eraForm.title}"`);
      } else {
        await adminApi.createEvolutionEra(payload);
        notify(`Created era "${eraForm.title}"`);
      }
      setEraModalOpen(false);
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
    } finally {
      setSavingEra(false);
    }
  };

  const handleMoveEra = async (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= eras.length || fromIdx === toIdx) return;
    const next = [...eras];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setEras(next);
    try {
      await adminApi.reorderEvolutionEras(next.map((e) => e.id));
      notify('Updated era order');
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
      loadData();
    }
  };

  const handleConfirmDeleteEra = async () => {
    if (!deleteEraTarget) return;
    try {
      await adminApi.deleteEvolutionEra(deleteEraTarget.id, true);
      notify(`Deleted era "${deleteEraTarget.title}"`);
      setDeleteEraTarget(null);
      loadData();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  // ── OVERVIEW EPOCHS HANDLERS (PRESERVED) ──────────────────────────────────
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
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Dna className="w-6 h-6 text-sky-500" />
            <span>Evolution Manager (Story Chapters &amp; Deep-Time Overview)</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Manage all 100+ Evolution of Everything chapters, 10 cosmic eras, reading telemetry, and /evolution overview epochs without editing code.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/evolution-of-everything"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/5"
          >
            <ExternalLink className="w-3.5 h-3.5 text-sky-500" />
            <span>Open /evolution-of-everything</span>
          </a>
          <a
            href="/evolution"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/5"
          >
            <ExternalLink className="w-3.5 h-3.5 text-emerald-500" />
            <span>Open /evolution</span>
          </a>
        </div>
      </div>

      {/* Main Mode Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto md:flex-wrap mobile-touch-scroll border-b border-slate-200 dark:border-white/10 pb-3">
        {[
          { id: 'chapters', label: `Chapters (${chapters.length})`, icon: BookOpen },
          { id: 'eras', label: `Manage Eras (${eras.length})`, icon: Layers },
          { id: 'analytics', label: 'Reading Statistics', icon: BarChart3 },
          { id: 'epochs', label: `Overview Epochs & Plate (${epochs.length})`, icon: Clock },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── TAB 1: EVOLUTION OF EVERYTHING CHAPTERS ────────────────────────── */}
      {activeTab === 'chapters' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 p-4 flex flex-col lg:flex-row gap-3 justify-between">
            <div className="flex flex-col sm:flex-row flex-wrap flex-1 gap-2.5">
              <div className="relative flex-1 min-w-0 sm:min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={chapterQuery}
                  onChange={(e) => setChapterQuery(e.target.value)}
                  placeholder="Search chapters by title or number…"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                />
              </div>
              <select
                value={chapterEraFilter}
                onChange={(e) => setChapterEraFilter(e.target.value)}
                className="w-full sm:w-auto p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
              >
                <option value="all">All Eras ({chapters.length})</option>
                {eras.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.title} ({e.publishedChapters ?? 0})
                  </option>
                ))}
              </select>
              <select
                value={chapterStatusFilter}
                onChange={(e) => setChapterStatusFilter(e.target.value)}
                className="w-full sm:w-auto p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
              >
                <option value="all">All Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleCreateChapter}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>New Chapter</span>
            </button>
          </div>

          <p className="text-[11px] font-mono text-slate-500">
            Drag and drop rows (or use Up/Down arrows when viewing unfiltered) to reorder chapters.
          </p>

          {loading ? (
            <div className="space-y-2.5 animate-pulse">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-20 rounded-xl bg-slate-200 dark:bg-slate-800" />
              ))}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredChapters.map((ch) => {
                const realIdx = chapters.findIndex((c) => c.id === ch.id);
                const canReorder =
                  chapterEraFilter === 'all' && chapterStatusFilter === 'all' && !chapterQuery.trim();
                return (
                  <div
                    key={ch.id}
                    draggable={canReorder}
                    onDragStart={() => setDragChapterIdx(realIdx)}
                    onDragOver={(e) => canReorder && e.preventDefault()}
                    onDrop={() => {
                      if (canReorder && dragChapterIdx !== null) {
                        void handleMoveChapter(dragChapterIdx, realIdx);
                      }
                      setDragChapterIdx(null);
                    }}
                    className="rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      {canReorder && (
                        <GripVertical
                          className="w-4 h-4 text-slate-400 cursor-grab shrink-0 mt-1"
                          aria-label="Drag to reorder chapter"
                        />
                      )}
                      <img
                        src={ch.heroImage || '/images/diversity-of-life-evolution.jpg'}
                        alt={ch.title}
                        className="w-16 h-12 rounded-lg object-cover bg-slate-950 border border-slate-200 dark:border-white/10 shrink-0"
                      />
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                          <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300 font-bold">
                            Ch. {ch.chapterNumber}
                          </span>
                          <span className="text-slate-500">{ch.eraTitle}</span>
                          <span className="text-slate-500">· {ch.timePeriod}</span>
                          <StatusBadge status={ch.status} />
                          <span className="text-slate-500">· {(ch.blocks || []).length} blocks</span>
                          <span className="text-slate-500">· {ch.viewCount || 0} views</span>
                        </div>
                        <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                          {ch.title}
                        </h3>
                        <p className="text-xs text-slate-500 truncate">{ch.shortDescription || ch.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0 self-end sm:self-center">
                      {canReorder && (
                        <>
                          <button
                            type="button"
                            disabled={realIdx === 0}
                            onClick={() => handleMoveChapter(realIdx, realIdx - 1)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30"
                            title="Move chapter up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={realIdx === chapters.length - 1}
                            onClick={() => handleMoveChapter(realIdx, realIdx + 1)}
                            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30"
                            title="Move chapter down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => handleToggleChapterStatus(ch)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 text-[11px] font-semibold hover:bg-slate-100 dark:hover:bg-white/5"
                      >
                        {ch.status === 'published' ? 'Unpublish' : 'Publish'}
                      </button>

                      {ch.status === 'published' && (
                        <a
                          href={`/evolution-of-everything/${ch.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-sky-600 dark:text-sky-400"
                          title="Open live chapter"
                        >
                          <Eye className="w-4 h-4" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => handleOpenEditChapter(ch)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold"
                        title="Edit chapter"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteChapterTarget(ch)}
                        className="p-2 rounded-lg hover:bg-rose-500/15 text-rose-500"
                        title="Delete chapter"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── TAB 2: MANAGE ERAS (10+ COSMIC/BIOLOGICAL ERAS) ─────────────────── */}
      {activeTab === 'eras' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Drag and drop to reorder cosmic eras. Each era anchors ~10 chapters inside the 100-chapter documentary structure.
            </p>
            <button
              type="button"
              onClick={openCreateEra}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Era</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {eras.map((era, idx) => (
              <div
                key={era.id}
                draggable
                onDragStart={() => setDragEraIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragEraIdx !== null) void handleMoveEra(dragEraIdx, idx);
                  setDragEraIdx(null);
                }}
                className="rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <GripVertical className="w-4 h-4 text-slate-400 cursor-grab shrink-0 mt-1" />
                  <img
                    src={era.heroImage || '/images/diversity-of-life-evolution.jpg'}
                    alt={era.title}
                    className="w-16 h-12 rounded-lg object-cover bg-slate-950 border border-slate-200 dark:border-white/10 shrink-0"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300 font-bold">
                        Era {era.eraNumber}
                      </span>
                      <span className="text-slate-500">{era.chapterRange}</span>
                      <span className="text-slate-500">· {era.timeSpan}</span>
                      <StatusBadge status={era.status} />
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        {era.publishedChapters ?? 0} published / {era.totalChapters ?? 0} total
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">{era.title}</h3>
                    <p className="text-xs text-slate-500 line-clamp-1">{era.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMoveEra(idx, idx - 1)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === eras.length - 1}
                    onClick={() => handleMoveEra(idx, idx + 1)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditEra(era)}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10"
                    title="Edit era"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteEraTarget(era)}
                    className="p-2 rounded-lg hover:bg-rose-500/15 text-rose-500"
                    title="Delete era"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB 3: CHAPTER READING STATISTICS ──────────────────────────────── */}
      {activeTab === 'analytics' && analytics && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
            {[
              { label: 'Published Chapters', val: analytics.summary.publishedCount },
              { label: 'Draft Chapters', val: analytics.summary.draftCount },
              { label: 'Total Chapter Views', val: analytics.summary.totalViews },
              { label: 'Completions / Bookmarks', val: `${analytics.summary.totalCompletions} / ${analytics.summary.totalBookmarks}` },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 p-4"
              >
                <span className="text-[11px] uppercase text-slate-500 block">{stat.label}</span>
                <span className="text-xl font-bold text-slate-900 dark:text-white mt-1 block">{stat.val}</span>
              </div>
            ))}
          </div>

          {/* Mobile Cards + Desktop Table */}
          <div className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden">
            <div className="md:hidden divide-y divide-slate-200/70 dark:divide-white/5 text-xs">
              {analytics.chapters.map((c) => (
                <div key={c.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-mono font-bold text-sky-600 dark:text-sky-400">Ch. {c.chapterNumber}</span>
                      <p className="font-semibold text-slate-900 dark:text-white">{c.title}</p>
                      <p className="text-[11px] text-slate-500">{c.eraTitle}</p>
                    </div>
                    <StatusBadge status={c.status as any} />
                  </div>
                  <div className="flex items-center gap-4 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                    <span>Views: <strong>{c.viewCount}</strong></span>
                    <span>Completions: <strong>{c.completionCount}</strong></span>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950 text-[11px] font-mono uppercase text-slate-500">
                    <th className="py-2.5 px-4">Ch #</th>
                    <th className="py-2.5 px-4">Chapter Title</th>
                    <th className="py-2.5 px-4">Era</th>
                    <th className="py-2.5 px-4">Status</th>
                    <th className="py-2.5 px-4 text-right">Views</th>
                    <th className="py-2.5 px-4 text-right">Completions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-white/5">
                  {analytics.chapters.map((c) => (
                    <tr key={c.id}>
                      <td className="py-2.5 px-4 font-mono font-bold">Ch. {c.chapterNumber}</td>
                      <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">{c.title}</td>
                      <td className="py-2.5 px-4 text-slate-500">{c.eraTitle}</td>
                      <td className="py-2.5 px-4">
                        <StatusBadge status={c.status as any} />
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono">{c.viewCount}</td>
                      <td className="py-2.5 px-4 text-right font-mono">{c.completionCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 4: PRESERVED /evolution OVERVIEW EPOCHS & INFOGRAPHIC PLATE ── */}
      {activeTab === 'epochs' && (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              onClick={openCreate}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Add Overview Epoch</span>
            </button>
          </div>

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
                  className="w-full sm:flex-1 min-w-0 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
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
        </div>
      )}

      {/* ── CHAPTER EDITOR MODAL ────────────────────────────────────────────── */}
      {editingChapter && (
        <EvolutionChapterEditorModal
          open={chapterEditorOpen}
          initialChapter={editingChapter}
          isEditing={Boolean(editingChapter.id)}
          eras={eras}
          media={media}
          onMediaUploaded={(item) => setMedia((prev) => [item, ...prev])}
          onClose={() => {
            setChapterEditorOpen(false);
            setEditingChapter(null);
          }}
          onSaved={loadData}
        />
      )}

      {/* ── ERA CREATE / EDIT MODAL ─────────────────────────────────────────── */}
      {eraModalOpen && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <form
            onSubmit={handleSaveEra}
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {editingEraId ? `Edit Era: "${eraForm.title}"` : 'Create Evolution Era'}
              </h2>
              <button type="button" onClick={() => setEraModalOpen(false)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">Era # *</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={eraForm.eraNumber}
                  onChange={(e) => setEraForm({ ...eraForm, eraNumber: Number(e.target.value) })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Chapter Range</label>
                <input
                  placeholder="Chapters 1–10"
                  value={eraForm.chapterRange}
                  onChange={(e) => setEraForm({ ...eraForm, chapterRange: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Status</label>
                <select
                  value={eraForm.status}
                  onChange={(e) => setEraForm({ ...eraForm, status: e.target.value as any })}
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
                <label className="text-xs font-semibold">Era Title *</label>
                <input
                  required
                  value={eraForm.title}
                  onChange={(e) => setEraForm({ ...eraForm, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Time Span *</label>
                <input
                  required
                  placeholder="13.8B – 13.6B Years Ago"
                  value={eraForm.timeSpan}
                  onChange={(e) => setEraForm({ ...eraForm, timeSpan: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Subtitle</label>
              <input
                value={eraForm.subtitle}
                onChange={(e) => setEraForm({ ...eraForm, subtitle: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Era Hero Image</label>
              <div className="flex gap-2">
                <input
                  value={eraForm.heroImage}
                  onChange={(e) => setEraForm({ ...eraForm, heroImage: e.target.value })}
                  className="flex-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => setEraMediaOpen(true)}
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold"
                >
                  Media
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold">Era Overview Summary</label>
              <textarea
                rows={3}
                value={eraForm.summary}
                onChange={(e) => setEraForm({ ...eraForm, summary: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => setEraModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEra}
                className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold disabled:opacity-60"
              >
                {savingEra ? 'Saving...' : editingEraId ? 'Update Era' : 'Create Era'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ── PRESERVED EPOCH MODAL ───────────────────────────────────────────── */}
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

      <MediaPickerModal
        open={eraMediaOpen}
        media={media}
        onClose={() => setEraMediaOpen(false)}
        onSelect={(url) => setEraForm((prev) => ({ ...prev, heroImage: url }))}
      />

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Evolution Epoch?"
        description="This will remove the epoch from /evolution and the SQLite database."
        confirmLabel="Delete Epoch"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteChapterTarget)}
        title={`Delete Chapter ${deleteChapterTarget?.chapterNumber}: "${deleteChapterTarget?.title}"?`}
        description="This permanently removes the chapter, all structured content blocks, quizzes, and references."
        confirmLabel="Delete Chapter"
        onConfirm={handleConfirmDeleteChapter}
        onCancel={() => setDeleteChapterTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteEraTarget)}
        title={`Delete Era "${deleteEraTarget?.title}"?`}
        description={
          (deleteEraTarget?.totalChapters ?? 0) > 0
            ? `Warning: This era contains ${deleteEraTarget?.totalChapters} chapter(s) that will also be deleted cleanly via cascade.`
            : 'This will remove the era from Evolution of Everything.'
        }
        confirmLabel="Delete Era"
        onConfirm={handleConfirmDeleteEra}
        onCancel={() => setDeleteEraTarget(null)}
      />
    </div>
  );
};
