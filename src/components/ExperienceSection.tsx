import React, { useState } from 'react';
import { FlaskConical, Users, Lock, Disc3 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CannabisLeafIcon } from './CannabisIcons';

const LOUNGE_SCENES = [
  {
    id: 'amber-bar',
    code: 'ZONE 01 // STICKY TRICHOME WALL',
    title: '58% Humidity-Locked Bud Bar',
    subtitle: 'Loud aromatics preserved to perfection',
    description:
      'Every flower drop at 255 Rose Avenue stays sealed in UV-blocking jars so your buds stay sticky, frosty, and bursting with citrus & kush terps.',
    image: '/images/lounge-interior.jpg',
    soundtrack: 'Vibe Spin: Amapiano Grooves · Neo-Soul · Kaytranada',
  },
  {
    id: 'velvet-booths',
    code: 'ZONE 02 // CHILL ROSE AVE LOUNGE',
    title: 'Friendly Budtender Consults',
    subtitle: 'First-timer or daily roller—everyone’s fam',
    description:
      'Not sure whether you want 1:1 rosin gummies or a heavy Indica pre-roll tin? Pull up to the counter and our crew will match your exact vibe.',
    image: '/images/hero-dispensary.jpg',
    soundtrack: 'Vibe Spin: Late-Night Lo-Fi Beats & Deep Afro-Tech',
  },
];

export const ExperienceSection: React.FC = () => {
  const { settings } = useStore();
  const [sceneIdx, setSceneIdx] = useState(0);

  const activeScene = LOUNGE_SCENES[sceneIdx];

  const PILLARS = [
    {
      icon: FlaskConical,
      title: 'Lab-Tested Quality',
      badge: 'CLEAN & FROSTY',
      accent: 'green',
      description:
        'Exotic indoor genetics, solventless rosin edibles, and clean extracts—zero sketchy fillers, pure terpene flavour.',
    },
    {
      icon: Users,
      title: 'Real Budtenders',
      badge: 'DIAL YOUR HIGH',
      accent: 'orange',
      description:
        'Personalized strain & edible guidance whether you are brand new to cannabis or hunting rare top-shelf drops.',
    },
    {
      icon: Lock,
      title: 'Discreet & Chill Space',
      badge: '255 ROSE AVENUE',
      accent: 'green',
      description:
        'Safe, welcoming, good-energy dispensary right on Rose Avenue in Lenasia with quick WhatsApp pickup.',
    },
  ];

  return (
    <section
      id="lounge"
      className="scroll-mt-24 border-b border-[#22C55E]/20 bg-[#080C09] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="about" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B1A]/40 bg-[#FF6B1A]/15 px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#FF6B1A]">
                <CannabisLeafIcon className="h-4 w-4 text-[#22C55E]" />
                INSIDE THE SPOT 28 CLUB
              </span>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[#F7F9F7] sm:text-5xl">
                Built For The New-Gen Smoker.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#9EB3A4]">
              Bold cannabis culture meets clean wellness science right at{' '}
              {settings.address.street}, {settings.address.suburb}.
            </p>
          </div>

          {/* Bubble Bento Stage */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="bubble-card relative overflow-hidden rounded-[2.75rem] border-2 border-[#22C55E]/40 bg-[#070907] lg:col-span-7">
              <img
                src={activeScene.image}
                alt={activeScene.title}
                className="aspect-[16/10] h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070907] via-[#070907]/35 to-transparent" />

              <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B1A]/50 bg-[#070907]/90 px-4 py-1.5 font-mono text-[10px] font-extrabold uppercase text-[#FF8C42]">
                  <Disc3 className="h-3.5 w-3.5 animate-spin-slow text-[#22C55E]" />
                  {activeScene.soundtrack}
                </span>
                <span className="terp-bubble rounded-full bg-[#22C55E] px-3.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#070907]">
                  18+ MEMBERS &amp; GUESTS
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-mono text-xs font-extrabold uppercase text-[#4ADE80]">
                  {activeScene.code}
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-[#F7F9F7] sm:text-3xl">
                  {activeScene.title}
                </h3>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#F7F9F7]/85 sm:text-sm">
                  {activeScene.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {LOUNGE_SCENES.map((scene, idx) => {
                const isSelected = idx === sceneIdx;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSceneIdx(idx)}
                    className={`bubble-card flex flex-1 flex-col justify-between rounded-[2.25rem] border-2 p-6 text-left transition duration-300 hover:scale-[1.02] ${
                      isSelected
                        ? 'border-[#FF6B1A] bg-[#121A14]'
                        : 'border-white/10 bg-[#0D130F] opacity-80 hover:border-[#22C55E]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="rounded-full bg-[#22C55E]/15 px-3 py-1 font-mono text-[10px] font-extrabold uppercase text-[#4ADE80]">
                        {scene.code}
                      </span>
                      <CannabisLeafIcon
                        className={`h-5 w-5 ${
                          isSelected ? 'text-[#FF6B1A]' : 'text-[#22C55E]/50'
                        }`}
                      />
                    </div>
                    <div className="mt-3">
                      <h4 className="font-display text-xl font-extrabold text-[#F7F9F7]">
                        {scene.title}
                      </h4>
                      <p className="mt-1 font-mono text-xs font-bold text-[#FF8C42]">
                        {scene.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3 Bubble Pillar Pods */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const isOrange = pillar.accent === 'orange';
            return (
              <div
                key={pillar.title}
                className={`bubble-card group relative flex flex-col justify-between rounded-[2.5rem] border-2 bg-[#0E1410] p-7 transition duration-300 hover:-translate-y-1.5 ${
                  isOrange
                    ? 'border-[#FF6B1A]/45 hover:border-[#FF6B1A]'
                    : 'border-[#22C55E]/45 hover:border-[#22C55E]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`terp-bubble flex h-14 w-14 items-center justify-center rounded-full text-[#070907] transition group-hover:scale-110 ${
                        isOrange ? 'bg-[#FF6B1A]' : 'bg-[#22C55E]'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] font-extrabold uppercase ${
                        isOrange
                          ? 'bg-[#FF6B1A]/15 text-[#FF6B1A]'
                          : 'bg-[#22C55E]/15 text-[#4ADE80]'
                      }`}
                    >
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold text-[#F7F9F7]">
                    {pillar.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9EB3A4]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
