import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu,
  X,
  MessageCircle,
  Settings,
  FileText,
  ShoppingBag,
  Flame,
} from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { CannabisLeafIcon } from './CannabisIcons';

const NAV_LINKS = [
  { label: 'High Mixer', href: '#vibe-dial' },
  { label: 'Stash Menu', href: '#menu' },
  { label: 'Bud Wheel', href: '#wheel' },
  { label: 'Club Lounge', href: '#lounge' },
  { label: '255 Rose Ave', href: '#location' },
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
      if (day === 0) return hour >= 9 && hour < 20.5;
      return hour >= 8.5 && hour < 21;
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
      {/* 2027 Kinetic Telemetry Ticker */}
      {settings.announcementEnabled && settings.announcementBanner.trim() && (
        <div className="overflow-hidden border-b border-[#22C55E]/30 bg-[#050705]/95 py-2 font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#A3E635]">
          <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
            {[0, 1, 2, 3].map((idx) => (
              <span key={idx} className="inline-flex items-center gap-3">
                <Flame className="h-3.5 w-3.5 text-[#FF6B1A]" />
                <span>{settings.announcementBanner}</span>
                <span className="rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] px-2.5 py-0.5 text-[9px] font-black text-[#050705]">
                  255 ROSE AVE · LENASIA
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 2027 Floating Spatial Glass Dock */}
      <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-full border px-3.5 py-2 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'border-[#22C55E]/45 bg-[#070B08]/92 shadow-[0_20px_50px_rgba(0,0,0,0.9)] backdrop-blur-2xl'
              : 'border-white/15 bg-[#0A0F0B]/85 backdrop-blur-xl'
          }`}
        >
          {/* Official Spot 28 Mascot Brand Crest */}
          <div className="flex items-center gap-3">
            <a
              href="#top"
              className="group flex items-center gap-3 focus:outline-none"
              aria-label="Spot 28 Home"
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#FF6B1A] bg-gradient-to-b from-[#15251A] to-[#050705] p-0.5 shadow-[0_0_20px_rgba(34,197,94,0.35)] transition duration-300 group-hover:scale-110 group-hover:border-[#A3E635]">
                <img
                  src="/images/spot28-mascot-badge.png"
                  alt="Spot 28 Mascot"
                  className="h-full w-full rounded-full object-contain"
                />
                <span
                  title={storeLiveStatus ? 'Open Now' : 'Closed — Check Hours'}
                  className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#050705] ${
                    storeLiveStatus ? 'bg-[#22C55E]' : 'bg-[#FF6B1A]'
                  }`}
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-logo-gradient font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                    {settings.name}
                  </span>
                  <span className="hidden rounded-full border border-[#22C55E]/40 bg-[#22C55E]/15 px-2 py-0.5 font-mono text-[9px] font-extrabold uppercase text-[#A3E635] sm:inline-block">
                    {storeLiveStatus ? 'OPEN NOW' : 'ROSE AVE'}
                  </span>
                </div>
                <span className="font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#FF6B1A]">
                  255 ROSE AVE · LENASIA
                </span>
              </div>
            </a>
          </div>

          {/* Spatial Nav Pills */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-xs font-extrabold tracking-wide text-[#F7FAF7]/85 transition hover:bg-[#22C55E]/15 hover:text-[#A3E635]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[#A3E635]/40 bg-[#22C55E]/10 px-3.5 py-1.5 text-xs font-extrabold text-[#A3E635] transition hover:bg-[#A3E635] hover:text-[#050705]"
            >
              <FileText className="h-3.5 w-3.5" />
              Lookbook PDF
            </button>
          </nav>

          {/* Right Dock Actions */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#22C55E]/55 bg-[#050705] px-4 py-2 text-xs font-extrabold text-[#F7FAF7] transition hover:scale-105 hover:border-[#A3E635]"
              title="Open Your Stash Jar"
            >
              <ShoppingBag className="h-4 w-4 text-[#22C55E]" />
              <span>Stash Jar</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#FF6B1A] px-1.5 font-mono text-[11px] font-black text-[#050705]">
                {totalStashCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenOwnerPortal}
              title="Owner Merchandise Studio"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-bold text-[#9FB3A4] transition hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
            >
              <Settings className="h-3.5 w-3.5 text-[#FF6B1A]" />
              <span>Owner</span>
            </button>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="ember-glow terp-bubble inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050705] transition duration-200 hover:scale-105 active:scale-95"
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
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#22C55E]/55 bg-[#050705] px-3 py-1.5 text-xs font-extrabold text-[#F7FAF7]"
              aria-label="Open Stash Jar"
            >
              <ShoppingBag className="h-4 w-4 text-[#22C55E]" />
              <span className="font-mono text-[#FF6B1A]">{totalStashCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#050705] text-[#F7FAF7] hover:border-[#FF6B1A]"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Spatial Drawer */}
        {mobileOpen && (
          <div className="glass-pod-2027 mt-2 rounded-[2rem] border-2 border-[#22C55E]/45 p-5 md:hidden">
            <nav className="flex flex-wrap gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050705] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F7FAF7] hover:border-[#22C55E] hover:text-[#A3E635]"
                >
                  <CannabisLeafIcon className="h-3 w-3 text-[#22C55E]" />
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPdfPreview();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#A3E635]/40 bg-[#22C55E]/15 px-4 py-2.5 text-xs font-extrabold uppercase text-[#A3E635]"
              >
                <FileText className="h-3.5 w-3.5" />
                PDF Lookbook
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOwnerPortal();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B1A]/40 bg-[#FF6B1A]/15 px-4 py-2.5 text-xs font-extrabold uppercase text-[#FF6B1A]"
              >
                <Settings className="h-3.5 w-3.5" />
                Owner Studio
              </button>
            </nav>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="ember-glow terp-bubble mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF8C42] px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#050705]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Spot 28
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
