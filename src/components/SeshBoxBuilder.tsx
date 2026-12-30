import React, { useState, useMemo } from 'react';
import { PackageOpen, Plus, X, Check, MessageCircle, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductItem, buildWhatsAppLink } from '../data/spot28Config';

export const SeshBoxBuilder: React.FC = () => {
  const { products, settings, addToStash, setStashOpen } = useStore();
  const [boxSlots, setBoxSlots] = useState<(ProductItem | null)[]>([
    products[0] ?? null,
    products[3] ?? null,
    products[5] ?? null,
    null,
  ]);
  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(3);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const filledItems = useMemo(
    () => boxSlots.filter((item): item is ProductItem => item !== null),
    [boxSlots]
  );

  const rawTotal = useMemo(
    () => filledItems.reduce((sum, item) => sum + (item.numericPrice ?? 250), 0),
    [filledItems]
  );

  const isFullBox = filledItems.length === 4;
  const discountAmount = isFullBox ? Math.round(rawTotal * 0.1) : 0;
  const finalBoxPrice = rawTotal - discountAmount;

  const handlePickForSlot = (product: ProductItem) => {
    setBoxSlots((prev) => {
      const next = [...prev];
      const emptyIdx = next.findIndex((s) => s === null);
      const targetIdx = next[activeSlotIdx] === null ? activeSlotIdx : emptyIdx !== -1 ? emptyIdx : activeSlotIdx;
      next[targetIdx] = product;
      const nextEmpty = next.findIndex((s) => s === null);
      if (nextEmpty !== -1) setActiveSlotIdx(nextEmpty);
      return next;
    });
  };

  const handleClearSlot = (idx: number) => {
    setBoxSlots((prev) => {
      const next = [...prev];
      next[idx] = null;
      return next;
    });
    setActiveSlotIdx(idx);
  };

  const handleLoadAllToStash = () => {
    filledItems.forEach((item) => addToStash(item.id));
    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
      setStashOpen(true);
    }, 650);
  };

  const seshWhatsappMsg = [
    `Aweh ${settings.name}! I built a custom 4-Slot Mix & Match Sesh Box for pickup at ${settings.address.street}:`,
    '',
    ...filledItems.map(
      (item, i) => `Slot ${i + 1}: ${item.name} (${item.category} — ${item.priceDisplay ?? ''})`
    ),
    isFullBox
      ? `\n4-Slot Club Perk (-10%): ~R${finalBoxPrice} (Saved R${discountAmount})`
      : `\nEstimated Total: ~R${rawTotal}`,
  ].join('\n');

  return (
    <section
      id="sesh-box"
      className="bg-club-dots-light scroll-mt-20 border-b-2 border-[#060A07] bg-[#F2F9F4] py-16 text-[#060A07] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#060A07] bg-[#22C55E] px-4 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#060A07]">
              <PackageOpen className="h-4 w-4" />
              <span>BUILD YOUR OWN SESH BOX · FILL ALL 4 SLOTS FOR 10% CLUB PERK</span>
            </div>
            <h2 className="mt-3 font-brand text-4xl font-bold uppercase tracking-wide text-[#060A07] sm:text-5xl">
              Mix &amp; Match: Bud + Pre-Roll + Dab + Edible
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm font-medium text-[#060A07]/75">
              Click any slot in your tray, then tap any bud jar, rosin dab, pre-roll,
              or edible pack to build your ultimate weekend box. Fill all 4 slots to
              unlock <strong>10% off in store</strong>.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT: 4-Slot Physical Sesh Tray */}
          <div className="club-sticker-white rounded-3xl p-5 sm:p-7 lg:col-span-6">
            <div className="flex items-center justify-between border-b-2 border-[#060A07]/10 pb-3">
              <span className="font-brand text-xl font-bold uppercase">
                Your 4-Slot Dankery Tray ({filledItems.length}/4)
              </span>
              {isFullBox ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#060A07] bg-[#22C55E] px-3 py-0.5 font-mono text-[11px] font-extrabold text-[#060A07]">
                  <Sparkles className="h-3 w-3" />
                  10% SESH PERK UNLOCKED!
                </span>
              ) : (
                <span className="font-mono text-xs font-bold text-[#15803D]">
                  Add {4 - filledItems.length} more for 10% off
                </span>
              )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3.5">
              {boxSlots.map((slotItem, idx) => {
                const isSelectedSlot = activeSlotIdx === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveSlotIdx(idx)}
                    className={`relative flex min-h-[148px] cursor-pointer flex-col justify-between rounded-2xl border-2 p-3.5 transition ${
                      slotItem
                        ? 'border-[#060A07] bg-[#060A07] text-white'
                        : isSelectedSlot
                          ? 'border-dashed border-[#15803D] bg-[#22C55E]/20 text-[#060A07]'
                          : 'border-dashed border-[#060A07]/30 bg-neutral-50 text-[#060A07]/60 hover:border-[#060A07]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[10px] font-extrabold uppercase ${
                          slotItem ? 'text-[#4ADE80]' : 'text-[#15803D]'
                        }`}
                      >
                        SLOT 0{idx + 1}
                      </span>
                      {slotItem && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleClearSlot(idx);
                          }}
                          className="rounded-full bg-white/15 p-1 text-white hover:bg-rose-500"
                          aria-label="Remove from slot"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>

                    {slotItem ? (
                      <div className="mt-2 flex items-center gap-2.5">
                        <img
                          src={slotItem.image}
                          alt={slotItem.name}
                          className="h-14 w-14 shrink-0 rounded-xl border border-white/20 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-brand text-base font-bold uppercase leading-tight text-white">
                            {slotItem.name}
                          </p>
                          <p className="font-mono text-[10px] text-[#4ADE80]">
                            {slotItem.category}
                          </p>
                          <p className="font-mono text-xs font-extrabold text-white">
                            {slotItem.priceDisplay}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="my-auto py-4 text-center">
                        <Plus className="mx-auto h-6 w-6 text-[#15803D]" />
                        <p className="mt-1 font-mono text-[11px] font-bold uppercase">
                          {isSelectedSlot ? 'Tap an item →' : 'Empty Slot'}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Tray Price Summary & Checkout */}
            <div className="mt-5 rounded-2xl border-2 border-[#060A07] bg-[#F2F9F4] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="block font-mono text-[10px] font-extrabold uppercase text-[#15803D]">
                    ESTIMATED SESH BOX TOTAL
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-brand text-3xl font-bold text-[#060A07]">
                      R{finalBoxPrice}
                    </span>
                    {isFullBox && (
                      <span className="font-mono text-xs font-bold text-[#15803D] line-through opacity-75">
                        R{rawTotal}
                      </span>
                    )}
                  </div>
                </div>

                {isFullBox && (
                  <span className="rounded-xl bg-[#060A07] px-3 py-1.5 font-mono text-xs font-extrabold text-[#4ADE80]">
                    YOU SAVE R{discountAmount}
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  disabled={filledItems.length === 0}
                  onClick={handleLoadAllToStash}
                  className="club-btn-black flex flex-1 items-center justify-center gap-2 rounded-xl py-3.5 font-brand text-sm font-bold uppercase tracking-wider disabled:opacity-40"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4 text-[#4ADE80]" />
                      Loaded Into Stash!
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 text-[#4ADE80]" />
                      Add Whole Box To Stash
                    </>
                  )}
                </button>

                <a
                  href={buildWhatsAppLink(seshWhatsappMsg, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#060A07] bg-[#22C55E] px-5 py-3.5 font-brand text-sm font-bold uppercase tracking-wider text-[#060A07] hover:bg-[#4ADE80]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order Box on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Quick Shelf Picker */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border-2 border-[#060A07] bg-[#060A07] p-5 text-white shadow-[6px_6px_0px_#16A34A] sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-extrabold uppercase text-[#4ADE80]">
                  TAP ANY ITEM TO DROP INTO SLOT 0{activeSlotIdx + 1}:
                </span>
                <button
                  type="button"
                  onClick={() => setBoxSlots([null, null, null, null])}
                  className="font-mono text-[11px] font-bold uppercase text-white/65 underline hover:text-white"
                >
                  Clear Tray
                </button>
              </div>

              <div className="mt-4 grid max-h-[420px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
                {products.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handlePickForSlot(item)}
                    className="group flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0E1711] p-2.5 text-left transition hover:border-[#4ADE80] hover:bg-[#15803D]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded bg-[#22C55E] px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase text-[#060A07]">
                        {item.category}
                      </span>
                      <p className="mt-0.5 truncate font-brand text-base font-bold uppercase text-white">
                        {item.name}
                      </p>
                      <p className="font-mono text-xs font-bold text-[#4ADE80] group-hover:text-white">
                        {item.priceDisplay} · + Add
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
