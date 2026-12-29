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
    <footer className="bg-[#070A08] pt-16 text-[#A3B3A7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
          {/* Brand Column with Crisp White Medallion */}
          <div className="md:col-span-5">
            <div className="dank-white-badge inline-flex rounded-2xl border border-white bg-white px-6 py-4">
              <DankeryLogoLockup theme="light" size="sm" />
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A3B3A7]">
              Lenasia&apos;s private botanical cannabis club &amp; dispensary at{' '}
              <strong className="text-white">{settings.address.street}</strong>. Small-batch
              indoor cultivars, solventless extracts, and bespoke glassware.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#vibe-dial" className="transition hover:text-[#4ADE80]">
                  Terpene &amp; Effect Calibrator
                </a>
              </li>
              <li>
                <a href="#menu" className="transition hover:text-[#4ADE80]">
                  Dispensary Menu
                </a>
              </li>
              <li>
                <a href="#wheel" className="transition hover:text-[#4ADE80]">
                  Cultivar Selector
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPdfPreview}
                  className="inline-flex items-center gap-1.5 text-white transition hover:text-[#4ADE80]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#22C55E]" />
                  Printable Menu PDF
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOwnerPortal}
                  className="inline-flex items-center gap-1.5 text-[#4ADE80] transition hover:underline"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Owner Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
              Club Location &amp; Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                <span className="text-white">{settings.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#22C55E]" />
                <a
                  href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#4ADE80] hover:underline"
                >
                  Message Club Desk on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 18+ Compliance Notice */}
        <div className="rounded-2xl border border-white/10 bg-[#0E1410] p-4">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 rounded-lg bg-[#113D1F] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#4ADE80]">
              <ShieldAlert className="h-3.5 w-3.5" />
              18+ ADULTS ONLY
            </div>
            <p className="text-xs leading-relaxed text-[#A3B3A7]">
              Strictly no persons under 18 permitted. Valid identification is required
              at {settings.address.street}, {settings.address.suburb}. Keep all botanical
              products out of reach of children and pets.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 font-mono text-xs text-[#A3B3A7]/80 sm:flex-row">
          <p>© {currentYear} THE DANKERY DISPENSARY · LENASIA, JOHANNESBURG</p>
          <p className="text-white">BLACK · BOTANICAL GREEN · WHITE</p>
        </div>
      </div>
    </footer>
  );
};
