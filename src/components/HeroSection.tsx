import React, { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Plus,
  Microscope,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { VIBE_MODES } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest, DankeryLogoLockup } from './CannabisIcons';

interface HeroSectionProps {
  onOpenPdfPreview: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  const {
    settings,
    products,
    activeVibe,
    setActiveVibe,
    addToStash,
    setStashOpen,
    setInspectedProduct,
  } = useStore();

  const [specimenIdx, setSpecimenIdx] = useState(0);

  const safeIdx = products.length > 0 ? specimenIdx % products.length : 0;
  const activeSpecimen = products[safeIdx] ?? products[0];

  const cycleNext = () => {
    if (products.length === 0) return;
    setSpecimenIdx((i) => (i + 1) % products.length);
  };

  const cyclePrev = () => {
    if (products.length === 0) return;
    setSpecimenIdx((i) => (i - 1 + products.length) % products.length);
  };

  return (
    <section id="top" className="border-b border-[#0B0B0B] bg-[#FDFDFD] text-[#0B0B0B]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* VERTICAL SPINE RAIL (Desktop Only — Editorial Magazine Signature) */}
        <div className="hidden flex-col items-center justify-between border-r border-[#0B0B0B] bg-[#EDF4EE] py-8 lg:col-span-1 lg:flex">
          <span className="font-mono text-[10px] font-bold tracking-widest text-[#24552A]">
            VOL.01
          </span>
          <span className="writing-vertical rotate-180 font-mono text-[10px] font-bold uppercase tracking-[0.34em] text-[#0B0B0B]/70">
            PRIVATE CANNABIS CLUB · 168 HYDRANGEA AVENUE · LENASIA
          </span>
          <DankeryLeafCrest className="h-6 w-7 text-[#24552A]" />
        </div>

        {/* CENTER LEFT: Stark White Architectural Typography & Official Crest */}
        <div className="flex flex-col justify-between border-b border-[#0B0B0B] px-5 py-12 sm:px-10 sm:py-16 lg:col-span-6 lg:border-b-0 lg:border-r">
          <div>
            {/* Top Editorial Meta Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B0B0B]/15 pb-5">
              <DankeryLogoLockup theme="light" size="sm" className="items-start" />
              <div className="text-left sm:text-right">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#24552A]">
                  JOHANNESBURG SOUTH
                </p>
                <p className="font-mono text-xs font-bold text-[#0B0B0B]">
                  {settings.address.street}, {settings.address.suburb}
                </p>
              </div>
            </div>

            {/* Monumental Editorial Display Typography */}
            <div className="mt-9">
              <p className="font-serif text-xl italic text-[#24552A] sm:text-2xl">
                Come say high — small-batch indoor &amp; solventless archive
              </p>

              <h1 className="mt-3 font-display text-6xl font-bold uppercase leading-[0.88] tracking-[-0.01em] text-[#0B0B0B] sm:text-7xl xl:text-[5.4rem]">
                CULTIVATED
                <br />
                <span className="text-[#24552A]">IN THE DARK.</span>
                <br />
                CURATED FOR
                <br />
                LENASIA.
              </h1>
            </div>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#0B0B0B]/75 sm:text-base">
              {settings.heroSubheadline}
            </p>
          </div>

          {/* Interactive Mood / Effect Ledger Strip */}
          <div className="mt-10 pt-6">
            <div className="flex items-center justify-between border-b border-[#0B0B0B] pb-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#0B0B0B]">
                FILTER ARCHIVE BY SESSION STATE
              </span>
              <span className="font-mono text-[10px] font-bold text-[#24552A]">
                [{VIBE_MODES.length} MODES]
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {VIBE_MODES.map((mode, i) => {
                const selected = activeVibe === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveVibe(mode.id)}
                    className={`group inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-all ${
                      selected
                        ? 'border-[#0B0B0B] bg-[#0B0B0B] text-[#FDFDFD]'
                        : 'border-[#0B0B0B]/25 bg-transparent text-[#0B0B0B] hover:border-[#0B0B0B] hover:bg-[#EDF4EE]'
                    }`}
                  >
                    <span
                      className={`text-[9px] ${
                        selected ? 'text-[#7CC486]' : 'text-[#24552A]'
                      }`}
                    >
                      0{i}
                    </span>
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dual Sharp Action Blocks */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href="#menu"
                className="group flex items-center justify-between bg-[#24552A] px-6 py-4 text-[#FDFDFD] transition-colors hover:bg-[#0B0B0B]"
              >
                <span className="font-display text-base font-bold uppercase tracking-[0.12em]">
                  Enter Cultivar Index
                </span>
                <ArrowDownRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={settings.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[#0B0B0B] bg-[#FDFDFD] px-6 py-4 text-[#0B0B0B] transition-colors hover:bg-[#EDF4EE]"
              >
                <span className="font-display text-base font-bold uppercase tracking-[0.12em]">
                  Route To Club
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#24552A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Darkroom Specimen Dossier Viewer */}
        <div className="flex flex-col justify-between bg-[#0B0B0B] text-[#FDFDFD] lg:col-span-5">
          {/* Specimen Top Telemetry Bar */}
          <div className="flex items-center justify-between border-b border-white/15 px-6 py-4 font-mono text-[11px]">
            <span className="text-[#7CC486]">
              SPECIMEN {String(safeIdx + 1).padStart(2, '0')} /{' '}
              {String(products.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={cyclePrev}
                className="flex h-8 w-8 items-center justify-center border border-white/20 text-white transition hover:border-[#7CC486] hover:bg-[#24552A]"
                aria-label="Previous cultivar"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={cycleNext}
                className="flex h-8 w-8 items-center justify-center border border-white/20 text-white transition hover:border-[#7CC486] hover:bg-[#24552A]"
                aria-label="Next cultivar"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Interactive Specimen Frame */}
          {activeSpecimen && (
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div
                onClick={() => setInspectedProduct(activeSpecimen)}
                className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden border border-white/15 bg-[#121713]"
              >
                <img
                  key={activeSpecimen.id}
                  src={activeSpecimen.image}
                  alt={activeSpecimen.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-black/30" />

                {/* Corner Crosshair Marks */}
                <span className="absolute left-3 top-3 font-mono text-[10px] font-bold uppercase tracking-widest text-white/80">
                  [{activeSpecimen.strainType}]
                </span>
                {activeSpecimen.priceDisplay && (
                  <span className="absolute right-3 top-3 bg-[#FDFDFD] px-3 py-1 font-mono text-xs font-extrabold text-[#0B0B0B]">
                    {activeSpecimen.priceDisplay}
                  </span>
                )}

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CC486]">
                      {activeSpecimen.category} · {activeSpecimen.formatTag}
                    </p>
                    <h2 className="mt-0.5 font-display text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl">
                      {activeSpecimen.name}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Live Chemical & Terpene Readout Table */}
              <div className="mt-6 border-t border-white/15 pt-5">
                <div className="grid grid-cols-3 gap-4 border-b border-white/15 pb-4 font-mono">
                  <div>
                    <span className="block text-[9px] uppercase tracking-widest text-white/45">
                      POTENCY
                    </span>
                    <span className="mt-1 block text-xs font-bold text-[#7CC486]">
                      {activeSpecimen.potencyTag}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-widest text-white/45">
                      CURE RH
                    </span>
                    <span className="mt-1 block text-xs font-bold text-white">
                      58% — 62%
                    </span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-widest text-white/45">
                      NOSE
                    </span>
                    <span className="mt-1 block truncate text-xs font-bold text-white">
                      {activeSpecimen.tastingNotes[0]}
                    </span>
                  </div>
                </div>

                <p className="mt-4 line-clamp-2 text-xs leading-relaxed text-white/70">
                  {activeSpecimen.description}
                </p>

                <div className="mt-5 flex items-stretch gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      addToStash(activeSpecimen.id);
                      setStashOpen(true);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 bg-[#FDFDFD] px-5 py-3.5 font-display text-sm font-bold uppercase tracking-[0.12em] text-[#0B0B0B] transition hover:bg-[#7CC486]"
                  >
                    <Plus className="h-4 w-4" />
                    Add To Stash
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectedProduct(activeSpecimen)}
                    className="flex items-center justify-center gap-2 border border-white/25 px-4 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#7CC486] hover:text-[#7CC486]"
                  >
                    <Microscope className="h-4 w-4 text-[#7CC486]" />
                    COA Lab
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
