import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  Copy,
  Check,
} from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { CannabisLeafIcon } from './CannabisIcons';

export const LocationSection: React.FC = () => {
  const { settings } = useStore();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(settings.address.full);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="location" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#22C55E]/15 px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#4ADE80]">
            <CannabisLeafIcon className="h-4 w-4 text-[#FF6B1A]" />
            PULL UP TO SPOT 28
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#F7F9F7] sm:text-5xl">
            255 Rose Avenue, Lenasia.
          </h2>
          <p className="mt-2 text-sm text-[#9EB3A4] sm:text-base">
            Swing past our Rose Avenue dispensary 7 days a week or WhatsApp the crew to
            lock in your pickup jar!
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Address Bubble Card */}
            <div className="bubble-card rounded-[2.5rem] border-2 border-[#22C55E]/40 bg-[#0E1410] p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="terp-bubble flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-[#070907]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#FF6B1A]">
                    DISPENSARY HQ
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-[#F7F9F7]">
                    {settings.address.full}
                  </h3>
                  <p className="mt-1 text-xs text-[#9EB3A4]">
                    {settings.address.country} · Easy Street Parking
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={settings.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="terp-bubble inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#070907] transition hover:scale-105"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[#22C55E]/50 bg-[#070907] px-4 py-3 text-xs font-extrabold uppercase text-[#4ADE80] transition hover:bg-[#22C55E] hover:text-[#070907]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Hours Bubble Card */}
            <div className="bubble-card rounded-[2.5rem] border-2 border-white/10 bg-[#0E1410] p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="terp-bubble flex h-11 w-11 items-center justify-center rounded-full bg-[#FF6B1A] text-[#070907]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#4ADE80]">
                    TRADING HOURS
                  </p>
                  <p className="text-xs text-[#9FB3A4]">Open 7 days · 08:30 – 21:00 (Sun 09:00 – 20:30)</p>
                </div>
              </div>

              <dl className="mt-5 space-y-2.5 font-mono text-xs">
                {settings.tradingHours.map((slot) => (
                  <div
                    key={slot.days}
                    className="flex items-center justify-between rounded-full border border-white/10 bg-[#070907] px-4 py-2.5"
                  >
                    <dt className="font-bold text-[#F7F9F7]">{slot.days}</dt>
                    <dd className="font-extrabold text-[#FF6B1A]">{slot.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* WhatsApp & Phone Bubble */}
            <div className="bubble-card rounded-[2.5rem] border-2 border-[#FF6B1A]/50 bg-gradient-to-br from-[#14291B] via-[#0E1410] to-[#1C110A] p-6 sm:p-7">
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#FF6B1A]">
                DIRECT BUDTENDER LINE
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-[#F7F9F7]">
                Hit Us On WhatsApp
              </h3>
              <p className="mt-1.5 text-xs text-[#9EB3A4]">
                Check live bud stock, ask about strength, or pre-pack your pickup order.
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="terp-bubble inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#22C55E] px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#070907] transition hover:scale-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Chat
                </a>

                <a
                  href={`tel:+${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#FF6B1A] bg-[#070907] px-5 py-3.5 font-mono text-xs font-extrabold text-[#FF6B1A] transition hover:bg-[#FF6B1A] hover:text-[#070907]"
                >
                  <Phone className="h-4 w-4" />
                  {settings.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Map Pod */}
          <div className="bubble-card flex flex-col overflow-hidden rounded-[2.75rem] border-2 border-[#22C55E]/45 bg-[#0E1410] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#070907] px-6 py-4">
              <div className="flex items-center gap-2 font-mono text-xs font-extrabold">
                <span className="h-3 w-3 animate-ping rounded-full bg-[#22C55E]" />
                <span className="text-[#F7F9F7]">
                  {settings.name} — {settings.address.full}
                </span>
              </div>
              <a
                href={settings.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#FF6B1A] px-4 py-1.5 font-mono text-[11px] font-extrabold uppercase text-[#070907] hover:bg-[#FF8C42]"
              >
                Open Maps
              </a>
            </div>

            <div className="relative min-h-[400px] flex-1 bg-[#070907]">
              <iframe
                title="Google Map for Spot 28 at 255 Rose Avenue, Lenasia"
                src={settings.mapsEmbedUrl}
                className="h-full min-h-[400px] w-full border-0 opacity-90 contrast-105 grayscale-[20%] hue-rotate-180 invert-[88%] transition duration-300 hover:opacity-100 hover:filter-none"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-[#070907] px-6 py-3.5 font-mono text-[11px] font-bold text-[#4ADE80]">
              <span>255 ROSE AVENUE · LENASIA</span>
              <span className="text-[#FF6B1A]">STRICTLY 18+ ID REQUIRED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
