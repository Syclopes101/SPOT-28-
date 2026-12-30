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
    <footer className="no-print bg-[#060907] py-20 text-white">
      <div className="shell">
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-16 md:grid-cols-12">
          {/* Crisp White Official Logo Plaque */}
          <div className="md:col-span-5">
            <div className="inline-flex rounded-[2px] bg-white px-6 py-4 shadow-lg">
              <DankeryLogoLockup theme="light" size="sm" />
            </div>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-white/75">
              A private botanical dispensary and consultation study at{' '}
              <span className="font-semibold text-white">
                {settings.address.street}
              </span>
              , {settings.address.suburb}. Curated small-batch indoor cultivars and
              solventless preparations.
            </p>
          </div>

          {/* Index Column */}
          <div className="md:col-span-3">
            <p className="eyebrow">INDEX</p>
            <ul className="mt-5 space-y-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/85">
              <li>
                <a href="#vibe-dial" className="underline-reveal hover:text-[#4ADE80]">
                  Consultation
                </a>
              </li>
              <li>
                <a href="#menu" className="underline-reveal hover:text-[#4ADE80]">
                  Live Menu
                </a>
              </li>
              <li>
                <a href="#lounge" className="underline-reveal hover:text-[#4ADE80]">
                  House Standards
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPdfPreview}
                  className="underline-reveal uppercase text-[#4ADE80]"
                >
                  A4 Print Sheet
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOwnerPortal}
                  className="underline-reveal uppercase text-white/85 hover:text-[#4ADE80]"
                >
                  Owner Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Sanctuary Column */}
          <div className="md:col-span-4">
            <p className="eyebrow">DISPENSARY DESK</p>
            <p className="mt-5 text-[15px] font-medium text-white">
              {settings.address.full}
            </p>
            <p className="mt-1 font-mono text-xs text-[#4ADE80]">
              {settings.phoneDisplay}
            </p>

            <div className="mt-6">
              <a
                href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lux-solid"
              >
                WhatsApp Concierge
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/65 sm:flex-row sm:items-center">
          <p>
            STRICTLY ADULTS 18+ · VALID IDENTIFICATION VERIFIED AT{' '}
            {settings.address.street}
          </p>
          <p className="text-[#4ADE80]">© {currentYear} THE DANKERY DISPENSARY</p>
        </div>
      </div>
    </footer>
  );
};
