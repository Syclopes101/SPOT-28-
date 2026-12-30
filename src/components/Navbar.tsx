import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  Settings,
  FileText,
  ShoppingBag,
} from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest } from './CannabisIcons';

const NAV_LINKS = [
  { num: '01', label: 'Terpene Desk', href: '#vibe-dial' },
  { num: '02', label: 'The Archive', href: '#menu' },
  { num: '03', label: 'Flight Deck', href: '#wheel' },
  { num: '04', label: 'Sanctuary', href: '#lounge' },
  { num: '05', label: '168 Hydrangea', href: '#location' },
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
  const [jhbTime, setJhbTime] = useState('');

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
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Johannesburg',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }).format(new Date());
        setJhbTime(`${formatted} SAST`);
      } catch {
        setJhbTime('LENASIA · JHB');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FDFDFD] text-[#0B0B0B]">
      {/* Slim Live Telemetry & Marquee Strip */}
      {settings.announcementEnabled && settings.announcementBanner.trim() && (
        <div className="flex items-center justify-between border-b border-[#0B0B0B] bg-[#0B0B0B] text-[#FDFDFD]">
          <div className="hidden shrink-0 items-center gap-2 border-r border-white/15 bg-[#24552A] px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] sm:flex">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                storeLiveStatus ? 'animate-pulse bg-[#FDFDFD]' : 'bg-white/40'
              }`}
            />
            <span>{jhbTime}</span>
          </div>

          <div className="overflow-hidden py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.22em]">
            <div className="flex w-max animate-marquee items-center gap-14 whitespace-nowrap">
              {[0, 1, 2, 3].map((idx) => (
                <span key={idx} className="inline-flex items-center gap-4">
                  <DankeryLeafCrest className="h-3.5 w-4 text-[#7CC486]" />
                  <span>{settings.announcementBanner}</span>
                  <span className="text-[#7CC486]">// 168 HYDRANGEA AVE</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Architectural Brutalist-Botanical Header Grid */}
      <div className="border-b border-[#0B0B0B]">
        <div className="mx-auto flex max-w-[1440px] items-stretch justify-between">
          {/* Brand Cell */}
          <a
            href="#top"
            className="group flex items-center gap-3.5 border-r border-[#0B0B0B] px-4 py-3 transition-colors hover:bg-[#EDF4EE] sm:px-7"
            aria-label="The Dankery Dispensary Home"
          >
            <DankeryLeafCrest className="h-9 w-11 text-[#24552A] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold uppercase leading-none tracking-[0.05em] text-[#0B0B0B]">
                THE DANKERY
              </span>
              <span className="mt-0.5 font-serif text-[10px] font-semibold uppercase tracking-[0.32em] text-[#24552A]">
                DISPENSARY
              </span>
            </div>
          </a>

          {/* Indexed Editorial Navigation */}
          <nav
            className="hidden flex-1 items-stretch justify-center xl:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group flex items-center gap-2 border-r border-[#0B0B0B]/15 px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#0B0B0B] transition-colors hover:bg-[#EDF4EE]"
              >
                <span className="font-mono text-[10px] text-[#24552A] transition-transform group-hover:-translate-y-0.5">
                  {link.num}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPdfPreview}
              className="flex items-center gap-1.5 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#24552A] transition-colors hover:bg-[#EDF4EE]"
            >
              <FileText className="h-3.5 w-3.5" />
              Print Sheet
            </button>
          </nav>

          {/* Right Docked Controls */}
          <div className="hidden items-stretch md:flex">
            <button
              type="button"
              onClick={onOpenOwnerPortal}
              title="Owner Studio (PIN: 2828)"
              className="flex items-center gap-1.5 border-l border-[#0B0B0B] px-4 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B0B0B]/75 transition-colors hover:bg-[#EDF4EE] hover:text-[#0B0B0B]"
            >
              <Settings className="h-3.5 w-3.5 text-[#24552A]" />
              <span>Studio</span>
            </button>

            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="flex items-center gap-2.5 border-l border-[#0B0B0B] bg-[#EDF4EE] px-5 font-mono text-xs font-bold uppercase tracking-wider text-[#0B0B0B] transition-colors hover:bg-[#24552A] hover:text-[#FDFDFD]"
              title="Open Reservation Tray"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Stash</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center bg-[#0B0B0B] px-1.5 font-mono text-[11px] font-bold text-[#FDFDFD]">
                {totalStashCount}
              </span>
            </button>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-l border-[#0B0B0B] bg-[#24552A] px-6 font-display text-sm font-bold uppercase tracking-[0.12em] text-[#FDFDFD] transition-colors hover:bg-[#0B0B0B]"
            >
              <span>Concierge</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-stretch md:hidden">
            <button
              type="button"
              onClick={() => setStashOpen(true)}
              className="flex items-center gap-1.5 border-l border-[#0B0B0B] bg-[#EDF4EE] px-4 font-mono text-xs font-bold text-[#0B0B0B]"
              aria-label="Open Stash"
            >
              <ShoppingBag className="h-4 w-4 text-[#24552A]" />
              <span>{totalStashCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex w-12 items-center justify-center border-l border-[#0B0B0B] bg-[#FDFDFD] text-[#0B0B0B]"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Editorial Index Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#0B0B0B] bg-[#FDFDFD] md:hidden">
            <div className="divide-y divide-[#0B0B0B]/15">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0B] hover:bg-[#EDF4EE]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#24552A]">{link.num}</span>
                </a>
              ))}
              <div className="grid grid-cols-2 divide-x divide-[#0B0B0B]/15 bg-[#EDF4EE]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPdfPreview();
                  }}
                  className="flex items-center justify-center gap-2 py-3.5 font-mono text-xs font-bold uppercase text-[#24552A]"
                >
                  <FileText className="h-4 w-4" />
                  Print Sheet
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenOwnerPortal();
                  }}
                  className="flex items-center justify-center gap-2 py-3.5 font-mono text-xs font-bold uppercase text-[#0B0B0B]"
                >
                  <Settings className="h-4 w-4 text-[#24552A]" />
                  Owner Studio
                </button>
              </div>
            </div>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-[#24552A] py-4 font-display text-sm font-bold uppercase tracking-[0.16em] text-white"
            >
              <span>WhatsApp Club Desk</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
};
