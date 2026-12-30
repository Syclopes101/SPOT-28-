import React, { useMemo, useEffect } from 'react';
import { X, Plus, Minus, Trash2, ArrowUpRight } from 'lucide-react';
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

  useEffect(() => {
    if (!stashOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStashOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [stashOpen, setStashOpen]);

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
    `Good day ${settings.name} (${settings.address.street}, ${settings.address.suburb}) — I would like to request the following reservation for in-store collection:`,
    '',
    ...detailedItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.quantity}x ${item.product.name} (${item.product.formatTag})${
          item.product.priceDisplay ? ` — ${item.product.priceDisplay}` : ''
        }`
    ),
    estimatedSubtotal > 0
      ? `\nEstimated Tariff: R${estimatedSubtotal.toFixed(0)}`
      : '',
    '\nPlease advise availability for collection today. Valid 18+ identification ready.',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-obsidian/85 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Private Reservation Drawer"
      onClick={() => setStashOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-hairline-light bg-obsidian-100 p-7 sm:p-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-hairline-light pb-6">
          <div>
            <p className="eyebrow">COLLECTION LEDGER</p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-ivory">
              Private Reservation
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setStashOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline-light text-ivory/70 transition-colors duration-500 hover:border-copper hover:text-copper"
            aria-label="Close Reservation Drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-6 flex-1 space-y-4 overflow-y-auto pr-1">
          {detailedItems.length === 0 ? (
            <div className="hairline flex h-64 flex-col items-center justify-center rounded-[2px] bg-obsidian/50 p-8 text-center">
              <DankeryLeafCrest className="h-7 w-8 text-copper/75" />
              <p className="mt-5 font-serif text-2xl text-ivory">
                No formulations reserved.
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-white/80">
                Select whole flower, solventless extracts, or vessels from the
                archive to prepare a consolidated WhatsApp collection request.
              </p>
              <button
                type="button"
                onClick={() => setStashOpen(false)}
                className="btn-lux mt-6"
              >
                Return To Archive
              </button>
            </div>
          ) : (
            detailedItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="hairline flex items-center gap-4 rounded-[2px] bg-obsidian/55 p-4"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-16 w-16 shrink-0 rounded-[2px] border border-hairline-light object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-lg text-ivory">
                    {product.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
                    {product.formatTag}
                    {product.priceDisplay ? ` · ${product.priceDisplay}` : ''}
                  </p>

                  <div className="mt-3 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => updateStashQty(product.id, quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline-light text-ivory/75 transition-colors duration-500 hover:border-copper hover:text-copper"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center font-mono text-xs text-ivory">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateStashQty(product.id, quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline-light text-ivory/75 transition-colors duration-500 hover:border-copper hover:text-copper"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => updateStashQty(product.id, 0)}
                  className="p-2 text-white/70 transition-colors duration-500 hover:text-copper"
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
          <div className="mt-6 border-t border-hairline-light pt-6">
            {estimatedSubtotal > 0 && (
              <div className="mb-4 flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/75">
                  ESTIMATED TARIFF
                </span>
                <span className="font-mono text-lg text-ivory">
                  R {estimatedSubtotal.toFixed(0)}
                </span>
              </div>
            )}

            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
              IN-STORE COLLECTION · {settings.address.street}, {settings.address.suburb}
            </p>

            <a
              href={buildWhatsAppLink(
                whatsappCheckoutMessage,
                settings.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux-solid w-full"
            >
              Submit Reservation via WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={clearStash}
              className="mt-4 w-full py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-white/75 transition-colors duration-500 hover:text-copper"
            >
              Clear Ledger
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
