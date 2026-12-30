import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { DankeryLogoLockup } from './CannabisIcons';

const CHAPTERS = [
  {
    num: 'I',
    code: '58% — 62% RH',
    title: 'Controlled Darkroom Curing',
    subtitle: 'Volatile terpene preservation over rushed commercial drying.',
    body: 'Every small-batch indoor harvest entering 168 Hydrangea Avenue is slow-cured and sealed in UV-shielded glass so myrcene, limonene, and caryophyllene arrive intact.',
  },
  {
    num: 'II',
    code: 'SOLVENTLESS & PURE',
    title: 'Unadulterated Extracts & Rosin',
    subtitle: 'Cold-pressed trichome heads and ceramic hardware.',
    body: 'From live rosin cubes to heavy-metal-tested ceramic pods, our menu rejects synthetic distillate fillers in favour of true cultivar-specific resin.',
  },
  {
    num: 'III',
    code: '168 HYDRANGEA AVE',
    title: 'Private Lenasia Sanctuary',
    subtitle: 'Unhurried one-on-one consultations for adults 18+.',
    body: 'Designed as a calm neighbourhood sanctuary in Lenasia — step up to the terpene bar, inspect live aroma jars, or collect a pre-packed WhatsApp reservation discreetly.',
  },
];

export const LoungeExperience: React.FC = () => {
  const { settings } = useStore();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="lounge"
      className="scroll-mt-20 border-b border-[#0B0B0B] bg-[#EDF4EE] text-[#0B0B0B]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: Full-Bleed Architectural Photograph + Official White Crest */}
          <div className="relative min-h-[420px] border-b border-[#0B0B0B] bg-[#0B0B0B] lg:col-span-6 lg:border-b-0 lg:border-r">
            <img
              src="/images/lounge-interior.jpg"
              alt="The Dankery Dispensary Interior at 168 Hydrangea Avenue"
              loading="lazy"
              className="h-full w-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-black/20" />

            {/* Crisp White Official Stamp */}
            <div className="absolute left-6 top-6 border border-[#0B0B0B] bg-[#FDFDFD] px-6 py-4">
              <DankeryLogoLockup theme="light" size="sm" />
            </div>

            <div className="absolute bottom-6 left-6 right-6 border-t border-white/25 pt-4 text-white">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#7CC486]">
                SANCTUARY ARCHITECTURE · {settings.address.suburb}
              </p>
              <p className="mt-1 font-serif text-2xl italic">
                &ldquo;Come say high at 168 Hydrangea Avenue.&rdquo;
              </p>
            </div>
          </div>

          {/* RIGHT: Interactive Editorial Manifesto Chapters */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="border-b border-[#0B0B0B] bg-[#FDFDFD] px-6 py-10 sm:px-12">
              <div className="flex items-center gap-3">
                <span className="bg-[#24552A] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  04
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#24552A]">
                  HOUSE ETHOS &amp; STANDARDS
                </span>
              </div>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[0.94] text-[#0B0B0B] sm:text-5xl">
                Built Like An Apothecary.
                <br />
                <span className="text-[#24552A]">Hosted Like A Private Club.</span>
              </h2>
            </div>

            <div className="divide-y divide-[#0B0B0B]">
              {CHAPTERS.map((chap, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <button
                    key={chap.num}
                    type="button"
                    onClick={() => setOpenIndex(idx)}
                    className={`w-full px-6 py-7 text-left transition-colors sm:px-12 ${
                      isOpen
                        ? 'bg-[#24552A] text-[#FDFDFD]'
                        : 'bg-[#EDF4EE] text-[#0B0B0B] hover:bg-[#FDFDFD]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-serif text-2xl italic ${
                            isOpen ? 'text-[#7CC486]' : 'text-[#24552A]'
                          }`}
                        >
                          {chap.num}.
                        </span>
                        <h3 className="font-display text-2xl font-bold uppercase tracking-wide">
                          {chap.title}
                        </h3>
                      </div>
                      <span
                        className={`shrink-0 font-mono text-[10px] font-bold uppercase tracking-widest ${
                          isOpen ? 'text-[#7CC486]' : 'text-[#24552A]'
                        }`}
                      >
                        {chap.code}
                      </span>
                    </div>

                    <p
                      className={`mt-1 pl-9 font-serif text-base italic ${
                        isOpen ? 'text-white/90' : 'text-[#0B0B0B]/70'
                      }`}
                    >
                      {chap.subtitle}
                    </p>

                    {isOpen && (
                      <p className="mt-3 max-w-xl pl-9 text-xs leading-relaxed text-white/80 sm:text-sm">
                        {chap.body}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
