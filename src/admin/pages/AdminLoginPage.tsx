import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Eye, EyeOff, Lock, ShieldCheck, AlertCircle, User } from 'lucide-react';
import { UniverseBrandMark } from '../../components/AstronomyIcons';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import { apiUrl } from '../../lib/runtime';
import { AdminApiError } from '../api/adminClient';
import { useAdminAuth } from '../context/AdminAuthContext';

export const AdminLoginPage: React.FC = () => {
  const { t } = useTranslation(['admin']);
  const { admin, loading, login } = useAdminAuth();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline' | 'unprovisioned'>('checking');

  useEffect(() => {
    fetch(apiUrl('/api/health'))
      .then(async (res) => {
        if (!res.ok) {
          setApiStatus('offline');
          return;
        }
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          setApiStatus('offline');
          return;
        }
        const data = (await res.json().catch(() => null)) as { status?: string; adminProvisioned?: boolean } | null;
        if (data && data.status === 'healthy') {
          setApiStatus(data.adminProvisioned === false ? 'unprovisioned' : 'online');
        } else {
          setApiStatus('offline');
        }
      })
      .catch(() => setApiStatus('offline'));
  }, []);

  if (!loading && admin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedId = identifier.trim();
    if (!trimmedId) {
      setError(t('admin:login.identifierRequired'));
      return;
    }
    if (!password) {
      setError(t('admin:login.passwordRequired'));
      return;
    }

    setSubmitting(true);
    try {
      await login(trimmedId, password);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      if (err instanceof AdminApiError) {
        setError(err.message);
      } else {
        setError('Unable to reach authentication server. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#03060d] text-slate-900 dark:text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-end">
          <LanguageSwitcher variant="compact" />
        </div>
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl overflow-hidden border border-slate-300/70 dark:border-sky-500/30 mx-auto shadow-lg">
            <UniverseBrandMark className="w-full h-full" />
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t('admin:login.title')}
          </h1>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {t('admin:login.subtitle')}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl bg-white dark:bg-[#080e1e] border border-slate-200 dark:border-white/10 p-6 sm:p-8 shadow-2xl space-y-5"
        >
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-700 dark:text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-3 py-2 rounded-xl">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{t('admin:login.csrfNotice')}</span>
          </div>

          {apiStatus === 'offline' && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-300"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                {import.meta.env.DEV ? (
                  <>
                    Backend API server is not reachable. Start the full-stack server with <code className="font-mono font-bold">npm run dev</code> (or <code className="font-mono font-bold">npm start</code>).
                  </>
                ) : (
                  'Backend API server is not reachable from this deployment. Verify the /api serverless handler or configure VITE_API_BASE_URL for your backend service.'
                )}
              </span>
            </div>
          )}

          {apiStatus === 'unprovisioned' && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-300"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                {import.meta.env.DEV ? (
                  <>
                    Administrator account is not provisioned yet. Set <code className="font-mono font-bold">ADMIN_INITIAL_PASSWORD</code> in <code className="font-mono font-bold">.env</code> and restart, or run <code className="font-mono font-bold">npm run admin:setup</code>.
                  </>
                ) : (
                  <>
                    Administrator account is not provisioned in production yet. Add <code className="font-mono font-bold">ADMIN_INITIAL_PASSWORD</code> (12+ chars) and <code className="font-mono font-bold">SESSION_SECRET</code> (32+ chars) in your hosting Environment Variables and redeploy.
                  </>
                )}
              </span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-700 dark:text-rose-300"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="admin-identifier" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {t('admin:login.identifierLabel')}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-identifier"
                type="text"
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={t('admin:login.identifierPlaceholder')}
                className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-white/15 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {t('admin:login.passwordLabel')}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('admin:login.passwordPlaceholder')}
                className="w-full ps-10 pe-11 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-white/15 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white p-1"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors shadow-sm disabled:opacity-60"
          >
            {submitting ? t('admin:login.submitting') : t('admin:login.submit')}
          </button>
        </form>

        <p className="text-center text-[11px] font-mono text-slate-500">
          {t('admin:login.footerNotice')}
        </p>
      </div>
    </div>
  );
};
