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
      className="bg-dank-light-grid scroll-mt-24 border-b-2 border-[#0B0B0B] bg-[#EDF4EE] py-20 text-[#0B0B0B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B0B0B] bg-[#24552A] px-4 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
            <DankeryLeafCrest className="h-3.5 w-4 text-white" />
            COME SAY HIGH · LENASIA
          </div>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase tracking-wide text-[#0B0B0B] sm:text-5xl">
            {settings.address.street},{' '}
            <span className="text-[#24552A]">{settings.address.suburb}.</span>
          </h2>
          <p className="mt-2.5 text-sm font-medium text-[#0B0B0B]/70">
            Pull through our private Lenasia club — easy parking, zero hassle, and
            fast WhatsApp stash pickup.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT: Tactile White Club Cards */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="dank-sticker-light rounded-3xl p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#0B0B0B] bg-[#24552A] text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#24552A]">
                    VERIFIED CLUB PIN
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-[#0B0B0B]">
                    {settings.address.street}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#0B0B0B]/75">
                    {settings.address.suburb}, Johannesburg, {settings.address.province}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={settings.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dank-btn-pop inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B0B0B] px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#24552A]"
                >
                  <Navigation className="h-4 w-4 text-[#7CC486]" />
                  Google Maps
                </a>

                <a
                  href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dank-btn-pop inline-flex items-center justify-center gap-2 rounded-xl bg-[#24552A] px-4 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#357A3E]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Desk
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="dank-sticker-light rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-[#24552A]" />
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#0B0B0B]">
                    Club Trading Hours
                  </h3>
                </div>
                <span className="rounded-lg border border-[#0B0B0B] bg-[#EDF4EE] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#24552A]">
                  SAST
                </span>
              </div>

              <dl className="mt-5 divide-y-2 divide-[#0B0B0B]/10">
                {settings.tradingHours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <dt className="font-bold text-[#0B0B0B]">{row.days}</dt>
                    <dd className="rounded-md bg-[#EDF4EE] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#24552A]">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center justify-between rounded-xl border-2 border-[#0B0B0B] bg-[#EDF4EE] px-4 py-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#0B0B0B]">
                  <Phone className="h-3.5 w-3.5 text-[#24552A]" />
                  Club Desk
                </span>
                <a
                  href={`tel:+${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
                  className="font-mono text-xs font-extrabold text-[#24552A] hover:underline"
                >
                  {settings.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Embedded Map */}
          <div className="lg:col-span-7">
            <div className="dank-sticker-light relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-3xl p-3.5">
              <div className="relative flex-1 overflow-hidden rounded-2xl border-2 border-[#0B0B0B]">
                <iframe
                  title="The Dankery Dispensary — 168 Hydrangea Avenue, Lenasia"
                  src={settings.mapsEmbedUrl}
                  className="h-full min-h-[400px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 py-1 font-mono text-xs font-bold text-[#0B0B0B]">
                <span>
                  Pin:{' '}
                  <strong className="text-[#24552A]">
                    {settings.address.street}, {settings.address.suburb}
                  </strong>
                </span>
                <a
                  href={settings.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-extrabold text-[#24552A] hover:underline"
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
