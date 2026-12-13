import React, { useCallback, useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { adminApi } from '../api/adminClient';
import { StatusBadge, useAdminToast } from '../components/AdminUI';

export const AdminInquiriesPage: React.FC = () => {
  const { notify } = useAdminToast();
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    adminApi
      .getInquiries()
      .then((res) => setInquiries(res.inquiries))
      .catch((err) => notify(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [notify]);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id: string, status: 'new' | 'reviewed' | 'resolved') => {
    try {
      await adminApi.updateInquiryStatus(id, status);
      notify(`Inquiry marked as ${status}.`, 'success');
      load();
    } catch (err: any) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Mail className="w-6 h-6 text-cyan-500" />
          <span>Public Inquiries</span>
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Messages and scientific data inquiries submitted through the public Contact page.
        </p>
      </div>

      {loading ? (
        <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      ) : inquiries.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-center space-y-2">
          <Mail className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-semibold">No Inquiries Received Yet</p>
          <p className="text-xs text-slate-500">Contact form submissions from visitors will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inq) => (
            <div key={inq.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">{inq.subject}</h3>
                  <p className="text-xs font-mono text-slate-500">
                    From {inq.name} ({inq.email}) • {new Date(inq.created_at).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={inq.status} />
                  <select
                    value={inq.status}
                    onChange={(e) => updateStatus(inq.id, e.target.value as any)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs"
                    aria-label="Update inquiry status"
                  >
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{inq.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
