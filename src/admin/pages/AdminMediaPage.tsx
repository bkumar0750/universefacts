import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, Edit3, Image as ImageIcon, Trash2, Upload, X } from 'lucide-react';
import { adminApi, type AdminMediaItem } from '../api/adminClient';
import { ConfirmDialog, useAdminToast } from '../components/AdminUI';

export const AdminMediaPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [media, setMedia] = useState<AdminMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [altText, setAltText] = useState('');
  const [credit, setCredit] = useState('');
  const [editing, setEditing] = useState<AdminMediaItem | null>(null);
  const [editAlt, setEditAlt] = useState('');
  const [editCaption, setEditCaption] = useState('');
  const [editCredit, setEditCredit] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; force: boolean } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const loadMedia = useCallback(() => {
    setLoading(true);
    adminApi
      .getMedia()
      .then((res) => setMedia(res.media))
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      notify('Image exceeds 5 MB maximum size.', 'error');
      return;
    }

    const fd = new FormData();
    fd.append('file', file);
    fd.append('altText', altText || file.name.replace(/\.[^.]+$/, ''));
    fd.append('credit', credit);

    setUploading(true);
    try {
      await adminApi.uploadMedia(fd);
      notify('Image uploaded and verified.', 'success');
      setAltText('');
      setCredit('');
      if (fileRef.current) fileRef.current.value = '';
      loadMedia();
    } catch (err: any) {
      notify(err.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveMeta = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    try {
      await adminApi.updateMedia(editing.id, {
        altText: editAlt,
        caption: editCaption,
        credit: editCredit,
        tags: editing.tags || [],
      });
      notify('Media metadata updated.', 'success');
      setEditing(null);
      loadMedia();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await adminApi.deleteMedia(deleteTarget.id, deleteTarget.force);
      notify('Media item deleted.', 'success');
      setDeleteTarget(null);
      loadMedia();
    } catch (err: any) {
      if (err.status === 409 && !deleteTarget.force) {
        notify(err.message, 'error');
        setDeleteTarget({ id: deleteTarget.id, force: true });
      } else {
        notify(err.message, 'error');
        setDeleteTarget(null);
      }
    }
  };

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <ImageIcon className="w-6 h-6 text-cyan-500" />
          <span>Media Library</span>
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Upload verified astronomy photography (JPEG, PNG, WebP, GIF up to 5 MB) with magic-byte validation.
        </p>
      </div>

      {/* Upload Box */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Alt text description (for accessibility & SEO)"
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
          />
          <input
            value={credit}
            onChange={(e) => setCredit(e.target.value)}
            placeholder="Image credit (e.g. NASA / JWST)"
            className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
          />
        </div>
        <label className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-cyan-500/30 hover:border-cyan-500 bg-cyan-500/5 cursor-pointer transition-colors">
          <Upload className="w-6 h-6 text-cyan-500 mb-2" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            {uploading ? 'Validating & uploading…' : 'Click to select an image file (Max 5 MB)'}
          </span>
          <span className="text-[11px] font-mono text-slate-500 mt-1">JPEG, PNG, WebP, or GIF</span>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      ) : media.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-center space-y-2">
          <ImageIcon className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">No Uploaded Media Assets Yet</p>
          <p className="text-xs text-slate-500">Upload your first image above to attach it to planets, galaxies, or missions.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {media.map((m) => (
            <div key={m.id} className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col justify-between">
              <div className="h-44 bg-slate-950 relative">
                <img src={m.url} alt={m.altText || m.originalName} className="w-full h-full object-cover" />
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] font-mono text-slate-300">
                  {(m.sizeBytes / 1024).toFixed(0)} KB
                </span>
              </div>
              <div className="p-4 space-y-2">
                <p className="font-semibold text-xs text-slate-900 dark:text-white truncate">{m.altText || m.originalName}</p>
                {m.credit && <p className="text-[11px] font-mono text-slate-500 truncate">Credit: {m.credit}</p>}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-white/5">
                  <button
                    onClick={() => copyUrl(m.id, m.url)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    {copiedId === m.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === m.id ? 'Copied' : 'Copy URL'}</span>
                  </button>
                  <div className="flex gap-1">
                    <button
                      onClick={() => {
                        setEditing(m);
                        setEditAlt(m.altText);
                        setEditCaption(m.caption);
                        setEditCredit(m.credit);
                      }}
                      className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10"
                      title="Edit metadata"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget({ id: m.id, force: false })}
                      className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
                      title="Delete media"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <form onSubmit={handleSaveMeta} className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2">
              <h3 className="font-display font-bold text-base">Edit Image Metadata</h3>
              <button type="button" onClick={() => setEditing(null)} className="text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
            </div>
            <input placeholder="Alt Text" value={editAlt} onChange={(e) => setEditAlt(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            <input placeholder="Caption" value={editCaption} onChange={(e) => setEditCaption(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            <input placeholder="Credit" value={editCredit} onChange={(e) => setEditCredit(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-xl text-xs bg-slate-100 dark:bg-slate-800">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-600 text-white">Save Metadata</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={deleteTarget?.force ? 'Force Delete Referenced Media' : 'Delete Media Asset'}
        description={
          deleteTarget?.force
            ? 'This image is currently referenced by published content. Force deleting it will leave broken image references unless updated.'
            : 'Permanently delete this uploaded media file from disk and database?'
        }
        confirmLabel={deleteTarget?.force ? 'Force Delete' : 'Delete'}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
