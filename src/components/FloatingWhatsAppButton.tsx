import React, { useMemo } from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

export const FloatingWhatsAppButton: React.FC = () => {
  const { settings, stash, setStashOpen } = useStore();

  const stashCount = useMemo(
    () => stash.reduce((sum, item) => sum + item.quantity, 0),
    [stash]
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 sm:bottom-7 sm:right-7">
      {stashCount > 0 && (
        <button
          type="button"
          onClick={() => setStashOpen(true)}
          className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#070A08] shadow-2xl transition hover:-translate-y-0.5 hover:bg-[#22C55E]"
        >
          <ShoppingBag className="h-4 w-4 text-[#1F6E37]" />
          <span>Pickup Stash ({stashCount})</span>
        </button>
      )}

      <a
        href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Dankery Dispensary on WhatsApp"
        className="group inline-flex items-center gap-2.5 rounded-xl border border-[#22C55E] bg-[#1F6E37] px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-2xl transition duration-300 hover:-translate-y-0.5 hover:bg-[#22C55E] hover:text-[#070A08]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Desk</span>
        <span className="sm:hidden">Chat</span>
      </a>
    </div>
  );
};
