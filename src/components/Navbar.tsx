import React, { useState, useMemo } from 'react';
import {
  Menu,
  X,
  MessageCircle,
  ShoppingBag,
  Settings,
  FileText,
} from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

const NAV_LINKS = [
  { label: 'Bud, Dabs & Edibles', href: '#menu' },
  { label: 'Play & Win', href: '#arcade' },
  { label: 'Sesh Box', href: '#sesh-box' },
  { label: 'Dab & Dose Lab', href: '#vibe-dial' },
  { label: '168 Hydrangea', href: '#location' },
];

interface NavbarProps {
  onOpenOwnerPortal: () => void;
  onOpenPdfPreview: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenOwnerPortal,
  onOpenPdfPreview,
}) => {
  const { settings, stash, setStashOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalStashCount = useMemo(
    () => stash.reduce((sum, item) => sum + item.quantity, 0),
    [stash]
  );

  const storeLiveStatus = useMemo(() => {
    try {
      const nowJhb = new Date(
        new Date().toLocaleString('en-US', { timeZone: 'Africa/Johannesburg' })
      );
      const day = nowJhb.getDay();
      const hour = nowJhb.getHours() + nowJhb.getMinutes() / 60;
      if (day === 0) return hour >= 10 && hour < 19;
      if (day === 5 || day === 6) return hour >= 9 && hour < 21.5;
      return hour >= 9 && hour < 20;
    } catch {
      return true;
    }
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 w-full">
      {/* Live Scrolling Streetwear Ticker */}
      {settings.announcementEnabled && settings.announcementBanner.trim() && (
        <div className="overflow-hidden border-b-2 border-[#060A07] bg-[#22C55E] py-2 font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#060A07]">
          <div className="animate-dank-marquee flex w-max items-center gap-10 whitespace-nowrap">
            {[0, 1, 2, 3].map((idx) => (
              <span key={idx} className="inline-flex items-center gap-3">
                <DankeryLeafCrest className="h-4 w-5 text-[#060A07]" />
                <span>{settings.announcementBanner}</span>
                <span className="rounded-full bg-[#060A07] px-2.5 py-0.5 text-[9px] text-[#4ADE80]">
                  LENASIA · JHB
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Crisp White Header Bar Matching Official Logo */}
      <div className="border-b-2 border-[#060A07] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Official Brand Lockup */}
          <a
            href="#top"
            className="group flex items-center gap-3"
            aria-label="The Dankery Dispensary Home"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#060A07] bg-[#F2F9F4] shadow-[3px_3px_0px_#16A34A] transition-transform group-hover:-rotate-3">
              <DankeryLeafCrest className="h-7 w-8 text-[#15803D]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-brand text-2xl font-bold uppercase leading-none tracking-[0.04em] text-[#060A07]">
                  THE DANKERY
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border border-[#060A07] px-2 py-0.5 font-mono text-[9px] font-extrabold uppercase ${
                    storeLiveStatus
                      ? 'bg-[#22C55E] text-[#060A07]'
                      : 'bg-neutral-200 text-[#060A07]'
                  }`}
                >
                  {storeLiveStatus ? 'OPEN' : 'JHB'}
                </span>
              </div>
              <span className="mt-0.5 font-serif text-[10px] font-bold uppercase tracking-[0.3em] text-[#15803D]">
                DISPENSARY
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3.5 py-2 font-sans text-xs font-extrabold uppercase tracking-wider text-[#060A07] transition hover:bg-[#22C55E]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#060A07] bg-[#F2F9F4] px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[#060A07] hover:bg-[#060A07] hover:text-white"
            >
              <FileText className="h-3.5 w-3.5 text-[#15803D]" />
              Wall Menu
            </button>
          </nav>

          {/* Right Buttons */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="inline-flex items-center gap-1 rounded-xl border-2 border-[#060A07]/20 px-3 py-2 font-mono text-[11px] font-bold uppercase text-[#060A07]/75 hover:border-[#060A07] hover:text-[#060A07]"
              title="Owner Studio (PIN: 2828)"
            >
              <Settings className="h-3.5 w-3.5 text-[#15803D]" />
              Owner
            </button>

            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="club-btn-black inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-extrabold uppercase"
            >
              <ShoppingBag className="h-4 w-4 text-[#4ADE80]" />
              <span>Stash</span>
              <span className="rounded-full bg-[#22C55E] px-2 py-0.5 text-[11px] font-extrabold text-[#060A07]">
                {totalStashCount}
              </span>
            </button>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#060A07] bg-[#22C55E] px-4 py-2 font-brand text-sm font-bold uppercase tracking-wider text-[#060A07] shadow-[4px_4px_0px_#060A07] transition hover:-translate-y-0.5 hover:bg-[#4ADE80]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#060A07] bg-[#22C55E] px-3 py-2 font-mono text-xs font-extrabold text-[#060A07]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{totalStashCount}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#060A07] bg-white text-[#060A07]"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t-2 border-[#060A07] bg-white p-4 text-[#060A07] md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border-2 border-[#060A07] bg-[#F2F9F4] px-3.5 py-3 text-xs font-extrabold uppercase"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPdfPreview();
                }}
                className="rounded-xl border-2 border-[#060A07] bg-white px-3.5 py-3 text-left text-xs font-extrabold uppercase text-[#15803D]"
              >
                Print Wall Menu
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOwnerPortal();
                }}
                className="rounded-xl border-2 border-[#060A07] bg-white px-3.5 py-3 text-left text-xs font-extrabold uppercase"
              >
                Owner Studio
              </button>
            </div>
            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#060A07] bg-[#22C55E] py-3.5 font-brand text-base font-bold uppercase tracking-wider text-[#060A07]"
            >
              <MessageCircle className="h-4 w-4" />
              Hit Us On WhatsApp
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
