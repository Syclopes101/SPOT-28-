import React from 'react';
import {
  MapPin,
  MessageCircle,
  ShieldAlert,
  Settings,
  FileText,
} from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLogoLockup } from './CannabisIcons';

interface FooterProps {
  onOpenOwnerPortal: () => void;
  onOpenPdfPreview: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenOwnerPortal,
  onOpenPdfPreview,
}) => {
  const { settings } = useStore();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] pt-16 text-[#EDF4EE]/75">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
          {/* Official White Logo Badge */}
          <div className="md:col-span-5">
            <div className="inline-flex rounded-2xl border-2 border-[#0B0B0B] bg-[#FDFDFD] px-6 py-4 shadow-[5px_5px_0px_#24552A]">
              <DankeryLogoLockup theme="light" size="sm" />
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#EDF4EE]/75">
              Come say high at Lenasia&apos;s private cannabis club &amp; dispensary —{' '}
              <strong className="text-white">{settings.address.street}</strong>. Craft
              indoor flower, solventless rosin edibles, and interactive terpene matching.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-extrabold uppercase tracking-widest text-white">
              Explore Club
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li>
                <a href="#vibe-dial" className="transition hover:text-[#7CC486]">
                  Interactive Vibe Mixer
                </a>
              </li>
              <li>
                <a href="#menu" className="transition hover:text-[#7CC486]">
                  Live Dispensary Menu
                </a>
              </li>
              <li>
                <a href="#wheel" className="transition hover:text-[#7CC486]">
                  Strain Roulette Wheel
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPdfPreview}
                  className="inline-flex items-center gap-1.5 text-white transition hover:text-[#7CC486]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#7CC486]" />
                  Printable Menu PDF
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOwnerPortal}
                  className="inline-flex items-center gap-1.5 text-[#7CC486] transition hover:underline"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Owner Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-extrabold uppercase tracking-widest text-white">
              Club Pin &amp; WhatsApp
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7CC486]" />
                <span className="font-semibold text-white">{settings.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#7CC486]" />
                <a
                  href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#7CC486] hover:underline"
                >
                  Say High on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 18+ Compliance Notice */}
        <div className="rounded-2xl border-2 border-white/15 bg-[#121813] p-4">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 rounded-lg bg-[#24552A] px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-white">
              <ShieldAlert className="h-3.5 w-3.5" />
              18+ MEMBERS ONLY
            </div>
            <p className="text-xs leading-relaxed text-[#EDF4EE]/75">
              Strictly no persons under 18 permitted. Valid ID required at{' '}
              {settings.address.street}, {settings.address.suburb}. Enjoy responsibly.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 font-mono text-xs text-[#EDF4EE]/60 sm:flex-row">
          <p>© {currentYear} THE DANKERY DISPENSARY · 168 HYDRANGEA AVE, LENASIA</p>
          <p className="font-bold text-[#7CC486]">COME SAY HIGH</p>
        </div>
      </div>
    </footer>
  );
};
