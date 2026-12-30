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
  { label: 'Vibe Mixer', href: '#vibe-dial' },
  { label: 'Live Menu', href: '#menu' },
  { label: 'Spin & Match', href: '#wheel' },
  { label: 'Club Perks', href: '#lounge' },
  { label: 'Find Us', href: '#location' },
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
      {/* Kinetic Botanical Pine Marquee Ribbon */}
      {settings.announcementEnabled && settings.announcementBanner.trim() && (
        <div className="overflow-hidden border-b-2 border-[#0B0B0B] bg-[#24552A] py-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FDFDFD]">
          <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap">
            {[0, 1, 2, 3].map((idx) => (
              <span key={idx} className="inline-flex items-center gap-3">
                <DankeryLeafCrest className="h-4 w-5 text-[#EDF4EE]" />
                <span>{settings.announcementBanner}</span>
                <span className="rounded-full border border-[#0B0B0B] bg-[#FDFDFD] px-2.5 py-0.5 text-[9px] font-extrabold tracking-widest text-[#0B0B0B]">
                  168 HYDRANGEA AVE
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Crisp White Header Bar Matching Official Logo Surface */}
      <div
        className={`border-b-2 border-[#0B0B0B] transition-all duration-300 ${
          scrolled
            ? 'bg-[#FDFDFD]/95 shadow-xl backdrop-blur-xl'
            : 'bg-[#FDFDFD]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Official Brand Lockup on Crisp White */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="The Dankery Dispensary Home"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#0B0B0B] bg-[#EDF4EE] shadow-[3px_3px_0px_#24552A] transition duration-200 group-hover:-translate-y-0.5">
              <DankeryLeafCrest className="h-7 w-8 text-[#24552A]" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-bold uppercase leading-none tracking-[0.04em] text-[#0B0B0B]">
                  THE DANKERY
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border border-[#0B0B0B]/15 px-2 py-0.5 font-mono text-[9px] font-extrabold uppercase ${
                    storeLiveStatus
                      ? 'bg-[#EDF4EE] text-[#24552A]'
                      : 'bg-neutral-200 text-[#0B0B0B]/60'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      storeLiveStatus ? 'animate-pulse bg-[#24552A]' : 'bg-neutral-500'
                    }`}
                  />
                  {storeLiveStatus ? 'OPEN' : 'CLUB'}
                </span>
              </div>
              <span className="mt-0.5 font-serif text-[10px] font-semibold uppercase tracking-[0.3em] text-[#24552A]">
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
                className="rounded-xl px-3.5 py-2 text-xs font-extrabold uppercase tracking-[0.1em] text-[#0B0B0B]/80 transition hover:bg-[#EDF4EE] hover:text-[#24552A]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="ml-1 inline-flex items-center gap-1.5 rounded-xl border-2 border-[#0B0B0B] bg-[#EDF4EE] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#0B0B0B] transition hover:bg-[#24552A] hover:text-white"
            >
              <FileText className="h-3.5 w-3.5" />
              Print Menu
            </button>
          </nav>

          {/* Right Interactive Buttons */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="dank-btn-pop inline-flex items-center gap-2 rounded-xl bg-[#FDFDFD] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#0B0B0B]"
              title="Open Pickup Stash Bag"
            >
              <ShoppingBag className="h-4 w-4 text-[#24552A]" />
              <span>Stash</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#24552A] px-1.5 font-mono text-[11px] font-bold text-white">
                {totalStashCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenOwnerPortal}
              title="Owner Studio (PIN: 2828)"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#0B0B0B]/20 bg-white px-3 py-2 text-xs font-bold text-[#0B0B0B]/75 transition hover:border-[#0B0B0B] hover:text-[#0B0B0B]"
            >
              <Settings className="h-3.5 w-3.5 text-[#24552A]" />
              <span>Owner</span>
            </button>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="dank-btn-pop inline-flex items-center gap-2 rounded-xl bg-[#0B0B0B] px-5 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-white hover:bg-[#24552A]"
            >
              <MessageCircle className="h-4 w-4 text-[#7CC486]" />
              Say High
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#0B0B0B] bg-[#EDF4EE] px-3 py-2 text-xs font-extrabold text-[#0B0B0B]"
              aria-label="Open Stash"
            >
              <ShoppingBag className="h-4 w-4 text-[#24552A]" />
              <span className="font-mono">{totalStashCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0B0B0B] bg-white text-[#0B0B0B]"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="border-t-2 border-[#0B0B0B] bg-[#FDFDFD] px-4 py-5 text-[#0B0B0B] md:hidden">
            <nav className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border-2 border-[#0B0B0B] bg-[#EDF4EE] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0B0B0B]"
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
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#0B0B0B] bg-white px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#24552A]"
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
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#0B0B0B] bg-white px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0B0B0B]"
              >
                <Settings className="h-4 w-4 text-[#24552A]" />
                Owner Studio
              </button>
            </nav>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="dank-btn-pop mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#24552A] px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Come Say High on WhatsApp
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
