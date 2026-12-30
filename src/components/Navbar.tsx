import React, { useState, useEffect, useMemo } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

const NAV_LINKS = [
  { label: 'Consultation', href: '#vibe-dial' },
  { label: 'Archive', href: '#menu' },
  { label: 'Standards', href: '#lounge' },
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
      {/* Understated Top Provenance Bar */}
      {settings.announcementEnabled && settings.announcementBanner.trim() && (
        <div className="border-b border-hairline-light bg-obsidian-200 py-2.5">
          <div className="shell flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.26em] text-ivory/55">
            <span className="truncate">{settings.announcementBanner}</span>
            <span className="hidden shrink-0 items-center gap-2 text-copper/85 md:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-copper animate-pulse-soft" />
              {storeLiveStatus ? 'OPEN FOR CONSULTATION' : 'BY APPOINTMENT'}
            </span>
          </div>
        </div>
      )}

      {/* Main Architectural Navigation */}
      <div
        className={`border-b border-hairline-light transition-colors duration-500 ease-editorial ${
          scrolled
            ? 'bg-obsidian/92 backdrop-blur-md'
            : 'bg-obsidian/80 backdrop-blur-sm'
        }`}
      >
        <div className="shell flex h-20 items-center justify-between">
          {/* Minimalist Monogram + Botanical Mark */}
          <a
            href="#top"
            className="group flex items-center gap-3.5"
            aria-label="The Dankery Dispensary Home"
          >
            <DankeryLeafCrest className="h-6 w-7 text-copper transition-opacity duration-500 ease-editorial group-hover:opacity-80" />
            <div className="flex flex-col">
              <span className="font-serif text-xl font-medium uppercase leading-none tracking-[0.16em] text-ivory">
                THE DANKERY
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.38em] text-ivory/45">
                DISPENSARY
              </span>
            </div>
          </a>

          {/* Primary Links */}
          <nav
            className="hidden items-center gap-9 lg:flex"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="underline-reveal font-mono text-[11px] uppercase tracking-[0.24em] text-ivory/75 transition-colors duration-500 ease-editorial hover:text-ivory"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="underline-reveal font-mono text-[11px] uppercase tracking-[0.24em] text-ivory/60 transition-colors duration-500 ease-editorial hover:text-copper"
            >
              Print Index
            </button>
            <button
              type="button"
              onClick={onOpenOwnerPortal}
              className="underline-reveal font-mono text-[11px] uppercase tracking-[0.24em] text-ivory/60 transition-colors duration-500 ease-editorial hover:text-copper"
            >
              Studio
            </button>
          </nav>

          {/* Right Pill Controls */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="btn-ghost"
            >
              <span>Reservation</span>
              <span className="font-mono text-copper">({totalStashCount})</span>
            </button>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux"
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
              className="btn-ghost px-3.5 py-2"
              aria-label="Open Reservation Drawer"
            >
              <span>Bag ({totalStashCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline-light text-ivory transition-colors duration-500 hover:border-copper hover:text-copper"
              aria-expanded={mobileOpen}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-hairline-light bg-obsidian px-6 py-8 md:hidden animate-fade-in">
            <nav className="flex flex-col space-y-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-hairline-light pb-3 font-serif text-2xl text-ivory transition-colors duration-500 hover:text-copper"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center justify-between pt-2 font-mono text-[11px] uppercase tracking-[0.24em] text-ivory/65">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPdfPreview();
                  }}
                  className="hover:text-copper"
                >
                  Print Index
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenOwnerPortal();
                  }}
                  className="hover:text-copper"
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
              className="btn-lux-solid mt-7 w-full"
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
