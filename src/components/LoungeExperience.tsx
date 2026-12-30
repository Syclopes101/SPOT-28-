import React from 'react';
import { useStore } from '../context/StoreContext';
import { DankeryLogoLockup } from './CannabisIcons';

const STANDARDS = [
  {
    code: '01 / HUMIDITY DISCIPLINE',
    title: 'Controlled darkroom curing.',
    body: 'Every whole-flower harvest entering 168 Hydrangea Avenue is stabilised between 58% and 62% relative humidity in UV-shielded vessels, safeguarding volatile monoterpenes from degradation.',
  },
  {
    code: '02 / SOLVENTLESS PURITY',
    title: 'Unadulterated botanical extracts.',
    body: 'Our extracts and confections rely on cold-pressed live rosin and heavy-metal-screened ceramic hardware — formulated without synthetic cutting agents or artificial botanical flavourings.',
  },
  {
    code: '03 / MEASURED CONSULTATION',
    title: 'Unhurried private guidance.',
    body: 'Each visit is conducted with quiet discretion. Guests review cultivar lineage, aroma profiles, and cannabinoid ratios one-on-one before committing to a selection.',
  },
];

const STATS = [
  { value: '58–62%', label: 'CURING HUMIDITY STANDARD' },
  { value: '100%', label: 'SOLVENTLESS ROSIN EDIBLES' },
  { value: '1 : 1', label: 'PRIVATE CONSULTATION MODEL' },
  { value: '18+', label: 'VERIFIED ADULT ADMISSION' },
];

export const LoungeExperience: React.FC = () => {
  const { settings } = useStore();

  return (
    <section
      id="lounge"
      className="grid-lines-dark scroll-mt-24 border-b border-[#15803D]/20 bg-white py-24 text-[#060907] md:py-32"
    >
      <div className="shell">
        {/* Crisp Pure White Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#15803D]/20 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-mega text-[#15803D]">
              HOUSE STANDARDS
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-[0.98] tracking-tight text-[#060907] sm:text-5xl">
              Built like an apothecary.
              <br />
              <span className="italic font-medium text-[#15803D]">
                Hosted with private-club care.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-relaxed text-[#060907]/75">
            Positioned at {settings.address.street} in {settings.address.suburb}, The
            Dankery pairs clinical batch transparency with crisp botanical curation.
          </p>
        </div>

        {/* Split Photography + Three Standards */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="rounded-[2px] border border-[#15803D]/25 bg-[#F2F9F4] p-3 shadow-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                <img
                  src="/images/lounge-interior.jpg"
                  alt="The Dankery Consultation Room at 168 Hydrangea Avenue"
                  loading="lazy"
                  className="h-full w-full object-cover saturate-110"
                />
                <div className="absolute left-4 top-4 rounded-[2px] bg-white px-4 py-2.5 shadow-md">
                  <DankeryLogoLockup theme="light" size="sm" />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#15803D]">
                <span>INTERIOR STUDY · {settings.address.suburb}</span>
                <span>{settings.address.street}</span>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#15803D]/20 lg:col-span-6">
            {STANDARDS.map((item) => (
              <div key={item.code} className="py-7 first:pt-0 last:pb-0">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[#15803D]">
                  {item.code}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#060907]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#060907]/75">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Vibrant Botanical Emerald Stat Strip */}
        <div className="mt-16 grid grid-cols-2 overflow-hidden rounded-[2px] border border-[#15803D] bg-[#125B2B] text-white shadow-xl sm:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="border-r border-b border-white/15 p-6 last:border-r-0 sm:border-b-0 sm:p-8"
            >
              <span className="block font-serif text-3xl font-semibold text-[#4ADE80] sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/90">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
