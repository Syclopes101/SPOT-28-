import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

export const LocationHoursSection: React.FC = () => {
  const { settings } = useStore();

  return (
    <section
      id="location"
      className="scroll-mt-24 border-b border-[#22C55E]/25 bg-[#060907] py-24 md:py-32"
    >
      <div className="shell">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">SANCTUARY LOCATION</p>
            <h2 className="display mt-4 text-4xl text-white sm:text-5xl">
              {settings.address.street},{' '}
              <span className="text-[#4ADE80]">{settings.address.suburb}.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/75">
              Private off-street arrival in Lenasia, Johannesburg. Walk-in adult
              consultations welcome during trading hours, or arrange pre-allocated
              collection via WhatsApp.
            </p>
          </div>

          <a
            href={settings.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lux-solid self-start lg:self-auto"
          >
            Open Directions
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Address, Hours & Concierge */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="rounded-[2px] border border-white/15 bg-[#0C140F] p-7 sm:p-9">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#4ADE80]">
                TRADING SCHEDULE · SAST
              </p>

              <dl className="mt-6 divide-y divide-white/15">
                {settings.tradingHours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between py-4 text-[14px]"
                  >
                    <dt className="font-medium text-white">{row.days}</dt>
                    <dd className="font-mono text-xs font-semibold text-[#4ADE80]">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 border-t border-white/15 pt-6">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="uppercase tracking-[0.2em] text-white/70">
                    TELEPHONE / DESK
                  </span>
                  <a
                    href={`tel:+${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
                    className="underline-reveal font-bold text-white hover:text-[#4ADE80]"
                  >
                    {settings.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[2px] border border-[#22C55E]/40 bg-[#125B2B] p-7 text-white shadow-lg sm:p-9">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#4ADE80]">
                DIRECT RESERVATION DESK
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-white/90">
                Enquire regarding live cultivar availability or submit a private
                reservation request prior to arrival at {settings.address.street}.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#060907] shadow transition hover:bg-[#4ADE80]"
                >
                  WhatsApp Concierge
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={settings.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white/10"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Full-Colour Vibrant Map Frame (Removed Dull Grayscale Filter) */}
          <div className="lg:col-span-7">
            <div className="flex h-full min-h-[460px] flex-col rounded-[2px] border border-[#22C55E]/35 bg-[#0C140F] p-3">
              <div className="relative flex-1 overflow-hidden rounded-[2px] border border-white/15">
                <iframe
                  title="The Dankery Dispensary — 168 Hydrangea Avenue, Lenasia"
                  src={settings.mapsEmbedUrl}
                  className="h-full min-h-[420px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
                <span>
                  {settings.address.street}, {settings.address.suburb}, JOHANNESBURG
                </span>
                <span className="text-[#4ADE80]">GAUTENG · ZA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
