import React from 'react';
import { ShieldCheck, Award, Users, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DankeryLeafCrest, DankeryLogoLockup } from './CannabisIcons';

const CLUB_PILLARS = [
  {
    icon: Award,
    title: 'Small-Batch Indoor Curing',
    description:
      'Every flower jar at The Dankery is slow-cured at controlled 58%–62% humidity to lock in delicate volatile terpenes and clean ash.',
  },
  {
    icon: Users,
    title: 'Private Club Consultation',
    description:
      'No rushed counter queues. Discuss terpene dominance, cannabinoid ratios, and ideal formats one-on-one with our Lenasia hosts.',
  },
  {
    icon: ShieldCheck,
    title: 'Discreet 18+ Sanctuary',
    description:
      'Located at 168 Hydrangea Avenue in Lenasia — secure parking, clean architectural interiors, and verified adult-only access.',
  },
];

export const LoungeExperience: React.FC = () => {
  const { settings } = useStore();

  return (
    <section
      id="lounge"
      className="scroll-mt-24 border-b border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Showcase */}
          <div className="lg:col-span-6">
            <div className="dank-card relative overflow-hidden rounded-3xl border border-white/15 p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src="/images/lounge-interior.jpg"
                  alt="The Dankery Dispensary Interior in Lenasia"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070A08] via-[#070A08]/25 to-transparent" />

                {/* Clean White Brand Seal Overlay */}
                <div className="dank-white-badge absolute left-4 top-4 rounded-xl bg-white px-4 py-2.5">
                  <DankeryLogoLockup theme="light" size="sm" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-[#070A08]/90 p-5 backdrop-blur-md">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#4ADE80]">
                    PRIVATE CANNABIS CLUB · {settings.address.suburb}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold uppercase tracking-wide text-white">
                    Architectural Calm Meets Craft Botanicals.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#1F6E37]/20 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#4ADE80]">
              <DankeryLeafCrest className="h-3.5 w-4 text-[#22C55E]" />
              THE DANKERY STANDARD
            </div>

            <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-tight tracking-wide text-white sm:text-5xl">
              Crafted For Members Who Value{' '}
              <span className="text-[#22C55E]">Purity &amp; Provenance.</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#A3B3A7]">
              Whether you&apos;re collecting a signature eighth of Dankery Reserve OG,
              solventless live rosin edibles, or borosilicate glassware, every detail at
              168 Hydrangea Avenue is built around transparency, quality, and discretion.
            </p>

            <div className="mt-7 space-y-3.5">
              {CLUB_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="dank-card flex gap-4 rounded-2xl border border-white/10 p-4 transition hover:border-[#22C55E]/60"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white text-[#1F6E37]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A3B3A7]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                '18+ Private Club Access',
                'WhatsApp Stock Hold',
                'Lenasia · Johannesburg',
              ].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0E1410] px-3.5 py-1.5 font-mono text-xs font-semibold text-white"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#22C55E]" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
