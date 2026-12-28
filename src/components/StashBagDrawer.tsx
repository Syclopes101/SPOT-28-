import React, { useMemo } from 'react';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { CannabisLeafIcon } from './CannabisIcons';

export const StashBagDrawer: React.FC = () => {
  const {
    stash,
    stashOpen,
    setStashOpen,
    products,
    settings,
    updateStashQty,
    removeFromStash,
    clearStash,
  } = useStore();

  const detailedItems = useMemo(() => {
    return stash
      .map((entry) => {
        const product = products.find((p) => p.id === entry.productId);
        if (!product) return null;
        const unitPrice =
          product.numericPrice ??
          (Number((product.priceDisplay ?? '').replace(/[^0-9.]/g, '')) || 0);
        return {
          product,
          quantity: entry.quantity,
          subtotal: unitPrice * entry.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [stash, products]);

  const estimatedTotal = useMemo(
    () => detailedItems.reduce((acc, item) => acc + item.subtotal, 0),
    [detailedItems]
  );

  const whatsappReservationMessage = useMemo(() => {
    if (detailedItems.length === 0) {
      return `Hi ${settings.name}, I'd like to enquire about today's menu at ${settings.address.street}.`;
    }
    const lines = detailedItems.map(
      (entry) =>
        `🌿 ${entry.quantity}x ${entry.product.name} (${entry.product.formatTag})${
          entry.product.priceDisplay ? ` — ${entry.product.priceDisplay}` : ''
        }`
    );
    return [
      `Yo ${settings.name}! Can I reserve this Stash Jar for pickup at ${settings.address.street}, ${settings.address.suburb}?`,
      '',
      ...lines,
      '',
      estimatedTotal > 0 ? `Estimated Total: R ${estimatedTotal.toLocaleString()}` : '',
      'Let me know if everything is fresh on the shelf!',
    ]
      .filter(Boolean)
      .join('\n');
  }, [detailedItems, estimatedTotal, settings]);

  if (!stashOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md"
      onClick={() => setStashOpen(false)}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l-2 border-[#22C55E] bg-[#0B110D] text-[#F7F9F7] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#070907] px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="terp-bubble flex h-11 w-11 items-center justify-center rounded-full bg-[#22C55E] text-[#070907]">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold">
                YOUR STASH JAR
              </h3>
              <p className="font-mono text-[10px] font-bold uppercase text-[#FF6B1A]">
                WhatsApp Pickup · Pay In-Store
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStashOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0E1410] text-[#F7F9F7] hover:border-[#FF6B1A]"
            aria-label="Close Stash Jar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {detailedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="terp-bubble flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#22C55E] to-[#FF6B1A] text-[#070907]">
                <CannabisLeafIcon className="h-10 w-10" />
              </div>
              <p className="mt-4 font-display text-2xl font-extrabold">
                Empty Stash Jar!
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#9EB3A4]">
                Tap <strong className="text-[#FF6B1A]">&ldquo;+ Stash It&rdquo;</strong> on
                any flower jar, gummy pack, or vape to build your 255 Rose Avenue pickup
                bundle.
              </p>
              <button
                type="button"
                onClick={() => setStashOpen(false)}
                className="terp-bubble mt-6 rounded-full bg-[#FF6B1A] px-7 py-3 text-xs font-extrabold uppercase tracking-wider text-[#070907]"
              >
                Fill My Jar
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {detailedItems.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-[1.75rem] border border-[#22C55E]/35 bg-[#070907] p-3.5"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-2xl border border-[#FF6B1A] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="truncate font-display text-base font-extrabold text-[#F7F9F7]">
                        {product.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeFromStash(product.id)}
                        className="text-[#9EB3A4] hover:text-[#FF6B1A]"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="font-mono text-[10px] font-bold uppercase text-[#4ADE80]">
                      {product.formatTag}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E1410] px-2.5 py-1">
                        <button
                          type="button"
                          onClick={() => updateStashQty(product.id, -1)}
                          className="text-[#FF6B1A] hover:scale-110"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[18px] text-center font-mono text-xs font-extrabold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateStashQty(product.id, 1)}
                          className="text-[#22C55E] hover:scale-110"
                          aria-label="Increase"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {product.priceDisplay && (
                        <span className="rounded-full bg-[#FF6B1A]/20 px-3 py-0.5 font-mono text-xs font-extrabold text-[#FF6B1A]">
                          {product.priceDisplay}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={clearStash}
                className="w-full pt-2 text-center font-mono text-[11px] font-bold uppercase text-[#9EB3A4] hover:text-[#FF6B1A]"
              >
                Empty Jar
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {detailedItems.length > 0 && (
          <div className="border-t border-white/10 bg-[#070907] p-6">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-bold uppercase text-[#9EB3A4]">
                Estimated Pickup Total
              </span>
              <span className="text-lg font-extrabold text-[#4ADE80]">
                {estimatedTotal > 0
                  ? `R ${estimatedTotal.toLocaleString()}`
                  : 'Ask Budtender'}
              </span>
            </div>

            <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-[#9EB3A4]">
              <MapPin className="h-3 w-3 text-[#FF6B1A]" />
              <span>Pickup at {settings.address.full}</span>
            </div>

            <a
              href={buildWhatsAppLink(
                whatsappReservationMessage,
                settings.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="terp-bubble mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#070907] transition hover:scale-105"
            >
              <MessageCircle className="h-4 w-4" />
              Send Stash Jar To WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
