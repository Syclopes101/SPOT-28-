import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../data/spot28Config';
import { DankeryLogoLockup } from './CannabisIcons';

interface AgeGateModalProps {
  onVerify: () => void;
}

export const AgeGateModal: React.FC<AgeGateModalProps> = ({ onVerify }) => {
  const [exited, setExited] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/92 p-4 backdrop-blur-2xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      {/* Floating Botanical Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#24552A]/45 blur-[110px]" />

      {/* Crisp White Tactile Club Pass Card Matching Official Logo Background */}
      <div className="dank-sticker-light relative w-full max-w-md overflow-hidden rounded-3xl p-8 text-center sm:p-10">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#24552A]/25 bg-[#EDF4EE] px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#24552A]">
          <Sparkles className="h-3 w-3" />
          PRIVATE CLUB PASS · LENASIA
        </div>

        {/* Official White-Canvas Brand Lockup */}
        <div className="mx-auto mt-5 flex justify-center">
          <DankeryLogoLockup theme="light" size="lg" />
        </div>

        <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#24552A]">
          {STORE_CONFIG.address.street} · {STORE_CONFIG.address.suburb}
        </p>

        {!exited ? (
          <>
            <h2
              id="age-gate-title"
              className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-[#0B0B0B] sm:text-3xl"
            >
              Come Say High — Are You 18+?
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-[#0B0B0B]/70">
              Tap below to unlock <strong className="text-[#0B0B0B]">The Dankery&apos;s</strong>{' '}
              interactive terpene mixer, budtender wheel, live flower menu, and pickup
              stash builder.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onVerify}
                className="dank-btn-pop inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#24552A] px-6 py-4 font-sans text-xs font-extrabold uppercase tracking-[0.16em] text-white hover:bg-[#0B0B0B]"
              >
                Yes, I&apos;m 18+ · Unlock Club
              </button>

              <button
                type="button"
                onClick={() => setExited(true)}
                className="inline-flex items-center justify-center rounded-2xl border-2 border-[#0B0B0B]/20 bg-[#EDF4EE] px-5 py-4 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#0B0B0B]/75 transition hover:border-[#0B0B0B] hover:text-[#0B0B0B]"
              >
                Not Yet
              </button>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#24552A]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>VALID 18+ ID REQUIRED AT 168 HYDRANGEA AVE</span>
            </div>
          </>
        ) : (
          <div className="mt-6 rounded-2xl border-2 border-[#0B0B0B] bg-[#EDF4EE] p-6">
            <p className="font-display text-xl font-bold uppercase tracking-wide text-[#0B0B0B]">
              Adults 18+ Only
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#0B0B0B]/75">
              Entry to The Dankery Dispensary is restricted to adults aged 18 years and
              older in accordance with South African regulations.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.google.co.za"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B0B0B] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white"
              >
                Leave Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setExited(false)}
                className="text-xs font-bold text-[#24552A] underline underline-offset-4"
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
