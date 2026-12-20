import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ChevronDown, Globe, Search } from 'lucide-react';
import {
  SUPPORTED_LANGUAGES,
  changeAppLanguage,
  getLanguageMeta,
  type LanguageMeta,
} from '../i18n';

interface LanguageSwitcherProps {
  variant?: 'header' | 'compact' | 'panel';
  onAfterChange?: () => void;
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'header',
  onAfterChange,
  className = '',
}) => {
  const { i18n, t } = useTranslation('common');
  const [open, setOpen] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [switching, setSwitching] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeMeta = getLanguageMeta(i18n.resolvedLanguage || i18n.language);

  const filteredLanguages = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return SUPPORTED_LANGUAGES;
    return SUPPORTED_LANGUAGES.filter(
      (lang) =>
        lang.nativeName.toLowerCase().includes(q) ||
        lang.englishName.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q),
    );
  }, [filterText]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = async (lang: LanguageMeta) => {
    setSwitching(true);
    try {
      await changeAppLanguage(lang.code);
      setOpen(false);
      setFilterText('');
      onAfterChange?.();
    } finally {
      setSwitching(false);
    }
  };

  const handleListboxKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const buttons = optionRefs.current.filter(Boolean) as HTMLButtonElement[];
    if (buttons.length === 0) return;
    const currentIndex = buttons.findIndex((el) => el === document.activeElement);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = currentIndex < 0 ? 0 : (currentIndex + 1) % buttons.length;
      buttons[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = currentIndex <= 0 ? buttons.length - 1 : currentIndex - 1;
      buttons[prev]?.focus();
    }
  };

  if (variant === 'panel') {
    return (
      <div className={`space-y-2.5 ${className}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
            <Globe className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
            <span>{t('language.selectLanguage')}</span>
          </span>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            {activeMeta.nativeName}
          </span>
        </div>

        <div
          role="listbox"
          aria-label={t('language.selectLanguage')}
          className="grid grid-cols-2 sm:grid-cols-3 gap-1.5"
        >
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = lang.code === activeMeta.code;
            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                lang={lang.hreflang}
                dir={lang.dir}
                disabled={switching}
                onClick={() => void handleSelect(lang)}
                className={`flex items-center justify-between gap-1.5 px-2.5 py-2 min-h-[40px] rounded-xl border text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  isSelected
                    ? 'bg-sky-600 text-white border-sky-600 font-semibold shadow-xs'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500/45'
                }`}
              >
                <span className="truncate text-start">{lang.nativeName}</span>
                {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const isCompact = variant === 'compact';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('language.selectLanguage')} (${activeMeta.nativeName})`}
        title={t('language.currentLanguage', { name: activeMeta.nativeName })}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
          isCompact
            ? 'px-2 py-2 min-w-[40px] min-h-[40px] justify-center text-[11px] font-mono font-semibold'
            : 'px-2.5 py-1.5 min-h-[34px] text-xs font-medium'
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" strokeWidth={1.75} />
        <span className="font-mono font-semibold leading-none">{activeMeta.shortLabel}</span>
        {!isCompact && (
          <ChevronDown
            className={`w-3 h-3 opacity-70 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          />
        )}
      </button>

      {open && (
        <div
          onKeyDown={handleListboxKeyDown}
          className="absolute end-0 top-full mt-2 w-72 max-w-[calc(100vw-1.25rem)] rounded-2xl bg-white dark:bg-[#081020] border border-slate-200 dark:border-slate-700/90 shadow-2xl p-2 z-[60] animate-fade-in-down"
        >
          <div className="px-2 pb-2 mb-1.5 border-b border-slate-100 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
              <span>{t('language.selectLanguage')}</span>
              <span>{t('language.all13Languages')}</span>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder={t('language.searchLanguages')}
                aria-label={t('language.searchLanguages')}
                className="w-full ps-8 pe-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div
            role="listbox"
            aria-label={t('language.selectLanguage')}
            className="max-h-[60vh] overflow-y-auto space-y-0.5 pe-0.5"
          >
            {filteredLanguages.map((lang, idx) => {
              const isSelected = lang.code === activeMeta.code;
              return (
                <button
                  key={lang.code}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={switching}
                  onClick={() => void handleSelect(lang)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 min-h-[40px] rounded-xl text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    isSelected
                      ? 'bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-500/30 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/75 text-slate-800 dark:text-slate-200 border border-transparent'
                  }`}
                >
                  <div className="flex flex-col items-start min-w-0">
                    <span lang={lang.hreflang} dir={lang.dir} className="font-semibold truncate">
                      {lang.nativeName}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
                      {lang.englishName}
                      {lang.dir === 'rtl' ? ' · RTL' : ''}
                    </span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />}
                </button>
              );
            })}
            {filteredLanguages.length === 0 && (
              <p className="text-center text-xs text-slate-500 py-4">{t('states.noResults')}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
