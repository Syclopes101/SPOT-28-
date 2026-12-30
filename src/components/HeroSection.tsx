import React, { useState } from 'react';
import {
  MapPin,
  Flame,
  Plus,
  Shuffle,
  Wind,
  PackageOpen,
} from 'lucide-react';
import { VIBE_MODES, ProductCategory } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest, DankeryLogoLockup } from './CannabisIcons';

interface HeroSectionProps {
  onOpenPdfPreview: () => void;
  onJumpCategory?: (cat: ProductCategory) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onJumpCategory }) => {
  const {
    settings,
    products,
    activeVibe,
    setActiveVibe,
    addToStash,
    setStashOpen,
    setInspectedProduct,
  } = useStore();

  const [jarIdx, setJarIdx] = useState(0);
  const [crackedOpen, setCrackedOpen] = useState(false);

  const activeJar = products[jarIdx % products.length] ?? products[0];
  const currentVibe =
    VIBE_MODES.find((v) => v.id === activeVibe) ?? VIBE_MODES[0];

  const handleShuffleJar = () => {
    setCrackedOpen(false);
    setJarIdx((prev) => (prev + 1 + Math.floor(Math.random() * 2)) % products.length);
  };

  const quickCategories: { cat: ProductCategory; title: string; sub: string; price: string }[] = [
    { cat: 'Bud', title: 'Exotic & Hydro Bud', sub: '1g · 3.5g · 5g Bankies', price: 'From R110/g' },
    { cat: 'Pre-Rolls', title: 'Pre-Rolls & Donuts', sub: 'Whole-Bud & Rosin Cores', price: 'From R280' },
    { cat: 'Dabs & Extracts', title: '710 Dabs & Rosin', sub: 'Cold-Cure Badder & Diamonds', price: 'From R480' },
    { cat: 'Edibles', title: 'Rosin Edibles & Syrup', sub: '400mg Cubes & Fast Lean', price: 'From R260' },
  ];

  return (
    <section
      id="top"
      className="bg-club-dots-dark relative overflow-hidden border-b-2 border-[#060A07] bg-[#060A07] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* LEFT: Punchy SA Dispensary Headline + Quick Format Jumpers */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-[#4ADE80] bg-[#15803D] px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-white">
              <Flame className="h-4 w-4 text-[#4ADE80]" />
              <span>LENASIA PRIVATE CANNABIS CLUB · {settings.address.street}</span>
            </div>

            <h1 className="mt-5 font-brand text-5xl font-bold uppercase leading-[0.94] tracking-wide text-white sm:text-6xl xl:text-7xl">
              {settings.heroHeadlineLine1}
              <span className="mt-2 block text-[#4ADE80]">
                {settings.heroHeadlineAccent}
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-white/85 sm:text-lg">
              {settings.heroSubheadline}
            </p>

            {/* 4 Interactive SA Market Format Jump Cards */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {quickCategories.map((card) => (
                <a
                  key={card.cat}
                  href="#menu"
                  onClick={() => onJumpCategory?.(card.cat)}
                  className="group flex flex-col justify-between rounded-2xl border-2 border-white/20 bg-[#0E1711] p-3.5 transition hover:-translate-y-1 hover:border-[#4ADE80] hover:bg-[#15803D]"
                >
                  <div>
                    <span className="inline-block rounded-md bg-[#22C55E] px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#060A07]">
                      {card.price}
                    </span>
                    <h2 className="mt-2 font-brand text-lg font-bold uppercase leading-tight text-white">
                      {card.title}
                    </h2>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] font-semibold text-white/75 group-hover:text-white">
                    {card.sub} →
                  </p>
                </a>
              ))}
            </div>

            {/* Interactive Sesh Vibe Filter Pills */}
            <div className="mt-7 rounded-2xl border-2 border-white/15 bg-[#0E1711] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#4ADE80]">
                  PICK YOUR SESH VIBE (LIVE-FILTERS THE SHELF BELOW):
                </span>
                <span className="hidden font-mono text-[10px] font-bold text-white/65 sm:inline">
                  {currentVibe.code}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {VIBE_MODES.map((mode) => {
                  const active = activeVibe === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveVibe(mode.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wide transition ${
                        active
                          ? 'border-[#060A07] bg-white text-[#060A07] shadow-[3px_3px_0px_#22C55E]'
                          : 'border-white/20 bg-[#060A07] text-white hover:border-[#4ADE80]'
                      }`}
                    >
                      <DankeryLeafCrest
                        className={`h-3.5 w-4 ${
                          active ? 'text-[#15803D]' : 'text-[#4ADE80]'
                        }`}
                      />
                      {mode.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 font-mono text-xs text-white/80">
                {currentVibe.tagline}
              </p>
            </div>

            {/* Main Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#sesh-box"
                className="club-btn-green inline-flex items-center gap-2 rounded-2xl px-7 py-4 font-brand text-base font-bold uppercase tracking-wider"
              >
                <PackageOpen className="h-5 w-5" />
                Build Mix &amp; Match Sesh Box
              </a>

              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-white bg-white px-7 py-4 font-brand text-base font-bold uppercase tracking-wider text-[#060A07] shadow-[4px_4px_0px_#16A34A] transition hover:-translate-y-0.5 hover:bg-[#4ADE80]"
              >
                Shop Live Shelf
              </a>
            </div>
          </div>

          {/* RIGHT: Official White Brand Card + Interactive "Crack-The-Jar" Smell-O-Meter */}
          <div className="lg:col-span-5">
            <div className="club-sticker-white rounded-3xl p-5 sm:p-6">
              {/* Crisp White Logo Header */}
              <div className="flex items-center justify-between border-b-2 border-[#060A07]/10 pb-4">
                <DankeryLogoLockup theme="light" size="sm" className="items-start" />
                <button
                  type="button"
                  onClick={handleShuffleJar}
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#060A07] bg-[#22C55E] px-3.5 py-2 font-mono text-xs font-extrabold uppercase text-[#060A07] shadow-[3px_3px_0px_#060A07] transition hover:bg-[#4ADE80]"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  Next Jar
                </button>
              </div>

              {/* Interactive Jar Pop-Top */}
              {activeJar && (
                <div className="mt-4">
                  <div className="relative overflow-hidden rounded-2xl border-2 border-[#060A07] bg-[#060A07]">
                    <img
                      src={activeJar.image}
                      alt={activeJar.name}
                      className={`aspect-[4/3] w-full object-cover transition duration-500 ${
                        crackedOpen ? 'scale-110 saturate-125' : ' saturate-110'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060A07] via-transparent to-black/25" />

                    <span className="absolute left-3 top-3 rounded-lg border border-[#060A07] bg-[#22C55E] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#060A07]">
                      {activeJar.growTier ?? activeJar.strainType}
                    </span>

                    {activeJar.priceDisplay && (
                      <span className="absolute right-3 top-3 rounded-lg border-2 border-[#060A07] bg-white px-3 py-1 font-mono text-xs font-extrabold text-[#060A07]">
                        {activeJar.priceDisplay}
                      </span>
                    )}

                    {/* Crack Jar / Smell-O-Meter Button */}
                    <button
                      type="button"
                      onClick={() => setCrackedOpen((prev) => !prev)}
                      className={`absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#060A07] px-3.5 py-2 font-mono text-xs font-extrabold uppercase transition ${
                        crackedOpen
                          ? 'bg-[#4ADE80] text-[#060A07]'
                          : 'bg-white text-[#060A07] hover:bg-[#22C55E]'
                      }`}
                    >
                      <Wind className="h-4 w-4 text-[#15803D]" />
                      {crackedOpen ? 'Seal Jar' : 'Crack Jar & Smell'}
                    </button>

                    <div className="absolute bottom-3 left-3">
                      <span className="rounded-lg bg-[#060A07]/90 px-2.5 py-1 font-mono text-[11px] font-extrabold text-[#4ADE80]">
                        {activeJar.potencyTag}
                      </span>
                    </div>
                  </div>

                  {/* Live Aroma & Terp Burst Panel when Cracked Open */}
                  {crackedOpen ? (
                    <div className="mt-3 rounded-2xl border-2 border-[#060A07] bg-[#060A07] p-4 text-white">
                      <div className="flex items-center justify-between font-mono text-[11px] font-extrabold uppercase text-[#4ADE80]">
                        <span>JAR POPPED · LOUDNESS: 10/10</span>
                        <span>{activeJar.category}</span>
                      </div>
                      <p className="mt-1 font-brand text-xl font-bold uppercase">
                        Nose on {activeJar.name}:
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {activeJar.tastingNotes.map((note) => (
                          <span
                            key={note}
                            className="rounded-lg border border-[#4ADE80] bg-[#15803D] px-2.5 py-1 font-mono text-xs font-bold text-white"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                      {activeJar.terpenes && (
                        <div className="mt-3 space-y-1.5 border-t border-white/15 pt-2.5 font-mono text-[11px]">
                          {activeJar.terpenes.map((t) => (
                            <div key={t.name} className="flex justify-between">
                              <span className="text-white">
                                {t.name} ({t.aroma})
                              </span>
                              <span className="font-bold text-[#4ADE80]">
                                {t.percentage}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="mt-3 rounded-2xl border-2 border-[#060A07] bg-[#F2F9F4] p-4">
                      <div className="flex items-center justify-between">
                        <h3
                          onClick={() => setInspectedProduct(activeJar)}
                          className="cursor-pointer font-brand text-2xl font-bold uppercase text-[#060A07] hover:text-[#15803D]"
                        >
                          {activeJar.name}
                        </h3>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs font-medium text-[#060A07]/80">
                        {activeJar.description}
                      </p>
                    </div>
                  )}

                  <div className="mt-3 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        addToStash(activeJar.id);
                        setStashOpen(true);
                      }}
                      className="club-btn-black flex flex-1 items-center justify-center gap-1.5 rounded-xl py-3 font-brand text-sm font-bold uppercase tracking-wider"
                    >
                      <Plus className="h-4 w-4 text-[#4ADE80]" />
                      Add To Stash
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectedProduct(activeJar)}
                      className="rounded-xl border-2 border-[#060A07] bg-white px-4 py-3 font-mono text-xs font-extrabold uppercase text-[#060A07] hover:bg-[#22C55E]"
                    >
                      Full Spec
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-4 flex items-center justify-between border-t-2 border-[#060A07]/10 pt-3 font-mono text-[10px] font-extrabold uppercase text-[#15803D]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {settings.address.street}, {settings.address.suburb}
                </span>
                <span>TAP &ldquo;CRACK JAR&rdquo; TO SMELL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
