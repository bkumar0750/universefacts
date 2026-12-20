import React, { useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import {
  Activity,
  BarChart3,
  BookOpen,
  CircleDot,
  Dna,
  ExternalLink,
  FolderKanban,
  Globe,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Moon,
  Rocket,
  Settings,
  ShieldAlert,
  Sun,
  Tags,
  UserCheck,
  X,
} from 'lucide-react';
import { GalaxySpiralIcon, UniverseBrandMark } from '../../components/AstronomyIcons';
import { useTheme } from '../../context/ThemeContext';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useAdminToast } from './AdminUI';

const ADMIN_NAV = [
  { key: 'dashboard', label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { key: 'content', label: 'Content Index', path: '/admin/content', icon: FolderKanban },
  { key: 'facts', label: 'Astronomy Facts', path: '/admin/facts', icon: BookOpen },
  { key: 'planets', label: 'Planets', path: '/admin/planets', icon: Globe },
  { key: 'galaxies', label: 'Galaxies', path: '/admin/galaxies', icon: GalaxySpiralIcon },
  { key: 'stars', label: 'Stars', path: '/admin/stars', icon: Sun },
  { key: 'missions', label: 'Missions', path: '/admin/missions', icon: Rocket },
  { key: 'species', label: 'Species Explorer', path: '/admin/species', icon: Dna },
  { key: 'evolution', label: 'Evolution Epochs', path: '/admin/evolution', icon: History },
  { key: 'atlas', label: 'Moons & Deep Atlas', path: '/admin/atlas', icon: CircleDot },
  { key: 'media', label: 'Media Library', path: '/admin/media', icon: ImageIcon },
  { key: 'categories', label: 'Categories', path: '/admin/categories', icon: Tags },
  { key: 'analytics', label: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
  { key: 'inquiries', label: 'Inquiries', path: '/admin/inquiries', icon: Mail },
  { key: 'settings', label: 'Settings', path: '/admin/settings', icon: Settings },
  { key: 'profile', label: 'Admin Profile', path: '/admin/profile', icon: UserCheck },
];

interface AdminSidebarContentProps {
  admin: { displayName: string; username: string };
  onClose: () => void;
  onLogout: () => void;
}

const AdminSidebarContent: React.FC<AdminSidebarContentProps> = ({ admin, onClose, onLogout }) => {
  const { t } = useTranslation(['admin']);
  return (
  <div className="flex flex-col h-full">
    <div className="px-5 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
      <Link to="/admin/dashboard" className="flex items-center gap-2.5" onClick={onClose}>
        <div className="w-9 h-9 rounded-xl overflow-hidden border border-slate-300/70 dark:border-sky-500/30 shadow-sm shrink-0">
          <UniverseBrandMark className="w-full h-full" />
        </div>
        <div>
          <span className="font-display font-bold text-sm text-slate-900 dark:text-white block leading-none">
            {t('admin:brandTitle')}
          </span>
          <span className="text-[10px] font-mono text-sky-600 dark:text-sky-400 font-semibold uppercase tracking-wider">
            {t('admin:controlLabel')}
          </span>
        </div>
      </Link>
      <button
        onClick={onClose}
        className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white"
        aria-label="Close sidebar"
      >
        <X className="w-5 h-5" />
      </button>
    </div>

    <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${isActive
                ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 font-semibold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white border border-transparent'
              }`
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{t(`admin:nav.${item.key}`, { defaultValue: item.label })}</span>
          </NavLink>
        );
      })}
    </nav>

    <div className="p-3 border-t border-slate-200 dark:border-white/10 space-y-2">
      <div className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10">
        <p className="text-[11px] font-semibold text-slate-900 dark:text-white truncate">{admin.displayName}</p>
        <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">@{admin.username}</p>
      </div>
      <button
        onClick={onLogout}
        className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-colors"
      >
        <LogOut className="w-4 h-4 rtl:rotate-180" />
        <span>{t('admin:signOut')}</span>
      </button>
    </div>
  </div>
  );
};

export const AdminLayout: React.FC = () => {
  const { t } = useTranslation(['admin']);
  const { admin, loading, forbidden, logout } = useAdminAuth();
  const { theme, toggle: toggleTheme } = useTheme();
  const { notify } = useAdminToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#03060d] flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <UniverseBrandMark className="w-10 h-10 mx-auto shadow-md" />
          <p className="text-xs font-mono text-slate-600 dark:text-slate-400">{t('admin:verifyingSession')}</p>
        </div>
      </div>
    );
  }

  if (forbidden) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl bg-white dark:bg-slate-900 border border-rose-500/30 p-8 text-center space-y-4 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-500">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{t('admin:forbiddenTitle')}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t('admin:forbiddenDesc')}
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              to="/"
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              {t('admin:returnPublic')}
            </Link>
            <Link
              to="/universefactcontrol"
              className="px-4 py-2 rounded-xl bg-cyan-600 text-xs font-semibold text-white"
            >
              {t('admin:adminSignIn')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/universefactcontrol" state={{ from: location.pathname }} replace />;
  }

  const handleLogout = async () => {
    await logout();
    notify('Signed out of UniverseFacts Control.', 'info');
    navigate('/universefactcontrol', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:start-0 bg-white dark:bg-[#060b18] border-e border-slate-200 dark:border-white/10 z-30">
        <AdminSidebarContent admin={admin} onClose={() => setSidebarOpen(false)} onLogout={handleLogout} />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-[#060b18] border-e border-slate-200 dark:border-white/10 h-full z-10">
            <AdminSidebarContent admin={admin} onClose={() => setSidebarOpen(false)} onLogout={handleLogout} />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:ps-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-14 bg-white/90 dark:bg-[#060b18]/90 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
              aria-label="Open navigation sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <Activity className="w-3.5 h-3.5 text-emerald-500" />
              <span className="hidden sm:inline">{t('admin:controlLabel')}</span>
              <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">•</span>
              <span className="text-slate-800 dark:text-slate-200 font-semibold capitalize">
                {location.pathname.replace('/admin/', '').replace('-', ' ') || 'Dashboard'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher variant="compact" />
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-cyan-500/40"
            >
              <span className="hidden sm:inline">{t('admin:viewPublicSite')}</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-500" />
            </a>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10"
              aria-label="Toggle admin theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-safe max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
