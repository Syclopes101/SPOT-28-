import React from 'react';
import {
  MapPin,
  Clock,
  Navigation,
  MessageCircle,
  ExternalLink,
  Phone,
} from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

export const LocationHoursSection: React.FC = () => {
  const { settings } = useStore();

  return (
    <section
      id="location"
      className="bg-dank-grid scroll-mt-24 border-b border-white/10 bg-[#0A0E0B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#1F6E37]/20 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#4ADE80]">
            <DankeryLeafCrest className="h-3.5 w-4 text-[#22C55E]" />
            VISIT THE DISPENSARY · LENASIA
          </div>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-wide text-white sm:text-5xl">
            {settings.address.street},{' '}
            <span className="text-[#22C55E]">{settings.address.suburb}.</span>
          </h2>
          <p className="mt-2.5 text-sm text-[#A3B3A7]">
            Conveniently positioned in Lenasia, Johannesburg with private parking and
            dedicated WhatsApp reservation desk.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT: Address, Hours & Direct Actions */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="dank-card rounded-3xl border border-white/15 p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white text-[#1F6E37]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#4ADE80]">
                    VERIFIED CLUB ADDRESS
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {settings.address.street}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#A3B3A7]">
                    {settings.address.suburb}, Johannesburg, {settings.address.province}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={settings.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#070A08] transition hover:bg-[#22C55E]"
                >
                  <Navigation className="h-4 w-4 text-[#1F6E37]" />
                  Google Maps
                </a>

                <a
                  href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#22C55E] bg-[#1F6E37] px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#22C55E] hover:text-[#070A08]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Hours & Direct Line */}
            <div className="dank-card rounded-3xl border border-white/15 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-[#22C55E]" />
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                    Club Trading Hours
                  </h3>
                </div>
                <span className="rounded bg-[#113D1F] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4ADE80]">
                  SAST
                </span>
              </div>

              <dl className="mt-5 divide-y divide-white/10">
                {settings.tradingHours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <dt className="font-medium text-white">{row.days}</dt>
                    <dd className="font-mono text-xs font-bold text-[#4ADE80]">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#070A08] px-4 py-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A3B3A7]">
                  <Phone className="h-3.5 w-3.5 text-[#22C55E]" />
                  Club Desk
                </span>
                <a
                  href={`tel:+${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
                  className="font-mono text-xs font-bold text-white hover:text-[#4ADE80]"
                >
                  {settings.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Embedded Map */}
          <div className="lg:col-span-7">
            <div className="dank-card relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-3xl border border-white/15 p-3">
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/10">
                <iframe
                  title="The Dankery Dispensary — 168 Hydrangea Avenue, Lenasia"
                  src={settings.mapsEmbedUrl}
                  className="h-full min-h-[400px] w-full border-0 contrast-110"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 py-1 font-mono text-xs text-[#A3B3A7]">
                <span>
                  Pin:{' '}
                  <strong className="text-white">
                    {settings.address.street}, {settings.address.suburb}
                  </strong>
                </span>
                <a
                  href={settings.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#4ADE80] hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
