import React from 'react';
import {
  MapPin,
  ArrowDownRight,
  Navigation,
  Plus,
  Microscope,
  CheckCircle2,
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

  const currentVibeObj =
    VIBE_MODES.find((v) => v.id === activeVibe) ?? VIBE_MODES[0];

  const spotlightStrain =
    products.find((p) => p.vibeTags?.includes(activeVibe)) ?? products[0];

  return (
    <section
      id="top"
      className="bg-dank-grid relative isolate overflow-hidden border-b border-white/10 py-12 sm:py-20 lg:py-24"
    >
      {/* Subtle Botanical Emerald Ambient Radial */}
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-96 w-96 rounded-full bg-[#1F6E37]/25 blur-[130px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-white/[0.04] blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* LEFT COLUMN: Editorial Headline, Club Provenance & Effect Filter */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/15 bg-[#0E1410] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
              <span>
                {settings.address.street}, {settings.address.suburb}
              </span>
              <span className="rounded bg-[#1F6E37] px-2 py-0.5 text-[9px] font-extrabold text-white">
                PRIVATE CLUB
              </span>
            </div>

            <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.96] tracking-[0.02em] text-white sm:text-6xl xl:text-7xl">
              {settings.heroHeadlineLine1}
              <span className="mt-2 block text-[#22C55E]">
                {settings.heroHeadlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A3B3A7] sm:text-lg">
              {settings.heroSubheadline}
            </p>

            {/* Key Dispensary Standards */}
            <div className="mt-7 grid max-w-xl grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-[#0E1410] px-4 py-3.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#A3B3A7]">
                  CURE STANDARD
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-white">
                  58% RH
                </p>
              </div>
              <div className="rounded-2xl border border-[#22C55E]/30 bg-[#0E1410] px-4 py-3.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#A3B3A7]">
                  GENETICS
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#4ADE80]">
                  SMALL BATCH
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0E1410] px-4 py-3.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#A3B3A7]">
                  COLLECTION
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-white">
                  IN-STORE
                </p>
              </div>
            </div>

            {/* Clean Effect Filter Tabs */}
            <div className="mt-8">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#4ADE80]">
                FILTER MENU BY DESIRED EFFECT:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {VIBE_MODES.map((mode) => {
                  const isSelected = activeVibe === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveVibe(mode.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                        isSelected
                          ? 'border-white bg-white text-[#070A08] shadow-lg'
                          : 'border-white/15 bg-[#0E1410] text-white/85 hover:border-[#22C55E] hover:text-white'
                      }`}
                    >
                      <DankeryLeafCrest
                        className={`h-3.5 w-4 ${
                          isSelected ? 'text-[#1F6E37]' : 'text-[#22C55E]'
                        }`}
                      />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 font-mono text-xs text-[#A3B3A7]">
                <span className="font-bold text-white">{currentVibeObj.code}</span> —{' '}
                {currentVibeObj.tagline}
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#070A08] transition hover:bg-[#22C55E]"
              >
                Browse Dispensary Menu
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={settings.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#22C55E] bg-[#1F6E37] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-[#22C55E] hover:text-[#070A08]"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Official Brand Showcase Plaque + Featured Cultivar */}
          <div className="lg:col-span-5">
            <div className="dank-card overflow-hidden rounded-3xl border border-white/15 p-6 sm:p-7">
              {/* Crisp White Architectural Brand Crest Card */}
              <div className="dank-white-badge relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white bg-white px-6 py-10 text-center">
                <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#113D1F] px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-widest text-white">
                  <CheckCircle2 className="h-3 w-3 text-[#4ADE80]" />
                  VERIFIED CLUB
                </div>

                <DankeryLogoLockup theme="light" size="lg" />

                <div className="mt-5 h-px w-24 bg-[#1F6E37]/25" />
                <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#113D1F]">
                  LENASIA · JOHANNESBURG
                </p>
              </div>

              {/* Live Featured Selection Matched to Active Filter */}
              {spotlightStrain && (
                <div className="mt-5 rounded-2xl border border-white/10 bg-[#070A08] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#4ADE80]">
                      FEATURED CULTIVAR · {spotlightStrain.strainType}
                    </span>
                    {spotlightStrain.priceDisplay && (
                      <span className="rounded-md bg-white px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#070A08]">
                        {spotlightStrain.priceDisplay}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-center gap-4">
                    <img
                      src={spotlightStrain.image}
                      alt={spotlightStrain.name}
                      onClick={() => setInspectedProduct(spotlightStrain)}
                      className="h-20 w-20 shrink-0 cursor-pointer rounded-xl border border-white/15 object-cover transition hover:border-[#22C55E]"
                    />
                    <div className="min-w-0 flex-1">
                      <h3
                        onClick={() => setInspectedProduct(spotlightStrain)}
                        className="cursor-pointer truncate font-display text-xl font-bold uppercase tracking-wide text-white hover:text-[#4ADE80]"
                      >
                        {spotlightStrain.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-[#A3B3A7]">
                        {spotlightStrain.potencyTag} · {spotlightStrain.formatTag}
                      </p>
                      <div className="mt-2.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            addToStash(spotlightStrain.id);
                            setStashOpen(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#1F6E37] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-[#22C55E] hover:text-[#070A08]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Reserve
                        </button>
                        <button
                          type="button"
                          onClick={() => setInspectedProduct(spotlightStrain)}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white/85 hover:border-white hover:text-white"
                        >
                          <Microscope className="h-3.5 w-3.5 text-[#22C55E]" />
                          Terpene COA
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-widest text-[#A3B3A7]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#22C55E]" />
                  {settings.address.street}, {settings.address.suburb}
                </span>
                <span className="text-white">18+ MEMBERS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
