import React from 'react';
import { ArrowRight, BookOpen, Compass, Globe, HelpCircle, Mail, Rocket, Satellite, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '../components/LanguageSwitcher';

export const AboutPage: React.FC = () => {
  const { t } = useTranslation(['about', 'common']);

  const sourceHierarchy = [
    { rank: 1, key: 'nasa', icon: Rocket },
    { rank: 2, key: 'isro', icon: Satellite },
    { rank: 3, key: 'esa', icon: Globe },
    { rank: 4, key: 'jaxa', icon: Sparkles },
    { rank: 5, key: 'noaa', icon: Compass },
    { rank: 6, key: 'literature', icon: BookOpen },
  ];

  const accuracyBadges = [
    { key: 'observed', style: 'bg-sky-500/10 border-sky-500/30 text-sky-800 dark:text-sky-300' },
    { key: 'measured', style: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-300' },
    { key: 'estimated', style: 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-300' },
    { key: 'hypothesis', style: 'bg-slate-500/10 border-slate-500/30 text-slate-700 dark:text-slate-300' },
  ];

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="eyebrow">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{t('about:eyebrow')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
          {t('about:title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans max-w-3xl leading-relaxed">
          {t('about:introPrefix')}{' '}
          <span dir="ltr" className="font-mono text-sky-700 dark:text-sky-300">www.universefacts.space</span>
          {t('about:introSuffix')}
        </p>
      </div>

      {/* Mission Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: BookOpen, key: 'zeroFabrication' },
          { icon: Globe, key: 'visualScience' },
          { icon: Rocket, key: 'liveFeeds' },
        ].map((card) => (
          <div key={card.key} className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-600 dark:text-sky-400">
              <card.icon className="w-4 h-4" />
            </div>
            <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
              {t(`about:cards.${card.key}.title`)}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
              {t(`about:cards.${card.key}.desc`)}
            </p>
          </div>
        ))}
      </div>

      {/* Language & Accessibility Preferences Card */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10">
        <LanguageSwitcher variant="panel" />
      </section>

      {/* Scientific Rigor Section */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
        <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <span>{t('about:rigor.title')}</span>
        </h2>

        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
          {t('about:rigor.desc')}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          {accuracyBadges.map((b) => (
            <div key={b.key} className={`p-3 rounded-xl border space-y-1 ${b.style}`}>
              <strong className="block">{t(`about:rigor.badges.${b.key}.label`)}</strong>
              <span className="text-[11px] leading-relaxed block opacity-90">{t(`about:rigor.badges.${b.key}.desc`)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Source Hierarchy */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4">
        <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
          {t('about:hierarchy.title')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {sourceHierarchy.map((src) => {
            const IconComp = src.icon;
            return (
              <div key={src.rank} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 flex items-start gap-3 text-xs">
                <span className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <IconComp className="w-4 h-4" />
                </span>
                <div>
                  <strong className="text-slate-900 dark:text-white text-sm block font-display font-semibold">
                    {t(`about:hierarchy.sources.${src.key}.agency`)}
                  </strong>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {t(`about:hierarchy.sources.${src.key}.role`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Authorship & Revision Policy */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-white/10 space-y-3">
        <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <span>{t('about:editorial.title')}</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 space-y-1">
            <strong className="text-slate-900 dark:text-white block font-display text-sm">{t('about:editorial.authorship.title')}</strong>
            <p>{t('about:editorial.authorship.desc')}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 space-y-1">
            <strong className="text-slate-900 dark:text-white block font-display text-sm">{t('about:editorial.telemetry.title')}</strong>
            <p>{t('about:editorial.telemetry.desc')}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 space-y-1">
            <strong className="text-slate-900 dark:text-white block font-display text-sm">{t('about:editorial.corrections.title')}</strong>
            <p>
              {t('about:editorial.corrections.desc')}{' '}
              <Link to="/sources" className="text-sky-600 dark:text-sky-400 underline font-medium">
                {t('about:editorial.corrections.linkLabel')}
              </Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Callout */}
      <section className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-sky-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-sky-700 dark:text-sky-300">
            <Mail className="w-4 h-4" />
            <span>{t('about:contactCallout.eyebrow')}</span>
          </div>
          <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
            {t('about:contactCallout.title')}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl">
            {t('about:contactCallout.desc')}{' '}
            <strong dir="ltr" className="font-mono text-sky-700 dark:text-sky-300">imbhuvi91@gmail.com</strong>{' '}
            {t('about:contactCallout.descSuffix')}
          </p>
        </div>

        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors shrink-0 self-start sm:self-auto"
        >
          <span>{t('about:contactCallout.cta')}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </Link>
      </section>
    </div>
  );
};
