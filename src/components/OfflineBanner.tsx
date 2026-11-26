import React from 'react';
import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed top-14 md:top-20 right-4 z-40 flex items-center gap-2 rounded-xl border-[2.5px] border-ink bg-eyellow px-3.5 py-2 text-xs font-extrabold text-ink shadow-[4px_4px_0_#171717]"
    >
      <WifiOff className="w-4 h-4 shrink-0 text-cred" />
      <span>Mode Offline · Permainan tetap jalan normal!</span>
    </div>
  );
};
