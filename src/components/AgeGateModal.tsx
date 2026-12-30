import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STORE_CONFIG } from '../data/spot28Config';
import { DankeryLogoLockup } from './CannabisIcons';

interface AgeGateModalProps {
  onVerify: () => void;
}

export const AgeGateModal: React.FC<AgeGateModalProps> = ({ onVerify }) => {
  const [exited, setExited] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060907]/90 p-6 backdrop-blur-xl animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      {/* Lush Botanical Emerald Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22C55E]/25 blur-[130px]" />

      <div className="relative w-full max-w-lg rounded-[2px] border border-[#22C55E]/40 bg-[#0C140F] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.85)] animate-scale-in">
        <div className="rounded-[2px] border border-white/15 bg-gradient-to-b from-[#102116] to-[#080E0A] px-8 py-11 text-center sm:px-12 sm:py-13">
          {/* Crisp Pure White Official Logo Medallion */}
          <div className="mx-auto inline-flex rounded-[2px] bg-white px-8 py-5 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
            <DankeryLogoLockup theme="light" size="md" />
          </div>

          <p className="eyebrow mt-7">18+ PRIVATE DISPENSARY · LENASIA</p>

          {!exited ? (
            <>
              <h2
                id="age-gate-title"
                className="display mt-3 text-3xl text-white sm:text-4xl"
              >
                Confirm legal age to enter.
              </h2>

              <p className="mx-auto mt-3.5 max-w-sm text-[14px] leading-relaxed text-white/80">
                Access to <strong className="text-white">The Dankery Dispensary</strong>{' '}
                is reserved for adults aged 18 years and older. Explore live indoor
                cultivars, solventless rosin, and private pickup reservations.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onVerify}
                  className="btn-lux-solid w-full sm:w-auto"
                >
                  I Am 18+ · Enter Dispensary
                </button>

                <button
                  type="button"
                  onClick={() => setExited(true)}
                  className="btn-ghost w-full sm:w-auto"
                >
                  Exit
                </button>
              </div>

              <p className="mt-8 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#4ADE80]/85">
                {STORE_CONFIG.address.street} · {STORE_CONFIG.address.suburb} · VALID ID REQUIRED
              </p>
            </>
          ) : (
            <div className="mt-6">
              <p className="font-serif text-2xl text-white">
                Adults 18+ Only
              </p>
              <p className="mx-auto mt-3 max-w-xs text-[14px] leading-relaxed text-white/75">
                Entry is restricted to adults aged 18 years and older in accordance
                with South African regulations.
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <a href="https://www.google.co.za" className="btn-lux">
                  Leave Site
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setExited(false)}
                  className="underline-reveal font-mono text-[11px] uppercase tracking-[0.22em] text-[#4ADE80]"
                >
                  Go Back
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
