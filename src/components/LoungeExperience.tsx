import React from 'react';
import { Flame, ShieldCheck, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DankeryLogoLockup } from './CannabisIcons';

export const LoungeExperience: React.FC = () => {
  const { settings } = useStore();

  const clubHighlights = [
    {
      badge: 'EXOTIC INDOOR & HYDRO',
      title: 'Smell Every Jar Before You Cop',
      desc: 'No mystery bankies. Pull up to our counter at 168 Hydrangea Avenue, check the trichomes under light, and smell live Exotic Indoor, Living Soil, and Hydro jars.',
    },
    {
      badge: 'REAL 710 DABS & ROSIN',
      title: 'Cold-Cure Badder, Diamonds & Quartz Rigs',
      desc: 'Whether you dab solventless hash rosin at low temp or scoop THCA diamonds in live terp sauce, our 710 fridge stays properly stocked and cold.',
    },
    {
      badge: 'HEAVY EDIBLES & DONUTS',
      title: '400mg Rosin Cubes, Nano Lean & Hash Holes',
      desc: 'Full-spectrum rosin edibles that actually hit, 15-minute nano syrups for your cold drink, and hand-rolled glass-tip Hash Hole donuts.',
    },
  ];

  return (
    <section
      id="lounge"
      className="bg-club-dots-light border-b-2 border-[#060A07] bg-[#F2F9F4] py-16 text-[#060A07] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Lounge Photo + White Crest */}
          <div className="lg:col-span-6">
            <div className="club-sticker-white rounded-3xl p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-[#060A07]">
                <img
                  src="/images/lounge-interior.jpg"
                  alt="The Dankery Private Club Lenasia"
                  className="h-full w-full object-cover saturate-110"
                />
                <div className="absolute left-4 top-4 rounded-2xl border-2 border-[#060A07] bg-white px-4 py-3 shadow-[4px_4px_0px_#16A34A]">
                  <DankeryLogoLockup theme="light" size="sm" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border-2 border-[#060A07] bg-[#060A07]/95 p-4 text-white">
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#4ADE80]">
                    LENASIA&apos;S PRIVATE CANNABIS CLUB
                  </p>
                  <p className="mt-0.5 font-brand text-xl font-bold uppercase">
                    Come Say High @ {settings.address.street}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Club Perks */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#060A07] bg-[#22C55E] px-4 py-1 font-mono text-xs font-extrabold uppercase text-[#060A07]">
              <Sparkles className="h-4 w-4" />
              <span>WHY JOBURG SOUTH PULLS UP TO THE DANKERY</span>
            </div>

            <h2 className="mt-3 font-brand text-4xl font-bold uppercase leading-none text-[#060A07] sm:text-5xl">
              No Mid. No Attitude. <span className="text-[#15803D]">Just Proper Dank.</span>
            </h2>

            <div className="mt-6 space-y-4">
              {clubHighlights.map((item) => (
                <div
                  key={item.title}
                  className="club-sticker-white rounded-2xl p-5"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#060A07] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#4ADE80]">
                    <Flame className="h-3 w-3" />
                    {item.badge}
                  </span>
                  <h3 className="mt-2 font-brand text-2xl font-bold uppercase text-[#060A07]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-[#060A07]/80 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase text-[#15803D]">
              <ShieldCheck className="h-4 w-4" />
              <span>STRICTLY 18+ PRIVATE MEMBERS CLUB · SAFE PARKING OUTSIDE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
