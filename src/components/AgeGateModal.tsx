import React, { useState, useRef } from 'react';
import { ArrowUpRight, Fingerprint } from 'lucide-react';
import { STORE_CONFIG } from '../data/spot28Config';
import { DankeryLeafCrest, DankeryLogoLockup } from './CannabisIcons';

interface AgeGateModalProps {
  onVerify: () => void;
}

export const AgeGateModal: React.FC<AgeGateModalProps> = ({ onVerify }) => {
  const [exited, setExited] = useState(false);
  const [tearing, setTearing] = useState(false);
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });
  const ticketRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ticketRef.current) return;
    const rect = ticketRef.current.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setCardTilt({ x: rx, y: ry });
  };

  const handleAdmit = () => {
    setTearing(true);
    window.setTimeout(() => {
      onVerify();
    }, 340);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/96 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      {/* Architectural Hairline Crosshairs */}
      <div className="pointer-events-none absolute inset-6 hidden border border-white/10 sm:block">
        <span className="absolute left-4 top-3 font-mono text-[10px] tracking-[0.24em] text-white/40">
          26.3236° S · 27.8267° E // LENASIA
        </span>
        <span className="absolute right-4 top-3 font-mono text-[10px] tracking-[0.24em] text-[#7CC486]/70">
          PRIVATE BOTANICAL ARCHIVE
        </span>
        <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.24em] text-white/40">
          168 HYDRANGEA AVENUE
        </span>
        <span className="absolute bottom-3 right-4 font-mono text-[10px] tracking-[0.24em] text-white/40">
          ADULTS 18+ ONLY
        </span>
      </div>

      {/* Physical Perforated Membership Pass */}
      <div
        ref={ticketRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCardTilt({ x: 0, y: 0 })}
        style={{
          transform: tearing
            ? 'translateY(-24px) scale(0.96)'
            : `perspective(1000px) rotateX(${cardTilt.x}deg) rotateY(${cardTilt.y}deg)`,
          opacity: tearing ? 0 : 1,
          transition: tearing
            ? 'transform 0.34s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.32s ease'
            : 'transform 0.18s ease-out',
        }}
        className="relative w-full max-w-md bg-[#FDFDFD] text-[#0B0B0B] shadow-[0_35px_90px_rgba(0,0,0,0.85)]"
      >
        {/* Top Serial Strip */}
        <div className="flex items-center justify-between border-b border-[#0B0B0B] bg-[#24552A] px-5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FDFDFD]">
          <span>MEMBER DOSSIER № 0168</span>
          <span>JHB · ZA</span>
        </div>

        {/* Main Official Logo Canvas */}
        <div className="px-8 pb-7 pt-9 text-center">
          <DankeryLogoLockup theme="light" size="lg" />

          <div className="mx-auto mt-6 flex items-center justify-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#24552A]">
            <span className="h-px w-8 bg-[#24552A]/40" />
            <span>{STORE_CONFIG.address.street}</span>
            <span className="h-px w-8 bg-[#24552A]/40" />
          </div>

          {!exited ? (
            <>
              <h2
                id="age-gate-title"
                className="mt-5 font-serif text-2xl font-semibold italic text-[#0B0B0B] sm:text-3xl"
              >
                Private Members &amp; Guests 18+
              </h2>

              <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-[#0B0B0B]/70">
                Verify legal age to enter The Dankery&apos;s live cultivar index,
                terpene laboratory, and Lenasia collection desk.
              </p>
            </>
          ) : (
            <div className="mt-6 border border-[#0B0B0B] bg-[#EDF4EE] p-5 text-left">
              <p className="font-display text-lg font-bold uppercase tracking-wider text-[#0B0B0B]">
                Access Restricted · 18+ Only
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#0B0B0B]/75">
                Entry to The Dankery Dispensary is strictly limited to adults aged 18
                years and older under South African regulations.
              </p>
              <div className="mt-4 flex items-center gap-4">
                <a
                  href="https://www.google.co.za"
                  className="inline-flex items-center gap-1.5 bg-[#0B0B0B] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-white"
                >
                  Exit
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setExited(false)}
                  className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#24552A] underline underline-offset-4"
                >
                  Return
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Perforated Tear Line with Side Ticket Notches */}
        {!exited && (
          <div className="relative flex items-center">
            <span className="h-5 w-2.5 rounded-r-full bg-[#0B0B0B]" />
            <div className="flex-1 border-t-2 border-dashed border-[#0B0B0B]/30" />
            <span className="h-5 w-2.5 rounded-l-full bg-[#0B0B0B]" />
          </div>
        )}

        {/* Detachable Admit Stub */}
        {!exited && (
          <div className="bg-[#EDF4EE] px-7 pb-7 pt-5">
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleAdmit}
                className="group flex flex-1 items-center justify-between bg-[#0B0B0B] px-5 py-4 text-left text-[#FDFDFD] transition duration-200 hover:bg-[#24552A]"
              >
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#7CC486]">
                    DETACH STUB · VERIFY AGE
                  </span>
                  <span className="mt-0.5 block font-display text-lg font-bold uppercase tracking-[0.08em]">
                    I Am 18+ — Enter Club
                  </span>
                </div>
                <Fingerprint className="h-6 w-6 text-[#7CC486] transition-transform duration-300 group-hover:scale-110" />
              </button>

              <button
                type="button"
                onClick={() => setExited(true)}
                className="border border-[#0B0B0B]/30 bg-transparent px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-widest text-[#0B0B0B]/70 transition hover:border-[#0B0B0B] hover:text-[#0B0B0B]"
              >
                Under 18
              </button>
            </div>

            {/* Ticket Barcode Footer */}
            <div className="mt-5 flex items-center justify-between border-t border-[#0B0B0B]/15 pt-3">
              <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-widest text-[#24552A]">
                <DankeryLeafCrest className="h-3.5 w-4 text-[#24552A]" />
                <span>COME SAY HIGH</span>
              </div>
              <div
                aria-hidden="true"
                className="flex h-4 items-stretch gap-[2px] opacity-75"
              >
                {[2, 1, 3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2, 1, 3, 2].map((w, i) => (
                  <span
                    key={i}
                    style={{ width: `${w * 2}px` }}
                    className="bg-[#0B0B0B]"
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
