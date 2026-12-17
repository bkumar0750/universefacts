import React, { useEffect, useState } from 'react';
import { KeyRound, Save, ShieldCheck, UserCheck } from 'lucide-react';
import { adminApi } from '../api/adminClient';
import { useAdminToast } from '../components/AdminUI';
import { useAdminAuth } from '../context/AdminAuthContext';

export const AdminProfilePage: React.FC = () => {
  const { admin, refreshSession } = useAdminAuth();
  const { notify } = useAdminToast();

  const [displayName, setDisplayName] = useState(admin?.displayName || '');
  const [email, setEmail] = useState(admin?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loginAttempts, setLoginAttempts] = useState<any[]>([]);

  useEffect(() => {
    adminApi
      .getAuditLogs()
      .then((res) => {
        setAuditLogs(res.logs);
        setLoginAttempts(res.loginAttempts);
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword && newPassword.length < 10) {
      notify('New password must be at least 10 characters long.', 'error');
      return;
    }
    setSaving(true);
    try {
      await adminApi.updateProfile({
        displayName,
        email,
        ...(newPassword ? { currentPassword, newPassword } : {}),
      });
      setCurrentPassword('');
      setNewPassword('');
      await refreshSession();
      notify('Administrator profile updated securely.', 'success');
    } catch (err: any) {
      notify(err.message || 'Failed to update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <UserCheck className="w-6 h-6 text-cyan-500" />
          <span>Administrator Profile & Security</span>
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Manage your administrator account, rotate credentials, and inspect audit & authentication logs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleSave} className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 rounded-xl">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Username: <strong>{admin?.username}</strong> (Verified Admin)</span>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold">Display Name</label>
            <input required value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold">Administrator Email</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs" />
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-white/10 space-y-3">
            <p className="text-xs font-bold flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-amber-500" />
              <span>Change Password (Optional)</span>
            </p>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password"
              autoComplete="current-password"
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password (min 10 characters)"
              autoComplete="new-password"
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 text-xs"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Updating…' : 'Update Profile'}</span>
          </button>
        </form>

        <div className="lg:col-span-7 space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-3">
            <h2 className="font-display font-bold text-sm">Authentication Attempts Monitor</h2>
            <div className="max-h-56 overflow-y-auto divide-y divide-slate-100 dark:divide-white/5 text-xs">
              {loginAttempts.length === 0 ? (
                <p className="text-slate-500 py-4">No login attempts recorded yet.</p>
              ) : (
                loginAttempts.map((a) => (
                  <div key={a.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 min-w-0">
                    <div className="min-w-0">
                      <span className="font-mono font-semibold break-all">{a.identifier}</span>
                      <span className="text-slate-500 ml-2 font-mono text-[10px]">({a.ip_address})</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${a.success ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'}`}>
                        {a.success ? 'SUCCESS' : a.failure_reason || 'FAILED'}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">{new Date(a.created_at).toLocaleString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-3">
            <h2 className="font-display font-bold text-sm">Administrative Audit Log</h2>
            <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-white/5 text-xs">
              {auditLogs.length === 0 ? (
                <p className="text-slate-500 py-4">No audit entries yet.</p>
              ) : (
                auditLogs.map((l) => (
                  <div key={l.id} className="py-2 space-y-0.5">
                    <div className="flex justify-between font-mono text-[10px]">
                      <span className="text-cyan-600 dark:text-cyan-400 font-bold">{l.action}</span>
                      <span className="text-slate-500">{new Date(l.created_at).toLocaleString()}</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{l.summary}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
