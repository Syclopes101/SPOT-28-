import React, { useMemo } from 'react';
import {
  MessageCircle,
  MapPin,
  Settings,
  FileText,
  ShoppingBag,
} from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';

interface FooterProps {
  onOpenOwnerPortal: () => void;
  onOpenPdfPreview: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenOwnerPortal,
  onOpenPdfPreview,
}) => {
  const { settings, stash, setStashOpen } = useStore();

  const totalStashCount = useMemo(
    () => stash.reduce((sum, item) => sum + item.quantity, 0),
    [stash]
  );

  return (
    <>
      <footer className="bg-2027-grid border-t-2 border-[#22C55E]/30 bg-[#040604] text-[#9FB3A4]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-4">
                <img
                  src="/images/spot28-logo.png"
                  alt="Spot 28 Mascot Logo"
                  className="h-24 w-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.85)]"
                />
                <div>
                  <span className="text-logo-gradient font-display text-3xl font-extrabold tracking-tight">
                    {settings.name}
                  </span>
                  <p className="mt-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FF6B1A]">
                    2027 CANNABIS CLUB · LENASIA
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9FB3A4]">
                Lenasia&apos;s flagship 2027 cannabis culture club, terpene bubble bar, and
                exotic dispensary at 255 Rose Avenue.
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#0A0F0B] px-4 py-1.5 font-mono text-xs font-bold text-[#A3E635]">
                <MapPin className="h-3.5 w-3.5 text-[#FF6B1A]" />
                <span>{settings.address.full}</span>
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF6B1A]">
                2027 Club Zones
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm font-bold">
                <li>
                  <a href="#vibe-dial" className="hover:text-[#A3E635]">
                    Interactive High Mixer
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-[#A3E635]">
                    Exotic Stash Menu
                  </a>
                </li>
                <li>
                  <a href="#wheel" className="hover:text-[#FF6B1A]">
                    Spin The Bud Wheel
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPdfPreview}
                    className="inline-flex items-center gap-1.5 text-[#A3E635] hover:text-[#22C55E]"
                  >
                    <FileText className="h-4 w-4" />
                    2027 PDF Lookbook
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#22C55E]">
                Follow The Smoke
              </h4>
              <p className="mt-3 text-sm text-[#9FB3A4]">
                Catch fresh indoor harvest drops, rosin gummy batches, and Rose Avenue
                club specials.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={settings.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FF6B1A]/50 bg-[#0A0F0B] text-[#FF6B1A] transition hover:scale-110 hover:bg-[#FF6B1A] hover:text-[#050705]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                <a
                  href={settings.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#22C55E]/50 bg-[#0A0F0B] text-[#A3E635] transition hover:scale-110 hover:bg-[#22C55E] hover:text-[#050705]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                </a>

                <a
                  href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ember-glow terp-bubble inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] px-5 text-xs font-extrabold uppercase text-[#050705] transition hover:scale-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-[#0A0F0B] p-5">
            <p className="font-mono text-[11px] leading-relaxed text-[#9FB3A4]">
              <strong className="text-[#FF6B1A]">18+ RESPONSIBLE CANNABIS USE:</strong>{' '}
              Strictly for adults aged 18 years and older. Valid ID required at 255 Rose
              Avenue, Lenasia. No online card payments—all inquiries and Stash Jar bundles
              are reserved via WhatsApp for in-store consultation &amp; pickup. Keep out of
              reach of children and never drive impaired.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row">
            <p className="font-mono">
              © 2027 {settings.name} · 255 Rose Avenue, Lenasia.
            </p>
            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#FF6B1A]/50 bg-[#0A0F0B] px-4 py-2 font-mono text-xs font-extrabold text-[#FF6B1A] transition hover:bg-[#FF6B1A] hover:text-[#050705]"
            >
              <Settings className="h-3.5 w-3.5" />
              Owner Studio (Swap Merchandise)
            </button>
          </div>
        </div>
      </footer>

      {/* Floating 2027 Mascot Quick-Action Dock */}
      <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5">
        {totalStashCount > 0 && (
          <button
            type="button"
            onClick={() => setStashOpen(true)}
            className="ember-glow terp-bubble inline-flex items-center gap-2 rounded-full border-2 border-[#050705] bg-[#FF6B1A] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#050705] transition hover:scale-110"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Jar ({totalStashCount})</span>
          </button>
        )}

        <a
          href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Quick chat with Spot 28 on WhatsApp"
          className="kush-glow terp-bubble inline-flex items-center gap-2.5 rounded-full border-2 border-[#050705] bg-gradient-to-r from-[#22C55E] to-[#A3E635] py-2 pl-2 pr-5 text-xs font-extrabold uppercase tracking-wider text-[#050705] transition duration-200 hover:scale-105"
        >
          <img
            src="/images/spot28-mascot-badge.png"
            alt=""
            className="h-8 w-8 rounded-full border border-[#050705]/40 bg-[#050705] object-contain"
          />
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp Spot 28</span>
        </a>
      </div>
    </>
  );
};
