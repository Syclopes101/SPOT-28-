import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

export const FloatingWhatsAppButton: React.FC = () => {
  const { settings, stash, setStashOpen } = useStore();

  const stashCount = useMemo(
    () => stash.reduce((sum, item) => sum + item.quantity, 0),
    [stash]
  );

  return (
    <div className="no-print fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
      {stashCount > 0 && (
        <button
          type="button"
          onClick={() => setStashOpen(true)}
          className="btn-lux-solid shadow-2xl"
        >
          <span>Reservation ({stashCount})</span>
        </button>
      )}

      <a
        href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact The Dankery Concierge on WhatsApp"
        className="btn-lux bg-obsidian/90 backdrop-blur-md shadow-2xl"
      >
        <span>Concierge</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </div>
  );
};
