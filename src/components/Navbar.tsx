import React, { useState, useEffect, useMemo } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

const NAV_LINKS = [
  { label: 'Consultation', href: '#vibe-dial' },
  { label: 'Live Menu', href: '#menu' },
  { label: 'The Sanctuary', href: '#lounge' },
  { label: 'Location', href: '#location' },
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
  const [scrolled, setScrolled] = useState(false);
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 w-full">
      {/* Vibrant Botanical Emerald Top Bar */}
      {settings.announcementEnabled && settings.announcementBanner.trim() && (
        <div className="border-b border-[#22C55E]/35 bg-[#125B2B] py-2">
          <div className="shell flex items-center justify-between gap-4 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
            <span className="truncate">{settings.announcementBanner}</span>
            <span className="hidden shrink-0 items-center gap-2 rounded-full bg-white px-3 py-0.5 text-[9px] font-bold text-[#060907] md:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-pulse-soft" />
              {storeLiveStatus ? 'OPEN NOW · LENASIA' : '168 HYDRANGEA AVE'}
            </span>
          </div>
        </div>
      )}

      {/* Crisp Pure White Header Bar Matching Official Logo Canvas */}
      <div
        className={`border-b border-[#15803D]/20 transition-all duration-300 ease-editorial ${
          scrolled ? 'bg-white/95 shadow-lg backdrop-blur-md' : 'bg-white'
        }`}
      >
        <div className="shell flex h-20 items-center justify-between">
          {/* Official Brand Lockup */}
          <a
            href="#top"
            className="group flex items-center gap-3.5"
            aria-label="The Dankery Dispensary Home"
          >
            <DankeryLeafCrest className="h-8 w-9 text-[#15803D] transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-brand text-2xl font-bold uppercase leading-none tracking-[0.06em] text-[#060907]">
                THE DANKERY
              </span>
              <span className="mt-0.5 font-serif text-[10px] font-semibold uppercase tracking-[0.34em] text-[#15803D]">
                DISPENSARY
              </span>
            </div>
          </a>

          {/* Primary Links */}
          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="underline-reveal font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#060907]/85 transition-colors hover:text-[#15803D]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="underline-reveal font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#15803D]"
            >
              Print Menu
            </button>
            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="underline-reveal font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#060907]/70 hover:text-[#15803D]"
            >
              Studio
            </button>
          </nav>

          {/* Right Pill Controls */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#060907]/20 bg-[#F2F9F4] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#060907] transition-colors hover:border-[#15803D] hover:bg-[#15803D] hover:text-white"
            >
              <span>Reservation</span>
              <span className="rounded-full bg-[#22C55E] px-2 py-0.5 text-[10px] font-bold text-[#060907]">
                {totalStashCount}
              </span>
            </button>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-6 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-md transition-all hover:bg-[#22C55E] hover:text-[#060907]"
            >
              <span>Concierge</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 md:hidden">
            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="rounded-full border border-[#15803D]/30 bg-[#F2F9F4] px-4 py-2 font-mono text-[11px] font-bold text-[#060907]"
              aria-label="Open Reservation Drawer"
            >
              Bag ({totalStashCount})
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#060907]/20 text-[#060907]"
              aria-expanded={mobileOpen}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#060907]/10 bg-white px-6 py-8 text-[#060907] md:hidden animate-fade-in">
            <nav className="flex flex-col space-y-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#060907]/10 pb-3 font-serif text-2xl font-semibold text-[#060907] hover:text-[#15803D]"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center justify-between pt-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#15803D]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPdfPreview();
                  }}
                >
                  Print Menu
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenOwnerPortal();
                  }}
                >
                  Owner Studio
                </button>
              </div>
            </nav>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#15803D] py-3.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white"
            >
              WhatsApp Concierge
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
