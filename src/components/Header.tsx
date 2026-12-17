import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { track } from '@vercel/analytics/react';
import { ChevronDown, Menu, Moon, Search, Shuffle, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { UniverseBrandMark } from './AstronomyIcons';
import { HEADER_NAV_GROUPS, type HeaderDropdownGroup } from '../lib/navigationConfig';

interface HeaderProps {
  onOpenSearch: (initialQuery?: string) => void;
  onOpenRandomFact: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

function isGroupActive(group: HeaderDropdownGroup, pathname: string): boolean {
  if (group.id === 'explore') {
    return group.matchPaths.includes(pathname);
  }
  return group.matchPaths.some((p) => pathname === p || (p !== '/' && pathname.startsWith(`${p}/`)));
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenRandomFact,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const location = useLocation();
  const { theme, toggle: toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>('explore');

  const navContainerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  const prevLocationRef = useRef(location.pathname + location.hash);
  useEffect(() => {
    const currentLoc = location.pathname + location.hash;
    if (prevLocationRef.current !== currentLoc) {
      prevLocationRef.current = currentLoc;
      setOpenDropdownId(null);
      setMobileMenuOpen(false);
    }
  }, [location.pathname, location.hash, setMobileMenuOpen]);

  // Body scroll lock for mobile drawer
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Outside click & Escape handling
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenDropdownId(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpenDropdownId(null);
        onOpenSearch();
        return;
      }
      if (e.key === 'Escape' && openDropdownId) {
        const prevId = openDropdownId;
        setOpenDropdownId(null);
        triggerRefs.current[prevId]?.focus();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdownId, onOpenSearch]);

  const cancelCloseTimer = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
    }, 140);
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, groupId: string) => {
    const menuItems = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>('a[role="menuitem"]'));
    if (menuItems.length === 0) return;
    const currentIndex = menuItems.findIndex((el) => el === document.activeElement);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = currentIndex < 0 ? 0 : (currentIndex + 1) % menuItems.length;
      menuItems[next].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = currentIndex <= 0 ? menuItems.length - 1 : currentIndex - 1;
      menuItems[prev].focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpenDropdownId(null);
      triggerRefs.current[groupId]?.focus();
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-2.5 sm:px-6 lg:px-8 pt-[max(0.5rem,env(safe-area-inset-top))] transition-all duration-200 pointer-events-none">
        <div
          ref={navContainerRef}
          className={`max-w-7xl mx-auto rounded-2xl pointer-events-auto transition-[padding,box-shadow] duration-200 border ${mobileMenuOpen
            ? 'bg-white dark:bg-[#060b16] border-slate-200 dark:border-slate-700 shadow-2xl py-2 px-3 sm:px-4'
            : scrolled
              ? 'bg-white/95 dark:bg-[#050914]/95 backdrop-blur-md border-slate-200 dark:border-slate-800 shadow-lg py-1.5 px-3 sm:px-4'
              : 'bg-white/95 dark:bg-[#070c1a]/95 backdrop-blur-md border-slate-200 dark:border-slate-800 py-2 px-3 sm:px-4'
            }`}
        >
          <div className="flex items-center justify-between gap-2 lg:gap-3 w-full">
            {/* Brand Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden border border-slate-300/70 dark:border-sky-500/30 shadow-sm shrink-0">
                <UniverseBrandMark className="w-full h-full" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-display font-bold text-sm sm:text-base lg:text-lg text-slate-900 dark:text-white tracking-tight leading-none">
                  Universe<span className="text-sky-600 dark:text-sky-400">Facts</span>
                </span>
                <span className="text-[9px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden xl:inline-block mt-0.5">
                  Interactive Cosmic Atlas
                </span>
              </div>
            </Link>

            {/* Primary Navigation with Accessible Dropdown Mega-Menus (Tablet md+ & Desktop) */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-0.5 bg-slate-100/90 dark:bg-slate-900/75 p-1 rounded-xl border border-slate-200 dark:border-slate-800 relative"
            >
              {HEADER_NAV_GROUPS.map((group) => {
                const active = isGroupActive(group, location.pathname);
                const isOpen = openDropdownId === group.id;
                const IconComponent = group.icon;

                return (
                  <div
                    key={group.id}
                    className="relative"
                    onMouseEnter={() => {
                      if (window.matchMedia('(hover: hover)').matches) {
                        cancelCloseTimer();
                        setOpenDropdownId(group.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.matchMedia('(hover: hover)').matches) {
                        scheduleClose();
                      }
                    }}
                  >
                    <button
                      ref={(el) => {
                        triggerRefs.current[group.id] = el;
                      }}
                      type="button"
                      aria-haspopup="menu"
                      aria-expanded={isOpen}
                      aria-controls={`nav-menu-${group.id}`}
                      onClick={() => {
                        cancelCloseTimer();
                        setOpenDropdownId((prev) => (prev === group.id ? null : group.id));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          setOpenDropdownId(group.id);
                          window.setTimeout(() => {
                            const first = document.querySelector<HTMLAnchorElement>(`#nav-menu-${group.id} a[role="menuitem"]`);
                            first?.focus();
                          }, 20);
                        }
                      }}
                      className={`flex items-center gap-1 px-2 lg:px-2.5 py-1.5 rounded-lg text-[11px] lg:text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${active || isOpen
                        ? 'text-sky-700 dark:text-sky-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60 border border-transparent'
                        }`}
                    >
                      <IconComponent
                        className={`w-3.5 h-3.5 hidden lg:inline-block ${active || isOpen ? 'text-sky-600 dark:text-sky-400' : 'opacity-75'}`}
                        strokeWidth={1.75}
                      />
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-150 ${isOpen ? 'rotate-180 text-sky-600 dark:text-sky-400' : 'opacity-65'}`}
                        strokeWidth={2}
                      />
                    </button>

                    {/* Dropdown Panel */}
                    {isOpen && (
                      <div
                        id={`nav-menu-${group.id}`}
                        role="menu"
                        aria-label={`${group.label} submenu`}
                        onKeyDown={(e) => handleMenuKeyDown(e, group.id)}
                        className={`absolute top-full mt-2 w-72 sm:w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-white dark:bg-[#081020] border border-slate-200 dark:border-slate-700/90 shadow-2xl p-2 z-50 animate-fade-in-down ${group.alignRight ? 'right-0' : 'left-0'
                          }`}
                      >
                        <div className="px-2.5 py-1.5 mb-1 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                            {group.label} Directory
                          </span>
                          <Link
                            to={group.path}
                            role="menuitem"
                            onClick={() => {
                              setOpenDropdownId(null);
                              track('Category Navigation', { category: group.label });
                            }}
                            className="text-[10px] font-mono text-sky-600 dark:text-sky-400 hover:underline font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded px-1"
                          >
                            Open Overview →
                          </Link>
                        </div>

                        <div className="space-y-0.5 max-h-[65vh] overflow-y-auto">
                          {group.items.map((item) => {
                            const itemPathOnly = item.path.split('#')[0];
                            const itemActive =
                              item.path === '/'
                                ? location.pathname === '/'
                                : location.pathname + location.hash === item.path ||
                                (location.pathname === itemPathOnly && !item.path.includes('#'));

                            return (
                              <Link
                                key={item.path + item.label}
                                to={item.path}
                                role="menuitem"
                                onClick={() => {
                                  setOpenDropdownId(null);
                                  track('Category Navigation', { category: `${group.label}:${item.label}` });
                                }}
                                className={`block px-3 py-2 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${itemActive
                                  ? 'bg-sky-500/10 text-sky-800 dark:text-sky-200 border border-sky-500/25'
                                  : 'hover:bg-slate-100 dark:hover:bg-slate-800/75 text-slate-800 dark:text-slate-200 border border-transparent'
                                  }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-semibold">{item.label}</span>
                                  {item.badge && (
                                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300 font-semibold">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                                  {item.description}
                                </p>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right Utility Controls */}
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {/* Desktop Search Pill */}
              <button
                type="button"
                onClick={() => onOpenSearch()}
                className="hidden xl:flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-sky-500/40 transition-colors w-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                aria-label="Open Universal Search (Ctrl+K)"
              >
                <Search className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" strokeWidth={1.75} />
                <span className="flex-1 text-left truncate">Search…</span>
                <kbd className="text-[10px] font-mono bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded text-slate-500 dark:text-slate-400">
                  ⌘K
                </kbd>
              </button>

              {/* Compact Search Button (< xl) */}
              <button
                type="button"
                onClick={() => onOpenSearch()}
                className="xl:hidden p-2.5 sm:p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                title="Search Atlas (Ctrl+K)"
                aria-label="Search Atlas"
              >
                <Search className="w-4 h-4" strokeWidth={1.75} />
              </button>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="p-2.5 sm:p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" strokeWidth={1.75} />
                ) : (
                  <Moon className="w-4 h-4 text-sky-700" strokeWidth={1.75} />
                )}
              </button>

              {/* Random Fact */}
              <button
                type="button"
                onClick={() => {
                  track('Space Content Interaction', { interaction: 'random_fact_open' });
                  onOpenRandomFact();
                }}
                title="Random Astronomy Fact"
                aria-label="Open Random Astronomy Fact"
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-amber-800 dark:text-amber-300 border border-amber-500/35 bg-amber-500/10 hover:bg-amber-500/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <Shuffle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" strokeWidth={1.75} />
                <span className="hidden xl:inline">Random Fact</span>
              </button>

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                className="md:hidden p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-atlas-drawer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-sky-500" strokeWidth={1.75} /> : <Menu className="w-5 h-5" strokeWidth={1.75} />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer (< 768px) */}
          {mobileMenuOpen && (
            <div
              id="mobile-atlas-drawer"
              className="md:hidden mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3 max-h-[calc(100dvh-5.5rem)] overflow-y-auto pb-safe"
            >
              {/* Full-width Search Bar inside mobile drawer */}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-100 text-left shadow-sm"
              >
                <Search className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                <span>Search pages, planets, species, stars, missions…</span>
              </button>

              {/* Accordion Groups */}
              <div className="space-y-2">
                {HEADER_NAV_GROUPS.map((group) => {
                  const IconComponent = group.icon;
                  const expanded = expandedMobileGroup === group.id;
                  const groupActive = isGroupActive(group, location.pathname);

                  return (
                    <div
                      key={group.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedMobileGroup((prev) => (prev === group.id ? null : group.id))}
                        aria-expanded={expanded}
                        className="w-full flex items-center justify-between px-3.5 py-3 text-left"
                      >
                        <span className={`flex items-center gap-2.5 text-sm font-bold ${groupActive ? 'text-sky-700 dark:text-sky-300' : 'text-slate-900 dark:text-white'}`}>
                          <IconComponent className="w-4 h-4 text-sky-600 dark:text-sky-400" strokeWidth={2} />
                          <span>{group.label}</span>
                        </span>
                        <ChevronDown className={`w-4 h-4 text-slate-600 dark:text-slate-300 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                      </button>

                      {expanded && (
                        <div className="px-2 pb-2 space-y-1 border-t border-slate-200 dark:border-slate-800 pt-1.5 bg-white dark:bg-slate-950/70">
                          {group.items.map((item) => {
                            const active = location.pathname === item.path.split('#')[0];
                            return (
                              <Link
                                key={item.path + item.label}
                                to={item.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-[13px] transition-colors ${active
                                  ? 'bg-sky-50 dark:bg-sky-950/80 text-sky-900 dark:text-sky-100 border border-sky-200 dark:border-sky-800 font-bold'
                                  : 'text-slate-800 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent'
                                  }`}
                              >
                                <span>{item.label}</span>
                                {item.badge && (
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-900 text-sky-800 dark:text-sky-200 font-semibold">
                                    {item.badge}
                                  </span>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-1 pb-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    track('Space Content Interaction', { interaction: 'random_fact_open' });
                    onOpenRandomFact();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-100 border border-amber-300 dark:border-amber-700 bg-amber-100 dark:bg-amber-950/70 hover:bg-amber-200/80 dark:hover:bg-amber-900/70 transition-colors"
                >
                  <Shuffle className="w-4 h-4 text-amber-700 dark:text-amber-300" strokeWidth={2} />
                  <span>Random Astronomy Fact</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/45 dark:bg-slate-950/75 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
};
