import React, { useState } from 'react';
import { Shuffle, Plus, Microscope, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, ProductItem } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

export const StrainRouletteWheel: React.FC = () => {
  const {
    products,
    settings,
    addToStash,
    setStashOpen,
    setInspectedProduct,
  } = useStore();

  const wheelItems = products.slice(0, 6);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<ProductItem | null>(wheelItems[0] ?? null);

  const handleSpin = () => {
    if (spinning || wheelItems.length === 0) return;
    setSpinning(true);

    const pickedIndex = Math.floor(Math.random() * wheelItems.length);
    const sliceDeg = 360 / wheelItems.length;
    const nextRot =
      rotation + 360 * 5 + (360 - pickedIndex * sliceDeg - sliceDeg / 2);

    setRotation(nextRot);

    window.setTimeout(() => {
      setWinner(wheelItems[pickedIndex]);
      setSpinning(false);
    }, 2500);
  };

  return (
    <section
      id="wheel"
      className="bg-dank-grid scroll-mt-24 border-y border-white/10 bg-[#0A0E0B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="dank-card relative overflow-hidden rounded-3xl border border-white/15 p-6 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* LEFT: Clean Black, Botanical Green & White Cultivar Dial */}
            <div className="flex flex-col items-center lg:col-span-6">
              <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
                {/* Top Pointer */}
                <div className="absolute -top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#070A08] bg-white font-bold text-[#070A08] shadow-lg">
                  ▼
                </div>

                {/* Spinning Disc */}
                <div
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transition: spinning
                      ? 'transform 2.5s cubic-bezier(0.18, 0.89, 0.32, 1.08)'
                      : 'none',
                    background:
                      'conic-gradient(#1F6E37 0deg 60deg, #0E1410 60deg 120deg, #22C55E 120deg 180deg, #113D1F 180deg 240deg, #F8FAF8 240deg 300deg, #070A08 300deg 360deg)',
                  }}
                  className="relative flex h-full w-full items-center justify-center rounded-full border-4 border-white/20 shadow-2xl"
                >
                  {wheelItems.map((item, idx) => {
                    const angle = idx * (360 / wheelItems.length) + 30;
                    return (
                      <div
                        key={item.id}
                        style={{
                          transform: `rotate(${angle}deg) translateY(-104px)`,
                        }}
                        className="absolute flex flex-col items-center text-center"
                      >
                        <span className="rounded border border-white/15 bg-[#070A08]/90 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
                          {item.name.split(' ')[0]}
                        </span>
                      </div>
                    );
                  })}

                  {/* Center Crest Hub */}
                  <button
                    type="button"
                    onClick={handleSpin}
                    disabled={spinning}
                    style={{ '--leaf-vein': '#FFFFFF' } as React.CSSProperties}
                    className="z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-[#1F6E37] bg-white text-[#070A08] shadow-xl transition hover:scale-105"
                  >
                    <DankeryLeafCrest
                      className={`h-9 w-10 text-[#1F6E37] ${
                        spinning ? 'animate-spin' : ''
                      }`}
                    />
                    <span className="mt-0.5 font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#070A08]">
                      {spinning ? 'SPINNING' : 'SELECT'}
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSpin}
                disabled={spinning}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#070A08] transition hover:bg-[#22C55E] disabled:opacity-60"
              >
                <Shuffle className="h-4 w-4 text-[#1F6E37]" />
                {spinning ? 'Selecting Cultivar...' : 'Spin Budtender Selector'}
              </button>
            </div>

            {/* RIGHT: Selected Cultivar Showcase */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#1F6E37]/20 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#4ADE80]">
                <DankeryLeafCrest className="h-3.5 w-4 text-[#22C55E]" />
                CURATED HOUSE SELECTOR
              </span>

              <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-wide text-white sm:text-5xl">
                Discover Your Next Cultivar.
              </h2>
              <p className="mt-2 text-sm text-[#A3B3A7]">
                Exploring something new from The Dankery&apos;s rotation? Spin our
                cultivar wheel to spotlight a house-cured reserve or solventless extract.
              </p>

              {winner && (
                <div className="mt-6 rounded-2xl border border-white/15 bg-[#070A08] p-5 shadow-xl">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <img
                      src={winner.image}
                      alt={winner.name}
                      className="h-24 w-24 shrink-0 rounded-xl border border-white/20 object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-[#1F6E37] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                          {winner.strainType}
                        </span>
                        <span className="rounded bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#4ADE80]">
                          {winner.potencyTag}
                        </span>
                        {winner.priceDisplay && (
                          <span className="font-mono text-sm font-extrabold text-white">
                            {winner.priceDisplay}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-white">
                        {winner.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#A3B3A7]">
                        {winner.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        addToStash(winner.id);
                        setStashOpen(true);
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#070A08] transition hover:bg-[#22C55E]"
                    >
                      <Plus className="h-4 w-4" />
                      Add to Pickup Stash
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspectedProduct(winner)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-[#0E1410] px-4 py-3 text-xs font-bold text-white hover:border-[#22C55E]"
                    >
                      <Microscope className="h-4 w-4 text-[#22C55E]" />
                      Terpenes
                    </button>

                    <a
                      href={buildWhatsAppLink(
                        `Hi The Dankery Dispensary, is ${winner.name} currently available at ${settings.address.street}?`,
                        settings.whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#22C55E] bg-[#1F6E37] px-4 py-3 text-xs font-bold text-white hover:bg-[#22C55E] hover:text-[#070A08]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
