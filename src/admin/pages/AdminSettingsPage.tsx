import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Save, Settings } from 'lucide-react';
import { adminApi } from '../api/adminClient';
import { useAdminToast } from '../components/AdminUI';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';

export const AdminSettingsPage: React.FC = () => {
  const { t } = useTranslation(['admin']);
  const { notify } = useAdminToast();
  const [settings, setSettings] = useState({
    siteName: 'UniverseFacts',
    brandSubtitle: 'Interactive Cosmic Atlas',
    heroHeadline: 'The Universe Is Infinite',
    heroDescription: '',
    contactEmail: 'imbhuvi91@gmail.com',
    nasaApodEnabled: true,
    nasaNeoEnabled: true,
    exoplanetLiveEnabled: true,
    announcementBanner: '',
    analyticsEnabled: true,
    evolutionInfographicUrl: '/images/diversity-of-life-evolution.jpg',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi
      .getSettings()
      .then((res) => setSettings((prev) => ({ ...prev, ...res.settings })))
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.updateSettings(settings);
      notify(t('admin:settings.savedToast'), 'success');
    } catch (err: any) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />;
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-cyan-500" />
          <span>{t('admin:settings.title')}</span>
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          {t('admin:settings.subtitle')}
        </p>
      </div>

      {/* Preferred Workspace Language */}
      <section className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-3">
        <div>
          <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
            {t('admin:settings.languagePrefTitle')}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            {t('admin:settings.languagePrefDesc')}
          </p>
        </div>
        <LanguageSwitcher variant="panel" />
      </section>

      <form onSubmit={handleSave} className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold">{t('admin:settings.platformName')}</label>
            <input required value={settings.siteName} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold">{t('admin:settings.brandSubtitle')}</label>
            <input required value={settings.brandSubtitle} onChange={(e) => setSettings({ ...settings, brandSubtitle: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold">{t('admin:settings.heroHeadline')}</label>
          <input required value={settings.heroHeadline} onChange={(e) => setSettings({ ...settings, heroHeadline: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold">{t('admin:settings.heroDescription')}</label>
          <textarea required rows={3} value={settings.heroDescription} onChange={(e) => setSettings({ ...settings, heroDescription: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold">{t('admin:settings.contactEmail')}</label>
            <input required type="email" value={settings.contactEmail} onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold">{t('admin:settings.announcementBanner')}</label>
            <input value={settings.announcementBanner} onChange={(e) => setSettings({ ...settings, announcementBanner: e.target.value })} placeholder={t('admin:settings.announcementPlaceholder')} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs font-semibold">{t('admin:settings.evolutionInfographicUrl')}</label>
            <input value={settings.evolutionInfographicUrl || ''} onChange={(e) => setSettings({ ...settings, evolutionInfographicUrl: e.target.value })} placeholder="/images/diversity-of-life-evolution.jpg" className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs font-mono" />
          </div>
        </div>

        <div className="pt-2 border-t border-slate-200 dark:border-white/10 space-y-2.5 text-xs">
          <p className="font-semibold text-slate-700 dark:text-slate-300">{t('admin:settings.integrationsTitle')}</p>
          {[
            { key: 'nasaApodEnabled', label: 'Enable NASA Astronomy Picture of the Day (APOD) proxy feed' },
            { key: 'nasaNeoEnabled', label: 'Enable NASA JPL Near-Earth Object (NeoWs) asteroid monitor' },
            { key: 'exoplanetLiveEnabled', label: 'Enable Caltech NASA Exoplanet Archive TAP live queries' },
            { key: 'analyticsEnabled', label: 'Record privacy-safe visitor analytics events' },
          ].map((item) => (
            <label key={item.key} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean((settings as any)[item.key])}
                onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? t('admin:settings.savingBtn') : t('admin:settings.saveBtn')}</span>
        </button>
      </form>
    </div>
  );
};
