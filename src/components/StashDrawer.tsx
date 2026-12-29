import React, { useMemo } from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppLink } from '../data/spot28Config';
import { DankeryLeafCrest } from './CannabisIcons';

function parseRandValue(priceStr?: string): number {
  if (!priceStr) return 0;
  const match = priceStr.replace(/,/g, '').match(/R\s*(\d+(\.\d+)?)/i);
  return match ? parseFloat(match[1]) : 0;
}

export const StashDrawer: React.FC = () => {
  const {
    stash,
    stashOpen,
    setStashOpen,
    products,
    settings,
    updateStashQty,
    clearStash,
  } = useStore();

  const detailedItems = useMemo(() => {
    return stash
      .map((entry) => {
        const product = products.find((p) => p.id === entry.productId);
        if (!product) return null;
        const unitPrice = parseRandValue(product.priceDisplay);
        return {
          ...entry,
          product,
          unitPrice,
          lineTotal: unitPrice * entry.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [stash, products]);

  const estimatedSubtotal = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [detailedItems]
  );

  if (!stashOpen) return null;

  const whatsappCheckoutMessage = [
    `Hi ${settings.name} Dispensary (${settings.address.street}, ${settings.address.suburb}) — I'd like to reserve this Stash for in-store collection:`,
    '',
    ...detailedItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.quantity}x ${item.product.name} (${item.product.formatTag})${
          item.product.priceDisplay ? ` — ${item.product.priceDisplay}` : ''
        }`
    ),
    estimatedSubtotal > 0 ? `\nEstimated Total: ~R${estimatedSubtotal.toFixed(0)}` : '',
    '\nPlease confirm stock availability for pickup today. (Valid 18+ ID ready)',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#070A08]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="The Dankery Pickup Stash"
      onClick={() => setStashOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#0E1410] p-6 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white text-[#1F6E37]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                Club Pickup Stash
              </h3>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#4ADE80]">
                IN-STORE COLLECTION · 168 HYDRANGEA AVE
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStashOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#070A08] text-white hover:border-[#22C55E]"
            aria-label="Close Stash Drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Items */}
        <div className="mt-5 flex-1 space-y-3 overflow-y-auto pr-1">
          {detailedItems.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#070A08] p-6 text-center">
              <DankeryLeafCrest className="h-12 w-14 text-[#1F6E37]" />
              <p className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-white">
                Your Stash Is Empty
              </p>
              <p className="mt-1.5 text-xs text-[#A3B3A7]">
                Select indoor cultivars, solventless edibles, or glassware from the
                dispensary menu to send one consolidated reservation via WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => setStashOpen(false)}
                className="mt-5 rounded-xl bg-white px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#070A08]"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            detailedItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#070A08] p-3"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-16 w-16 shrink-0 rounded-xl border border-white/15 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-base font-bold uppercase tracking-wide text-white">
                    {product.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#4ADE80]">
                    {product.formatTag}
                    {product.priceDisplay ? ` · ${product.priceDisplay}` : ''}
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateStashQty(product.id, quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-[#0E1410] text-white hover:border-[#22C55E]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center font-mono text-xs font-bold text-white">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateStashQty(product.id, quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-[#0E1410] text-white hover:border-[#22C55E]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => updateStashQty(product.id, 0)}
                  className="rounded-lg p-2 text-[#A3B3A7] hover:bg-white/10 hover:text-white"
                  aria-label="Remove item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {detailedItems.length > 0 && (
          <div className="mt-4 border-t border-white/10 pt-4">
            {estimatedSubtotal > 0 && (
              <div className="mb-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#070A08] px-4 py-3">
                <span className="text-xs font-semibold text-[#A3B3A7]">
                  Estimated In-Store Total
                </span>
                <span className="font-mono text-lg font-extrabold text-white">
                  ~R{estimatedSubtotal.toFixed(0)}
                </span>
              </div>
            )}

            <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] text-[#A3B3A7]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#22C55E]" />
              Collection &amp; 18+ ID check at {settings.address.street}, {settings.address.suburb}
            </p>

            <a
              href={buildWhatsAppLink(
                whatsappCheckoutMessage,
                settings.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#070A08] transition hover:bg-[#22C55E]"
            >
              <MessageCircle className="h-4 w-4 text-[#1F6E37]" />
              Reserve Stash via WhatsApp
            </a>

            <button
              type="button"
              onClick={clearStash}
              className="mt-2.5 w-full py-2 text-center font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A3B3A7] hover:text-white"
            >
              Clear Stash
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
