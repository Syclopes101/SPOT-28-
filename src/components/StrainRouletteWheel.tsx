import React, { useState } from 'react';
import { Sparkles, Plus, Microscope, MessageCircle, Flame } from 'lucide-react';
import { buildWhatsAppLink, ProductItem } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { CannabisLeafIcon } from './CannabisIcons';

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
    }, 2600);
  };

  return (
    <section
      id="wheel"
      className="bg-2027-grid scroll-mt-24 border-y border-[#22C55E]/25 bg-[#070B08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-pod-2027 relative overflow-hidden rounded-[3rem] border-2 border-[#FF6B1A]/45 p-6 sm:p-12">
          {/* Decorative Volumetric Glows */}
          <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#FF6B1A]/20 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-12 -left-12 h-64 w-64 rounded-full bg-[#22C55E]/20 blur-[90px]" />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* LEFT: Interactive Spinning Cannabis Bubble Wheel */}
            <div className="flex flex-col items-center lg:col-span-6">
              <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
                {/* Top Pointer Ember */}
                <div className="ember-glow terp-bubble absolute -top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#050705] bg-[#FF6B1A] font-black text-[#050705] shadow-xl">
                  ▼
                </div>

                {/* Spinning Wheel Disc */}
                <div
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transition: spinning
                      ? 'transform 2.6s cubic-bezier(0.18, 0.89, 0.32, 1.08)'
                      : 'none',
                    background:
                      'conic-gradient(#22C55E 0deg 60deg, #FF6B1A 60deg 120deg, #A3E635 120deg 180deg, #FF8C42 180deg 240deg, #16A34A 240deg 300deg, #EA580C 300deg 360deg)',
                  }}
                  className="terp-bubble relative flex h-full w-full items-center justify-center rounded-full border-4 border-[#050705] shadow-2xl"
                >
                  {/* Slice Labels */}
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
                        <span className="rounded-full border border-white/15 bg-[#050705]/90 px-2.5 py-1 font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#F7FAF7]">
                          {item.name.split(' ')[0]}
                        </span>
                      </div>
                    );
                  })}

                  {/* Official Mascot Center Hub Button */}
                  <button
                    type="button"
                    onClick={handleSpin}
                    disabled={spinning}
                    className="terp-bubble z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-[#FF6B1A] bg-[#050705] p-1.5 text-[#F7FAF7] shadow-[0_0_30px_rgba(255,107,26,0.5)] transition hover:scale-105"
                  >
                    <img
                      src="/images/spot28-mascot-badge.png"
                      alt="Spin Spot 28 Wheel"
                      className={`h-16 w-16 object-contain ${
                        spinning ? 'animate-spin' : ''
                      }`}
                    />
                    <span className="font-mono text-[9px] font-black uppercase tracking-widest text-[#A3E635]">
                      {spinning ? 'ROLLING' : 'SPIN 28'}
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSpin}
                disabled={spinning}
                className="ember-glow terp-bubble mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B1A] via-[#FF8C42] to-[#A3E635] px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-[#050705] transition hover:scale-105 active:scale-95 disabled:opacity-60"
              >
                <Flame className="h-4 w-4" />
                {spinning ? 'Rolling Today’s Loud Pick...' : 'Spin The Spot 28 Bud Wheel'}
              </button>
            </div>

            {/* RIGHT: Winner Bubble Showcase */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/45 bg-[#22C55E]/15 px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#A3E635]">
                <CannabisLeafIcon className="h-4 w-4 text-[#FF6B1A]" />
                2027 MYSTERY CULTIVAR ROLL
              </span>

              <h2 className="mt-4 font-display text-3xl font-extrabold text-[#F7FAF7] sm:text-5xl">
                Let Our Mascot Deal Your High.
              </h2>
              <p className="mt-2 text-sm text-[#9FB3A4]">
                Torn between frosty indoor Kush, sweet Gelato, or solventless rosin cubes?
                Tap our Spot 28 nug hub and let fate pick your 255 Rose Avenue jar!
              </p>

              {winner && (
                <div className="mt-6 rounded-[2.25rem] border-2 border-[#22C55E]/50 bg-[#050705]/95 p-5 shadow-2xl">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <img
                      src={winner.image}
                      alt={winner.name}
                      className="h-24 w-24 shrink-0 rounded-3xl border-2 border-[#FF6B1A] object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-gradient-to-r from-[#22C55E] to-[#A3E635] px-3 py-0.5 font-mono text-[10px] font-black uppercase text-[#050705]">
                          {winner.strainType}
                        </span>
                        <span className="rounded-full bg-[#FF6B1A]/20 px-3 py-0.5 font-mono text-[10px] font-extrabold text-[#FF8C42]">
                          {winner.potencyTag}
                        </span>
                        {winner.priceDisplay && (
                          <span className="font-mono text-sm font-extrabold text-[#A3E635]">
                            {winner.priceDisplay}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-extrabold text-[#F7FAF7]">
                        {winner.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#9FB3A4]">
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
                      className="kush-glow terp-bubble inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#22C55E] to-[#A3E635] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#050705] transition hover:scale-105"
                    >
                      <Plus className="h-4 w-4" />
                      Add Winner To Stash
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspectedProduct(winner)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-white/15 bg-[#0A0F0B] px-4 py-3 text-xs font-bold text-[#F7FAF7] hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                    >
                      <Microscope className="h-4 w-4 text-[#FF6B1A]" />
                      Terp Lab
                    </button>

                    <a
                      href={buildWhatsAppLink(
                        `Hi Spot 28! I spun the Bud Wheel and landed on ${winner.name}—is it in stock at 255 Rose Avenue?`,
                        settings.whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[#FF6B1A] bg-[#FF6B1A]/15 px-4 py-3 text-xs font-extrabold text-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#050705]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              )}

              <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#9FB3A4]">
                <Sparkles className="h-3.5 w-3.5 text-[#A3E635]" />
                <span>Synced live with your Owner Studio merchandise shelf</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
