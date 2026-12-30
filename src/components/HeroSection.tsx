import React, { useState } from 'react';
import {
  MapPin,
  ArrowDownRight,
  Navigation,
  Plus,
  Microscope,
  Shuffle,
  Sparkles,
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

  const [surpriseIndex, setSurpriseIndex] = useState<number | null>(null);

  const currentVibeObj =
    VIBE_MODES.find((v) => v.id === activeVibe) ?? VIBE_MODES[0];

  const spotlightStrain =
    surpriseIndex !== null && products[surpriseIndex]
      ? products[surpriseIndex]
      : products.find((p) => p.vibeTags?.includes(activeVibe)) ?? products[0];

  const handleDealRandom = () => {
    if (products.length === 0) return;
    const next = Math.floor(Math.random() * products.length);
    setSurpriseIndex(next);
  };

  return (
    <section
      id="top"
      className="bg-dank-grid relative isolate overflow-hidden border-b-2 border-[#0B0B0B] bg-[#0B0B0B] py-12 sm:py-16 lg:py-20"
    >
      {/* Botanical Pine & Sage Ambient Glows */}
      <div className="pointer-events-none absolute -left-24 top-8 -z-10 h-[420px] w-[420px] rounded-full bg-[#24552A]/45 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-[380px] w-[380px] rounded-full bg-[#66966E]/25 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* LEFT COLUMN: High-Energy Club Intro + Interactive Vibe Pills */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border-2 border-[#7CC486]/40 bg-[#18391C] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FDFDFD]">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#7CC486]" />
              <span>COME SAY HIGH · {settings.address.street}</span>
              <span className="rounded-full bg-[#FDFDFD] px-2.5 py-0.5 text-[9px] font-extrabold text-[#0B0B0B]">
                LENASIA CLUB
              </span>
            </div>

            <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.95] tracking-[0.02em] text-[#FDFDFD] sm:text-6xl xl:text-7xl">
              {settings.heroHeadlineLine1}
              <span className="mt-2 inline-block rounded-2xl border-2 border-[#7CC486]/40 bg-[#24552A] px-4 py-1 text-[#FDFDFD] shadow-[5px_5px_0px_#FDFDFD]">
                {settings.heroHeadlineAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#EDF4EE]/80 sm:text-lg">
              {settings.heroSubheadline}
            </p>

            {/* Interactive Mood / Vibe Selector Pills */}
            <div className="mt-8 rounded-3xl border-2 border-white/15 bg-[#121813] p-5 shadow-[6px_6px_0px_#24552A]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#7CC486]">
                  <Sparkles className="h-3.5 w-3.5" />
                  TAP A VIBE TO LIVE-TUNE THE MENU:
                </p>
                <span className="font-mono text-[10px] font-bold uppercase text-[#EDF4EE]/70">
                  {currentVibeObj.bpm}
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {VIBE_MODES.map((mode) => {
                  const isSelected = activeVibe === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        setSurpriseIndex(null);
                        setActiveVibe(mode.id);
                      }}
                      className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider transition duration-200 ${
                        isSelected
                          ? ' -translate-y-0.5 border-[#0B0B0B] bg-[#FDFDFD] text-[#0B0B0B] shadow-[4px_4px_0px_#357A3E]'
                          : 'border-white/15 bg-[#0B0B0B] text-[#FDFDFD]/85 hover:border-[#7CC486] hover:text-white'
                      }`}
                    >
                      <DankeryLeafCrest
                        className={`h-4 w-4 ${
                          isSelected ? 'text-[#24552A]' : 'text-[#7CC486]'
                        }`}
                      />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 font-mono text-xs text-[#EDF4EE]/75">
                <span className="font-bold text-[#7CC486]">{currentVibeObj.code}</span> —{' '}
                {currentVibeObj.tagline}
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#menu"
                className="dank-btn-pop inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FDFDFD] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#0B0B0B] hover:bg-[#EDF4EE]"
              >
                Explore Live Menu
                <ArrowDownRight className="h-4 w-4 text-[#24552A]" />
              </a>

              <a
                href="#wheel"
                className="dank-btn-pop inline-flex items-center justify-center gap-2 rounded-2xl bg-[#24552A] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FDFDFD] hover:bg-[#357A3E]"
              >
                <Shuffle className="h-4 w-4" />
                Spin Strain Wheel
              </a>

              <a
                href={settings.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-white/25 bg-transparent px-6 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[#FDFDFD] transition hover:border-[#7CC486] hover:text-[#7CC486]"
              >
                <Navigation className="h-4 w-4 text-[#7CC486]" />
                Directions
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Crisp White Official Crest Plaque + Interactive Jar Dealer */}
          <div className="lg:col-span-5">
            <div className="dank-sticker-light rounded-3xl p-5 sm:p-6">
              {/* Official White Crest Header */}
              <div className="relative flex flex-col items-center justify-center rounded-2xl border-2 border-[#0B0B0B]/10 bg-[#FDFDFD] px-6 py-7 text-center">
                <span className="absolute left-3 top-3 rounded-full border border-[#24552A]/30 bg-[#EDF4EE] px-2.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-[#24552A]">
                  EST. LENASIA
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-[#0B0B0B] px-2.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-white">
                  18+ CLUB
                </span>

                <DankeryLogoLockup theme="light" size="lg" />
              </div>

              {/* Interactive Live Jar Dealer */}
              {spotlightStrain && (
                <div className="mt-4 rounded-2xl border-2 border-[#0B0B0B] bg-[#EDF4EE] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#24552A]">
                      <span className="h-2 w-2 rounded-full bg-[#24552A]" />
                      SPOTLIGHT PICK · {spotlightStrain.strainType}
                    </span>
                    <button
                      type="button"
                      onClick={handleDealRandom}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#0B0B0B] bg-white px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#0B0B0B] transition hover:bg-[#24552A] hover:text-white"
                      title="Shuffle another house pick"
                    >
                      <Shuffle className="h-3 w-3" />
                      Deal Another
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-3.5">
                    <img
                      src={spotlightStrain.image}
                      alt={spotlightStrain.name}
                      onClick={() => setInspectedProduct(spotlightStrain)}
                      className="h-20 w-20 shrink-0 cursor-pointer rounded-xl border-2 border-[#0B0B0B] object-cover transition hover:scale-105"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          onClick={() => setInspectedProduct(spotlightStrain)}
                          className="cursor-pointer truncate font-display text-xl font-bold uppercase tracking-wide text-[#0B0B0B] hover:text-[#24552A]"
                        >
                          {spotlightStrain.name}
                        </h3>
                        {spotlightStrain.priceDisplay && (
                          <span className="shrink-0 rounded-lg bg-[#0B0B0B] px-2.5 py-0.5 font-mono text-xs font-extrabold text-white">
                            {spotlightStrain.priceDisplay}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#24552A]">
                        {spotlightStrain.potencyTag} · {spotlightStrain.formatTag}
                      </p>

                      <div className="mt-2.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            addToStash(spotlightStrain.id);
                            setStashOpen(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-xl border-2 border-[#0B0B0B] bg-[#24552A] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white transition hover:bg-[#0B0B0B]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Bag It
                        </button>
                        <button
                          type="button"
                          onClick={() => setInspectedProduct(spotlightStrain)}
                          className="inline-flex items-center gap-1 rounded-xl border-2 border-[#0B0B0B] bg-white px-3 py-1.5 text-[11px] font-extrabold uppercase text-[#0B0B0B] transition hover:bg-[#0B0B0B] hover:text-white"
                        >
                          <Microscope className="h-3.5 w-3.5 text-[#24552A]" />
                          Terp Lab
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 flex items-center justify-between px-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#0B0B0B]/75">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#24552A]" />
                  {settings.address.street}, {settings.address.suburb}
                </span>
                <span className="rounded bg-[#24552A] px-2 py-0.5 text-white">
                  PRIVATE CLUB
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
