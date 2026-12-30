import React, { useState } from 'react';
import { Shuffle, Plus, Microscope, MessageCircle, Sparkles } from 'lucide-react';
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
  const [spinCount, setSpinCount] = useState(0);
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
      setSpinCount((c) => c + 1);
      setSpinning(false);
    }, 2500);
  };

  return (
    <section
      id="wheel"
      className="bg-dank-light-grid scroll-mt-24 border-b-2 border-[#0B0B0B] bg-[#FDFDFD] py-20 text-[#0B0B0B] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#0B0B0B] bg-[#0B0B0B] p-6 text-white shadow-[10px_10px_0px_#24552A] sm:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* LEFT: Exact Logo-Matched Pine, Sage, Black & White Spin Wheel */}
            <div className="flex flex-col items-center lg:col-span-6">
              <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
                {/* Tactile Top Pointer */}
                <div className="absolute -top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0B0B0B] bg-[#FDFDFD] font-extrabold text-[#24552A] shadow-[3px_3px_0px_#24552A]">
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
                      'conic-gradient(#24552A 0deg 60deg, #FDFDFD 60deg 120deg, #18391C 120deg 180deg, #66966E 180deg 240deg, #EDF4EE 240deg 300deg, #357A3E 300deg 360deg)',
                  }}
                  className="relative flex h-full w-full items-center justify-center rounded-full border-4 border-[#FDFDFD] shadow-2xl"
                >
                  {wheelItems.map((item, idx) => {
                    const angle = idx * (360 / wheelItems.length) + 30;
                    return (
                      <div
                        key={item.id}
                        style={{
                          transform: `rotate(${angle}deg) translateY(-106px)`,
                        }}
                        className="absolute flex flex-col items-center text-center"
                      >
                        <span className="rounded-lg border-2 border-[#0B0B0B] bg-[#0B0B0B] px-2.5 py-1 font-mono text-[9px] font-extrabold uppercase tracking-wider text-white">
                          {item.name.split(' ')[0]}
                        </span>
                      </div>
                    );
                  })}

                  {/* Center White Crest Hub */}
                  <button
                    type="button"
                    onClick={handleSpin}
                    disabled={spinning}
                    className="z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-[#0B0B0B] bg-[#FDFDFD] text-[#0B0B0B] shadow-xl transition hover:scale-105"
                  >
                    <DankeryLeafCrest
                      className={`h-9 w-11 text-[#24552A] ${
                        spinning ? 'animate-spin' : ''
                      }`}
                    />
                    <span className="mt-0.5 font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#0B0B0B]">
                      {spinning ? 'SPINNING' : 'SPIN IT'}
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSpin}
                disabled={spinning}
                className="dank-btn-pop mt-7 inline-flex items-center gap-2 rounded-2xl bg-[#FDFDFD] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B0B0B] hover:bg-[#7CC486] disabled:opacity-60"
              >
                <Shuffle className="h-4 w-4 text-[#24552A]" />
                {spinning ? 'Spinning The Dankery Wheel...' : 'Spin Strain Roulette'}
              </button>
            </div>

            {/* RIGHT: Winner Card */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#7CC486]/45 bg-[#24552A] px-4 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
                <Sparkles className="h-3.5 w-3.5 text-[#7CC486]" />
                CAN&apos;T DECIDE? LET THE WHEEL PICK
              </span>

              <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-wide text-white sm:text-5xl">
                Spin Your Next Session.
              </h2>
              <p className="mt-2 text-sm text-[#EDF4EE]/75">
                Feeling adventurous before heading to 168 Hydrangea Avenue? Give the
                house cultivar wheel a spin to land on a fresh jar, pre-roll pack, or
                solventless treat.
              </p>

              {winner && (
                <div className="mt-6 rounded-3xl border-2 border-[#FDFDFD] bg-[#FDFDFD] p-5 text-[#0B0B0B] shadow-[6px_6px_0px_#24552A]">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <img
                      src={winner.image}
                      alt={winner.name}
                      className="h-24 w-24 shrink-0 rounded-2xl border-2 border-[#0B0B0B] object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#24552A] px-3 py-0.5 font-mono text-[10px] font-extrabold uppercase text-white">
                          {spinCount > 0 ? 'WHEEL LANDED ON' : 'HOUSE SPOTLIGHT'} · {winner.strainType}
                        </span>
                        {winner.priceDisplay && (
                          <span className="rounded-lg bg-[#0B0B0B] px-2.5 py-0.5 font-mono text-xs font-extrabold text-white">
                            {winner.priceDisplay}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-[#0B0B0B]">
                        {winner.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] font-bold text-[#24552A]">
                        {winner.potencyTag} · {winner.formatTag}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-[#0B0B0B]/75">
                        {winner.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2.5 border-t-2 border-[#0B0B0B]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        addToStash(winner.id);
                        setStashOpen(true);
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-[#0B0B0B] bg-[#24552A] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#0B0B0B]"
                    >
                      <Plus className="h-4 w-4" />
                      Add Winner to Stash
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspectedProduct(winner)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#0B0B0B] bg-[#EDF4EE] px-4 py-3 text-xs font-extrabold text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white"
                    >
                      <Microscope className="h-4 w-4 text-[#24552A]" />
                      Terps
                    </button>

                    <a
                      href={buildWhatsAppLink(
                        `Hi The Dankery Dispensary, I spun "${winner.name}" on your Strain Roulette — is it in stock at ${settings.address.street}?`,
                        settings.whatsappNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#0B0B0B] bg-[#0B0B0B] px-4 py-3 text-xs font-extrabold text-white hover:bg-[#24552A]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#7CC486]" />
                      Ask Club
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
