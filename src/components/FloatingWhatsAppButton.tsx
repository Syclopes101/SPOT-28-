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
          className="dank-btn-pop inline-flex items-center gap-2.5 rounded-2xl bg-[#FDFDFD] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0B0B0B]"
        >
          <ShoppingBag className="h-4 w-4 text-[#24552A]" />
          <span>Stash Bag ({stashCount})</span>
        </button>
      )}

      <a
        href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Dankery Dispensary on WhatsApp"
        className="dank-btn-pop inline-flex items-center gap-2.5 rounded-2xl bg-[#24552A] px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#357A3E]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Say High · WhatsApp</span>
        <span className="sm:hidden">Chat</span>
      </a>
    </div>
  );
};
