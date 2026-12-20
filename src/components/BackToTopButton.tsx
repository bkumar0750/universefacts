import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUp } from 'lucide-react';

export const BackToTopButton: React.FC = () => {
  const { t } = useTranslation('common');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t('actions.backToTop')}
      title={t('actions.backToTop')}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:bottom-6 end-4 z-40 inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[42px] rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 shadow-lg hover:border-sky-500/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
    >
      <ArrowUp className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" strokeWidth={2} />
      <span className="hidden sm:inline">{t('actions.backToTop')}</span>
    </button>
  );
};
