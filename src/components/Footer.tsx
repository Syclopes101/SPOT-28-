import React from 'react';
import { ArrowUpRight } from 'lucide-react';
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
    <footer className="no-print bg-obsidian-200 py-20 text-ivory">
      <div className="shell">
        <div className="grid grid-cols-1 gap-12 border-b border-hairline-light pb-16 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <DankeryLogoLockup theme="dark" size="sm" className="items-start" />
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-ivory/50">
              A private botanical dispensary and consultation study at{' '}
              <span className="text-ivory/80">{settings.address.street}</span>,{' '}
              {settings.address.suburb}. Curated small-batch indoor cultivars and
              solventless preparations.
            </p>
          </div>

          {/* Index Column */}
          <div className="md:col-span-3">
            <p className="eyebrow">INDEX</p>
            <ul className="mt-5 space-y-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/65">
              <li>
                <a href="#vibe-dial" className="underline-reveal hover:text-ivory">
                  Consultation
                </a>
              </li>
              <li>
                <a href="#menu" className="underline-reveal hover:text-ivory">
                  Botanical Archive
                </a>
              </li>
              <li>
                <a href="#lounge" className="underline-reveal hover:text-ivory">
                  House Standards
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPdfPreview}
                  className="underline-reveal uppercase hover:text-copper"
                >
                  A4 Print Sheet
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOwnerPortal}
                  className="underline-reveal uppercase hover:text-copper"
                >
                  Owner Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Sanctuary Column */}
          <div className="md:col-span-4">
            <p className="eyebrow">DISPENSARY DESK</p>
            <p className="mt-5 text-[14px] text-ivory/75">{settings.address.full}</p>
            <p className="mt-1 font-mono text-xs text-ivory/50">
              {settings.phoneDisplay}
            </p>

            <div className="mt-6">
              <a
                href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lux"
              >
                WhatsApp Concierge
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Compliance & Copyright Row */}
        <div className="mt-10 flex flex-col justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.24em] text-ivory/40 sm:flex-row sm:items-center">
          <p>
            STRICTLY ADULTS 18+ · VALID IDENTIFICATION VERIFIED AT{' '}
            {settings.address.street}
          </p>
          <p>© {currentYear} THE DANKERY DISPENSARY</p>
        </div>
      </div>
    </footer>
  );
};
