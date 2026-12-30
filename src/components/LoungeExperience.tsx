import React, { useState } from 'react';
import { ShieldCheck, Award, Users, Sparkles, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DankeryLogoLockup } from './CannabisIcons';

const CLUB_PILLARS = [
  {
    id: 'cure',
    badge: '01 // TERP LOCK',
    icon: Award,
    title: '58% Humidity-Cured Indoor Jars',
    description:
      'Every jar at The Dankery is slow-cured in climate-controlled batches to preserve sticky trichomes, loud nose, and snow-white ash.',
    highlight: 'Zero dry shelf flower — ever.',
  },
  {
    id: 'bar',
    badge: '02 // BUDTENDER BAR',
    icon: Users,
    title: '1-on-1 Terp Bar & Consultation',
    description:
      'Tell our Lenasia hosts how you want to feel — creative, social, or knocked out — and explore live terpene jars before you bag.',
    highlight: 'Guided cultivar matching in store.',
  },
  {
    id: 'club',
    badge: '03 // PRIVATE CLUB',
    icon: ShieldCheck,
    title: 'Discreet 18+ Lenasia Sanctuary',
    description:
      'Located at 168 Hydrangea Avenue with relaxed private-club energy, easy parking, and fast WhatsApp pickup holds.',
    highlight: 'Come say high @ 168 Hydrangea Ave.',
  },
];

export const LoungeExperience: React.FC = () => {
  const { settings } = useStore();
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section
      id="lounge"
      className="bg-dank-grid scroll-mt-24 border-b-2 border-[#0B0B0B] bg-[#0B0B0B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Interactive Club Pass & Lounge Visual */}
          <div className="lg:col-span-6">
            <div className="dank-sticker-light rounded-3xl p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-[#0B0B0B]">
                <img
                  src="/images/lounge-interior.jpg"
                  alt="The Dankery Dispensary Interior in Lenasia"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/95 via-[#0B0B0B]/20 to-transparent" />

                {/* Crisp White Official Logo Stamp */}
                <div className="absolute left-4 top-4 rounded-2xl border-2 border-[#0B0B0B] bg-[#FDFDFD] px-4 py-2.5 shadow-[4px_4px_0px_#24552A]">
                  <DankeryLogoLockup theme="light" size="sm" />
                </div>

                {/* Live Highlight Strip */}
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border-2 border-[#7CC486]/45 bg-[#0B0B0B]/90 p-4 text-white backdrop-blur-md">
                  <div className="flex items-center justify-between font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#7CC486]">
                    <span>{CLUB_PILLARS[activePillar].badge}</span>
                    <span>{settings.address.suburb}</span>
                  </div>
                  <p className="mt-1 font-display text-xl font-bold uppercase tracking-wide text-white">
                    {CLUB_PILLARS[activePillar].highlight}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Pillar Cards */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#7CC486]/45 bg-[#24552A] px-4 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-white">
              <Sparkles className="h-3.5 w-3.5 text-[#7CC486]" />
              INSIDE THE DANKERY CLUB
            </div>

            <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-tight tracking-wide text-[#FDFDFD] sm:text-5xl">
              Crafted For Lenasia&apos;s{' '}
              <span className="text-[#7CC486]">True Connoisseurs.</span>
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#EDF4EE]/75">
              Tap each club pillar below to preview how we cure, curate, and host at
              168 Hydrangea Avenue.
            </p>

            <div className="mt-6 space-y-3.5">
              {CLUB_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                const selected = activePillar === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    className={`flex w-full items-start gap-4 rounded-2xl border-2 p-4 text-left transition duration-200 ${
                      selected
                        ? '-translate-y-0.5 border-[#0B0B0B] bg-[#FDFDFD] text-[#0B0B0B] shadow-[6px_6px_0px_#24552A]'
                        : 'border-white/15 bg-[#121813] text-white hover:border-[#7CC486]'
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 ${
                        selected
                          ? 'border-[#0B0B0B] bg-[#24552A] text-white'
                          : 'border-white/15 bg-[#0B0B0B] text-[#7CC486]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span
                        className={`font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                          selected ? 'text-[#24552A]' : 'text-[#7CC486]'
                        }`}
                      >
                        {item.badge}
                      </span>
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                        {item.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          selected ? 'text-[#0B0B0B]/75' : 'text-[#EDF4EE]/75'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                '18+ Private Club',
                'Fast WhatsApp Hold',
                '168 Hydrangea Ave',
              ].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#7CC486]/35 bg-[#18391C] px-3.5 py-1.5 font-mono text-xs font-bold text-white"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#7CC486]" />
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
