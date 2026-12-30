import React, { useMemo } from 'react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

export const FloatingWhatsAppButton: React.FC = () => {
  const { settings, stash, setStashOpen } = useStore();

  const stashCount = useMemo(
    () => stash.reduce((sum, item) => sum + item.quantity, 0),
    [stash]
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 sm:bottom-7 sm:right-7">
      {stashCount > 0 && (
        <button
          type="button"
          onClick={() => setStashOpen(true)}
          className="inline-flex items-center gap-2.5 border border-[#0B0B0B] bg-[#FDFDFD] px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#0B0B0B] shadow-2xl transition hover:bg-[#24552A] hover:text-white"
        >
          <ShoppingBag className="h-4 w-4 text-[#24552A]" />
          <span>Stash [{stashCount}]</span>
        </button>
      )}

      <a
        href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact The Dankery Dispensary on WhatsApp"
        className="inline-flex items-center gap-2 border border-white/20 bg-[#0B0B0B] px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white shadow-2xl transition hover:bg-[#24552A]"
      >
        <span className="h-2 w-2 rounded-full bg-[#7CC486]" />
        <span className="hidden sm:inline">Concierge</span>
        <span className="sm:hidden">Chat</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-[#7CC486]" />
      </a>
    </div>
  );
};
