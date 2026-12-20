import React, { useState } from 'react';
import { track } from '@vercel/analytics/react';
import { useTranslation } from 'react-i18next';
import { Mail, Send, CheckCircle2, Copy, MessageSquare, Sparkles, HelpCircle, Globe, ShieldCheck, Clock, AlertCircle } from 'lucide-react';
import { submitContactInquiry } from '../lib/api/publicApi';

export const ContactPage: React.FC = () => {
  const { t } = useTranslation(['contact', 'common']);
  const contactEmail = 'imbhuvi91@gmail.com';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!formData.name.trim() || !formData.email.trim() || formData.message.trim().length < 10) {
      setSubmitError(t('contact:form.validationError'));
      return;
    }
    setSubmitting(true);
    try {
      await submitContactInquiry(formData);
      track('Contact Form Submission');
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : t('contact:form.submitError'));
    } finally {
      setSubmitting(false);
    }
  };

  const faqKeys = ['dataSource', 'correction', 'academic', 'speed'] as const;

  return (
    <div className="space-y-12 pb-16 animate-fade-in-up">
      {/* ── HERO SECTION ────────────────────────────────────────── */}
      <section className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-cyan-500/20 bg-white/90 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-cyan-950/40 text-slate-900 dark:text-white relative overflow-hidden shadow-2xl space-y-6">
        <div className="absolute -top-24 -end-24 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-cyan-500/10 dark:bg-cyan-500/20 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300">
            <Mail className="w-3.5 h-3.5 text-cyan-500" />
            <span>{t('contact:eyebrow')}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            {t('contact:titleLine1')} <br />
            <span className="text-gradient-cyan">{t('contact:titleLine2')}</span>
          </h1>

          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            {t('contact:subtitle')}{' '}
            <strong dir="ltr" className="text-cyan-600 dark:text-cyan-300 font-mono">imbhuvi91@gmail.com</strong>{' '}
            {t('contact:subtitleEnd')}
          </p>
        </div>
      </section>

      {/* ── CONTACT GRID: DIRECT EMAIL CARD + FORM ───────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* LEFT: Direct Contact Info Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-slate-900/80 space-y-6 shadow-xl text-slate-900 dark:text-white">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-500">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold">{t('contact:directEmail.title')}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{t('contact:directEmail.subtitle')}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase font-semibold block">
                {t('contact:directEmail.primaryLabel')}
              </span>

              <div className="flex items-center justify-between gap-2 font-mono text-sm sm:text-base font-bold text-cyan-600 dark:text-cyan-300 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-cyan-500/30">
                <span dir="ltr" className="truncate">{contactEmail}</span>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 transition-colors flex-shrink-0"
                  title={t('common:actions.copy')}
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copied && (
                <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {t('contact:directEmail.copiedMsg')}
                </p>
              )}

              <a
                href={`mailto:${contactEmail}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-mono font-bold text-white bg-cyan-600 hover:bg-cyan-500 transition-all shadow-md active:scale-95"
              >
                <Mail className="w-4 h-4" />
                <span>{t('contact:directEmail.openApp')}</span>
              </a>
            </div>

            <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-white/10 text-xs font-mono">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>{t('contact:directEmail.responseTime')}</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                <span>{t('contact:directEmail.globalSupport')}</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>{t('contact:directEmail.corrections')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Interactive Contact / Query Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-slate-900/80 space-y-6 shadow-xl text-slate-900 dark:text-white">
            <div>
              <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-wider block">
                {t('contact:form.eyebrow')}
              </span>
              <h2 className="text-2xl font-display font-extrabold mt-1">{t('contact:form.title')}</h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans mt-0.5">
                {t('contact:form.subtitle')}
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4 animate-fade-in-up">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">{t('contact:form.successTitle')}</h3>
                  <p className="text-xs sm:text-sm font-sans text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    {t('contact:form.successBody', { name: formData.name, email: formData.email })}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl text-xs font-mono font-bold bg-slate-900 text-white dark:bg-white dark:text-slate-950 transition-all hover:opacity-90"
                >
                  {t('contact:form.sendAnother')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {submitError && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-300">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">{t('contact:form.nameLabel')} *</label>
                    <input
                      type="text"
                      required
                      placeholder={t('contact:form.namePlaceholder')}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-white/10 text-base sm:text-sm font-sans text-slate-900 dark:text-white focus:border-cyan-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">{t('contact:form.emailLabel')} *</label>
                    <input
                      type="email"
                      required
                      placeholder={t('contact:form.emailPlaceholder')}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-white/10 text-base sm:text-sm font-sans text-slate-900 dark:text-white focus:border-cyan-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">{t('contact:form.subjectLabel')}</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-white/10 text-base sm:text-sm font-sans text-slate-900 dark:text-white focus:border-cyan-500 focus:outline-none transition-colors"
                  >
                    <option value="General Inquiry">{t('contact:form.subjects.general')}</option>
                    <option value="Scientific Data Correction">{t('contact:form.subjects.correction')}</option>
                    <option value="Space Mission Suggestion">{t('contact:form.subjects.mission')}</option>
                    <option value="Academic / Educational Use">{t('contact:form.subjects.education')}</option>
                    <option value="Technical / Media Inquiry">{t('contact:form.subjects.partnership')}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">{t('contact:form.messageLabel')} *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder={t('contact:form.messagePlaceholder')}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-white/10 text-base sm:text-sm font-sans text-slate-900 dark:text-white focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-mono font-bold text-white bg-cyan-600 hover:bg-cyan-500 transition-all shadow-lg active:scale-98 disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? t('contact:form.submitting') : t('contact:form.submit')}</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* ── FAQ SECTION ────────────────────────────────────────── */}
      <section className="glass-panel p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-white/10 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider block">
              {t('contact:faq.eyebrow')}
            </span>
            <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">{t('contact:faq.title')}</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqKeys.map((key) => (
            <div key={key} className="p-5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 space-y-2">
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                <span>{t(`contact:faq.items.${key}.q`)}</span>
              </h3>
              <p className="text-xs font-sans text-slate-600 dark:text-slate-300 leading-relaxed ps-6">
                {t(`contact:faq.items.${key}.a`)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
