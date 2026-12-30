import React from 'react';
import { ArrowUpRight, Settings, FileText } from 'lucide-react';
import { buildWhatsAppLink } from '../data/spot28Config';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest, DankeryLogoLockup } from './CannabisIcons';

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
    <footer className="bg-[#0B0B0B] text-[#FDFDFD]">
      <div className="mx-auto max-w-[1440px]">
        {/* Top Grid */}
        <div className="grid grid-cols-1 border-b border-white/15 md:grid-cols-12">
          <div className="border-b border-white/15 p-8 sm:p-12 md:col-span-5 md:border-b-0 md:border-r">
            <div className="inline-block bg-[#FDFDFD] px-7 py-5">
              <DankeryLogoLockup theme="light" size="sm" />
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              Private botanical cannabis club &amp; craft dispensary at{' '}
              <strong className="text-white">{settings.address.street}</strong>, Lenasia.
              Small-batch indoor cultivars, solventless rosin, and bespoke consultations.
            </p>
          </div>

          <div className="border-b border-white/15 p-8 sm:p-12 md:col-span-3 md:border-b-0 md:border-r">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#7CC486]">
              DIRECTORY
            </p>
            <ul className="mt-5 space-y-3 font-mono text-xs uppercase tracking-wider text-white/80">
              <li>
                <a href="#vibe-dial" className="hover:text-[#7CC486]">
                  01 / Terpene Desk
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#7CC486]">
                  02 / Cultivar Archive
                </a>
              </li>
              <li>
                <a href="#wheel" className="hover:text-[#7CC486]">
                  03 / Flight Deck
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPdfPreview}
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#7CC486]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#7CC486]" />
                  A4 Print Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOwnerPortal}
                  className="inline-flex items-center gap-1.5 text-[#7CC486] hover:underline"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Owner Studio
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-12 md:col-span-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#7CC486]">
                18+ PRIVATE ACCESS
              </p>
              <p className="mt-4 text-xs leading-relaxed text-white/65">
                Strictly no persons under 18 permitted. Valid identification is required
                on arrival at {settings.address.street}, {settings.address.suburb}.
              </p>
            </div>

            <a
              href={buildWhatsAppLink(undefined, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-between bg-[#24552A] px-5 py-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#FDFDFD] hover:text-[#0B0B0B]"
            >
              <span>Message Club Concierge</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Monumental Architectural Wordmark Floor */}
        <div className="overflow-hidden border-b border-white/15 px-5 py-8 sm:px-10">
          <div className="flex items-center justify-between gap-6">
            <span className="font-display text-[13vw] font-bold uppercase leading-[0.82] tracking-[-0.02em] text-white/95 select-none">
              THE DANKERY
            </span>
            <DankeryLeafCrest className="hidden h-24 w-28 shrink-0 text-[#24552A] sm:block lg:h-32 lg:w-36" />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 px-5 py-5 font-mono text-[11px] uppercase tracking-widest text-white/50 sm:flex-row sm:px-10">
          <span>© {currentYear} THE DANKERY DISPENSARY · LENASIA</span>
          <span className="text-[#7CC486]">168 HYDRANGEA AVENUE · JHB</span>
        </div>
      </div>
    </footer>
  );
};
