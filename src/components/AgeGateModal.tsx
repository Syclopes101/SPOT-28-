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
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-6 backdrop-blur-xl animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      <div className="hairline relative w-full max-w-lg rounded-[2px] bg-obsidian-100/90 p-3 animate-scale-in">
        <div className="hairline rounded-[2px] px-8 py-12 text-center sm:px-12 sm:py-14">
          <DankeryLogoLockup theme="dark" size="md" />

          <div className="mx-auto mt-8 h-px w-16 bg-hairline-light" />

          <p className="eyebrow mt-7">ADULT VERIFICATION</p>

          {!exited ? (
            <>
              <h2
                id="age-gate-title"
                className="display mt-4 text-3xl sm:text-4xl"
              >
                Restricted to adults aged eighteen and older.
              </h2>

              <p className="mx-auto mt-4 max-w-sm text-[14px] leading-relaxed text-ivory/55">
                Please confirm you meet the legal age requirement in South Africa to
                access The Dankery&apos;s botanical archive and private consultation
                menu.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onVerify}
                  className="btn-lux-solid w-full sm:w-auto"
                >
                  Confirm Age · Enter
                </button>

                <button
                  type="button"
                  onClick={() => setExited(true)}
                  className="btn-ghost w-full sm:w-auto"
                >
                  Decline
                </button>
              </div>

              <p className="mt-9 font-mono text-[10px] uppercase tracking-[0.26em] text-ivory/40">
                {STORE_CONFIG.address.street} · {STORE_CONFIG.address.suburb} · ID REQUIRED ON ARRIVAL
              </p>
            </>
          ) : (
            <div className="mt-6">
              <p className="font-serif text-2xl text-ivory">
                Access is limited to adults 18+.
              </p>
              <p className="mx-auto mt-3 max-w-xs text-[14px] leading-relaxed text-ivory/55">
                We cannot grant access to our digital archive at this time. Valid
                identification is strictly verified in store.
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <a href="https://www.google.co.za" className="btn-lux">
                  Exit Archive
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setExited(false)}
                  className="underline-reveal font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/65 hover:text-copper"
                >
                  Return
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
