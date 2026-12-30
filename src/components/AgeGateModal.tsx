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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060A07]/95 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      <div className="club-sticker-white relative w-full max-w-md rounded-3xl p-7 text-center sm:p-9">
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#060A07] bg-[#22C55E] px-4 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#060A07]">
          <span>LENASIA PRIVATE CLUB PASS</span>
        </div>

        {/* Official White-Canvas Brand Lockup */}
        <div className="mt-5 flex justify-center">
          <DankeryLogoLockup theme="light" size="lg" />
        </div>

        <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider text-[#15803D]">
          {STORE_CONFIG.address.street} · {STORE_CONFIG.address.suburb}
        </p>

        {!exited ? (
          <>
            <h2
              id="age-gate-title"
              className="mt-4 font-brand text-3xl font-bold uppercase tracking-wide text-[#060A07]"
            >
              Aweh! Are You 18 or Older?
            </h2>

            <p className="mt-2 text-xs font-medium leading-relaxed text-[#060A07]/75">
              Unlock live <strong className="text-[#060A07]">Exotic Bud</strong>,{' '}
              <strong className="text-[#060A07]">710 Hash Rosin Dabs</strong>,{' '}
              <strong className="text-[#060A07]">Heavy Edibles</strong>,{' '}
              <strong className="text-[#060A07]">Pre-Rolls</strong> &amp; our Mix-and-Match
              Sesh Box builder.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onVerify}
                className="club-btn-black flex-1 rounded-2xl px-6 py-4 font-brand text-base font-bold uppercase tracking-wider"
              >
                Yes, I&apos;m 18+ · Let&apos;s Roll
              </button>

              <button
                type="button"
                onClick={() => setExited(true)}
                className="rounded-2xl border-2 border-[#060A07]/25 bg-neutral-100 px-5 py-4 font-mono text-xs font-bold uppercase text-[#060A07]/75 hover:border-[#060A07]"
              >
                Nope
              </button>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
              <ShieldCheck className="h-4 w-4" />
              <span>SA 18+ PRIVATE CLUB · BRING ID FOR PICKUP</span>
            </div>
          </>
        ) : (
          <div className="mt-5 rounded-2xl border-2 border-[#060A07] bg-[#F2F9F4] p-5">
            <p className="font-brand text-xl font-bold uppercase text-[#060A07]">
              Strictly 18+ Fam
            </p>
            <p className="mt-1.5 text-xs text-[#060A07]/75">
              You have to be 18 or older to check The Dankery menu or visit 168
              Hydrangea Avenue.
            </p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <a
                href="https://www.google.co.za"
                className="inline-flex items-center gap-1 rounded-xl bg-[#060A07] px-4 py-2.5 font-mono text-xs font-bold uppercase text-white"
              >
                Exit
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setExited(false)}
                className="font-mono text-xs font-bold text-[#15803D] underline"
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
