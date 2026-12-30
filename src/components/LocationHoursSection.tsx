import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

export const LocationHoursSection: React.FC = () => {
  const { settings } = useStore();

  return (
    <section
      id="location"
      className="scroll-mt-24 border-b border-hairline-light bg-obsidian py-24 md:py-32"
    >
      <div className="shell">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-hairline-light pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">SANCTUARY LOCATION</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              {settings.address.street}, {settings.address.suburb}.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ivory/55">
              Private off-street arrival in Lenasia, Johannesburg. Walk-in adult
              consultations welcome during trading hours, or arrange pre-allocated
              collection via WhatsApp.
            </p>
          </div>

          <a
            href={settings.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lux self-start lg:self-auto"
          >
            Open Directions
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Address, Hours & Concierge */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="hairline rounded-[2px] bg-obsidian-100/40 p-7 sm:p-9">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-copper">
                TRADING SCHEDULE · SAST
              </p>

              <dl className="mt-6 divide-y divide-hairline-light">
                {settings.tradingHours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between py-4 text-[14px]"
                  >
                    <dt className="text-ivory/80">{row.days}</dt>
                    <dd className="font-mono text-xs text-ivory">{row.hours}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 border-t border-hairline-light pt-6">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="uppercase tracking-[0.22em] text-ivory/45">
                    TELEPHONE / DESK
                  </span>
                  <a
                    href={`tel:+${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
                    className="underline-reveal text-ivory hover:text-copper"
                  >
                    {settings.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="hairline rounded-[2px] bg-apothecary-dark/35 p-7 sm:p-9">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-copper">
                DIRECT RESERVATION DESK
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-ivory/60">
                Enquire regarding live cultivar availability or submit a private
                reservation request prior to arrival at {settings.address.street}.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lux-solid"
                >
                  WhatsApp Concierge
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={settings.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Hairline-Framed Map */}
          <div className="lg:col-span-7">
            <div className="hairline flex h-full min-h-[460px] flex-col rounded-[2px] bg-obsidian-100/40 p-3">
              <div className="relative flex-1 overflow-hidden rounded-[2px] border border-hairline-light">
                <iframe
                  title="The Dankery Dispensary — 168 Hydrangea Avenue, Lenasia"
                  src={settings.mapsEmbedUrl}
                  className="h-full min-h-[420px] w-full border-0 grayscale contrast-125 opacity-90 transition-opacity duration-500 hover:opacity-100"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.24em] text-ivory/45">
                <span>
                  COORDINATES · {settings.address.street}, {settings.address.suburb}, JOHANNESBURG
                </span>
                <span className="text-copper">GAUTENG · ZA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
