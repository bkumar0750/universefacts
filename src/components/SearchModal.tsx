import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, History, Loader2, Search, Shield, Trash2, X } from 'lucide-react';
import { searchPublicCatalog, trackPublicEvent, type SearchGroup, type SearchGroupItem } from '../lib/api/publicApi';

interface SearchModalProps {
  isOpen: boolean;
  initialQuery?: string;
  onClose: () => void;
}

const SEARCH_TABS = [
  { id: 'all', label: 'All' },
  { id: 'pages', label: 'Pages' },
  { id: 'planets', label: 'Planets' },
  { id: 'moons', label: 'Moons' },
  { id: 'species', label: 'Species' },
  { id: 'galaxies', label: 'Galaxies' },
  { id: 'stars', label: 'Stars' },
  { id: 'missions', label: 'Missions' },
  { id: 'facts', label: 'Facts' },
];

const SUGGESTED_CHIPS = ['Mars', 'Tiger', 'James Webb', 'Titan', 'Andromeda', 'Sirius', 'Black Hole', 'Evolution'];
const RECENT_STORAGE_KEY = 'uf_recent_searches_local';
const RECENT_ENABLED_KEY = 'uf_recent_searches_enabled';

function loadRecentEnabled(): boolean {
  try {
    return localStorage.getItem(RECENT_ENABLED_KEY) !== 'false';
  } catch {
    return true;
  }
}

function loadRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string').slice(0, 6) : [];
  } catch {
    return [];
  }
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, initialQuery = '', onClose }) => {
  const { t } = useTranslation('common');
  const [query, setQuery] = useState(initialQuery);
  const [categoryType, setCategoryType] = useState('all');
  const [groups, setGroups] = useState<SearchGroup[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentEnabled, setRecentEnabled] = useState<boolean>(loadRecentEnabled);
  const [recentSearches, setRecentSearches] = useState<string[]>(loadRecentSearches);

  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && initialQuery) {
      setQuery(initialQuery);
    }
  }, [isOpen, initialQuery]);

  const prevPathRef = useRef(location.pathname);
  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname;
      onClose();
    }
  }, [location.pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    const timer = setTimeout(() => {
      setLoading(true);
      searchPublicCatalog(query, categoryType)
        .then((res) => {
          if (!cancelled) {
            setGroups(res.groups);
            setActiveIndex(0);
            if (query.trim().length >= 2) {
              // Privacy guarantee: never send user search text to server analytics
              trackPublicEvent({
                eventType: 'search',
                path: location.pathname,
                topic: categoryType,
              });
            }
          }
        })
        .catch(() => {
          if (!cancelled) setGroups([]);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, categoryType, isOpen, location.pathname]);

  const flatItems = useMemo<SearchGroupItem[]>(() => {
    return groups.flatMap((g) => g.items);
  }, [groups]);

  const saveRecentLocally = (term: string) => {
    const clean = term.trim();
    if (!recentEnabled || clean.length < 2) return;
    const next = [clean, ...recentSearches.filter((s) => s.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    setRecentSearches(next);
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const toggleRecentStorage = () => {
    const nextVal = !recentEnabled;
    setRecentEnabled(nextVal);
    try {
      localStorage.setItem(RECENT_ENABLED_KEY, String(nextVal));
      if (!nextVal) {
        localStorage.removeItem(RECENT_STORAGE_KEY);
        setRecentSearches([]);
      }
    } catch {
      // ignore storage errors
    }
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem(RECENT_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    itemRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (flatItems.length > 0) {
          setActiveIndex((i) => (i + 1) % flatItems.length);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (flatItems.length > 0) {
          setActiveIndex((i) => (i - 1 + flatItems.length) % flatItems.length);
        }
      } else if (e.key === 'Enter' && flatItems[activeIndex]) {
        e.preventDefault();
        const item = flatItems[activeIndex];
        saveRecentLocally(query || item.name);
        navigate(item.path);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!isOpen) return null;

  let runningIndex = -1;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-stretch sm:items-start justify-center sm:pt-[8vh] sm:px-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('searchModal.title')}
    >
      <div className="hidden sm:block absolute inset-0 bg-slate-950/75 dark:bg-[#020408]/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full h-full sm:h-auto sm:max-w-2xl bg-white dark:bg-[#070b14] sm:border border-slate-200 dark:border-white/10 sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] sm:pt-0 sm:pb-0">
        {/* Search Input Header */}
        <div className="flex items-center gap-2.5 sm:gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-white/10">
          <Search className="w-4 h-4 text-sky-600 dark:text-sky-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchModal.placeholder')}
            aria-label={t('searchModal.title')}
            className="flex-1 min-w-0 bg-transparent text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 outline-none font-sans"
          />
          {loading && <Loader2 className="w-4 h-4 text-sky-500 animate-spin shrink-0" />}
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0"
            >
              {t('searchModal.clearRecent')}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
            aria-label={t('actions.close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-4 py-2 border-b border-slate-100 dark:border-white/5 flex items-center gap-1.5 overflow-x-auto mobile-touch-scroll">
          {SEARCH_TABS.map((tab) => {
            const active = categoryType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryType(tab.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono whitespace-nowrap transition-colors ${active
                  ? 'bg-sky-600 text-white font-semibold'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
              >
                {t(`searchModal.tabs.${tab.id}`, { defaultValue: tab.label })}
              </button>
            );
          })}
        </div>

        {/* Quick Chips + Privacy-Controlled Local Recent Searches when query is empty */}
        {!query.trim() && (
          <div className="px-4 py-3 border-b border-slate-100 dark:border-white/5 space-y-2.5 bg-slate-50/70 dark:bg-slate-900/40">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 me-1">{t('searchModal.suggestedTopics')}:</span>
              {SUGGESTED_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[10px] font-mono text-slate-500">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                  <Shield className="w-3 h-3" />
                  <span>{t('searchModal.recentSearches')}:</span>
                </span>
                {recentEnabled && recentSearches.length > 0 ? (
                  recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20"
                    >
                      <History className="w-2.5 h-2.5" />
                      <span>{term}</span>
                    </button>
                  ))
                ) : (
                  <span>—</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {recentSearches.length > 0 && (
                  <button
                    type="button"
                    onClick={clearRecentSearches}
                    className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 hover:underline"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{t('searchModal.clearRecent')}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleRecentStorage}
                  className="text-slate-600 dark:text-slate-400 hover:underline"
                >
                  {recentEnabled ? t('actions.close') : t('searchModal.rememberRecent')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Search Results */}
        <div className="flex-1 sm:max-h-[55vh] overflow-y-auto p-3 space-y-4">
          {!loading && groups.length === 0 && (
            <div className="text-center py-10 space-y-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {t('searchModal.noMatchesTitle')}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('searchModal.noMatchesDesc')}
              </p>
            </div>
          )}

          {groups.map((group) => (
            <div key={group.group}>
              <p className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-widest px-2 mb-1 font-bold">
                {group.group}
              </p>
              {group.items.map((item) => {
                runningIndex += 1;
                const itemIdx = runningIndex;
                const isSelected = itemIdx === activeIndex;
                return (
                  <Link
                    key={`${item.category}-${item.id}`}
                    ref={(el) => {
                      itemRefs.current[itemIdx] = el;
                    }}
                    to={item.path}
                    onMouseEnter={() => setActiveIndex(itemIdx)}
                    onClick={() => {
                      saveRecentLocally(query || item.name);
                      onClose();
                    }}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${isSelected
                      ? 'bg-sky-500/15 border border-sky-500/35'
                      : 'hover:bg-slate-100 dark:hover:bg-white/10 border border-transparent'
                      }`}
                  >
                    <div className="min-w-0 pe-3">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">{item.name}</p>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                          {item.source}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-1">{item.sub}</p>
                    </div>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-all rtl:rotate-180 ${isSelected
                        ? 'text-sky-600 dark:text-sky-400 opacity-100 translate-x-0.5'
                        : 'text-slate-400 opacity-0'
                        }`}
                    />
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3 border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-[10px] font-mono text-slate-600 dark:text-slate-400">
          <span className="truncate">{t('searchModal.navigateHint')}</span>
          <Link to="/facts" onClick={onClose} className="text-sky-600 dark:text-sky-400 font-bold hover:underline shrink-0">
            {t('actions.viewAll')} →
          </Link>
        </div>
      </div>
    </div>
  );
};
