import React, { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

/**
 * Pure web/PWA network listener for mobile & TWA environments.
 * Reports offline state accurately without promising uncached dynamic feeds.
 */
export const NetworkStatusBanner: React.FC = () => {
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );
  const [justReconnected, setJustReconnected] = useState(false);

  useEffect(() => {
    let reconnectTimer: number | undefined;

    const handleOffline = () => {
      setIsOffline(true);
      setJustReconnected(false);
    };

    const handleOnline = () => {
      setIsOffline((wasOffline) => {
        if (wasOffline) {
          setJustReconnected(true);
          window.clearTimeout(reconnectTimer);
          reconnectTimer = window.setTimeout(() => setJustReconnected(false), 3200);
        }
        return false;
      });
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
      window.clearTimeout(reconnectTimer);
    };
  }, []);

  if (!isOffline && !justReconnected) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-sm z-50 pb-safe pointer-events-none"
    >
      {isOffline ? (
        <div className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-amber-950/95 border border-amber-500/40 text-amber-100 text-xs shadow-xl backdrop-blur-md">
          <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
          <span>You are offline. Previously cached pages and baseline reference data remain available until you reconnect.</span>
        </div>
      ) : (
        <div className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-emerald-950/95 border border-emerald-500/40 text-emerald-100 text-xs shadow-xl backdrop-blur-md">
          <Wifi className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Connection restored. Live telemetry and pages are available.</span>
        </div>
      )}
    </div>
  );
};
