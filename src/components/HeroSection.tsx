import React, { useMemo } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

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
        ? 'OPEN TODAY · PRIVATE CONSULTATIONS'
        : 'CURRENTLY CLOSED · OPENS 09:00 SAST';
    } catch {
      return 'OPEN TODAY · PRIVATE CONSULTATIONS';
    }
  }, []);

  return (
    <section
      id="top"
      className="grid-lines relative border-b border-hairline-light bg-obsidian py-20 md:py-28 lg:min-h-[calc(100vh-5.5rem)] lg:flex lg:flex-col lg:justify-between"
    >
      <div className="shell w-full flex-1 flex items-center">
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Editorial Copy */}
          <div className="lg:col-span-6 animate-fade-up">
            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-hairline-light bg-obsidian-100/70 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-ivory/75">
              <span className="h-1.5 w-1.5 rounded-full bg-copper animate-pulse-soft" />
              <span>{liveStatusLabel}</span>
            </div>

            <p className="eyebrow mt-9">LENASIA · JOHANNESBURG</p>

            <h1 className="display mt-4 text-5xl sm:text-6xl xl:text-[4.4rem]">
              {settings.heroHeadlineLine1}
              <br />
              <span className="italic font-normal text-ivory/90">
                {settings.heroHeadlineAccent}
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-ivory/55">
              {settings.heroSubheadline}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#menu" className="btn-lux-solid">
                Explore The Archive
                <ArrowDown className="h-3.5 w-3.5" />
              </a>

              <a
                href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lux"
              >
                Private Concierge
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* RIGHT: Photography Framed in Hairline Overlay */}
          <div className="lg:col-span-6 animate-scale-in">
            <div className="hairline relative rounded-[2px] bg-obsidian-100/50 p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] sm:aspect-[5/4] lg:aspect-[4/4.5]">
                <img
                  src="/images/hero-dispensary.jpg"
                  alt="The Dankery Botanical Dispensary Counter"
                  className="h-full w-full object-cover"
                />
                {/* Tonal Gradient for Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent" />

                {/* Inner Hairline Frame Overlay */}
                <div className="pointer-events-none absolute inset-4 border border-hairline-light" />

                <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-copper">
                      APOTHECARY ROOM
                    </p>
                    <p className="mt-1 font-serif text-2xl text-ivory">
                      {settings.address.street}, {settings.address.suburb}
                    </p>
                  </div>
                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.26em] text-ivory/60 sm:block">
                    EST. JHB
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Mono Metadata Strip */}
      <div className="shell mt-16 w-full pt-8 border-t border-hairline-light">
        <div className="grid grid-cols-2 gap-6 font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/50 sm:grid-cols-4">
          <div>
            <span className="block text-[10px] text-copper/85">CURING PROTOCOL</span>
            <span className="mt-1 block text-ivory/85">58% — 62% RH</span>
          </div>
          <div>
            <span className="block text-[10px] text-copper/85">EXTRACTION</span>
            <span className="mt-1 block text-ivory/85">SOLVENTLESS &amp; LIVE RESIN</span>
          </div>
          <div>
            <span className="block text-[10px] text-copper/85">PROVENANCE</span>
            <span className="mt-1 block text-ivory/85">SMALL-BATCH INDOOR</span>
          </div>
          <div>
            <span className="block text-[10px] text-copper/85">ADMISSION</span>
            <span className="mt-1 block text-ivory/85">ADULTS 18+ · VALID ID</span>
          </div>
        </div>
      </div>
    </section>
  );
};
