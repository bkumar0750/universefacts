import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Tags, Trash2 } from 'lucide-react';
import { adminApi } from '../api/adminClient';
import { ConfirmDialog, useAdminToast } from '../components/AdminUI';

export const AdminCategoriesPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [categories, setCategories] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [entityType, setEntityType] = useState<'fact' | 'planet' | 'galaxy' | 'star' | 'mission' | 'general'>('fact');
  const [color, setColor] = useState('#06b6d4');
  const [description, setDescription] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const load = useCallback(() => {
    adminApi
      .getCategories()
      .then((res) => setCategories(res.categories))
      .catch((err) => notify(err.message, 'error'));
  }, [notify]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminApi.createCategory({ name, entityType, color, description });
      notify(`Category '${name}' created.`, 'success');
      setName('');
      setDescription('');
      load();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteCategory(deleteId);
      notify('Category deleted.', 'success');
      setDeleteId(null);
      load();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Tags className="w-6 h-6 text-cyan-500" />
          <span>Categories</span>
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Organize astronomy facts and cosmic objects into structured taxonomy tags.
        </p>
      </div>

      <form onSubmit={handleCreate} className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
        <div>
          <label className="text-[11px] font-semibold block mb-1">Category Name *</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Exoplanets" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
        </div>
        <div>
          <label className="text-[11px] font-semibold block mb-1">Scope</label>
          <select value={entityType} onChange={(e) => setEntityType(e.target.value as any)} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs">
            <option value="fact">Facts</option>
            <option value="planet">Planets</option>
            <option value="galaxy">Galaxies</option>
            <option value="star">Stars</option>
            <option value="mission">Missions</option>
            <option value="general">General</option>
          </select>
        </div>
        <div>
          <label className="text-[11px] font-semibold block mb-1">Description</label>
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
        </div>
        <div>
          <label className="text-[11px] font-semibold block mb-1">Accent Color</label>
          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-full h-10 p-1 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10" />
        </div>
        <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold">
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <div key={c.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color || '#06b6d4' }} />
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">{c.name}</h3>
              </div>
              <p className="text-[11px] font-mono text-slate-500 uppercase">{c.entity_type}</p>
              {c.description && <p className="text-xs text-slate-600 dark:text-slate-400">{c.description}</p>}
            </div>
            <button onClick={() => setDeleteId(c.id)} className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500" title="Delete category">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <ConfirmDialog open={Boolean(deleteId)} title="Delete Category" description="Remove this category tag?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
};
