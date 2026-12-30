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

  const flightItems = products.slice(0, 6);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selectedSpecimen: ProductItem | undefined =
    flightItems[activeIndex] ?? flightItems[0];

  const handleRandomFlight = () => {
    if (spinning || flightItems.length === 0) return;
    setSpinning(true);

    const pickedIndex = Math.floor(Math.random() * flightItems.length);
    const sliceDeg = 360 / flightItems.length;
    const nextRot = rotation + 360 * 4 + (360 - pickedIndex * sliceDeg);

    setRotation(nextRot);

    window.setTimeout(() => {
      setActiveIndex(pickedIndex);
      setSpinning(false);
    }, 2100);
  };

  return (
    <section
      id="wheel"
      className="scroll-mt-20 border-b border-[#0B0B0B] bg-[#0B0B0B] text-[#FDFDFD]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Top Section Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 px-5 py-5 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="bg-[#24552A] px-2.5 py-1 font-mono text-xs font-bold text-white">
              03
            </span>
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-white sm:text-3xl">
              Rotary Cultivar Flight Deck
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7CC486]">
            ANALOG SELECTOR // 06 HOUSE LOTS
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: Precision Analog Botanical Compass Dial */}
          <div className="flex flex-col items-center justify-center border-b border-white/15 bg-[#111612] px-6 py-14 lg:col-span-6 lg:border-b-0 lg:border-r">
            <div className="relative flex h-80 w-80 items-center justify-center sm:h-96 sm:w-96">
              {/* Fixed Outer Degree Bezel */}
              <svg
                viewBox="0 0 360 360"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="172"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="152"
                  fill="none"
                  stroke="rgba(124,196,134,0.28)"
                  strokeDasharray="3 6"
                  strokeWidth="1.5"
                />
                {/* Top Index Needle */}
                <polygon points="180,4 173,20 187,20" fill="#FDFDFD" />
              </svg>

              {/* Rotating Turntable Platter */}
              <div
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning
                    ? 'transform 2.1s cubic-bezier(0.16, 1, 0.3, 1)'
                    : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/25 bg-[#0B0B0B] sm:h-72 sm:w-72"
              >
                {flightItems.map((item, idx) => {
                  const angle = idx * (360 / flightItems.length);
                  const isCurrent = idx === activeIndex && !spinning;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (spinning) return;
                        setActiveIndex(idx);
                        setRotation(360 - angle);
                      }}
                      style={{
                        transform: `rotate(${angle}deg) translateY(-102px)`,
                      }}
                      className="absolute flex flex-col items-center focus:outline-none"
                    >
                      <span
                        className={`border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest transition ${
                          isCurrent
                            ? 'border-[#FDFDFD] bg-[#24552A] text-white'
                            : 'border-white/20 bg-[#121713] text-white/75 hover:border-[#7CC486]'
                        }`}
                      >
                        0{idx + 1} · {item.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}

                {/* Center White Aluminum Spindle Hub */}
                <button
                  type="button"
                  onClick={handleRandomFlight}
                  disabled={spinning}
                  className="z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#24552A] bg-[#FDFDFD] text-[#0B0B0B] shadow-2xl transition hover:scale-105"
                >
                  <DankeryLeafCrest
                    className={`h-8 w-10 text-[#24552A] ${
                      spinning ? 'animate-spin' : ''
                    }`}
                  />
                  <span className="mt-0.5 font-mono text-[9px] font-extrabold uppercase tracking-widest">
                    {spinning ? 'SEEKING' : 'SPIN'}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRandomFlight}
                disabled={spinning}
                className="inline-flex items-center gap-2.5 bg-[#FDFDFD] px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-[#0B0B0B] transition hover:bg-[#7CC486] disabled:opacity-50"
              >
                <Shuffle className="h-4 w-4 text-[#24552A]" />
                {spinning ? 'Indexing Archive...' : 'Spin Random Tasting Flight'}
              </button>
            </div>
          </div>

          {/* RIGHT: Crisp White Dossier Sheet for Selected Slot */}
          <div className="flex flex-col justify-between bg-[#FDFDFD] p-6 text-[#0B0B0B] sm:p-12 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-[#0B0B0B] pb-4 font-mono text-xs font-bold">
                <span className="text-[#24552A]">
                  CHANNEL 0{activeIndex + 1} // HOUSE SELECTION
                </span>
                <span>{selectedSpecimen?.strainType}</span>
              </div>

              {selectedSpecimen && (
                <div className="mt-7">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <div className="aspect-square overflow-hidden border border-[#0B0B0B] bg-[#0B0B0B]">
                        <img
                          src={selectedSpecimen.image}
                          alt={selectedSpecimen.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col justify-between sm:col-span-7">
                      <div>
                        <p className="font-serif text-lg italic text-[#24552A]">
                          {selectedSpecimen.category} · {selectedSpecimen.formatTag}
                        </p>
                        <h3 className="mt-1 font-display text-4xl font-bold uppercase leading-none tracking-wide text-[#0B0B0B]">
                          {selectedSpecimen.name}
                        </h3>

                        <div className="mt-3 inline-flex items-center gap-2">
                          <span className="bg-[#24552A] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                            {selectedSpecimen.potencyTag}
                          </span>
                          {selectedSpecimen.priceDisplay && (
                            <span className="border border-[#0B0B0B] px-2.5 py-1 font-mono text-xs font-extrabold text-[#0B0B0B]">
                              {selectedSpecimen.priceDisplay}
                            </span>
                          )}
                        </div>

                        <p className="mt-4 text-xs leading-relaxed text-[#0B0B0B]/75 sm:text-sm">
                          {selectedSpecimen.description}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {selectedSpecimen.tastingNotes.map((note) => (
                          <span
                            key={note}
                            className="border border-[#0B0B0B]/25 bg-[#EDF4EE] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#24552A]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {selectedSpecimen && (
              <div className="mt-8 grid grid-cols-1 gap-2.5 border-t border-[#0B0B0B] pt-6 sm:grid-cols-12">
                <button
                  type="button"
                  onClick={() => {
                    addToStash(selectedSpecimen.id);
                    setStashOpen(true);
                  }}
                  className="flex items-center justify-center gap-2 bg-[#0B0B0B] py-4 font-display text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#24552A] sm:col-span-6"
                >
                  <Plus className="h-4 w-4" />
                  Reserve Specimen
                </button>

                <button
                  type="button"
                  onClick={() => setInspectedProduct(selectedSpecimen)}
                  className="flex items-center justify-center gap-1.5 border border-[#0B0B0B] bg-white py-4 font-mono text-xs font-bold uppercase text-[#0B0B0B] transition hover:bg-[#EDF4EE] sm:col-span-3"
                >
                  <Microscope className="h-4 w-4 text-[#24552A]" />
                  COA
                </button>

                <a
                  href={buildWhatsAppLink(
                    `Hi The Dankery Dispensary, checking stock on "${selectedSpecimen.name}" from your Cultivar Flight Deck at ${settings.address.street}.`,
                    settings.whatsappNumber
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 bg-[#24552A] py-4 font-mono text-xs font-bold uppercase text-white transition hover:bg-[#0B0B0B] sm:col-span-3"
                >
                  <MessageCircle className="h-4 w-4" />
                  Desk
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
