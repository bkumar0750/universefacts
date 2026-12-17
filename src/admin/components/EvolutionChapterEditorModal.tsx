import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  GripVertical,
  Image as ImageIcon,
  Layers,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { MediaPickerModal, useAdminToast } from './AdminUI';
import { EvolutionChapterRenderer } from '../../components/evolution/EvolutionChapterRenderer';
import type {
  ChapterContentBlock,
  ChapterContentBlockType,
  EvolutionChapter,
  EvolutionEra,
  EvolutionStatus,
} from '../../types/evolution';

const BLOCK_TYPE_OPTIONS: { type: ChapterContentBlockType; label: string }[] = [
  { type: 'heading', label: 'Section Heading' },
  { type: 'paragraph', label: 'Paragraph' },
  { type: 'image', label: 'Image (with Credit)' },
  { type: 'gallery', label: 'Image Gallery' },
  { type: 'video', label: 'Video Embed / Link' },
  { type: 'quote', label: 'Quote' },
  { type: 'timeline', label: 'Timeline Block' },
  { type: 'fact', label: 'Did You Know / Fact' },
  { type: 'science', label: 'Scientific Explanation' },
  { type: 'comparison', label: 'Comparison Columns' },
  { type: 'diagram', label: 'Interactive Diagram' },
  { type: 'quiz', label: 'Inline Quiz' },
  { type: 'reference', label: 'Reference Block' },
];

function createEmptyBlock(type: ChapterContentBlockType, sortOrder: number): ChapterContentBlock {
  const base: ChapterContentBlock = {
    id: `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type,
    sortOrder,
  };
  switch (type) {
    case 'heading':
      return { ...base, heading: 'New Section Heading', headingLevel: 2 };
    case 'paragraph':
      return { ...base, text: '' };
    case 'image':
      return {
        ...base,
        imageUrl: '',
        imageAlt: '',
        imageCaption: '',
        imageCredit: '',
        mediaType: 'scientific-photo',
      };
    case 'gallery':
      return {
        ...base,
        galleryItems: [
          { url: '', alt: '', caption: '', credit: '', mediaType: 'scientific-photo' },
        ],
      };
    case 'video':
      return { ...base, videoTitle: '', videoUrl: '' };
    case 'quote':
      return { ...base, quoteText: '', quoteAttribution: '' };
    case 'timeline':
      return { ...base, timelineEvents: [{ timeLabel: '', title: '', detail: '' }] };
    case 'fact':
      return { ...base, factTitle: '', factDetail: '' };
    case 'science':
      return { ...base, scienceTitle: '', scienceBody: '', evidenceLevel: 'established' };
    case 'comparison':
      return {
        ...base,
        comparisonTitle: 'Scientific Comparison',
        comparisonLeft: { label: 'Before / State A', metrics: [{ key: 'Metric', value: 'Value' }] },
        comparisonRight: { label: 'After / State B', metrics: [{ key: 'Metric', value: 'Value' }] },
      };
    case 'diagram':
      return {
        ...base,
        diagram: {
          diagramKind: 'custom-nodes',
          title: 'Interactive Transition Stages',
          caption: '',
          nodes: [
            { label: 'Stage 1', metric: 'Epoch / Scale', note: 'Description' },
            { label: 'Stage 2', metric: 'Epoch / Scale', note: 'Description' },
          ],
        },
      };
    case 'quiz':
      return {
        ...base,
        quizQuestions: [
          {
            id: `q-${Date.now()}`,
            question: 'Sample check question?',
            options: ['Option A', 'Option B'],
            correctIndex: 0,
            explanation: '',
          },
        ],
      };
    case 'reference':
      return {
        ...base,
        references: [{ id: `ref-${Date.now()}`, title: '', source: '', url: '', evidenceType: 'peer-reviewed' }],
      };
  }
}

export function buildEmptyChapter(eras: EvolutionEra[], nextChapterNum = 1): EvolutionChapter {
  const firstEra = eras[0];
  return {
    id: '',
    slug: '',
    eraId: firstEra?.id || 'era-01-beginning',
    chapterNumber: nextChapterNum,
    sortOrder: nextChapterNum,
    title: '',
    subtitle: '',
    shortDescription: '',
    timePeriod: '',
    heroImage: firstEra?.heroImage || '/images/diversity-of-life-evolution.jpg',
    heroImageAlt: '',
    heroImageCredit: '',
    heroImageSourceUrl: '',
    heroImageLicense: '',
    heroImageType: 'scientific-photo',
    introduction: '',
    estimatedReadMinutes: 5,
    blocks: [createEmptyBlock('heading', 1), createEmptyBlock('paragraph', 2)],
    timeline: [],
    discoveries: [],
    interestingFacts: [],
    scientificEvidence: '',
    evidenceCategory: 'established',
    references: [],
    quiz: [],
    relatedChapterSlugs: [],
    nextPreviewHook: '',
    visualTheme: 'cosmic',
    seoTitle: '',
    seoDescription: '',
    viewCount: 0,
    completionCount: 0,
    status: 'draft',
  };
}

interface EvolutionChapterEditorModalProps {
  open: boolean;
  initialChapter: EvolutionChapter;
  isEditing: boolean;
  eras: EvolutionEra[];
  media: AdminMediaItem[];
  onMediaUploaded: (item: AdminMediaItem) => void;
  onClose: () => void;
  onSaved: () => void;
}

export const EvolutionChapterEditorModal: React.FC<EvolutionChapterEditorModalProps> = ({
  open,
  initialChapter,
  isEditing,
  eras,
  media,
  onMediaUploaded,
  onClose,
  onSaved,
}) => {
  const { notify } = useAdminToast();
  const [form, setForm] = useState<EvolutionChapter>(initialChapter);
  const [sectionTab, setSectionTab] = useState<'core' | 'blocks' | 'science' | 'quiz' | 'seo'>('core');
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [autosaveStatus, setAutosaveStatus] = useState<string>('');
  const [pickerTarget, setPickerTarget] = useState<'hero' | { blockIdx: number } | null>(null);
  const [newBlockType, setNewBlockType] = useState<ChapterContentBlockType>('paragraph');
  const [dragBlockIdx, setDragBlockIdx] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadTargetRef = useRef<'hero' | { blockIdx: number }>('hero');
  const autosaveKey = `uf_admin_evo_draft_${isEditing ? initialChapter.id : 'new'}`;

  useEffect(() => {
    if (!open) return;
    setPreviewMode(false);
    setSectionTab('core');
    try {
      const savedDraft = window.localStorage.getItem(autosaveKey);
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft) as { chapter: EvolutionChapter; savedAt: string };
        if (parsed?.chapter && parsed.chapter.title) {
          setForm(parsed.chapter);
          setDirty(true);
          setAutosaveStatus(`Restored auto-saved draft (${new Date(parsed.savedAt).toLocaleTimeString()})`);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }
    setForm(initialChapter);
    setDirty(false);
    setAutosaveStatus('');
  }, [open, initialChapter, autosaveKey]);

  // Auto-save draft locally every 3s while dirty so admin never loses content
  useEffect(() => {
    if (!open || !dirty) return;
    const t = setTimeout(() => {
      try {
        window.localStorage.setItem(autosaveKey, JSON.stringify({ chapter: form, savedAt: new Date().toISOString() }));
        setAutosaveStatus(`Draft auto-saved locally at ${new Date().toLocaleTimeString()}`);
      } catch {
        // ignore quota errors
      }
    }, 2500);
    return () => clearTimeout(t);
  }, [open, dirty, form, autosaveKey]);

  if (!open) return null;

  const updateField = <K extends keyof EvolutionChapter>(key: K, val: EvolutionChapter[K]) => {
    setDirty(true);
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const handleRequestClose = () => {
    if (dirty && !window.confirm('You have unsaved changes in this chapter. Discard edits and close?')) {
      return;
    }
    onClose();
  };

  const handleSave = async (targetStatus?: EvolutionStatus) => {
    const finalStatus = targetStatus ?? form.status;
    if (!form.title.trim() || form.title.trim().length < 3) {
      notify('Chapter title must be at least 3 characters.', 'error');
      return;
    }
    const chNum = Number(form.chapterNumber);
    if (!Number.isInteger(chNum) || chNum < 1 || chNum > 100) {
      notify('Chapter number must be an integer between 1 and 100.', 'error');
      return;
    }
    if (finalStatus === 'published' && !form.introduction.trim() && form.blocks.length === 0) {
      notify('To publish, add an introduction or at least one content block.', 'error');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...form,
        status: finalStatus,
        blocks: form.blocks.map((b, idx) => ({ ...b, sortOrder: idx + 1 })),
        chapterNumber: Number(form.chapterNumber) || 1,
        sortOrder: Number(form.sortOrder) || Number(form.chapterNumber) || 1,
        estimatedReadMinutes: Number(form.estimatedReadMinutes) || 5,
      };

      if (isEditing && form.id) {
        await adminApi.updateEvolutionChapter(form.id, payload);
        notify(`Saved Chapter ${payload.chapterNumber}: "${payload.title}" (${finalStatus})`);
      } else {
        await adminApi.createEvolutionChapter(payload);
        notify(`Created Chapter ${payload.chapterNumber}: "${payload.title}" (${finalStatus})`);
      }
      try {
        window.localStorage.removeItem(autosaveKey);
      } catch {
        // ignore
      }
      setDirty(false);
      onSaved();
      onClose();
    } catch (err: any) {
      notify(err.message || 'Failed to save chapter', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('altText', form.title || file.name);
    fd.append('tags', 'evolution-of-everything');
    try {
      const res = await adminApi.uploadMedia(fd);
      onMediaUploaded(res.media);
      if (uploadTargetRef.current === 'hero') {
        updateField('heroImage', res.media.url);
      } else {
        const idx = uploadTargetRef.current.blockIdx;
        setBlocks((prev) => prev.map((b, i) => (i === idx ? { ...b, imageUrl: res.media.url } : b)));
      }
      notify('Uploaded image to Media Library and attached to chapter');
    } catch (err: any) {
      notify(err.message || 'Image upload failed', 'error');
    } finally {
      e.target.value = '';
    }
  };

  const setBlocks = (updater: (prev: ChapterContentBlock[]) => ChapterContentBlock[]) => {
    setDirty(true);
    setForm((prev) => ({ ...prev, blocks: updater(prev.blocks || []) }));
  };

  const moveBlock = (from: number, to: number) => {
    if (to < 0 || to >= form.blocks.length || from === to) return;
    setBlocks((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next.map((b, idx) => ({ ...b, sortOrder: idx + 1 }));
    });
  };

  const currentEra = eras.find((e) => e.id === form.eraId) || null;

  return (
    <div className="fixed inset-0 z-[105] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-6xl h-[100dvh] sm:h-[92vh] rounded-none sm:rounded-2xl bg-white dark:bg-slate-900 border-0 sm:border border-slate-200 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden">
        {/* Top Editor Header */}
        <div className="px-3 sm:px-6 py-3 border-b border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-slate-50 dark:bg-slate-950 shrink-0">
          <div className="flex items-start justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <h2 className="font-display font-bold text-sm sm:text-lg text-slate-900 dark:text-white truncate">
                {isEditing ? `Edit Chapter ${form.chapterNumber}: ${form.title || 'Untitled'}` : 'Create New Chapter'}
              </h2>
              {autosaveStatus && <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">{autosaveStatus}</p>}
            </div>
            <button
              type="button"
              onClick={handleRequestClose}
              className="sm:hidden p-2 -mr-1 -mt-1 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white shrink-0"
              aria-label="Close chapter editor"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setPreviewMode((p) => !p)}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs font-semibold border transition-colors ${
                previewMode
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{previewMode ? 'Editor' : 'Preview'}</span>
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('draft')}
              className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-50"
            >
              Save Draft
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('published')}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving…' : form.status === 'published' ? 'Save Published' : 'Publish'}</span>
            </button>

            <button
              type="button"
              onClick={handleRequestClose}
              className="hidden sm:inline-flex p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white"
              aria-label="Close chapter editor"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Hidden quick uploader */}
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleQuickUpload} />

        {/* Body: Live Preview OR Structured Editor Tabs */}
        {previewMode ? (
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-50 dark:bg-[#050914]">
            <EvolutionChapterRenderer chapter={form} era={currentEra} isPreviewBanner />
          </div>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Section Sub-Nav */}
            <div className="px-3 sm:px-6 py-2 border-b border-slate-200 dark:border-white/10 flex items-center gap-1.5 overflow-x-auto md:flex-wrap mobile-touch-scroll bg-white dark:bg-slate-900 shrink-0">
              {[
                { id: 'core', label: '1. Metadata & Hero' },
                { id: 'blocks', label: `2. Blocks (${form.blocks.length})` },
                { id: 'science', label: '3. Timeline & Facts' },
                { id: 'quiz', label: `4. Quiz (${form.quiz.length}) & Refs (${form.references.length})` },
                { id: 'seo', label: '5. Hook & SEO' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSectionTab(t.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    sectionTab === t.id
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* TAB 1: METADATA & HERO */}
              {sectionTab === 'core' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold">Chapter # (1–100) *</label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={form.chapterNumber}
                        onChange={(e) => updateField('chapterNumber', Number(e.target.value))}
                        className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-semibold">Parent Era *</label>
                      <select
                        value={form.eraId}
                        onChange={(e) => updateField('eraId', e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                      >
                        {eras.map((e) => (
                          <option key={e.id} value={e.id}>
                            {e.title} ({e.chapterRange})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold">Publication Status</label>
                      <select
                        value={form.status}
                        onChange={(e) => updateField('status', e.target.value as EvolutionStatus)}
                        className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold">Chapter Title *</label>
                      <input
                        value={form.title}
                        onChange={(e) => updateField('title', e.target.value)}
                        placeholder="e.g. The Emergence of Homo sapiens"
                        className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold">URL Slug (auto if blank)</label>
                      <input
                        value={form.slug}
                        onChange={(e) => updateField('slug', e.target.value)}
                        placeholder="emergence-of-homo-sapiens"
                        className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-semibold">Subtitle</label>
                      <input
                        value={form.subtitle}
                        onChange={(e) => updateField('subtitle', e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold">Time Period &amp; Read Mins</label>
                      <div className="flex gap-2">
                        <input
                          value={form.timePeriod}
                          onChange={(e) => updateField('timePeriod', e.target.value)}
                          placeholder="~315 kya – Present"
                          className="flex-1 min-w-0 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                        />
                        <input
                          type="number"
                          min={1}
                          max={60}
                          value={form.estimatedReadMinutes}
                          onChange={(e) => updateField('estimatedReadMinutes', Number(e.target.value))}
                          className="w-16 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Short Card Summary</label>
                    <textarea
                      rows={2}
                      value={form.shortDescription}
                      onChange={(e) => updateField('shortDescription', e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Chapter Opening Introduction *</label>
                    <textarea
                      rows={3}
                      value={form.introduction}
                      onChange={(e) => updateField('introduction', e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                    />
                  </div>

                  {/* Hero Image Config */}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">Hero Visual &amp; Attribution</span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setPickerTarget('hero')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 text-xs font-semibold"
                        >
                          <ImageIcon className="w-3.5 h-3.5" /> Media Library
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            uploadTargetRef.current = 'hero';
                            fileInputRef.current?.click();
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold"
                        >
                          <Upload className="w-3.5 h-3.5" /> Upload Image
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        value={form.heroImage}
                        onChange={(e) => updateField('heroImage', e.target.value)}
                        placeholder="https://... or /uploads/..."
                        className="sm:col-span-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-mono"
                      />
                      <select
                        value={form.heroImageType}
                        onChange={(e) => updateField('heroImageType', e.target.value as any)}
                        className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                      >
                        <option value="scientific-photo">Scientific Photo / Archive</option>
                        <option value="educational-illustration">Educational Illustration</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        value={form.heroImageCredit}
                        onChange={(e) => updateField('heroImageCredit', e.target.value)}
                        placeholder="Image Credit (e.g. NASA/STScI)"
                        className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                      />
                      <input
                        value={form.heroImageLicense}
                        onChange={(e) => updateField('heroImageLicense', e.target.value)}
                        placeholder="License (e.g. Public Domain / CC BY 4.0)"
                        className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                      />
                      <input
                        value={form.heroImageAlt}
                        onChange={(e) => updateField('heroImageAlt', e.target.value)}
                        placeholder="Descriptive Alt Text"
                        className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: 13-TYPE STRUCTURED BLOCK EDITOR */}
              {sectionTab === 'blocks' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10">
                    <span className="text-xs font-semibold flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-sky-500" />
                      Add Documentary Content Block (13 Types Supported)
                    </span>
                    <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                      <select
                        value={newBlockType}
                        onChange={(e) => setNewBlockType(e.target.value as ChapterContentBlockType)}
                        className="flex-1 min-w-0 sm:flex-none p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                      >
                        {BLOCK_TYPE_OPTIONS.map((opt) => (
                          <option key={opt.type} value={opt.type}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          setBlocks((prev) => [...prev, createEmptyBlock(newBlockType, prev.length + 1)])
                        }
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Block</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {form.blocks.map((blk, bIdx) => (
                      <div
                        key={blk.id || bIdx}
                        draggable
                        onDragStart={() => setDragBlockIdx(bIdx)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (dragBlockIdx !== null) moveBlock(dragBlockIdx, bIdx);
                          setDragBlockIdx(null);
                        }}
                        className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-950 p-4 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <GripVertical className="w-4 h-4 text-slate-400 cursor-grab" />
                            <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-600 dark:text-sky-300 text-[10px] font-mono font-bold uppercase">
                              #{bIdx + 1} · {blk.type}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={bIdx === 0}
                              onClick={() => moveBlock(bIdx, bIdx - 1)}
                              className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 disabled:opacity-30"
                              title="Move block up"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={bIdx === form.blocks.length - 1}
                              onClick={() => moveBlock(bIdx, bIdx + 1)}
                              className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 disabled:opacity-30"
                              title="Move block down"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setBlocks((prev) => prev.filter((_, i) => i !== bIdx))}
                              className="p-2 rounded-lg text-rose-500 hover:bg-rose-500/15"
                              title="Delete block"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {blk.type === 'heading' && (
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              value={blk.heading || ''}
                              onChange={(e) =>
                                setBlocks((p) => p.map((x, i) => (i === bIdx ? { ...x, heading: e.target.value } : x)))
                              }
                              placeholder="Heading text"
                              className="flex-1 min-w-0 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-bold"
                            />
                            <select
                              value={blk.headingLevel || 2}
                              onChange={(e) =>
                                setBlocks((p) =>
                                  p.map((x, i) => (i === bIdx ? { ...x, headingLevel: Number(e.target.value) as 2 | 3 } : x)),
                                )
                              }
                              className="w-full sm:w-auto p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                            >
                              <option value={2}>H2 Major</option>
                              <option value={3}>H3 Sub</option>
                            </select>
                          </div>
                        )}

                        {blk.type === 'paragraph' && (
                          <textarea
                            rows={3}
                            value={blk.text || ''}
                            onChange={(e) =>
                              setBlocks((p) => p.map((x, i) => (i === bIdx ? { ...x, text: e.target.value } : x)))
                            }
                            placeholder="Write scientific storytelling paragraph..."
                            className="w-full p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                          />
                        )}

                        {blk.type === 'image' && (
                          <div className="space-y-2">
                            <div className="flex flex-wrap gap-2">
                              <input
                                value={blk.imageUrl || ''}
                                onChange={(e) =>
                                  setBlocks((p) => p.map((x, i) => (i === bIdx ? { ...x, imageUrl: e.target.value } : x)))
                                }
                                placeholder="Image URL"
                                className="flex-1 min-w-0 w-full sm:w-auto p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-mono"
                              />
                              <button
                                type="button"
                                onClick={() => setPickerTarget({ blockIdx: bIdx })}
                                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 text-xs"
                              >
                                Pick Media
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              <input
                                value={blk.imageCaption || ''}
                                onChange={(e) =>
                                  setBlocks((p) =>
                                    p.map((x, i) => (i === bIdx ? { ...x, imageCaption: e.target.value } : x)),
                                  )
                                }
                                placeholder="Caption"
                                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                              />
                              <input
                                value={blk.imageCredit || ''}
                                onChange={(e) =>
                                  setBlocks((p) =>
                                    p.map((x, i) => (i === bIdx ? { ...x, imageCredit: e.target.value } : x)),
                                  )
                                }
                                placeholder="Credit"
                                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                              />
                              <select
                                value={blk.mediaType || 'scientific-photo'}
                                onChange={(e) =>
                                  setBlocks((p) =>
                                    p.map((x, i) => (i === bIdx ? { ...x, mediaType: e.target.value as any } : x)),
                                  )
                                }
                                className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                              >
                                <option value="scientific-photo">Scientific Photo</option>
                                <option value="educational-illustration">Educational Illustration</option>
                              </select>
                            </div>
                          </div>
                        )}

                        {blk.type === 'fact' && (
                          <div className="space-y-2">
                            <input
                              value={blk.factTitle || ''}
                              onChange={(e) =>
                                setBlocks((p) => p.map((x, i) => (i === bIdx ? { ...x, factTitle: e.target.value } : x)))
                              }
                              placeholder="Did You Know? Title"
                              className="w-full p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-semibold"
                            />
                            <textarea
                              rows={2}
                              value={blk.factDetail || ''}
                              onChange={(e) =>
                                setBlocks((p) => p.map((x, i) => (i === bIdx ? { ...x, factDetail: e.target.value } : x)))
                              }
                              placeholder="Fact explanation..."
                              className="w-full p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                            />
                          </div>
                        )}

                        {blk.type === 'science' && (
                          <div className="space-y-2">
                            <div className="flex flex-col sm:flex-row gap-2">
                              <input
                                value={blk.scienceTitle || ''}
                                onChange={(e) =>
                                  setBlocks((p) =>
                                    p.map((x, i) => (i === bIdx ? { ...x, scienceTitle: e.target.value } : x)),
                                  )
                                }
                                placeholder="Scientific Explanation Heading"
                                className="flex-1 min-w-0 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-semibold"
                              />
                              <select
                                value={blk.evidenceLevel || 'established'}
                                onChange={(e) =>
                                  setBlocks((p) =>
                                    p.map((x, i) => (i === bIdx ? { ...x, evidenceLevel: e.target.value as any } : x)),
                                  )
                                }
                                className="w-full sm:w-auto p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                              >
                                <option value="established">Established Science</option>
                                <option value="mixed">Evidence + Open Frontier</option>
                                <option value="hypothesis">Hypothesis</option>
                                <option value="speculation">Future Speculation</option>
                              </select>
                            </div>
                            <textarea
                              rows={3}
                              value={blk.scienceBody || ''}
                              onChange={(e) =>
                                setBlocks((p) => p.map((x, i) => (i === bIdx ? { ...x, scienceBody: e.target.value } : x)))
                              }
                              placeholder="Scientific evidence and uncertainty bounds..."
                              className="w-full p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                            />
                          </div>
                        )}

                        {blk.type === 'quote' && (
                          <div className="space-y-2">
                            <textarea
                              rows={2}
                              value={blk.quoteText || ''}
                              onChange={(e) =>
                                setBlocks((p) => p.map((x, i) => (i === bIdx ? { ...x, quoteText: e.target.value } : x)))
                              }
                              placeholder="Quote text"
                              className="w-full p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                            />
                            <input
                              value={blk.quoteAttribution || ''}
                              onChange={(e) =>
                                setBlocks((p) =>
                                  p.map((x, i) => (i === bIdx ? { ...x, quoteAttribution: e.target.value } : x)),
                                )
                              }
                              placeholder="Attribution"
                              className="w-full p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                            />
                          </div>
                        )}

                        {blk.type === 'video' && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              value={blk.videoTitle || ''}
                              onChange={(e) =>
                                setBlocks((p) => p.map((x, i) => (i === bIdx ? { ...x, videoTitle: e.target.value } : x)))
                              }
                              placeholder="Video title"
                              className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                            />
                            <input
                              value={blk.videoUrl || ''}
                              onChange={(e) =>
                                setBlocks((p) => p.map((x, i) => (i === bIdx ? { ...x, videoUrl: e.target.value } : x)))
                              }
                              placeholder="YouTube embed or NASA video link"
                              className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-mono"
                            />
                          </div>
                        )}

                        {(blk.type === 'gallery' ||
                          blk.type === 'timeline' ||
                          blk.type === 'comparison' ||
                          blk.type === 'diagram' ||
                          blk.type === 'quiz' ||
                          blk.type === 'reference') && (
                          <textarea
                            rows={4}
                            value={JSON.stringify(blk, null, 2)}
                            onChange={(e) => {
                              try {
                                const parsed = JSON.parse(e.target.value) as ChapterContentBlock;
                                setBlocks((p) => p.map((x, i) => (i === bIdx ? { ...parsed, id: x.id, type: x.type } : x)));
                              } catch {
                                // ignore partial invalid JSON while typing
                              }
                            }}
                            className="w-full p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-[11px] font-mono"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: TIMELINE, DISCOVERIES & INTERESTING FACTS */}
              {sectionTab === 'science' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-semibold">Primary Scientific Evidence Summary</label>
                      <textarea
                        rows={2}
                        value={form.scientificEvidence}
                        onChange={(e) => updateField('scientificEvidence', e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold">Evidence Tier</label>
                      <select
                        value={form.evidenceCategory}
                        onChange={(e) => updateField('evidenceCategory', e.target.value as any)}
                        className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                      >
                        <option value="established">Established Science</option>
                        <option value="mixed">Established + Open Frontier</option>
                        <option value="hypothesis">Hypothesis / Frontier</option>
                      </select>
                    </div>
                  </div>

                  {/* Timeline events */}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Chapter Timeline Milestones ({form.timeline.length})</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateField('timeline', [...form.timeline, { timeLabel: '', title: '', detail: '' }])
                        }
                        className="px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold"
                      >
                        + Add Event
                      </button>
                    </div>
                    {form.timeline.map((t, idx) => (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start">
                        <input
                          value={t.timeLabel}
                          onChange={(e) => {
                            const next = [...form.timeline];
                            next[idx] = { ...t, timeLabel: e.target.value };
                            updateField('timeline', next);
                          }}
                          placeholder="Time label"
                          className="sm:col-span-3 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-mono"
                        />
                        <input
                          value={t.title}
                          onChange={(e) => {
                            const next = [...form.timeline];
                            next[idx] = { ...t, title: e.target.value };
                            updateField('timeline', next);
                          }}
                          placeholder="Milestone title"
                          className="sm:col-span-3 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                        />
                        <input
                          value={t.detail}
                          onChange={(e) => {
                            const next = [...form.timeline];
                            next[idx] = { ...t, detail: e.target.value };
                            updateField('timeline', next);
                          }}
                          placeholder="Scientific detail"
                          className="sm:col-span-5 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => updateField('timeline', form.timeline.filter((_, i) => i !== idx))}
                          className="sm:col-span-1 p-2 text-rose-500"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Interesting Facts */}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Did You Know? Bullet Facts ({form.interestingFacts.length})</span>
                      <button
                        type="button"
                        onClick={() => updateField('interestingFacts', [...form.interestingFacts, ''])}
                        className="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-xs font-semibold"
                      >
                        + Add Fact
                      </button>
                    </div>
                    {form.interestingFacts.map((fact, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          value={fact}
                          onChange={(e) => {
                            const next = [...form.interestingFacts];
                            next[idx] = e.target.value;
                            updateField('interestingFacts', next);
                          }}
                          placeholder="Verified interesting scientific fact..."
                          className="flex-1 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateField('interestingFacts', form.interestingFacts.filter((_, i) => i !== idx))
                          }
                          className="p-2 text-rose-500"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: QUIZ & REFERENCES */}
              {sectionTab === 'quiz' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Knowledge Check Questions ({form.quiz.length})</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateField('quiz', [
                            ...form.quiz,
                            {
                              id: `q-${Date.now()}`,
                              question: '',
                              options: ['', ''],
                              correctIndex: 0,
                              explanation: '',
                            },
                          ])
                        }
                        className="px-2.5 py-1 rounded-lg bg-sky-600 text-white text-xs font-semibold"
                      >
                        + Add Question
                      </button>
                    </div>
                    {form.quiz.map((q, qi) => (
                      <div key={q.id || qi} className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 space-y-2">
                        <div className="flex gap-2">
                          <input
                            value={q.question}
                            onChange={(e) => {
                              const next = [...form.quiz];
                              next[qi] = { ...q, question: e.target.value };
                              updateField('quiz', next);
                            }}
                            placeholder={`Question ${qi + 1}`}
                            className="flex-1 min-w-0 p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-semibold"
                          />
                          <button
                            type="button"
                            onClick={() => updateField('quiz', form.quiz.filter((_, i) => i !== qi))}
                            className="p-2 text-rose-500 shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <input
                          value={q.options.join(' | ')}
                          onChange={(e) => {
                            const next = [...form.quiz];
                            next[qi] = { ...q, options: e.target.value.split('|').map((s) => s.trim()) };
                            updateField('quiz', next);
                          }}
                          placeholder="Options separated by | (e.g. Option A | Option B | Option C)"
                          className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                        />
                        <div className="flex flex-wrap gap-2">
                          <input
                            type="number"
                            min={0}
                            max={Math.max(0, q.options.length - 1)}
                            value={q.correctIndex}
                            onChange={(e) => {
                              const next = [...form.quiz];
                              next[qi] = { ...q, correctIndex: Number(e.target.value) };
                              updateField('quiz', next);
                            }}
                            className="w-24 sm:w-28 p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono shrink-0"
                            title="0-based correct option index"
                          />
                          <input
                            value={q.explanation}
                            onChange={(e) => {
                              const next = [...form.quiz];
                              next[qi] = { ...q, explanation: e.target.value };
                              updateField('quiz', next);
                            }}
                            placeholder="Explanation shown after answering"
                            className="flex-1 min-w-0 p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Scientific References */}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Scientific Citations ({form.references.length})</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateField('references', [
                            ...form.references,
                            { id: `ref-${Date.now()}`, title: '', source: '', url: '', evidenceType: 'peer-reviewed' },
                          ])
                        }
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                      >
                        + Add Citation
                      </button>
                    </div>
                    {form.references.map((ref, ri) => (
                      <div key={ref.id || ri} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                        <input
                          value={ref.title}
                          onChange={(e) => {
                            const next = [...form.references];
                            next[ri] = { ...ref, title: e.target.value };
                            updateField('references', next);
                          }}
                          placeholder="Citation title"
                          className="sm:col-span-4 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                        />
                        <input
                          value={ref.source}
                          onChange={(e) => {
                            const next = [...form.references];
                            next[ri] = { ...ref, source: e.target.value };
                            updateField('references', next);
                          }}
                          placeholder="Institution / Journal"
                          className="sm:col-span-3 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs"
                        />
                        <input
                          value={ref.url}
                          onChange={(e) => {
                            const next = [...form.references];
                            next[ri] = { ...ref, url: e.target.value };
                            updateField('references', next);
                          }}
                          placeholder="https://..."
                          className="sm:col-span-4 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => updateField('references', form.references.filter((_, i) => i !== ri))}
                          className="sm:col-span-1 p-2 text-rose-500"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: NEXT PREVIEW HOOK, RELATED & SEO */}
              {sectionTab === 'seo' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Next Chapter Engaging Preview Hook</label>
                    <textarea
                      rows={3}
                      value={form.nextPreviewHook}
                      onChange={(e) => updateField('nextPreviewHook', e.target.value)}
                      placeholder="e.g. You have seen how early life emerged. But how did complex cells eventually transform our planet?"
                      className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">Related Chapter Slugs (comma-separated)</label>
                    <input
                      value={form.relatedChapterSlugs.join(', ')}
                      onChange={(e) =>
                        updateField(
                          'relatedChapterSlugs',
                          e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        )
                      }
                      className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold">SEO Title</label>
                      <input
                        value={form.seoTitle}
                        onChange={(e) => updateField('seoTitle', e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold">Visual Theme Preset</label>
                      <input
                        value={form.visualTheme}
                        onChange={(e) => updateField('visualTheme', e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold">SEO Meta Description</label>
                    <textarea
                      rows={2}
                      value={form.seoDescription}
                      onChange={(e) => updateField('seoDescription', e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <MediaPickerModal
        open={Boolean(pickerTarget)}
        media={media}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (pickerTarget === 'hero') {
            updateField('heroImage', url);
          } else if (pickerTarget && typeof pickerTarget === 'object') {
            const idx = pickerTarget.blockIdx;
            setBlocks((prev) => prev.map((b, i) => (i === idx ? { ...b, imageUrl: url } : b)));
          }
          setPickerTarget(null);
        }}
      />
    </div>
  );
};
