import React, { useMemo } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLogoLockup } from './CannabisIcons';

interface HeroSectionProps {
  onOpenPdfPreview: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  const { settings } = useStore();

  const liveStatusLabel = useMemo(() => {
    try {
      const nowJhb = new Date(
        new Date().toLocaleString('en-US', { timeZone: 'Africa/Johannesburg' })
      );
      const day = nowJhb.getDay();
      const hour = nowJhb.getHours() + nowJhb.getMinutes() / 60;
      const isOpen =
        day === 0
          ? hour >= 10 && hour < 19
          : day === 5 || day === 6
            ? hour >= 9 && hour < 21.5
            : hour >= 9 && hour < 20;
      return isOpen
        ? 'OPEN NOW · PRIVATE CONSULTATIONS'
        : 'OPENS 09:00 SAST · LENASIA';
    } catch {
      return 'OPEN NOW · PRIVATE CONSULTATIONS';
    }
  }, []);

  return (
    <section
      id="top"
      className="grid-lines relative isolate overflow-hidden border-b border-[#22C55E]/25 bg-[#060907] py-20 md:py-28 lg:min-h-[calc(100vh-6rem)] lg:flex lg:flex-col lg:justify-between"
    >
      {/* Lush Botanical Emerald Ambient Radiance */}
      <div className="pointer-events-none absolute -left-24 top-12 -z-10 h-[440px] w-[440px] rounded-full bg-[#22C55E]/20 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-12 -z-10 h-[400px] w-[400px] rounded-full bg-[#15803D]/25 blur-[130px]" />

      <div className="shell w-full flex-1 flex items-center">
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Crisp White & Vivid Emerald Editorial Copy */}
          <div className="lg:col-span-6 animate-fade-up">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#22C55E]/50 bg-[#125B2B]/40 px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-white">
              <span className="h-2 w-2 rounded-full bg-[#4ADE80] animate-pulse-soft" />
              <span>{liveStatusLabel}</span>
            </div>

            <p className="eyebrow mt-8">168 HYDRANGEA AVENUE · LENASIA</p>

            <h1 className="display mt-4 text-5xl text-white sm:text-6xl xl:text-[4.5rem]">
              {settings.heroHeadlineLine1}
              <br />
              <span className="italic font-medium text-[#4ADE80]">
                {settings.heroHeadlineAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/80">
              {settings.heroSubheadline}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#menu" className="btn-lux-solid">
                Explore Live Menu
                <ArrowDown className="h-3.5 w-3.5" />
              </a>

              <a
                href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lux"
              >
                WhatsApp Concierge
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* RIGHT: Vibrant Framed Photography + Crisp White Crest Seal */}
          <div className="lg:col-span-6 animate-scale-in">
            <div className="relative rounded-[2px] border border-[#22C55E]/40 bg-[#0C140F] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[2px]">
                <img
                  src="/images/hero-dispensary.jpg"
                  alt="The Dankery Botanical Dispensary Counter"
                  className="h-full w-full object-cover saturate-110 contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060907] via-[#060907]/20 to-transparent" />

                {/* Inner Emerald Hairline Frame */}
                <div className="pointer-events-none absolute inset-4 border border-[#4ADE80]/35" />

                {/* Crisp White Official Logo Plaque */}
                <div className="absolute right-6 top-6 rounded-[2px] bg-white px-5 py-3.5 shadow-xl">
                  <DankeryLogoLockup theme="light" size="sm" />
                </div>

                <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[#4ADE80]">
                      PRIVATE DISPENSARY &amp; CLUB
                    </p>
                    <p className="mt-1 font-serif text-2xl font-medium text-white">
                      {settings.address.street}, {settings.address.suburb}
                    </p>
                  </div>
                  <span className="hidden rounded-full border border-[#22C55E]/50 bg-[#125B2B]/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white sm:block">
                    JOHANNESBURG
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom High-Contrast Metadata Strip */}
      <div className="shell mt-16 w-full border-t border-[#22C55E]/25 pt-8">
        <div className="grid grid-cols-2 gap-6 font-mono text-[11px] uppercase tracking-[0.2em] sm:grid-cols-4">
          <div>
            <span className="block text-[10px] font-semibold text-[#4ADE80]">
              CURING PROTOCOL
            </span>
            <span className="mt-1 block font-semibold text-white">58% — 62% RH</span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-[#4ADE80]">
              EXTRACTION
            </span>
            <span className="mt-1 block font-semibold text-white">
              SOLVENTLESS &amp; LIVE RESIN
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-[#4ADE80]">
              PROVENANCE
            </span>
            <span className="mt-1 block font-semibold text-white">
              SMALL-BATCH INDOOR
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-[#4ADE80]">
              ADMISSION
            </span>
            <span className="mt-1 block font-semibold text-white">
              ADULTS 18+ · VALID ID
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
