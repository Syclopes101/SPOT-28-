import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, ShieldCheck } from 'lucide-react';
import { STORE_CONFIG } from '../data/spot28Config';
import { CannabisLeafIcon } from './CannabisIcons';

interface AgeGateModalProps {
  onVerify: () => void;
}

export const AgeGateModal: React.FC<AgeGateModalProps> = ({ onVerify }) => {
  const [exited, setExited] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050705]/95 p-4 backdrop-blur-2xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      {/* Ambient Kush Green & Ember Orange Aura */}
      <div className="pointer-events-none absolute left-1/4 top-10 h-72 w-72 animate-blobFloat rounded-full bg-[#22C55E]/25 blur-[95px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-80 w-80 animate-blobFloatSlow rounded-full bg-[#FF6B1A]/25 blur-[105px]" />

      <div className="glass-pod-2027 relative w-full max-w-md overflow-hidden rounded-[2.75rem] border-2 border-[#22C55E]/50 p-7 text-center sm:p-9">
        {/* Top 2027 Telemetry Chip */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B1A]/50 bg-[#FF6B1A]/15 px-4 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FF8C42]">
          <Sparkles className="h-3.5 w-3.5 text-[#FF6B1A]" />
          <span>2027 CLUB ACCESS · 18+ ONLY</span>
        </div>

        {/* Official Spot 28 Smoking Nug Mascot Logo */}
        <div className="relative mx-auto mt-4 flex h-44 w-44 items-center justify-center">
          <div className="pointer-events-none absolute inset-3 rounded-full bg-gradient-to-tr from-[#22C55E]/35 via-[#A3E635]/20 to-[#FF6B1A]/40 blur-2xl" />
          <img
            src="/images/spot28-logo.png"
            alt="Spot 28 Official Mascot Logo"
            className="relative z-10 h-44 w-auto animate-mascotHover object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"
          />
        </div>

        <p className="mt-2 font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-[#A3E635]">
          {STORE_CONFIG.address.street} · {STORE_CONFIG.address.suburb}
        </p>

        {!exited ? (
          <>
            <h2
              id="age-gate-title"
              className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#F7FAF7] sm:text-3xl"
            >
              Ready To Spark Up The Stash?
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-[#9FB3A4]">
              Confirm you are <strong className="text-[#FF6B1A]">18 years or older</strong> to
              unlock Spot 28&apos;s exotic indoor buds, solventless gummies, live resin pods,
              and heady glass menu.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onVerify}
                className="ember-glow terp-bubble group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B1A] via-[#FF8C42] to-[#A3E635] px-6 py-4 font-sans text-sm font-extrabold uppercase tracking-wider text-[#050705] transition duration-200 hover:scale-105 active:scale-95"
              >
                <CannabisLeafIcon className="h-4 w-4 transition-transform group-hover:rotate-12" />
                I&apos;m 18+ · Enter Spot 28
              </button>

              <button
                type="button"
                onClick={() => setExited(true)}
                className="inline-flex items-center justify-center rounded-full border-2 border-white/15 bg-[#050705]/90 px-6 py-4 font-sans text-sm font-bold text-[#9FB3A4] transition hover:border-[#22C55E] hover:text-[#F7FAF7]"
              >
                Exit
              </button>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9FB3A4]/80">
              <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" />
              <span>VALID ID REQUIRED AT 255 ROSE AVE · IN-STORE PICKUP</span>
            </div>
          </>
        ) : (
          <div className="mt-5 rounded-3xl border border-white/10 bg-[#050705] p-6">
            <p className="font-display text-xl font-extrabold text-[#FF6B1A]">
              Catch you when you&apos;re 18+!
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#9FB3A4]">
              Spot 28 is strictly reserved for adults aged 18 and older in South Africa.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.google.co.za"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#22C55E] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050705]"
              >
                Leave Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setExited(false)}
                className="text-xs font-bold text-[#FF6B1A] underline underline-offset-4"
              >
                Wait, I am 18+ — Go Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
