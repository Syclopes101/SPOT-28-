import React from 'react';
import { useStore } from '../context/StoreContext';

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
      className="grid-lines-dark scroll-mt-24 border-b border-hairline-dark bg-ivory py-24 text-obsidian md:py-32"
    >
      <div className="shell">
        {/* Section Header on Ivory */}
        <div className="flex flex-col justify-between gap-8 border-b border-hairline-dark pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-mega text-copper-dark">
              HOUSE STANDARDS
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-[0.98] tracking-tight text-obsidian sm:text-5xl">
              Built like an apothecary.
              <br />
              <span className="italic font-normal text-obsidian/80">
                Hosted with quiet discretion.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-relaxed text-obsidian/65">
            Positioned at {settings.address.street} in {settings.address.suburb}, The
            Dankery pairs clinical batch transparency with the calm architectural
            restraint of a private study.
          </p>
        </div>

        {/* Split Photography + Three Standards */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="hairline-dark rounded-[2px] bg-ivory-soft p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                <img
                  src="/images/lounge-interior.jpg"
                  alt="The Dankery Consultation Room at 168 Hydrangea Avenue"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-4 border border-ivory/35" />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.24em] text-obsidian/55">
                <span>INTERIOR STUDY · {settings.address.suburb}</span>
                <span>{settings.address.street}</span>
              </div>
            </div>
          </div>

          <div className="divide-y divide-hairline-dark lg:col-span-6">
            {STANDARDS.map((item) => (
              <div key={item.code} className="py-7 first:pt-0 last:pb-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-copper-dark">
                  {item.code}
                </p>
                <h3 className="mt-2.5 font-serif text-2xl font-medium text-obsidian">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-obsidian/65">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Four-Column Stat Grid */}
        <div className="mt-16 grid grid-cols-2 border-t border-l border-hairline-dark sm:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="border-r border-b border-hairline-dark bg-ivory-soft/60 p-6 sm:p-8"
            >
              <span className="block font-serif text-3xl font-medium text-obsidian sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.24em] text-obsidian/55">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
