import React from 'react';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

export const LocationHoursSection: React.FC = () => {
  const { settings } = useStore();

  return (
    <section
      id="location"
      className="scroll-mt-20 border-b border-[#0B0B0B] bg-[#FDFDFD] text-[#0B0B0B]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT: Architectural Wayfinding & Hours Table */}
          <div className="flex flex-col justify-between border-b border-[#0B0B0B] p-6 sm:p-12 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div>
              <div className="flex items-center gap-3">
                <span className="bg-[#0B0B0B] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  05
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#24552A]">
                  COORDINATES &amp; TRADING HOURS
                </span>
              </div>

              <h2 className="mt-5 font-display text-5xl font-bold uppercase leading-[0.92] text-[#0B0B0B] sm:text-6xl">
                {settings.address.street}
                <span className="mt-1 block text-[#24552A]">
                  {settings.address.suburb}.
                </span>
              </h2>

              <p className="mt-3 font-mono text-xs uppercase tracking-widest text-[#0B0B0B]/65">
                JOHANNESBURG · {settings.address.province} · SOUTH AFRICA
              </p>

              {/* Trading Hours Ledger */}
              <div className="mt-9 border-t border-[#0B0B0B]">
                {settings.tradingHours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between border-b border-[#0B0B0B]/20 py-3.5 text-sm"
                  >
                    <span className="font-bold uppercase tracking-wide text-[#0B0B0B]">
                      {row.days}
                    </span>
                    <span className="font-mono text-xs font-extrabold text-[#24552A]">
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between bg-[#EDF4EE] px-4 py-3 font-mono text-xs">
                <span className="inline-flex items-center gap-2 font-bold uppercase text-[#0B0B0B]">
                  <Phone className="h-3.5 w-3.5 text-[#24552A]" />
                  Direct Line
                </span>
                <a
                  href={`tel:+${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
                  className="font-extrabold text-[#24552A] hover:underline"
                >
                  {settings.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={settings.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-[#0B0B0B] px-5 py-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#24552A]"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-[#24552A] px-5 py-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#0B0B0B]"
              >
                <span>WhatsApp Desk</span>
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* RIGHT: Full-Bleed Architectural Map Frame */}
          <div className="relative min-h-[460px] bg-[#0B0B0B] lg:col-span-7">
            <iframe
              title="The Dankery Dispensary — 168 Hydrangea Avenue, Lenasia"
              src={settings.mapsEmbedUrl}
              className="h-full min-h-[460px] w-full border-0 contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute left-4 top-4 bg-[#0B0B0B] px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
              PIN // {settings.address.street}, {settings.address.suburb}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
