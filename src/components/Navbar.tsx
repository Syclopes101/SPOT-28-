import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu,
  X,
  MessageCircle,
  Settings,
  FileText,
  ShoppingBag,
} from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

const NAV_LINKS = [
  { label: 'Terpene Matcher', href: '#vibe-dial' },
  { label: 'Dispensary Menu', href: '#menu' },
  { label: 'Strain Selector', href: '#wheel' },
  { label: 'The Club', href: '#lounge' },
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
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Crisp Botanical Green & White Announcement Bar */}
      {settings.announcementEnabled && settings.announcementBanner.trim() && (
        <div className="overflow-hidden border-b border-white/10 bg-[#113D1F] py-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white">
          <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap">
            {[0, 1, 2, 3].map((idx) => (
              <span key={idx} className="inline-flex items-center gap-3">
                <DankeryLeafCrest className="h-3.5 w-4 text-[#4ADE80]" />
                <span>{settings.announcementBanner}</span>
                <span className="rounded bg-white px-2 py-0.5 text-[9px] font-extrabold tracking-widest text-[#070A08]">
                  LENASIA · JHB
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Architectural Glass Header */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-white/15 bg-[#070A08]/95 shadow-2xl backdrop-blur-xl'
            : 'border-white/10 bg-[#070A08]/85 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Official Brand Lockup */}
          <a
            href="#top"
            className="group flex items-center gap-3.5 focus:outline-none"
            aria-label="The Dankery Dispensary Home"
          >
            <div
              style={{ '--leaf-vein': '#FFFFFF' } as React.CSSProperties}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white shadow-md transition duration-300 group-hover:border-[#22C55E]"
            >
              <DankeryLeafCrest className="h-7 w-8 text-[#1F6E37]" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-bold uppercase leading-none tracking-[0.06em] text-white">
                  THE DANKERY
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    storeLiveStatus ? 'bg-[#22C55E]' : 'bg-white/40'
                  }`}
                  title={storeLiveStatus ? 'Open Now' : 'Check Hours'}
                />
              </div>
              <span className="mt-0.5 font-serif text-[10px] font-semibold uppercase tracking-[0.34em] text-[#4ADE80]">
                DISPENSARY
              </span>
            </div>
          </a>

          {/* Primary Navigation */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/80 transition hover:bg-white/[0.06] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.04] px-3.5 py-2 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:border-[#22C55E] hover:text-[#4ADE80]"
            >
              <FileText className="h-3.5 w-3.5 text-[#22C55E]" />
              Print Menu
            </button>
          </nav>

          {/* Right Actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#0E1410] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#22C55E]"
              title="Open Reservation Bag"
            >
              <ShoppingBag className="h-4 w-4 text-[#22C55E]" />
              <span>Stash</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-md bg-[#1F6E37] px-1.5 font-mono text-[11px] font-bold text-white">
                {totalStashCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenOwnerPortal}
              title="Owner Management Studio"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-transparent px-3.5 py-2.5 text-xs font-semibold text-[#A3B3A7] transition hover:border-white hover:text-white"
            >
              <Settings className="h-3.5 w-3.5 text-[#22C55E]" />
              <span>Owner</span>
            </button>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#070A08] transition hover:bg-[#22C55E]"
            >
              <MessageCircle className="h-4 w-4 text-[#1F6E37]" />
              WhatsApp
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-[#0E1410] px-3 py-2 text-xs font-bold text-white"
              aria-label="Open Stash"
            >
              <ShoppingBag className="h-4 w-4 text-[#22C55E]" />
              <span className="font-mono">{totalStashCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#0E1410] text-white"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#070A08] px-4 py-5 md:hidden">
            <nav className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/10 bg-[#0E1410] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-[#22C55E]"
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0E1410] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#4ADE80]"
              >
                <FileText className="h-4 w-4" />
                Print Menu
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOwnerPortal();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0E1410] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white"
              >
                <Settings className="h-4 w-4 text-[#22C55E]" />
                Owner Portal
              </button>
            </nav>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#070A08]"
            >
              <MessageCircle className="h-4 w-4 text-[#1F6E37]" />
              Enquire on WhatsApp
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
