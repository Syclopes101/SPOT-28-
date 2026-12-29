import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { STORE_CONFIG } from '../data/spot28Config';
import { DankeryLogoLockup } from './CannabisIcons';

interface AgeGateModalProps {
  onVerify: () => void;
}

export const AgeGateModal: React.FC<AgeGateModalProps> = ({ onVerify }) => {
  const [exited, setExited] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070A08]/95 p-4 backdrop-blur-2xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      {/* Subtle Botanical Emerald Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1F6E37]/25 blur-[120px]" />

      <div className="dank-card relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 p-8 text-center sm:p-10">
        {/* Crisp White Official Logo Medallion */}
        <div className="dank-white-badge mx-auto inline-flex rounded-2xl border border-white/80 bg-white px-7 py-5">
          <DankeryLogoLockup theme="light" size="md" />
        </div>

        <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#4ADE80]">
          {STORE_CONFIG.address.street} · {STORE_CONFIG.address.suburb}
        </p>

        {!exited ? (
          <>
            <h2
              id="age-gate-title"
              className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl"
            >
              18+ Private Dispensary Access
            </h2>

            <p className="mt-2.5 text-xs leading-relaxed text-[#A3B3A7]">
              Please confirm you are <strong className="text-white">18 years of age or older</strong> to
              view The Dankery Dispensary&apos;s curated flower, solventless edibles, live
              extracts, and private club menu.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onVerify}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-sans text-xs font-extrabold uppercase tracking-[0.16em] text-[#070A08] transition hover:bg-[#22C55E] hover:text-[#070A08]"
              >
                Confirm 18+ · Enter
              </button>

              <button
                type="button"
                onClick={() => setExited(true)}
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-transparent px-6 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#A3B3A7] transition hover:border-white hover:text-white"
              >
                Exit
              </button>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#A3B3A7]/80">
              <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" />
              <span>VALID ID REQUIRED ON ENTRY · ADULTS 18+ ONLY</span>
            </div>
          </>
        ) : (
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#070A08] p-6">
            <p className="font-display text-xl font-bold uppercase tracking-wide text-white">
              Adults 18+ Only
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#A3B3A7]">
              Entry to The Dankery Dispensary is restricted to adults aged 18 years and
              older in accordance with South African regulations.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.google.co.za"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#070A08]"
              >
                Leave Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setExited(false)}
                className="text-xs font-semibold text-[#4ADE80] underline underline-offset-4"
              >
                Go Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
